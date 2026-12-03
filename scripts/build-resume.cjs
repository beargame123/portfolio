// 이력서 PDF 생성: 빌드한 사이트를 띄워 /resume 를 A4 로 인쇄 → public/resume.pdf
//
//   pnpm build && node scripts/build-resume.cjs
//
// - app/data.ts 나 app/resume 을 고치면 다시 돌려 PDF 를 같이 커밋한다(사이트와 PDF 가 어긋나지 않게).
// - Playwright(Chromium)가 필요하다. 이 저장소 의존성에는 넣지 않았다 — 전역 설치본(NODE_PATH)을 쓴다.
//   없는 환경에서는 브라우저로 /resume 를 열어 "PDF 로 저장"(A4, 배경 그래픽 켬)해도 결과가 같다.
// - 쓰기 전에 확인하는 것: 포트가 비어 있음, 한글 글꼴(Pretendard) 로딩, 전화번호 없음, localhost 링크 없음, 2쪽 이내,
//   PDF 에 Pretendard 가 아닌 글꼴이 들어가지 않음.
const { spawn } = require("node:child_process")
const fs = require("node:fs")
const net = require("node:net")
const path = require("node:path")
const { chromium } = require("playwright")

const ROOT = path.join(__dirname, "..")
const OUT = path.join(ROOT, "public", "resume.pdf")
const PORT = 3111
const MAX_PAGES = 2
// 국내 휴대전화(010-…)와 국가번호 표기(+82 10 …) 둘 다 잡는다. 숫자 중간(· 로 이어 쓴 연도 나열 등)에서는 시작하지 않는다
const PHONE = /(?<!\d)(?:\+?82[\s.\-–‑·\/_)]*\(?0?\)?[\s.\-–‑·\/_)]*|0)1[016789][\s.\-–‑·\/_)]{0,3}\d{3,4}[\s.\-–‑·\/_)]{0,3}\d{4}(?!\d)/

// 포트를 다른 프로세스(이전 실행이 남긴 서버 등)가 쓰고 있으면 next start 는 조용히 죽고,
// 그 서버의 옛 빌드로 PDF 를 찍게 된다 — 시작 전에 막는다.
function portInUse(port) {
  return new Promise((resolve) => {
    const probe = net.createServer()
    probe.once("error", () => resolve(true))
    probe.once("listening", () => probe.close(() => resolve(false)))
    probe.listen(port)
  })
}

async function waitForServer(url, hasExited) {
  for (let i = 0; i < 60; i++) {
    if (hasExited()) throw new Error("next start 가 뜨지 못하고 종료됐다 (pnpm build 를 먼저 돌렸는지 확인)")
    try {
      const res = await fetch(url)
      if (res.ok) return
    } catch {
      /* 아직 안 뜸 */
    }
    await new Promise((r) => setTimeout(r, 500))
  }
  throw new Error(`서버가 뜨지 않았다: ${url} (pnpm build 를 먼저 돌렸는지 확인)`)
}

async function main() {
  if (await portInUse(PORT)) {
    throw new Error(`포트 ${PORT} 를 다른 프로세스가 쓰고 있다 — 이전 실행이 남긴 서버면 종료한 뒤 다시 돌린다`)
  }
  const server = spawn("npx", ["next", "start", "-p", String(PORT)], { cwd: ROOT, stdio: "ignore", detached: true })
  let exited = false
  server.once("exit", () => (exited = true))
  server.once("error", () => (exited = true))
  const stop = () => {
    try {
      process.kill(-server.pid)
    } catch {
      /* 이미 종료 */
    }
  }
  // Ctrl+C·kill 로 끊겨도 detached 서버가 남지 않게 한다(남으면 다음 실행을 포트 검사가 막는다)
  for (const sig of ["SIGINT", "SIGTERM"]) {
    process.once(sig, () => {
      stop()
      process.exit(sig === "SIGINT" ? 130 : 143)
    })
  }
  let browser
  try {
    await waitForServer(`http://localhost:${PORT}/resume`, () => exited)
    browser = await chromium.launch()
    const page = await browser.newPage()
    await page.goto(`http://localhost:${PORT}/resume`, { waitUntil: "networkidle" })
    await page.emulateMedia({ media: "print" })
    await page.evaluate(() => document.fonts.ready)

    const check = await page.evaluate(() => ({
      pretendard: document.fonts.check('16px "Pretendard"') && [...document.fonts].some((f) => f.family.includes("Pretendard") && f.status === "loaded"),
      text: document.body.innerText,
      links: [...document.querySelectorAll("a")].filter((a) => a.offsetParent !== null).map((a) => a.href),
    }))
    const problems = []
    if (!check.pretendard) problems.push("Pretendard 글꼴이 로딩되지 않았다(한글이 대체 글꼴로 찍힌다)")
    if (PHONE.test(check.text)) problems.push("전화번호로 보이는 문자열이 있다(공개본에는 넣지 않는다)")
    const local = check.links.filter((href) => /localhost|127\.0\.0\.1/.test(href))
    if (local.length) problems.push(`localhost 링크가 인쇄 영역에 있다: ${local.join(", ")}`)
    if (problems.length) throw new Error(problems.join("\n"))

    const pdf = await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true })
    const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page(?![a-zA-Z])/g) || []).length
    if (pages === 0 || pages > MAX_PAGES) throw new Error(`쪽수가 ${pages}쪽이다(허용 1~${MAX_PAGES}쪽)`)
    // 글꼴 로딩 검사를 통과해도 일부 글자가 대체 글꼴로 찍힐 수 있다(font-mono 안의 한글이 그랬다) — PDF 에 박힌 글꼴 이름으로 확인
    const fonts = [...new Set([...pdf.toString("latin1").matchAll(/\/(?:BaseFont|FontName)\s*\/(?:[A-Z]{6}\+)?([A-Za-z0-9-]+)/g)].map((m) => m[1]))]
    const foreign = fonts.filter((name) => !name.startsWith("Pretendard"))
    if (foreign.length) throw new Error(`Pretendard 가 아닌 글꼴이 PDF 에 들어갔다: ${foreign.join(", ")}`)

    // 포트 검사 뒤 다른 실행과 겹치면 우리 next start 는 EADDRINUSE 로 죽고 남의 서버가 응답한다 — 그때는 쓰지 않는다
    if (exited) throw new Error("next start 가 도중에 종료됐다 — 다른 프로세스의 서버로 찍었을 수 있어 PDF 를 쓰지 않는다")
    fs.writeFileSync(OUT, pdf)
    console.log(`resume.pdf: ${pages}쪽, ${(pdf.length / 1024).toFixed(0)}KB → ${path.relative(ROOT, OUT)}`)
  } finally {
    if (browser) await browser.close()
    stop()
  }
}

main().catch((err) => {
  console.error(err.message)
  process.exit(1)
})
