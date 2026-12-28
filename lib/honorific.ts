/**
 * Names carry the traditional one-letter signs: ﵇ (him), ﵍ (her), ﵈ (them) and ﵌ (the Prophet).
 * Browser tabs and link previews use the device's own fonts, which often lack them,
 * so text that leaves the page is written with the short forms instead.
 */
export const plain = (text: string) =>
  text.replace(/\u00a0?[\uFD47\uFD48\uFD4D]/g, " (ع)").replace(/\u00a0?\uFD4C/g, " (ص)");
