import type { StaticImageData } from "next/image";

export function toSrcSet(
  images: readonly Pick<StaticImageData, "src" | "width">[],
) {
  return images.map(({ src, width }) => `${src} ${width}w`).join(", ");
}
