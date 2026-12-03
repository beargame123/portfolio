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
  children: React.ReactNode
}

export function ImagePreviewDialog({
  imageUrl,
  altText,
  children,
}: ImagePreviewDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-4xl" aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>{altText}</DialogTitle>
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
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        ) : (
          <div className="overflow-auto">
            {/* 다이어그램(SVG)은 좁은 화면에서도 글자가 읽히게 최소 폭을 두고 가로로 스크롤한다 */}
            <div className={`relative h-[80vh] ${imageUrl.endsWith(".svg") ? "min-w-[840px]" : ""}`}>
              <Image
                src={imageUrl}
                alt={altText}
                layout="fill"
                objectFit="contain"
              />
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
