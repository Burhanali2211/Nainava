/**
 * Props for an <img>: phones get the small copy made by scripts/make-small-images.py,
 * wider screens the original. Both are plain files, so there is no resizing service to fail.
 */
import widths from "./photo-widths.json";

export function photo(src: string, sizes = "100vw") {
  const full = (widths as Record<string, number>)[src];
  if (!full) return { src };
  const small = src.replace("/images/", "/images/small/");
  return { sizes, srcSet: `${small} 640w, ${src} ${full}w`, src };
}
