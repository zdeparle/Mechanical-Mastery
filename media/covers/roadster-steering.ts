import { ink, ivory, limit, mix, paper, rectangle, roundrect, sample, shade, tau, type XY } from './rail-engrave'
import { bearing, origin, oval, spacing, type RoadPen } from './roadster-pen'
import { forkLength, forkTop, front, headlampPath, leverLoop, trailingWire } from './roadster-profile'
import { course } from './roadster-tube'

function cable(b:RoadPen,path:string,w=2.67){
  b.stroke(path,w)
  b.line(course(path).ribbon(-.183*w),.21*w,ivory)
}
export function cables(b:RoadPen){
  // Wiring plait under the steering head and the throttle return.
  cable(b,'M518 151 C519 194 541 235 606 247 Q633 248 643 224',2.68)
  cable(b,'M551 163 C547 208 561 219 585 229 Q600 234 615 224',2.92)
  cable(b,'M577 153 C536 164 558 228 599 229 L692 228',2.49)
  cable(b,'M511 169 C525 180 528 193 551 196',2.36)
  b.shape('M545 156 L540 187 L561 205 L576 211 L570 166 Z',ink,1.73)
  b.stroke('M547 172 L544 186 L561 201',.91,paper)
  b.stroke('M569 197 L560 191 L553 186',.81,paper)
  b.hex([555,187],4.3,.26)
}

/** A pair of turned edges on a cylindrical clamp. u is axial and
 * y follows a normal to the fork in this local view. */
function collar(b:RoadPen,x:number,w:number,r:number){
  b.fill(roundrect(origin,x,-r,w,2*r,1.31),ivory,1.2)
  b.edge([x+1.64,-r+.5],[x+1.64,r-.5],.65)
  b.edge([x+w-1.58,-r+.5],[x+w-1.58,r-.5],.59)
  b.fill(rectangle(origin,x+.6,5.87,w-1.2,r-7.21),ink)
  b.edge([x+1,8.4],[x+w-1,8.4],.55,paper)
  for(let j=0;j<7;j++){
    const y=4.66-j*1.32
    b.tip([x+.44,y],[x+w-.8-j*.33,y-.29],.73-.04*j)
  }
  b.tip([x+1.22,-r+2.03],[x+w-1,-r+2.03],.76)
}

function slider(b:RoadPen){
  b.shape('M-10 -3 Q-10 -9 -4 -10 L8 -11.3 L112 -10.9 L119 -9.2 L119 10.3 L26 10.3 L13 11.4 L-4 11.4 Q-10 11.1 -10 5 Z',ivory,1.57)
  b.stroke('M-7 7 L104 7 L111 6.3 L112 9.3 L11 9.66 L-6 9.3 Z',1.34)
  b.stroke('M11 -9.34 L25 -9 L110 -9',.59)
  b.stroke('M13 -7 L52 -7.2 L88 -7.2',.53)
  b.tip([16,2.57],[107,2.52],.78)
  b.edge([18,6.05],[108,6.12],.8)
  b.edge([15,8.29],[108,8.27],.53,paper)
  const rand=spacing(551)
  for(let j=0;j<74;j++){
    const u=12+j*1.38
    b.tip([u,6.14],[u+.56,2.24-rand()*2.91],.51)
    if(rand()<.7)b.mark([u+.52,1.03-rand()*1.93],.3)
    if(rand()<.57)b.mark([u-.2,-1.66-rand()*1.89],.31)
    if(j%2===0)b.mark([u,-8.17],.32)
  }
  b.fill(roundrect(origin,-10,-10.98,21,22.2,5.57),shade,1.16)
  b.disc([0,0],9.27,paper,.9)
  b.arc([0,0],7.82,0,tau,.63)
  b.hex([0,0],6.44,-.41)
  b.arc([0,0],3.02,.67,3.53,.67)
  b.edge([11,-9.3],[11,9.52],.91)
  for(let j=0;j<5;j++)b.tip([12.22+j,-8],[11.2+j,-4.25],.51)
  collar(b,111,10.7,12.74)
  b.fill(rectangle(origin,113.44,-10.92,5.56,6.9,.48),paper,.72)
  for(let j=0;j<3;j++)b.edge([114.28,-9.4+j*2],[117.9,-9.4+j*2],.55)
}

/** The accordion boot overlaps the scraper at one end and the
 * stanchion at the other. Alternate white slices model the folds. */
function gaiter(b:RoadPen){
  b.fill(rectangle(origin,121,-10.3,56,20.6,2.41),ink,1)
  for(let k=0;k<9;k++){
    const x=124.25+5.79*k
    const r=13.16+1.21*Math.sin((k+.5)*tau/18)
    b.fill(roundrect(origin,x-2.18,-r,5.27,2*r,2.53),ink,.91)
    b.line(sample(28,t=>[x+1.32+.82*Math.sin(Math.PI*t),mix(-r+.78,r-.7,t)]),.81,paper)
    b.line(sample(24,t=>[x-1.33-.49*Math.sin(Math.PI*t),mix(-r+1.6,r-1.5,t)]),.43,paper)
    b.tip([x+.16,-r+1.1],[x+.93,-5.74],1.11,ivory)
    b.tip([x+.21,-4.03],[x+.34,2.67],.82,ivory)
    b.tip([x+1.08,8],[x+.57,r-1.44],.6,ivory)
    for(let i=0;i<6;i++)b.tip([x+.1,i*1.4+1.71],[x+.96,i*1.4+2.22],.41,paper)
  }
  collar(b,173.62,5.87,12.63)
}

export function fork(b:RoadPen){
  b.at(front,bearing(front,forkTop),()=>{
    b.fill(rectangle(origin,123,-9.87,forkLength-117,19.74,2.2),ivory,1.67)
    for(const y of [-8,-5.8,2.97,5.1,6.1,8.3])b.edge([179,y],[236,y],.69)
    b.tip([179,4],[229,3.98],1.53)
    for(let i=0;i<23;i++)b.tip([180.2+2.24*i,1.98],[181+2.24*i,7.86],.84)
    b.fill(rectangle(origin,185,-12,11.1,41,3.11),ink,1.29)
    b.edge([186.88,-9.44],[186.88,27],.96,paper)
    b.edge([193.66,11.25],[193.66,25.25],.93,paper)
    b.hex([191,21.8],3.78,-.14)
    collar(b,179.55,8.87,13.94)
    collar(b,225.44,9.39,14.38)
    b.fill(rectangle(origin,235,-12,15.6,24,2.39),paper,1.44)
    b.fill(rectangle(origin,245.68,-9.1,8.5,18.2,3.3),ivory,1.15)
    for(let k=0;k<8;k++)b.tip([246.82,k*1.47-3],[252.2,k*1.47-3],.61)
    slider(b)
    gaiter(b)
  })
}

function lamp(b:RoadPen){
  b.shape(headlampPath,ivory,1.74)
  b.clipped(headlampPath,()=>{
    const rand=spacing(50014)
    b.shape('M494 147 Q524 140 547 150 L543 178 L498 192 Z',ink,0)
    b.stroke('M495 119 Q527 125 536 139',.95)
    b.stroke('M495 123 Q516 125 531 137',1.02)
    b.stroke('M492 172 Q520 168 545 149',.79,paper)
    b.stroke('M493 174 Q513 173 544 154',.74,paper)
    b.stroke('M493 183 Q518 181 546 153',1.35,paper)
    for(let j=0;j<25;j++){
      const x=498.7+1.77*j,edge=limit((x-496)/43),y=124+17*edge**1.46
      const P=(s:number):XY=>[x+.91*Math.sin(s*3.1),y+(58-22*edge)*s]
      b.tip(P(.02),P(.21*rand()),.67)
      b.tip(P(.27+.14*rand()),P(.66),.76)
      b.tip(P(.74),P(.42),.49,ivory)
      b.tip(P(.78),P(.93),.5,ivory)
      for(let i=0;i<9;i++)b.mark([x+rand(),135+1.6*i+2.41*edge],.28+.19*rand())
    }
  })
  b.stroke('M529 152 L539 161 L539 166',2.33)
  // The raised bezel and the front glass are flattened ellipses.
  b.shape('M488 116.9 L498.1 116.8 Q500.6 117 501 123 Q504 150 501 179 Q500.7 187.4 497.4 187.4 L488 187.4 L484 183.2 L484 122 Z',ivory,1.44)
  b.stroke('M498.5 119 Q502 147 498.5 185.9',.9)
  b.stroke('M495.5 117 Q500 139 495.5 187',.68)
  for(let i=0;i<6;i++){
    const x=487.69+1.67*i
    b.tip([x,118.83],[x+1.02,126.31-i*.69],.67)
    b.tip([x+.34,144+i%3],[x-.71,183.34],.97)
  }
  b.edge([487.8,174.5],[499.84,174.51],.67,paper)
  b.edge([488.2,176.29],[499.3,176.31],.67,paper)
  b.fill(oval([484.55,152.1],8.56,33.71),ivory,1.52)
  b.fill(oval([484.12,152.1],6.36,30.55),paper,.78)
  for(let k=0;k<6;k++){
    const x=479.86+k*1.83,h=27.44*Math.sqrt(1-((x-484.55)/6.38)**2)
    b.tip([x,152-h],[x-.62,154+8*Math.cos(k*.5)],.76)
    b.tip([x-.54,160+4*Math.cos(k*.5)],[x+.16,152+h],.49)
    b.mark([x-.49,156+3*Math.cos(k*.65)],.36)
  }
  // Triangulated headlamp ear on the near fork.
  b.shape('M514.15 144.56 L550.8 144.7 L555.2 150.4 L549.09 151.4 L545.9 173.5 L538.7 170.3 L516.6 155.1 Q510 151.8 514.15 144.56Z',ink,1.5)
  b.stroke('M518.74 146.48 L549.2 146.48',1.09,paper)
  b.stroke('M518.76 154.34 L544.33 170.68',.9,paper)
  b.shape('M525 149.2 L542.1 149.2 L536.4 161.8 Z',paper,.71)
  for(let i=0;i<5;i++)b.tip([525.6+i*2.9,149.31],[526.11+i*2.7,151.05+.7*i],.72)
  b.hex([516.53,149.63],4.1,.06)
}

function meter(b:RoadPen){
  b.at([567,125.2],.4,()=>{
    b.fill(roundrect(origin,-20.7,-12.5,39.4,28,5.65),paper,1.44)
    b.fill(roundrect(origin,-10.58,-17,21.13,18,2.38),ink,1.71)
    b.fill(roundrect(origin,-11.29,-21.36,23.04,8.3,2.83),ivory,1.62)
    b.edge([-10.33,-16.61],[10.33,-16.61],.73)
    b.edge([-8.22,-19.41],[-1.74,-19.41],.54)
    for(let i=0;i<8;i++)b.tip([-7.4+i*2.09,-15.66],[-7.52+i*2.09,-13.26],.51)
    b.edge([-8.17,-12.4],[-8.17,-1.29],.64,paper)
    for(let j=0;j<6;j++)b.tip([-6.34+j*1.47,-12.51],[-6.15+j*1.47,-2.33],.63,paper)
    b.fill(rectangle(origin,-18.6,-7.1,10.35,16.8,1.9),ivory,1.2)
    b.fill(rectangle(origin,9.2,-8.44,8.5,17.2,1.6),ivory,1.2)
    b.hex([-13.67,-2.16],2.25)
    b.hex([13.49,-2.16],2.25)
    b.fill(roundrect(origin,-15.42,0,29.3,10,1.58),paper,1.21)
    b.fill(rectangle(origin,-6,.83,11.72,8.35,.63),ink,.89)
    for(let i=0;i<5;i++)b.tip([-5.02+i*1.71,1.73],[-4.52+i*1.71,8.29],.72,paper)
    b.fill(roundrect(origin,-21.14,7.28,49.4,9.21,3.53),shade,1.16)
    b.edge([-19.6,13.9],[26.91,13.9],.74)
    for(let j=0;j<12;j++)b.tip([5.1+j*1.72,8.42],[5.55+j*1.72,13.09],.58)
    b.hex([-15.8,11.2],2.26)
    b.hex([23.7,11.2],2.26,.32)
  })
}

function handle(b:RoadPen){
  // Cable ferrule, brake lever blade and ball end.
  b.shape('M565 144 Q552 140 550 147 C564 165 560.1 175.61 553.7 187 Q551.66 190.7 555 192 Q558.9 193 560.3 187 C568.4 166 564.8 161.87 560.5 151.82 L572.2 151.4 Z',ivory,1.59)
  b.stroke('M553.6 147.9 C561.2 160.8 566.2 171.6 555.3 188.8',.65)
  b.hex([557.7,147.93],2.03)
  b.disc([555.17,190.09],3.26,paper,.92)
  b.shape('M561.1 147 Q566.6 133 577.4 135 Q591.3 139 596.6 144.5 L592.2 151.6 L576.3 145.7 L572 155.2 Z',ink,1.47)
  b.stroke('M565.63 146 L572.63 138.22 L590.11 142.34',.89,paper)
  b.hex([587.42,145.13],2.14)
  b.at([573.3,151.96],.757,()=>{
    b.fill(roundrect(origin,-4.47,-10.61,15.94,21.1,3.22),ink,1.81)
    b.fill(roundrect(origin,-3.51,-9.89,9.61,19.78,3.19),ivory,1.06)
    for(let i=0;i<6;i++)b.tip([-2.31,7.58-i*2.41],[5.62,7.58-i*2.41],.53)
    b.edge([.8,-8.34],[.51,8.55],.91)
    b.fill(roundrect(origin,6.47,-8.12,42.3,16.24,3.39),ink,1.3)
    for(let k=0;k<13;k++){
      const x=7.43+k*3.03
      const edge=(h:number)=>sample(20,t=>[x+h-1.22*Math.sin(Math.PI*t),mix(-7.97,7.98,t)])
      b.line(edge(0),.63,paper)
      b.line(edge(.91).slice(1,12),.71,paper)
      b.line(edge(1.82).slice(2,8),.48,paper)
      b.tip([x-.12,3.73],[x+.67,5.26],.48,paper)
    }
    b.fill(oval([47.24,0],6.13,8.18),shade,1.14)
    b.fill(oval([48.25,0],4.58,6.85),ink,.79)
    b.fill(oval([48.57,0],2.84,4.96),ink,.58,ivory)
    b.tip([47.32,-3.26],[46.9,.26],.76,paper)
  })
}

export function head(b:RoadPen){
  cable(b,leverLoop,4.07)
  b.stroke('M582 129 Q606 126 625 117',.79,paper)
  b.disc([628.1,117.43],3.8,paper,1.52)
  lamp(b)
  cable(b,'M519 170 Q532 128 545 114 Q549 111 553 116',2.74)
  meter(b)
  cable(b,trailingWire,2.93)
  b.shape('M481.89 329.81 L484.5 317.41 L489.31 318.6 L486.21 330.67 Z',paper,1.07)
  b.stroke('M484 320 L488 321 M483.3 323 L487.4 324 M482.69 326 L486.81 327',.71)
  b.hex([484.5,335.25],2.25)
  handle(b)
}
