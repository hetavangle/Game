from pathlib import Path
import json, struct, io, hashlib, sys
from PIL import Image
if len(sys.argv)<2: raise SystemExit('Usage: python tools/optimize-fighter-textures.py <model.glb> [...]')
names=sys.argv[1:]
cache={}
for name in names:
 p=Path(name)
 glb=p.read_bytes(); key=hashlib.sha256(glb).digest()
 if key not in cache:
  n,t=struct.unpack_from('<II',glb,12); assert t==0x4e4f534a
  g=json.loads(glb[20:20+n])
  if all(x.get('mimeType')=='image/webp' for x in g['images']): continue
  assert len(g['buffers'])==1 and not any('extensions' in v for v in g['bufferViews'])
  assert all('source' in t and 'extensions' not in t for t in g['textures'])
  b=memoryview(glb)[28+n:]
  color_indices={m['pbrMetallicRoughness']['baseColorTexture']['index'] for m in g['materials'] if 'baseColorTexture' in m.get('pbrMetallicRoughness',{})}
  color_images={g['textures'][i]['source'] for i in color_indices}
  replacements={}
  for j,x in enumerate(g['images']):
   v=g['bufferViews'][x['bufferView']]; start=v.get('byteOffset',0)
   with Image.open(io.BytesIO(b[start:start+v['byteLength']])) as im:
    out=io.BytesIO()
    im.save(out,format='WEBP',quality=92 if j in color_images else 95,lossless=j not in color_images,method=5,exact=True)
    replacements[x['bufferView']]=out.getvalue()
    x['mimeType']='image/webp'
  for texture in g['textures']:
   texture['extensions']={'EXT_texture_webp':{'source':texture.pop('source')}}
  for field in ('extensionsUsed','extensionsRequired'):
   g.setdefault(field,[]).append('EXT_texture_webp')
  buf=bytearray()
  for i,v in enumerate(g['bufferViews']):
   assert v.get('buffer',0)==0
   start=v.get('byteOffset',0); chunk=replacements.get(i,b[start:start+v['byteLength']])
   buf.extend(bytes((-len(buf))%4)); v['byteOffset']=len(buf);v['byteLength']=len(chunk);buf.extend(chunk)
  g['buffers'][0]['byteLength']=len(buf)
  buf.extend(bytes((-len(buf))%4))
  j=json.dumps(g,separators=(',',':')).encode()
  j+=b' '*((-len(j))%4)
  cache[key]=struct.pack('<5I',0x46546c67,2,28+len(j)+len(buf),len(j),0x4e4f534a)+j+struct.pack('<2I',len(buf),0x004e4942)+buf
 out=cache[key]
 assert len(out)<len(glb)*.78,(name,len(out),len(glb))
 print(name,len(glb),'->',len(out),flush=True);p.write_bytes(out)
