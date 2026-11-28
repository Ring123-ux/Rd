"""Development-only font subset. Requires fonttools[woff]; not a server dependency."""
from pathlib import Path
import re
import shutil
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
FONTS = ROOT / "assets" / "fonts"
FILES = ("atelier.html", "atelier.js", "atelier-preview.js", "studio-ui.js")


def build():
    text = "".join((ROOT / name).read_text(encoding="utf-8") for name in FILES)
    characters = set(chr(point) for point in range(32, 127))
    characters.update(re.findall(r"[\u2000-\u303f\u3400-\u9fff\uff00-\uffef]", text))
    options = subset.Options()
    options.flavor = "woff2"
    options.hinting = False
    font = TTFont(FONTS / "round.ttf")
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(text="".join(sorted(characters)))
    subsetter.subset(font)
    # The source uses reserved names; give the modified subset its own name.
    names = {1: "Doll Atelier UI", 2: "Regular", 3: "DollAtelierUI-Subset-20261128",
             4: "Doll Atelier UI", 6: "DollAtelierUI", 16: "Doll Atelier UI", 17: "Regular",
             18: "Doll Atelier UI", 21: "Doll Atelier UI", 22: "Regular"}
    for record in font["name"].names:
        if record.nameID in names:
            record.string = names[record.nameID].encode(record.getEncoding(), errors="replace")
    font.flavor = "woff2"
    output = FONTS / "atelier-ui.woff2"
    font.save(output)
    shutil.copyfile(FONTS / "round-LICENSE.txt", FONTS / "atelier-ui-LICENSE.txt")
    print(f"{len(characters)} UI characters; {output.stat().st_size:,} bytes")


if __name__ == "__main__":
    build()
