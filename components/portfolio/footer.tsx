import { portfolioData } from "@/app/data"

export function Footer() {
  const currentYear = new Date().getFullYear()
  const email = portfolioData.contactLinks.find((l) => l.name === "Email")
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-slate-200 pb-6 pt-10 dark:border-slate-800/60">
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {email && (
          <>
            연락은{" "}
            <a
              href={email.url}
              className="font-medium text-slate-800 underline-offset-2 transition-colors hover:text-amber-600 hover:underline dark:text-slate-200 dark:hover:text-amber-400"
            >
              {email.text}
            </a>
            으로 주세요.{" "}
          </>
        )}
        이력서는{" "}
        <span className="whitespace-nowrap">
          <a
            href="/resume"
            className="font-medium text-slate-800 underline-offset-2 transition-colors hover:text-amber-600 hover:underline dark:text-slate-200 dark:hover:text-amber-400"
          >
            웹
          </a>
          {" · "}
          <a
            href="/resume.pdf"
            download
            className="font-medium text-slate-800 underline-offset-2 transition-colors hover:text-amber-600 hover:underline dark:text-slate-200 dark:hover:text-amber-400"
          >
            PDF
          </a>
          로
        </span>{" "}
        볼 수 있습니다.
      </p>
      <p className="mt-5 text-xs text-slate-500 dark:text-slate-400" suppressHydrationWarning>
        © {currentYear} {portfolioData.name}
      </p>
    </footer>
  )
}
