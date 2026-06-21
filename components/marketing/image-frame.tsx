import Image from "next/image";
import { cn } from "@/lib/utils";
import type { PageImage } from "@/content/site";

type ImageFrameProps = {
  image: PageImage;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

export function ImageFrame({
  image,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw",
  className,
}: ImageFrameProps) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-xl border border-border",
        "motion-safe:animate-[image-reveal_700ms_ease-out_forwards]",
        className,
      )}
      aria-label={image.alt}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={1200}
        height={800}
        priority={priority}
        sizes={sizes}
        className="w-full object-cover"
      />
    </figure>
  );
}
