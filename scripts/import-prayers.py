"""Imports dua and ziyarat texts from duas.org (free to use with credit) into lib/prayers/."""
import html, json, os, re, urllib.request

SOURCES = {
    "kumayl": "dua-kumayl", "tawassul": "dua-tawassul", "nudba": "dua-nudbah", "ahad": "dua-ahad",
    "faraj": "dua-faraj-dua-azumal-bala-imam-mahdi", "kisa": "hadis-e-kisa",
    "ashura": "ziyarat-imam-hussain-ashura", "warith": "ziyarat-imam-hussain-waritha",
    "jamia-kabira": "ziyarat-jamia-kabeera", "aminallah": "ziyarat-ameenallah",
}
ARABIC = re.compile(r"[\u0600-\u06FF]")


def get(url):
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (generic-client)"})
    return urllib.request.urlopen(request, timeout=60).read().decode("utf-8", "replace")


def clean(text):
    text = html.unescape(re.sub(r"<[^>]+>", " ", text or ""))
    # The site writes the full salawat, never the short forms
    text = re.sub(r"\(\s*(?:s\.?a\.?w\.?(?:a\.?|w\.?)?|s|p\.?b\.?u\.?h\.?(?:&h\.?p\.?)?)\.?\s*\)", "(ص)", text, flags=re.I)
    return re.sub(r"\s+", " ", text.replace("\ufdfa", "صَلَّى اللهُ عَلَيْهِ وَآلِهِ")).strip()


def from_lines(data):
    rows = []
    for line in html.unescape(re.sub(r"<br\s*/?>", "\n", data)).split("\n"):
        line = clean(line)
        if not line:
            continue
        if ARABIC.search(line) and not re.search(r"[A-Za-z]{3}", line):
            rows.append([line])
        elif rows and len(rows[-1]) < 3:
            rows[-1].append(line)
    return [(row + ["", ""])[:3] for row in rows]


def save(slug, rows):
    with open(f"lib/prayers/{slug}.json", "w", encoding="utf-8") as out:
        json.dump(rows, out, ensure_ascii=False, separators=(",", ":"))
    print(slug, len(rows))


for slug, page in SOURCES.items():
    rows = []
    for block in json.loads(get(f"https://www.duas.org/data_v2/{page}.json"))["duas"]:
        if block.get("type") not in ("dua", "continue-dua"):
            continue
        for s in block.get("segments") or []:
            if s.get("arabic"):
                rows.append([clean(s["arabic"]), clean(s.get("transliteration")), clean(s.get("translation"))])
        rows += from_lines(block.get("data") or "")
    save(slug, rows)

page = get("https://www.duas.org/mobile/ziyarat-arbaeen.html")
start = page.index('class="Ara"')
end = re.search(r'(?:name|id)="twoa?"', page[start:])
page = page[start - 5 : start + end.start() if end else len(page)]
save("arbaeen", [
    [clean(a), clean(b), clean(c)]
    for a, b, c in re.findall(r'class="Ara">(.*?)</div>\s*<div class="Trl">(.*?)</div>.*?<div class="Tra">(.*?)</div>', page, re.S)
])
