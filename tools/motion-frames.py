from PIL import Image,ImageSequence
import hashlib,base64
from pathlib import Path
p=Path('/tmp/wuli-motion/original.gif')
assert hashlib.sha1(p.read_bytes()).hexdigest()=='03e660b291c81a122f9b84e07e79d4346805558d'
im=Image.open(p)
frames=[f.convert('RGB') for f in ImageSequence.Iterator(im)]
assert len(frames)==11
w,h=frames[0].size
sprite=Image.new('RGB',(w*11,h))
for i,f in enumerate(frames): sprite.paste(f,(w*i,0))
out=Path('courses/mechanics/kinematics-1-1/assets/motion-frames.webp')
sprite.save(out,quality=88,method=6)
data=out.read_bytes()
Path('/tmp/wuli-motion/motion-frames.webp').write_bytes(data)
b=base64.b64encode(data).decode()
for i in range(0,len(b),3000): print('WULIFRAME64:'+b[i:i+3000])
print('FRAME_SHA256:'+hashlib.sha256(data).hexdigest())
