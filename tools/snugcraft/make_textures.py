from PIL import Image, ImageOps, ImageEnhance, ImageFilter, ImageChops
import base64,io,json,pathlib,sys
root=pathlib.Path(__file__).parent
source=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else root.parents[1]/'assets/materials/snugcraft'
if not source.exists(): source=root.parent
src=Image.open(source/'02-material-swatch-board.webp').convert('RGB')
other=Image.open(source/'03-craft-object-sampler.webp').convert('RGB')
# Crop only material interiors, not whole reference boards. Neutralize colors for tintable cloth.
patches={'felt':(src,(87,135,150,198)), 'crochet':(src,(736,97,800,161)), 'rag':(src,(1129,124,1193,188)), 'quilt':(other,(87,490,151,554)), 'hooked':(src,(460,460,524,524)), 'wood':(src,(910,451,974,515)), 'cardboard':(src,(33,846,97,910)), 'button':(other,(722,740,758,776)), 'cork':(src,(940,855,1004,919))}
out={}
for key,(im,box) in patches.items():
 p=im.crop(box).convert('L').resize((64,64),Image.Resampling.LANCZOS)
 # Remove the large-scale illumination and any recognizable motifs from source crop.
 p=ImageChops.subtract(p,p.filter(ImageFilter.GaussianBlur(4)),scale=1,offset=128)
 p=p.point(lambda n: max(95,min(255,int(211+(n-128)*2.4))))
 tile=Image.new('L',(128,128));tile.paste(p,(0,0));tile.paste(ImageOps.mirror(p),(64,0));tile.paste(ImageOps.flip(p),(0,64));tile.paste(ImageOps.flip(ImageOps.mirror(p)),(64,64))
 b=io.BytesIO();tile.convert('RGB').save(b,'WEBP',quality=83);out[key]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
(root/'textures.js').write_text('/* Tintable photographic swatches derived from the approved Snugcraft reference boards. */\n(function(root){"use strict";root.SnugcraftTextures=Object.freeze('+json.dumps(out,separators=(',',':'))+');})(globalThis);\n')
