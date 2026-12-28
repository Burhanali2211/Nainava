/**
 * Props for an <img>: phones get the small copy made by scripts/prepare-images.mjs,
 * wider screens the original. Both are plain files, so there is no resizing service to fail.
 * The "?v=" fingerprint changes with the picture, so a replaced one shows at once.
 */
import widths from "./photo-widths.json";
import versions from "./photo-versions.json";

export function photo(src: string, sizes = "100vw") {
  const version = (versions as Record<string, string>)[src];
  const v = version ? `?v=${version}` : "";
  const full = (widths as Record<string, number>)[src];
  if (!full) return { src: src + v };
  const small = src.replace("/images/", "/images/small/");
  return { sizes, srcSet: `${small}${v} 640w, ${src}${v} ${full}w`, src: src + v };
}
