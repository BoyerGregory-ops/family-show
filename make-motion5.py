"""Generate original silent abstract game-show motion backgrounds (H.264)."""
from PIL import Image,ImageDraw,ImageFilter
import numpy as np, math, random, subprocess, pathlib
W,H,FPS=768,432,24
out=pathlib.Path('motion'); out.mkdir(exist_ok=True)
yy,xx=np.mgrid[0:H,0:W]; X=xx/W; Y=yy/H
rng=random.Random(5500)
stars=[(rng.random(),rng.random(),rng.uniform(.4,2),rng.random()) for _ in range(90)]
confetti=[(rng.random(),rng.uniform(-1,.8),rng.uniform(.13,.5),rng.uniform(1,4),rng.uniform(0,6.28),rng.choice([(250,205,101),(255,241,192),(141,167,255),(98,229,212)])) for _ in range(114)]
def frame(kind,t,d):
    f=t/d; smooth=f*f*(3-2*f)
    g=np.exp(-((X-.5)**2/.10+(Y-.54)**2/.18))
    side=np.exp(-((X-(.17+.08*math.sin(t)))**2/.021+(Y-.35)**2/.4))
    side2=np.exp(-((X-(.83-.08*math.sin(t)))**2/.021+(Y-.35)**2/.4))
    gold=kind=='final'
    rgb=np.zeros((H,W,3),float)
    for i,b in enumerate((5,8,22)):rgb[:,:,i]=b
    rgb+=g[:,:,None]*np.array([17,27,51] if not gold else [32,29,25])
    rgb+=side[:,:,None]*np.array([16,31,71] if not gold else [48,30,10])
    rgb+=side2[:,:,None]*np.array([34,13,65] if not gold else [45,25,11])
    # Dim centre; preserve readable dynamic text above the video.
    rgb*= (1-.24*np.exp(-((X-.5)**2/.045+(Y-.47)**2/.12)))[:,:,None]
    im=Image.fromarray(np.uint8(np.clip(rgb,0,255))).convert('RGB')
    layer=Image.new('RGBA',(W,H)); draw=ImageDraw.Draw(layer)
    cx=W/2; horizon=H*.75
    # Stage floor / receding perspective grid
    draw.polygon([(0,H),(W,H),(W*.64,horizon),(W*.36,horizon)],fill=(11,17,34,170))
    for k in range(-10,11):
        draw.line([(cx+k*65,H),(cx+k*9,horizon)],fill=(70,125,190,38),width=1)
    for k in range(8):
        y=horizon+(H-horizon)*(k/7)**1.85
        draw.line([(0,y),(W,y)],fill=(78,140,200,25+k*3),width=1)
    # Symmetric theatre lighting, moving slowly, no strobe.
    for sign in (-1,1):
        for j in range(3):
            startx=cx+sign*(W*.46-j*W*.083)
            dest=cx+sign*(W*.08+j*W*.09+math.sin(t*1.05+j)*W*.09)
            col=(255,200,102,36) if gold else ((88,170,255,37) if j%2==0 else (169,109,245,30))
            draw.polygon([(startx-5,-8),(startx+5,-8),(dest+80,H*.92),(dest-80,H*.92)],fill=col)
    im=Image.alpha_composite(im.convert('RGBA'),layer.filter(ImageFilter.GaussianBlur(12)))
    layer=Image.new('RGBA',(W,H)); draw=ImageDraw.Draw(layer)
    # Angled metallic stage portals move in depth around the central platform.
    for j in range(5):
        distance=(j/5+.18*smooth)%1
        radius=60+distance*344
        points=[(cx-radius*1.35,H*.50-radius*.59),(cx-radius*.97,H*.50-radius*.86),(cx+radius*.97,H*.50-radius*.86),(cx+radius*1.35,H*.50-radius*.59)]
        c=(239,192,85,int(30+90*distance)) if gold else (99,167,255,int(24+65*distance))
        draw.line(points,fill=c,width=2 if j>1 else 1)
        draw.line([(points[0][0],points[0][1]),(points[0][0],H*.79)],fill=c,width=2)
        draw.line([(points[-1][0],points[-1][1]),(points[-1][0],H*.79)],fill=c,width=2)
    if kind=='intro':
        # A luminous gold split frame travels outward with the reveal.
        for sign in (-1,1):
            o=75+smooth*170
            p=[(cx+sign*o,-30),(cx+sign*(o+100),-30),(cx+sign*(o+5),H+30),(cx+sign*(o-75),H+30)]
            draw.polygon(p,fill=(245,188,89,28))
            draw.line([p[0],p[3]],fill=(255,220,133,190),width=3)
            draw.line([p[1],p[2]],fill=(255,208,108,75),width=1)
    elif kind=='transition':
        for sign in (-1,1):
            for j in range(4):
                o=(j*49+smooth*110)
                p=[(cx+sign*(W*.4+o),0),(cx+sign*(W*.12+o),H*.5),(cx+sign*(W*.4+o),H)]
                draw.line(p,fill=(89,207,255,max(0,140-j*24)),width=2+j)
    else:
        draw.ellipse([cx-145,H*.83-16,cx+145,H*.83+16],outline=(255,211,95,142),width=2)
        for x,y,speed,size,phase,color in confetti:
            px=(x*W+math.sin(t*1.5+phase)*38)%W; py=(y+t*speed)%1.3*H
            if py>H:continue
            angle=t*3+phase; w=size*math.cos(angle); l=size*1.9
            draw.polygon([(px-w,py-l),(px+w,py-l*.65),(px+w+2,py+l),(px-w+2,py+l*.65)],fill=(*color,160))
    for x,y,size,p in stars:
        ox=(x+math.sin(p*8+t*.5)*.009)%1; oy=(y-t*.018)%1
        if .25<ox<.75 and .24<oy<.77:continue
        color=(246,207,129,65+int(50*(.5+.5*math.sin(t*1.9+p*20)))) if gold else (155,194,246,80+int(30*math.sin(t+p*20)))
        draw.ellipse((ox*W-size,oy*H-size,ox*W+size,oy*H+size),fill=color)
    return Image.alpha_composite(im,layer).convert('RGB')
for kind,duration in [('intro',4.5),('transition',3),('final',3.3)]:
    path=out/(kind+'.mp4')
    p=subprocess.Popen(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-preset','veryfast','-crf','25','-pix_fmt','yuv420p','-movflags','+faststart',str(path)],stdin=subprocess.PIPE)
    for i in range(round(duration*FPS)):p.stdin.write(frame(kind,i/FPS,duration).tobytes())
    p.stdin.close()
    if p.wait():raise RuntimeError('ffmpeg')
    print(path,path.stat().st_size,flush=True)
