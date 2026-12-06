from pathlib import Path
root=Path(__file__).parent
s=(root/'workshop.template.html').read_text()
for token,file in [('STYLE','workshop.css'),('TEXTURES','textures.js'),('CONSTRUCTION','construction.js'),('ENGINE','engine.js'),('CATALOG','catalog.js'),('COMPOSER','composer.js'),('WORKSHOP','workshop.js')]:
 value=(root/file).read_text()
 if token!='STYLE': value=value.replace('</script','<\\/script')
 s=s.replace('/*'+token+'*/',value)
(root/'index.html').write_text(s)

