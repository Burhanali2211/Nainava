/**
 * Props for an <img> that downloads a copy sized for the screen instead of the original file.
 * The copies are made and cached by Next's image service; the file in public/ stays untouched.
 */
const WIDTHS = [384, 640, 828, 1200, 1920];

export function photo(src: string, sizes = "100vw") {
  // Vector and remote images are served as they are
  if (!src.startsWith("/images/") || src.endsWith(".svg")) return { src };
  const at = (w: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=78`;
  return { sizes, srcSet: WIDTHS.map((w) => `${at(w)} ${w}w`).join(", "), src: at(1200) };
}
