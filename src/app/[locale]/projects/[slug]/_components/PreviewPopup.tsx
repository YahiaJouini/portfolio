import ImageLoader from "@/components/global/ImageLoader"
import {
   Dialog,
   DialogClose,
   DialogContent,
   DialogDescription,
   DialogHeader,
   DialogTitle,
   DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { Project } from "@/payload-types"
import { ViewportSize } from "@/types"
import { XIcon } from "lucide-react"

export default function PreviewPopup({
   media,
   viewportSize,
}: {
   media: Project["images"][number]
   viewportSize: ViewportSize
}) {
   const { image, title, description } = media
   if (typeof image === "number" || !image.url) {
      return null
   }

   const isVideo = image.mimeType?.startsWith("video/")
   const isMobile = viewportSize.width < 768

   const mediaWidth = image.width || (isVideo ? 1920 : 0)
   const mediaHeight = image.height || (isVideo ? 1080 : 0)
   const isPortrait =
      mediaWidth > 0 && mediaHeight > 0 && mediaHeight > mediaWidth

   const getDesktopWidth = () => {
      if (!mediaWidth || !mediaHeight || viewportSize.width === 0) {
         return {}
      }

      const aspectRatio = mediaWidth / mediaHeight
      const maxWidth = Math.min(viewportSize.width * 0.7, 1200)
      const maxHeight = Math.min(viewportSize.height * 0.65, 800)

      // height is left out so the popup hugs the caption and the media
      return { width: Math.min(mediaWidth, maxWidth, maxHeight * aspectRatio) }
   }

   const popup = (
      <DialogContent
         style={isMobile ? undefined : getDesktopWidth()}
         showCloseButton={false}
         className={cn(
            "flex max-h-[85vh] flex-col gap-2 border-none p-3",
            isMobile ? "w-[95vw] max-w-none" : "w-full sm:max-w-none",
            !title && "p-0",
         )}
      >
         <div
            className={cn(
               "flex flex-shrink-0 items-start gap-2",
               !title && "absolute end-2 top-2 z-10",
            )}
         >
            <DialogHeader
               className={cn(
                  "min-w-0 flex-1 gap-1 text-start sm:text-start",
                  !title && "sr-only",
               )}
            >
               <DialogTitle className="[unicode-bidi:plaintext]">
                  {title || image.alt}
               </DialogTitle>
               {description && (
                  <DialogDescription className="[unicode-bidi:plaintext]">
                     {description}
                  </DialogDescription>
               )}
            </DialogHeader>
            <DialogClose
               aria-label="Close preview"
               className="bg-button hover:bg-hover border-border-default text-text-primary center size-8 flex-shrink-0 rounded-md border transition-colors"
            >
               <XIcon className="size-4" />
            </DialogClose>
         </div>
         <div
            className="relative min-h-0 w-full overflow-hidden rounded-lg"
            style={{
               aspectRatio:
                  mediaWidth && mediaHeight
                     ? `${mediaWidth}/${mediaHeight}`
                     : "16/9",
            }}
         >
            {isVideo ? (
               <video
                  src={image.url}
                  controls
                  playsInline
                  className="h-full w-full object-contain"
               />
            ) : (
               <ImageLoader
                  src={image.url}
                  alt={image.alt}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 95vw, 70vw"
               />
            )}
         </div>
      </DialogContent>
   )

   if (isVideo) {
      return (
         <Dialog>
            <DialogTrigger className="bg-tertiary relative aspect-video w-full overflow-hidden rounded-lg">
               <video
                  src={image.url}
                  muted
                  playsInline
                  preload="metadata"
                  className={cn(
                     "h-full w-full",
                     isPortrait ? "object-contain" : "object-cover",
                  )}
               />
               <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-lg">
                     <svg
                        className="ml-1 h-5 w-5 text-black"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                     >
                        <path d="M8 5v14l11-7z" />
                     </svg>
                  </div>
               </div>
            </DialogTrigger>
            {popup}
         </Dialog>
      )
   }

   return (
      <Dialog>
         <DialogTrigger className="bg-tertiary relative aspect-video w-full overflow-hidden rounded-lg">
            <ImageLoader
               src={image.url}
               alt={image.alt}
               fill
               className={isPortrait ? "object-contain" : "object-cover"}
               sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
         </DialogTrigger>
         {popup}
      </Dialog>
   )
}
