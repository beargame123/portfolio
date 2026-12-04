import type { Metadata } from "next"
import type React from "react"
import Link from "next/link"
import { portfolioData } from "@/app/data"
import type { Project } from "@/app/data"

// 이력서 페이지. 사이트와 같은 app/data.ts 를 읽어 내용이 어긋나지 않게 한다.
// 인쇄(A4)·PDF 용이라 테마와 무관하게 라이트 고정 — dark: 클래스를 쓰지 않는다.
// 공개본이므로 전화번호는 넣지 않는다(지원본에만 따로 추가).

export const metadata: Metadata = {
  title: "김호영 | 이력서",
  description: "백엔드 개발자 김호영의 이력서입니다. 경력, 대표 프로젝트, 기술을 담았습니다.",
}

const allProjects = [...portfolioData.workProjects, ...portfolioData.personalProjects]
const flagship = portfolioData.flagshipIds
  .map((id) => allProjects.find((p) => p.id === id))
  .filter((p): p is Project => p !== undefined)

const email = portfolioData.contactLinks.find((l) => l.name === "Email")
const github = portfolioData.contactLinks.find((l) => l.name === "GitHub")

const bare = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "")

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2.5 border-b border-slate-300 pb-1 text-[14px] font-bold text-slate-900">
      {children}
    </h2>
  )
}

const bullet = "list-disc space-y-0.5 pl-4 marker:text-slate-400"
const link = "text-slate-700 underline decoration-slate-300 underline-offset-2"

export default function ResumePage() {
  const projectUrl = (p: Project) => p.liveUrl ?? p.githubUrl ?? p.npmUrl

  return (
    <div className="min-h-screen bg-white text-slate-800 print:min-h-0">
      <div className="mx-auto max-w-[820px] px-6 py-10 text-[12.5px] leading-[1.55] print:max-w-none print:px-0 print:py-0">
        <div className="mb-8 flex items-center justify-between text-xs print:hidden">
          <Link href="/" className="text-slate-500 hover:text-slate-900">
            ← 포트폴리오로
          </Link>
          <a
            href="/resume.pdf"
            download
            className="rounded-md border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:border-slate-500"
          >
            PDF 내려받기
          </a>
        </div>

        <header className="mb-5">
          <h1 className="text-[26px] font-bold leading-tight tracking-tight text-slate-900">{portfolioData.name}</h1>
          <p className="mt-0.5 text-[14px] font-semibold text-amber-700">Backend Developer · Kotlin / Spring Boot</p>
          <p className="mt-2 flex flex-wrap gap-x-3 gap-y-0.5 text-slate-600">
            {email && (
              <a href={email.url} className={link}>
                {email.text}
              </a>
            )}
            {github && (
              <a href={github.url} className={link}>
                {bare(github.url)}
              </a>
            )}
            <a href={portfolioData.siteUrl} className={link}>
              {bare(portfolioData.siteUrl)}
            </a>
          </p>
          <p className="mt-1.5 font-medium text-slate-700">{portfolioData.careerSummary}</p>
        </header>

        <section className="mb-5">
          <Heading>소개</Heading>
          <div className="space-y-1.5">
            {portfolioData.introduction.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </section>

        <section className="mb-5">
          <Heading>경력</Heading>
          <div className="space-y-2.5">
            {portfolioData.experiences.map((exp) => (
              <div key={`${exp.company}-${exp.period}`} className="break-inside-avoid">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-semibold text-slate-900">
                    {exp.company}
                    <span className="block font-normal text-slate-600 sm:ml-2 sm:inline">
                      {exp.role}
                      {exp.department ? ` · ${exp.department}` : ""}
                    </span>
                  </p>
                  <p className="shrink-0 text-[11px] tabular-nums text-slate-500">{exp.period}</p>
                </div>
                {exp.description && (
                  <ul className={`mt-1 ${bullet}`}>
                    {exp.description.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-5">
          <Heading>대표 프로젝트</Heading>
          <div className="space-y-2.5">
            {flagship.map((p) => {
              const url = projectUrl(p)
              return (
                <div key={p.id} className="break-inside-avoid">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-semibold text-slate-900">{p.name}</p>
                    <p className="shrink-0 text-[11px] tabular-nums text-slate-500">{p.period}</p>
                  </div>
                  <p className="text-slate-600">
                    {p.shortDescription}
                    {p.role ? ` | ${p.role}` : ""}
                    {url && (
                      <>
                        {" | "}
                        <a href={url} className={link}>
                          {bare(url)}
                        </a>
                      </>
                    )}
                  </p>
                  {p.highlights && (
                    <ul className={`mt-1 ${bullet}`}>
                      {p.highlights.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        <section className="mb-5 break-inside-avoid">
          <Heading>기술</Heading>
          <dl className="space-y-0.5">
            {portfolioData.skillCategories.map((category) => (
              <div key={category.name} className="flex gap-3">
                <dt className="w-24 shrink-0 font-semibold text-slate-700">{category.name}</dt>
                <dd>
                  {category.skills.map((skill, i) => (
                    <span key={skill.name}>
                      {i > 0 && "\u00a0· "}
                      <span className="whitespace-nowrap">{skill.name}</span>
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="break-inside-avoid">
          <Heading>학력 · 자격 · 수상</Heading>
          <ul className="space-y-0.5">
            {portfolioData.education.map((edu) => (
              <li key={edu.institution} className="flex items-baseline justify-between gap-4">
                <span>
                  <span className="font-semibold text-slate-900">{edu.institution}</span> {edu.degree}
                  {edu.status ? ` (${edu.status})` : ""}
                </span>
                <span className="shrink-0 text-[11px] tabular-nums text-slate-500">{edu.period}</span>
              </li>
            ))}
            <li>
              <span className="font-semibold text-slate-900">자격</span>{" "}
              {portfolioData.certifications.map((cert) => cert.name).join(" · ")}
            </li>
            {portfolioData.awards.map((award) => (
              <li key={award.name}>
                <span className="font-semibold text-slate-900">수상</span> {award.name}
                {(award.project || award.date) && ` (${[award.project, award.date].filter(Boolean).join(", ")})`}
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-6 text-[11px] text-slate-500">
          프로젝트별 자세한 내용: {bare(portfolioData.siteUrl)}
        </p>
      </div>
    </div>
  )
}
