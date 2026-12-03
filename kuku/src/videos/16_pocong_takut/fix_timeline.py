"""Fix 16_pocong_takut timeline captions: Whisper tiny misheard words (berubangul,
latihans, malaman, melompak, menakut, bisa, klinti, tetak, umpat, sempu, pehon,
katawan, ter, sandung, -nya, sih), voice itself verified correct by Febri.
Same pattern as 07_kuku / 13_haji fix_timeline.py: proportional assignment maps
SCRIPT words onto Whisper word timings within each shot span. Captions must show
script words, never Whisper mishearings.
Special case: "HAHAHA!" (s05) is a laugh with NO Whisper word — it lives in the
0.92 s gap between "ngakak." (ends 22.5) and "Pocong" (starts 23.42); it is timed
manually to [shot start, first candidate start] and excluded from the proportional map.
Note: story.md shot list s05/s06 visuals were swapped vs script order — here shots
follow the SCRIPT chronologically: s05 = SD "HAHAHA! Pocong kok lucu sih! Lompatnya
kayak kelinci!" (SD nunjuk pocong sambil ketawa), s06 = pocong bingung.
"""
import json, re

BASE = "/home/hatch/workspace/plugins/animated-shorts-kit-v2/animated-shorts-kit/code/src/videos/16_pocong_takut/"
script = open(BASE + "script-satu-paragraf.txt").read().split()
wh = json.load(open(BASE + "words.json"))  # [{w, s, e}]

# 11 shots, in order. Each entry: (shot name, start seconds, [sentences]).
GROUPS = [
    ("s01", 0.0, ["Malam itu, di ujung jalan kampung, ada pocong yang baru bangun."]),
    ("s02", 5.16, ["Dia sudah latihan semalaman: melotot, mengerang, dan melompat paling seram."]),
    ("s03", 11.18, ["Malam ini, dia mau menakuti anak kecil yang pulang main.",
                     '"Aku pocong!" katanya dengan suara serak. "Takut kan?"']),
    ("s04", 19.58, ["Anak itu diam sebentar... lalu ngakak."]),
    ("s05", 22.9, ['"HAHAHA! Pocong kok lucu sih! Lompatnya kayak kelinci!"']),
    ("s06", 27.36, ["Pocong itu bingung. Dia melotot lebih keras, mengerang lebih serak."]),
    ("s07", 32.16, ["Anak itu malah ketawa lebih keras.", '"Ayo main petak umpet!"']),
    ("s08", 36.2, ["Pocong itu sembunyi di balik pohon pisang, ketahuan terus."]),
    ("s09", 40.12, ["Dia capek, minder, dan akhirnya lompat pulang sambil... tersandung akar."]),
    ("s10", 46.12, ["Besoknya, pocong itu tidak berani keluar lagi.",
                     "Soalnya yang serem itu bukan pocongnya."]),
    ("s11", 51.88, ["Tapi ketawanya si anak."]),
]
SHOT_STARTS = [g[1] for g in GROUPS]
SHOT_NAMES = [g[0] for g in GROUPS]
END = 54.204

words_out = []  # [word, start, end]
idx = 0
for gi, (name, start, sents) in enumerate(GROUPS):
    sw = []
    for sent in sents:
        sw += sent.split()
    assert sw == script[idx:idx+len(sw)], f"shot {name} mismatch: {sw} vs {script[idx:idx+len(sw)]}"
    end = SHOT_STARTS[gi+1] if gi+1 < 11 else END
    cand = [w for w in wh if start - 0.15 <= w["s"] <= end + 0.15]
    # Drop trailing candidates that belong to the NEXT shot (07_kuku pattern):
    # a candidate starting at/after the next shot start, or within 0.35s
    # before it whose first 4 letters match the next shot's first word.
    if gi+1 < 11:
        nxt = GROUPS[gi+1][2][0].split()[0].lower().strip(".,?!:;\"'")
        def norm2(s):
            return re.sub(r"[^a-z0-9']", '', s.lower())
        while cand and (cand[-1]["s"] >= end - 0.05 or (cand[-1]["s"] >= end - 0.35 and norm2(cand[-1]["w"])[:4] == nxt[:4])):
            cand.pop()
    print(f"{name}: script {len(sw)} words, whisper {len(cand)} in [{start}-{end}]: {[c['w'] for c in cand]}")
    # Special case: leading "HAHAHA!" laugh has no Whisper word — time it to the
    # gap [shot start, first candidate start], then map the rest proportionally.
    offset = 0
    if sw and sw[0] == '"HAHAHA!':
        first_cand = cand[0]["s"] if cand else end
        words_out.append(['"HAHAHA!', round(start, 3), round(first_cand, 3)])
        offset = 1
    rest = sw[offset:]
    for i, w in enumerate(rest):
        if cand:
            k = min(len(cand)-1, round(i*(len(cand)-1)/max(1, len(rest)-1))) if len(rest) > 1 else 0
            ws = cand[k]["s"]
            k2 = min(len(cand)-1, round((i+1)*(len(cand)-1)/max(1, len(rest)-1))) if i+1 < len(rest) else None
            we = cand[k2]["s"] if k2 is not None else end
        else:
            ws = start + i*(end-start)/len(rest)
            we = start + (i+1)*(end-start)/len(rest)
        if we <= ws:
            we = ws + 0.2
        words_out.append([w, round(ws, 3), round(we, 3)])
    idx += len(sw)
assert idx == len(script), f"consumed {idx} of {len(script)}"
print("total script words:", len(words_out))

# CAPS: same rule as timeline.py — 1-3 words, break after punctuation or pause > 0.25s —
# PLUS two guards (learned from QA ronde 1):
# (a) punctuation may hide behind a closing quote (umpet!" ends with ", not !) — the
#     regex must accept an optional trailing quote, else a cap swallows the next shot's words;
# (b) a cap must NEVER span a shot boundary (a cap starting in s07 may not include s08 words).
def shot_of(t):
    k = 0
    for si, s in enumerate(SHOT_STARTS):
        if t >= s - 0.01:
            k = si
    return k
caps, i = [], 0
while i < len(words_out):
    j = i
    while (j+1 < len(words_out) and j-i < 2
           and not re.search(r'[,.?!;:]["\']?$', words_out[j][0])
           and words_out[j+1][1] - words_out[j][2] <= 0.25
           and shot_of(words_out[j+1][1]) == shot_of(words_out[j][1])):
        j += 1
    caps.append([i, j]); i = j+1
print("caps:", len(caps))

J = lambda o: json.dumps(o, ensure_ascii=False)
shot_start = {n: round(s*30) for n, s in zip(SHOT_NAMES, SHOT_STARTS)}
shot_real = {n: s for n, s in zip(SHOT_NAMES, SHOT_STARTS)}
src = f'''// GENERATED by engine/tools/timeline.py from the real voice, CAPTIONS FIXED by fix_timeline.py:
// Whisper tiny misheard words (berubangul/latihans/malaman/melompak/menakut/bisa/klinti/tetak/umpat/sempu/pehon/katawan/ter/sandung/-nya) — voice verified correct by Febri.
// SCRIPT words mapped proportionally onto Whisper timings per shot (07_kuku pattern).
// "HAHAHA!" (s05) is a laugh with no Whisper word — timed manually to the 22.9-23.42 gap.
export const FPS = 30;
export const OLD_TOTAL = 1627;
export const WORDS: [string, number, number][] = {J(words_out)};
export const CAPS: [number, number][] = {J(caps)};
export const SHOT_START: Record<string, number> = {J(shot_start)};
export const SHOT_REAL: Record<string, number> = {J(shot_real)};
export const WORDS_REAL: [string, number, number][] = {J(words_out)};
export const END_REAL = 54.204;
export const VOICE_END = 54.204;
export const WARP: [number, number][] = [[0, 0], [54.204, 54.204]];
export const warp = (t: number) => t;
'''
open(BASE + "timeline.ts", "w").write(src)
print("wrote timeline.ts")
# sanity: no whisper mishearings left in WORDS
bad = ["berubangul", "latihans", "malaman", "melompak", "menakut", "bisa", "klinti", "tetak", "umpat", "sempu", "pehon", "katawan", "ter", "sandung", "-nya"]
found = [w for w, _, _ in words_out if w.lower().strip(".,") in bad]
print("mishearings remaining in WORDS:", found)
print("spot check s05/s10/s11:", [w for w in words_out if w[0] in ('"HAHAHA!', "Pocong", "kelinci!", "Besoknya,", "pocongnya.", "Tapi", "ketawanya", "anak.")])
print("shot starts (frames):", shot_start)
