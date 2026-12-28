import { PERSONALITIES, RECITATIONS, RECITATION_TYPES, Recitation } from "./recitations-data";

/**
 * Fold spelling differences so a search still matches: vowel marks and honorifics
 * are ignored, look-alike Urdu/Kashmiri/Arabic letters are treated as one, and
 * common Roman variants (Hussain/Husain, Maula/Mola, Shaheed/Shahid) agree.
 */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .toLowerCase()
    // vowel marks, honorific signs, tatweel
    .replace(/[\u0300-\u036f\u0610-\u061a\u0640\u064b-\u065f\u0670\u06d6-\u06ed\ufdfa\ufdfb\ufd40-\ufd4f]/g, "")
    .replace(/[\u0622\u0623\u0625\u0671\u0672\u0673]/g, "\u0627") // alef forms
    .replace(/[\u064a\u0649\u0620\u06cd\u06ce\u06d0\u06d2\u06d3\u0626]/g, "\u06cc") // ye forms
    .replace(/\u0643/g, "\u06a9") // kaf
    .replace(/[\u0647\u06be\u06c0\u06c1\u06c2\u06c3\u0629]/g, "\u06c1") // he forms
    .replace(/[\u0624\u06c4\u06c6\u06c7]/g, "\u0648") // waw forms
    .replace(/\u06ba/g, "\u0646") // noon ghunna
    .replace(/au|ou|aw/g, "o")
    .replace(/ei/g, "ai") // Hussein = Hussain
    .replace(/ee/g, "i")
    .replace(/oo/g, "u")
    .replace(/q/g, "k")
    .replace(/([a-z])\1/g, "$1") // doubled Roman letters
    .replace(/[^a-z0-9\u0621-\u06d3]+/g, " ")
    .trim();
}

export const personalityOf = (r: Recitation) => PERSONALITIES.find((p) => p.code === r.person)!;

let index: Map<string, string> | undefined;

/** Built on the first search, so opening a list does no work for it. */
const buildIndex = () => new Map(
  RECITATIONS.map((r) => {
    const p = personalityOf(r);
    const text = normalize(
      [r.name, r.urdu, p.name, p.urdu, ...PERSONALITIES.filter((x) => r.also.includes(x.code)).flatMap((x) => [x.name, x.urdu]), RECITATION_TYPES[r.type].label, RECITATION_TYPES[r.type].urdu, r.language, r.year].join(" ")
    );
    // second copy without spaces, so "yaali" finds "Ya Ali"
    // joining words can create a new double letter ("ya ali" -> "yaali"), so fold again
    return [r.id, `${text} ${text.replace(/ /g, "").replace(/([a-z])\1/g, "$1")}`];
  })
);

/** True when every word of the query appears in the recitation's name or details. */
export function matches(r: Recitation, query: string): boolean {
  const text = (index ??= buildIndex()).get(r.id)!;
  return normalize(query)
    .split(" ")
    .every((word) => text.includes(word));
}
