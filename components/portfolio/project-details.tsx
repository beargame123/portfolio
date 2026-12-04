import Image from "next/image"
import Link from "next/link"
import type { Project } from "@/app/data"
import { ExternalLink, Github, FileText, Figma, Package, Smartphone } from "lucide-react"
import { ImagePreviewDialog } from "./image-preview-dialog"

export const iframeAllow =
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"

export const chip =
  "rounded-md border border-black/10 bg-black/[0.04] px-2 py-0.5 text-[12px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400"

const label = "mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
const marker = "list-disc space-y-1 pl-5 marker:text-slate-300 dark:marker:text-zinc-600"
const imgBorder = "border-black/10 dark:border-white/10"
// 직접 그린 다이어그램(SVG)은 작은 썸네일로 자르면 읽을 수 없어 폭 전체로, 잘리지 않게 보여 준다.
const isDiagram = (url: string | string[]) => typeof url === "string" && url.endsWith(".svg")

export function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="space-y-4 text-sm text-slate-600 dark:text-zinc-400">
      {project.overview && <p className="leading-relaxed">{project.overview}</p>}

      {project.techStack && (
        <div>
          <p className={label}>기술 스택</p>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span key={tech} className={chip}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      {project.teamComposition && (
        <div>
          <p className={label}>팀 구성</p>
          <ul className={`${marker} space-y-0.5`}>
            {project.teamComposition.map((member) => (
              <li key={member}>{member}</li>
            ))}
          </ul>
        </div>
      )}

      {project.tasks?.map((task, idx) => (
        <div key={idx}>
          <p className="mb-1.5 font-medium text-slate-800 dark:text-zinc-200">{task.title}</p>
          <ul className={marker}>
            {task.items.map((item) => (
              <li key={item} className="whitespace-pre-line leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
          {task.imageUrl &&
            (typeof task.imageUrl === "string" && task.imageUrl.includes("youtube.com/embed") ? (
              <div className={`relative mt-2 h-[150px] w-[200px] overflow-hidden rounded-md border ${imgBorder}`}>
                <iframe
                  src={task.imageUrl}
                  title={task.title}
                  className="absolute inset-0 h-full w-full"
                  allow={iframeAllow}
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              <>
                <ImagePreviewDialog imageUrl={task.imageUrl} altText={task.title} imageAlt={task.imageAlt}>
                  {Array.isArray(task.imageUrl) ? (
                    <button
                      type="button"
                      aria-label={`${task.title} 이미지 ${task.imageUrl.length}장 크게 보기`}
                      className="mt-2 flex cursor-zoom-in flex-wrap gap-2 text-left"
                    >
                      {task.imageUrl.map((url, index) => (
                        <span key={index} className={`relative block h-16 w-24 overflow-hidden rounded-md border ${imgBorder}`}>
                          {/* object-top: 세로로 긴 폰 캡처를 가운데로 자르면 빈 흰 칸만 남는다 */}
                          <Image
                            src={url}
                            alt={`${task.title} ${index + 1}`}
                            fill
                            className="object-cover object-top transition-transform duration-300 hover:scale-110"
                          />
                        </span>
                      ))}
                    </button>
                  ) : (
                    <button
                      type="button"
                      aria-label={`${task.title} 이미지 크게 보기`}
                      aria-describedby={task.imageAlt ? `${project.id}-task-${idx}-image` : undefined}
                      className={`relative mt-2 block cursor-zoom-in overflow-hidden rounded-md border ${imgBorder} ${
                        isDiagram(task.imageUrl) ? "aspect-[16/10] w-full" : "h-[150px] w-[200px]"
                      }`}
                    >
                      <Image
                        id={`${project.id}-task-${idx}-image`}
                        src={task.imageUrl as string}
                        alt={task.imageAlt ?? task.title}
                        fill
                        className={
                          isDiagram(task.imageUrl)
                            ? "object-contain"
                            : `object-cover ${task.imagePosition === "left" ? "object-left " : ""}transition-transform duration-300 hover:scale-110`
                        }
                      />
                    </button>
                  )}
                </ImagePreviewDialog>
                {task.imageCaption && (
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {task.imageCaption}
                    <span className="sm:hidden"> 그림을 누르면 크게 볼 수 있습니다.</span>
                  </p>
                )}
              </>
            ))}
        </div>
      ))}

      {project.achievements && (
        <div>
          <p className={label}>주요 성과</p>
          <ul className={marker}>
            {project.achievements.map((ach) => (
              <li key={ach} className="leading-relaxed">
                {ach}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export function ProjectLinks({ project }: { project: Project }) {
  // 아이콘만 있으면 무엇이 열리는지 알 수 없어 글자를 붙인다. 유튜브 시연 영상은 사이트가 아니라 영상이라고 쓴다
  const cls =
    "inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400"
  const icon = "h-4 w-4"
  return (
    <>
      {project.liveUrl && (
        <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={cls}>
          <ExternalLink className={icon} />
          {/youtube\.com|youtu\.be/.test(project.liveUrl) ? "시연 영상" : "사이트"}
        </Link>
      )}
      {project.playStoreUrl && (
        <Link href={project.playStoreUrl} target="_blank" rel="noopener noreferrer" className={cls}>
          <Smartphone className={icon} />
          Google Play
        </Link>
      )}
      {project.githubUrl && (
        <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={cls}>
          <Github className={icon} />
          GitHub
        </Link>
      )}
      {project.npmUrl && (
        <Link href={project.npmUrl} target="_blank" rel="noopener noreferrer" className={cls}>
          <Package className={icon} />
          npm
        </Link>
      )}
      {project.figmaUrl && (
        <Link href={project.figmaUrl} target="_blank" rel="noopener noreferrer" className={cls}>
          <Figma className={icon} />
          Figma
        </Link>
      )}
      {project.notionUrl && project.notionUrl !== "노션 비공개" && project.notionUrl.trim() !== "" && (
        <Link href={project.notionUrl} target="_blank" rel="noopener noreferrer" className={cls}>
          <FileText className={icon} />
          Notion
        </Link>
      )}
    </>
  )
}

export function hasProjectLinks(project: Project) {
  return Boolean(
    project.liveUrl ||
      project.playStoreUrl ||
      project.githubUrl ||
      project.npmUrl ||
      project.figmaUrl ||
      (project.notionUrl && project.notionUrl !== "노션 비공개" && project.notionUrl.trim() !== ""),
  )
}
