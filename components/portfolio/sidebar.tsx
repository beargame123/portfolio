"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { portfolioData } from "@/app/data"

const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Career" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "awards-certs", label: "Awards" },
]

export function Sidebar() {
  const [active, setActive] = useState("about")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    )
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  // 창 높이가 사이드바 내용(약 870px)보다 낮으면 고정된 사이드바 아래쪽(연락처·내비)이 페이지를 끝까지 내려도 안 보인다 —
  // 900px 이상에서만 고정한다(2026-12-03 재검토). -mx-2·px-2 는 overflow 영역 안에 포커스 테두리(바깥 4px) 자리를 남긴다.
  return (
    <header className="mb-14 lg:-mx-2 lg:mb-0 lg:flex lg:flex-col lg:px-2 lg:py-24 lg:[@media(min-height:900px)]:sticky lg:[@media(min-height:900px)]:top-0 lg:[@media(min-height:900px)]:max-h-screen lg:[@media(min-height:900px)]:self-start lg:[@media(min-height:900px)]:overflow-y-auto">
      <div>
        <Image
          src={portfolioData.profileImageUrl || "/placeholder.svg"}
          alt={portfolioData.name}
          width={96}
          height={96}
          priority
          className="mb-6 h-20 w-20 rounded-full object-cover ring-1 ring-black/10 dark:ring-white/15"
        />
        <Link
          href="#"
          className="block text-[40px] font-bold leading-[1.05] tracking-[-0.03em] text-slate-900 dark:text-slate-100 sm:text-[52px]"
        >
          {portfolioData.name}
        </Link>
        <p className="mt-3 text-[15px] font-semibold tracking-tight text-amber-700 dark:text-amber-400">
          {portfolioData.title}
        </p>
        <p className="mt-1.5 text-pretty text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">{portfolioData.careerSummary}</p>
        <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
          Slowly but accurately
        </p>
        <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-slate-600 dark:text-slate-400">
          새로운 개념을 배울 때, 빠름보다 깊게 이해하는 걸 추구합니다.
        </p>
        <div className="mt-5 flex items-center gap-2">
          <Link
            href="/resume"
            className="rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 transition-colors hover:bg-amber-500/15 dark:text-amber-300"
          >
            이력서
          </Link>
          <a
            href="/resume.pdf"
            download
            className="rounded-md border border-black/10 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-black/[0.03] dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/5"
          >
            PDF 내려받기
          </a>
        </div>

        <nav className="mt-16 hidden lg:block" aria-label="페이지 내 이동">
          <ul className="space-y-4">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <Link href={`#${item.id}`} className="group flex items-center py-1">
                    <span
                      className={`mr-4 h-px transition-all duration-200 ${
                        isActive
                          ? "w-14 bg-amber-600 dark:bg-amber-400"
                          : "w-7 bg-slate-300 group-hover:w-12 group-hover:bg-slate-500 dark:bg-slate-700 dark:group-hover:bg-slate-400"
                      }`}
                    />
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                        isActive
                          ? "text-amber-700 dark:text-amber-400"
                          : "text-slate-500 group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-slate-200"
                      }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-8 flex items-center gap-5">
        {portfolioData.contactLinks.map((link) => (
          <Link
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            title={link.name}
            aria-label={link.name}
            className="text-slate-500 transition-colors hover:text-amber-600 dark:hover:text-amber-400"
          >
            <link.icon className="h-5 w-5" />
          </Link>
        ))}
      </div>
    </header>
  )
}
