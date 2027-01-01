import { Image, type SanityImageSource } from "next-sanity/image";
import { dataset, projectId } from "@/sanity/env";

type SanityImageProps = {
  image: SanityImageSource;
  /** Leave empty when nearby text already says the same. */
  alt: string;
  /** The width it displays at, such as "(min-width: 1024px) 24rem, 100vw". */
  sizes: string;
  /** Set for the main image at the top of a page. */
  preload?: boolean;
};

/** Fills its parent, which must be positioned. Keeps the crop and hotspot set in the Studio. */
export function SanityImage({ image, alt, sizes, preload }: SanityImageProps) {
  return (
    <Image
      src={image}
      projectId={projectId}
      dataset={dataset}
      alt={alt}
      sizes={sizes}
      preload={preload}
      fill
      className="object-cover"
    />
  );
}
