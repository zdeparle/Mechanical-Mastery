import * as T from 'three'
import {dusk} from './dusk'
import {paint,rng} from '../rail/paint'

/** Scenic backing for the miniature night set, including the light stands.
 * Drawn into a texture only on first use. No photographed or generated source. */
export function scenery(){
  const cv=document.createElement('canvas')
  cv.width=2400;cv.height=1350
  const c=cv.getContext('2d')!
  const W=1200,H=675
  c.scale(2,2)
  const {vert,box,disc,glow,poly,line,horiz}=paint(c),r=rng(371)
  dusk(c,W,402)
  box(0,0,W,308,vert(0,308,'#00102632','#17335f06','#fc644009','#04163a10'))
  for(let i=0;i<105;i++){
    const x=r()*W,y=216+r()*53,sz=r()*4+1
    disc(x,y,sz*3,glow(x,y,sz*3,'#ffdfadaf','#ff993735','#ff9e4100'))
    disc(x,y,sz*.47,r()>.74?'#ffd696ce':'#ffd6a8a8')
  }
  // Set windows and a satin black lighting stand.
  const black='#070d16',warm='#4c301e'
  for(const x of [55,332,1053]){
    box(x,0,14,340,horiz(x,14,'#121921',black,'#06090d','#53382d'))
    for(let y=12;y<318;y+=100){
      box(x-3,y,20,12,'#10141a')
      disc(x+9,y+5,2.3,'#2c333a')
    }
  }
  for(const p of [[0,190,332,0],[340,75,581,0],[1050,15,1200,175]]){
    line(p,'#0c131a',13)
    line(p,'#25313b',1.8)
  }
  for(let i=0;i<4100;i++){
    const x=r()*W,y=r()*263
    c.globalAlpha=r()*.22
    line([x,y,x-.4,y+1+r()**4*13],'#e8f8ff',r()*1.3+.25)
  }
  c.globalAlpha=1
  box(0,308,W,16,vert(308,16,'#51413a',black,'#0d1016'))
  const lamp=(x:number,y:number,s:number)=>{
    c.save();c.translate(x,y);c.scale(s,s)
    line([0,32,0,205],black,6);line([3,35,3,205],warm,1.8)
    for(let i=-1;i<=1;i++)line([0,106,65*i,207],black,5)
    line([-48,-3,-37,36,24,35,39,-2],'#1c1717',6)
    box(-11,36,20,13,'#292622',2)
    c.rotate(-.23)
    box(-57,-32,88,61,horiz(-57,88,'#131217','#422619','#211b1c','#76462a'),7,'#bc6937',1.7)
    for(let i=0;i<6;i++)box(-54+i*5,-25,2.6,49,'#0e0f13')
    poly([-29,-26,-45,-56,54,-45,31,-26],'#161619','#583724',1.2)
    poly([-23,24,-37,50,61,38,34,22],'#151419','#663b23',1.2)
    poly([31,-23,53,-36,59,26,33,21],'#391f14')
    box(-23,-26,56,51,vert(-26,51,'#713e25','#ffaf4e','#814928'),5,'#211917',3)
    box(-17,-20,43,38,vert(-20,38,'#ffd88d','#ffeab3','#ffb24c'),2)
    for(let i=0;i<6;i++)line([-17+i*7,-21,-17+i*7,18],'#9f4b2188',.65)
    disc(4,0,160,glow(4,0,160,'#ffbd6ec8','#ff812249','#ff834500'))
    disc(3,-2,54,glow(3,-2,54,'#fff9d4c7','#ffbf645b','#fd743700'))
    c.restore()
  }
  lamp(110,140,.92)
  box(0,0,W,365,horiz(0,W,'#02091326','#0b182a1b','#0d14230e','#08172c42','#0b182c2a'))
  for(let i=0;i<85;i++){
    const x=1050+r()*150,y=180+r()*86
    disc(x,y,r()*3.2+.7,r()>.42?'#ffb477aa':'#fce9bb66')
  }
  // Defocused stage reflection, stretched along the polished bench.
  box(0,322,W,353,vert(322,353,'#101d2b','#172433','#0b131d','#050a12'))
  for(const [cx,width,gain] of [[139,166,.72],[355,66,.36],[788,136,.32],[961,117,.46],[1116,71,.6]]){
    c.save()
    for(let i=0;i<1240;i++){
      const x=cx+width*(r()+r()+r()-1.5)*.55,y=323+r()*355
      const lx=15+r()*69
      c.globalAlpha=gain*1.32*(1-Math.min(1,Math.abs(x-cx)/width))*r()*(1-(y-321)/401)
      box(x-lx*.5,y,lx,.4+r()*2.2,horiz(x-lx*.5,lx,'#f1823700','#f99e4eaf','#f1823700'))
    }
    c.restore()
  }
  for(let i=0;i<46500;i++){
    const x=r()*W,y=321+r()*354
    const bright=Math.exp(-Math.pow((x-108)/57,2))+Math.exp(-Math.pow((x-965)/18,2))+.6*Math.exp(-Math.pow((x-780)/42,2))
    c.globalAlpha=.03+r()**4*(bright*.36+.10)
    box(x,y,r()**6*7+.66,.3+r()*1.32,r()>.60?'#120e11':(bright>.2?'#ffbe83':'#aec3d6'))
  }
  c.globalAlpha=1
  const soft=document.createElement('canvas')
  soft.width=cv.width;soft.height=cv.height
  const blur=soft.getContext('2d')!
  blur.filter='blur(2.45px)'
  blur.drawImage(cv,-8,-8,cv.width+16,cv.height+16)
  blur.filter='none'
  blur.globalAlpha=.8
  blur.drawImage(cv,0,650,2400,700,0,650,2400,700)
  const texture=new T.CanvasTexture(soft)
  texture.colorSpace=T.SRGBColorSpace
  return texture
}
