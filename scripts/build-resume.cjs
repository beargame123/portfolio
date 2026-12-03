// 이력서 PDF 생성: 빌드한 사이트를 띄워 /resume 를 A4 로 인쇄 → public/resume.pdf
//
//   pnpm build && node scripts/build-resume.cjs
//
// - app/data.ts 나 app/resume 을 고치면 다시 돌려 PDF 를 같이 커밋한다(사이트와 PDF 가 어긋나지 않게).
// - Playwright(Chromium)가 필요하다. 이 저장소 의존성에는 넣지 않았다 — 전역 설치본(NODE_PATH)을 쓴다.
//   없는 환경에서는 브라우저로 /resume 를 열어 "PDF 로 저장"(A4, 배경 그래픽 켬)해도 결과가 같다.
// - 쓰기 전에 확인하는 것: 한글 글꼴(Pretendard) 로딩, 전화번호 없음, localhost 링크 없음, 2쪽 이내.
const { spawn } = require("node:child_process")
const fs = require("node:fs")
const path = require("node:path")
const { chromium } = require("playwright")

const ROOT = path.join(__dirname, "..")
const OUT = path.join(ROOT, "public", "resume.pdf")
const PORT = 3111
const MAX_PAGES = 2

async function waitForServer(url) {
  for (let i = 0; i < 60; i++) {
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
  const server = spawn("npx", ["next", "start", "-p", String(PORT)], { cwd: ROOT, stdio: "ignore", detached: true })
  const stop = () => {
    try {
      process.kill(-server.pid)
    } catch {
      /* 이미 종료 */
    }
  }
  let browser
  try {
    await waitForServer(`http://localhost:${PORT}/resume`)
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
    if (/01[016789][-. ]?\d{3,4}[-. ]?\d{4}/.test(check.text)) problems.push("전화번호로 보이는 문자열이 있다(공개본에는 넣지 않는다)")
    const local = check.links.filter((href) => /localhost|127\.0\.0\.1/.test(href))
    if (local.length) problems.push(`localhost 링크가 인쇄 영역에 있다: ${local.join(", ")}`)
    if (problems.length) throw new Error(problems.join("\n"))

    const pdf = await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true })
    const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page(?![a-zA-Z])/g) || []).length
    if (pages === 0 || pages > MAX_PAGES) throw new Error(`쪽수가 ${pages}쪽이다(허용 1~${MAX_PAGES}쪽)`)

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
