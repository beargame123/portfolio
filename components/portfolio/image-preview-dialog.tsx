import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

interface ImagePreviewDialogProps {
  imageUrl: string | string[]
  altText: string
  // 구조도처럼 설명이 필요한 단일 이미지의 대체 텍스트(없으면 altText)
  imageAlt?: string
  children: React.ReactNode
}

export function ImagePreviewDialog({
  imageUrl,
  altText,
  imageAlt,
  children,
}: ImagePreviewDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="w-[calc(100%-2rem)] max-w-4xl rounded-xl sm:rounded-xl" aria-describedby={undefined}>
        <DialogHeader className="pr-8 text-left">
          <DialogTitle className="leading-snug">{altText}</DialogTitle>
        </DialogHeader>
        {Array.isArray(imageUrl) ? (
          <Carousel className="w-full">
            <CarouselContent>
              {imageUrl.map((url, index) => (
                <CarouselItem key={index}>
                  <div className="relative h-[80vh]">
                    <Image
                      src={url}
                      alt={`${altText} - ${index + 1}`}
                      layout="fill"
                      objectFit="contain"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {/* 창이 화면 폭을 다 쓰는 944px 미만에서는 -left-12 버튼이 잘려 안쪽에 둔다 */}
            <CarouselPrevious className="left-1 lg:-left-12" />
            <CarouselNext className="right-1 lg:-right-12" />
          </Carousel>
        ) : (
          <div className="overflow-auto">
            {/* 다이어그램(SVG)은 좁은 화면에서도 글자가 읽히게 최소 폭을 두고 가로로 스크롤한다.
                최소 폭은 80vh 높이에서 그림이 실제로 그려지는 폭(1600×1000 → 128vh)을 넘지 않게 — 휴대폰 가로에서 오른쪽이 잘렸다 */}
            <div
              className={`relative ${imageUrl.endsWith(".svg") ? "aspect-[16/10] max-h-[80vh] min-w-[min(840px,128vh)]" : "h-[80vh]"}`}
            >
              <Image
                src={imageUrl}
                alt={imageAlt ?? altText}
                layout="fill"
                objectFit="contain"
              />
            </div>
          </div>
        )}
        {!Array.isArray(imageUrl) && imageUrl.endsWith(".svg") && (
          <p className="-mt-2 text-xs text-slate-500 sm:hidden dark:text-slate-400">옆으로 밀면 그림 전체를 볼 수 있습니다.</p>
        )}
      </DialogContent>
    </Dialog>
  )
}
