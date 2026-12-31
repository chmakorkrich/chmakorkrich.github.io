# Turns ឆ្មាកក្រិច into outlines from the Koulen font, for the sticker title.
# uv run --no-project --with uharfbuzz --with fonttools --with brotli scripts/khmer-name.py
import io, uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
f = TTFont('node_modules/@fontsource/koulen/files/koulen-khmer-400-normal.woff2'); f.flavor = None
b = io.BytesIO(); f.save(b)
font = hb.Font(hb.Face(b.getvalue())); buf = hb.Buffer(); buf.add_str('ឆ្មាកក្រិច'); buf.guess_segment_properties(); hb.shape(font, buf)
gs, order, k, x = f.getGlyphSet(), f.getGlyphOrder(), 200 / f['head'].unitsPerEm, 0
pen, box = SVGPathPen(gs, lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')), BoundsPen(gs)
for i, p in zip(buf.glyph_infos, buf.glyph_positions):
    for out in (pen, box): gs[order[i.codepoint]].draw(TransformPen(out, (k, 0, 0, -k, (x + p.x_offset) * k, -p.y_offset * k)))
    x += p.x_advance
open('src/meow/name.js', 'w', encoding='utf8').write(f"// ឆ្មាកក្រិច in outlines, written by scripts/khmer-name.py\nexport const BOX = {[round(v, 1) for v in box.bounds]};\nexport const NAME = '{pen.getCommands()}';\n")
print(len(buf.glyph_infos), 'glyphs', box.bounds)
