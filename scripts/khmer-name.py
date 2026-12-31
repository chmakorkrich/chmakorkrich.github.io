# Turns ឆ្មាកក្រិច and 404 into outlines from the Koulen font for the sticker titles,
# and unpacks the font for the share pictures (Koulen is under the SIL Open Font License).
# uv run --no-project --with uharfbuzz --with fonttools --with brotli scripts/khmer-name.py
import io, os, uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
f = TTFont('node_modules/@fontsource/koulen/files/koulen-khmer-400-normal.woff2'); f.flavor = None
os.makedirs('src/assets/fonts', exist_ok=True); f.save('src/assets/fonts/Koulen.ttf')
b = io.BytesIO(); f.save(b)
font = hb.Font(hb.Face(b.getvalue())); gs, order, k = f.getGlyphSet(), f.getGlyphOrder(), 200 / f['head'].unitsPerEm
out = '// Written by scripts/khmer-name.py: sticker titles in outlines\n'
for name, box_name, text in (('NAME', 'BOX', 'ឆ្មាកក្រិច'), ('LOST', 'LOST_BOX', '404')):
    buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties(); hb.shape(font, buf)
    x, pen, box = 0, SVGPathPen(gs, lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')), BoundsPen(gs)
    for i, p in zip(buf.glyph_infos, buf.glyph_positions):
        for q in (pen, box): gs[order[i.codepoint]].draw(TransformPen(q, (k, 0, 0, -k, (x + p.x_offset) * k, -p.y_offset * k)))
        x += p.x_advance
    out += f"export const {box_name} = {[round(v, 1) for v in box.bounds]};\nexport const {name} = '{pen.getCommands()}';\n"
open('src/meow/name.js', 'w', encoding='utf8').write(out)
