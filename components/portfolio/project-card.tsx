import Image from "next/image"
import type { Project } from "@/app/data"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ArrowUpRight } from "lucide-react"
import { ImagePreviewDialog } from "./image-preview-dialog"
import { ProjectDetails, ProjectLinks, chip, iframeAllow, hasProjectLinks } from "./project-details"

interface ProjectCardProps {
  project: Project
  // "dialog": 대표 프로젝트 그리드용. 상세를 창으로 띄워, 펼친 카드가 옆 카드 높이를 늘리지 않게 한다.
  detail?: "accordion" | "dialog"
}

export function ProjectCard({ project, detail = "accordion" }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-black/10 bg-black/[0.02] transition-colors hover:border-black/20 hover:bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/20 dark:hover:bg-white/[0.04]">
      {project.imageUrl &&
        (typeof project.imageUrl === "string" && project.imageUrl.includes("youtube.com/embed") ? (
          <div className="relative aspect-[16/10] w-full border-b border-black/10 dark:border-white/10">
            <iframe
              src={project.imageUrl}
              title={project.name}
              className="absolute inset-0 h-full w-full"
              allow={iframeAllow}
              allowFullScreen
            ></iframe>
          </div>
        ) : (
          <ImagePreviewDialog imageUrl={project.imageUrl} altText={project.name}>
            <div className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02]">
              <Image
                src={project.imageUrl || "/placeholder.svg"}
                alt={project.name}
                fill
                className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                style={{ objectFit: project.imageFit || "cover" }}
              />
            </div>
          </ImagePreviewDialog>
        ))}

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">{project.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">{project.shortDescription}</p>

        {(project.period || project.role) && (
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            {project.period && <span className="font-mono tabular-nums text-slate-500">{project.period}</span>}
            {project.role && <span className="text-amber-700 dark:text-amber-400/90">{project.role}</span>}
          </div>
        )}

        {project.highlights && (
          <ul className="mt-3 space-y-1.5">
            {project.highlights.map((line) => (
              <li
                key={line}
                className="relative pl-3.5 text-[13px] leading-relaxed text-slate-700 before:absolute before:left-0 before:top-[0.65em] before:h-1 before:w-1 before:rounded-full before:bg-amber-500 dark:text-zinc-300"
              >
                {line}
              </li>
            ))}
          </ul>
        )}

        {project.tags && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className={chip}>
                {tag}
              </span>
            ))}
          </div>
        )}

        {detail === "dialog" ? (
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="group/detail flex w-full items-center justify-between py-3 text-left text-sm text-slate-600 transition-colors hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white"
              >
                상세 정보 보기
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover/detail:-translate-y-0.5 group-hover/detail:translate-x-0.5" />
              </button>
            </DialogTrigger>
            <DialogContent className="flex max-h-[85vh] w-[calc(100%-2rem)] max-w-2xl flex-col gap-0 overflow-hidden border-black/10 p-0 dark:border-white/10">
              <DialogHeader className="space-y-1 border-b border-black/10 px-5 py-4 pr-12 text-left dark:border-white/10">
                <DialogTitle className="text-base font-semibold text-slate-900 dark:text-white">{project.name}</DialogTitle>
                <DialogDescription className="text-sm text-slate-600 dark:text-zinc-400">
                  {project.shortDescription}
                </DialogDescription>
              </DialogHeader>
              {/* tabIndex: 창이 열리면 본문에 포커스가 와서 키보드(방향키·Space·PageDown)로 스크롤된다 — 없으면 닫기 버튼에 포커스가 가 Space 가 창을 닫는다 */}
              <div
                tabIndex={0}
                role="region"
                aria-label={`${project.name} 상세`}
                className="thin-scroll overflow-y-auto px-5 py-5 focus-visible:-outline-offset-2"
              >
                <ProjectDetails project={project} />
                {hasProjectLinks(project) && (
                  <div className="mt-4 flex items-center gap-4 border-t border-black/[0.08] pt-3 dark:border-white/[0.08]">
                    <ProjectLinks project={project} />
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        ) : (
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value={`project-details-${project.id}`} className="border-none">
              <AccordionTrigger className="py-3 text-sm font-normal text-slate-600 hover:text-slate-900 hover:no-underline dark:text-zinc-400 dark:hover:text-white">
                상세 정보 보기
              </AccordionTrigger>
              <AccordionContent className="pb-2">
                <ProjectDetails project={project} />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}

        {hasProjectLinks(project) && (
          <div className="mt-auto flex items-center gap-4 border-t border-black/[0.08] pt-4 dark:border-white/[0.08]">
            <ProjectLinks project={project} />
          </div>
        )}
      </div>
    </article>
  )
}
