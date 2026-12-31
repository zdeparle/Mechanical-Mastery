import { diff, graphite, ink, ivory, limit, mix, norm, paper, rectangle, roundrect, sample, shade, tau, type XY } from './rail-engrave'
import { aRad, around, bearing, guard, origin, spacing, type RoadPen } from './roadster-pen'
import { arm, backbone, cradle, diagonal, front, rear, seatTube, shockFoot, shockTop } from './roadster-profile'
import { tubing } from './roadster-tube'

/** The plated mudguards are concentric with the wheels. The light band
 * widens across the crown and turns dark where the metal curls under. */
function mudguard(b:RoadPen,c:XY,r:number,depth:number,start:number,end:number){
  const a=aRad(start),d=aRad(end)
  const rand=spacing(c[0]+211)
  const q=(t:number,h:number)=>around(c,r-h,mix(a,d,t))
  const line=(k:number,u:number,v:number,w:number,tone=ink)=>b.arc(c,r-k,mix(a,d,u),mix(a,d,v),w,tone)
  const base=guard(c,r,r-depth,start,c===front?end:end-3.6)
  b.fill(base,ivory,1.47)
  b.confine(base,()=>{
    line(depth-1.23,.008,.994,.74)
    line(depth-2.15,.027,.876,.57,graphite)
    line(depth-2.5,.4,.711,.68)
    line(1.94,.172,.955,.46,graphite)
    line(2.76,.273,.56,.42)
    const n=Math.ceil(r*(d-a)/1.61)
    for(let k=0;k<n;k++){
      const u=(k+.5)/n,m=rand()
      const dark=limit(.61*u+.04+.28*Math.sin(u*7.6+4.7))
      const light=limit(.83-.66*u+.31*Math.cos(u*6.91))
      const h=1.1+dark*2.11
      if(rand()<dark+.52)b.tip(q(u,.58),q(u+.001,h+1.27*m),.39+.27*m)
      if(rand()<light+.1)b.mark(q(u,3.93+1.4*rand()),.23+.16*m)
      const length=depth-2.62-4*(.51+.36*m)*dark
      b.tip(q(u-.0018,depth-1.51),q(u+.004,length),.36+m*.38)
      if(rand()<dark+.07)b.mark(q(u+.0014,length-.83*rand()),.27+.07*m)
    }
    line(4.74,.482,.718,.48,graphite)
    line(5.45,.746,.905,.67)
    line(4.05,.055,.25,.86,ivory)
    line(2.89,.795,.99,.55)
    line(6.91,.93,.99,.57)
    // Hem at the exposed end and the short rolled lip at the nose.
    for(const t of [.007,.991]){
      b.edge(q(t,.89),q(t,depth-1.24),.69)
      b.tip(q(t+.005,depth-1.53),q(t+.007,depth*.72),.56)
    }
  })
  if(c===front){
    b.shape('M392.7 234.6 Q388.5 236.4 395 239.6 L400.4 245.2 L404 243.45 Q399.4 241.34 398 231.96 Z',paper,.78)
    b.stroke('M390.9 236.3 Q392.1 239.2 399.4 241.5',.7)
    b.tip([393.5,235.8],[396.2,238.4],.5)
    b.stroke('M573.6 372.6 Q576.4 375.7 582.4 374.8',.91)
  }else{
    // Rear light bracket bears on the fender, with a steel stiffener.
    b.shape('M1024 208 C1049 214 1063 227 1086 253 L1083 255 Q1064 235 1032 225 Z',ink,1.11)
    b.stroke('M1034 213 Q1060 223 1084 252',.91,paper)
    for(let i=0;i<7;i++)b.tip([1052+3*i,227+2.63*i],[1055+3*i,227+2.63*i],.58,paper)
    b.hex([1041,221],2.62)
    b.shape('M1070 254 Q1076.5 260.6 1079 264.5 Q1081.41 268.4 1075.33 267.36 Q1066.1 267.6 1063.5 264.67 L1060.15 260.91 Z',ivory,0)
    b.stroke('M1070 254 Q1076.5 260.6 1079 264.5 Q1081.41 268.4 1075.33 267.36 Q1066.1 267.6 1063.5 264.67 L1060.15 260.91',1.54)
    b.stroke('M1061 260.94 Q1067.4 265.85 1077.5 265.9',.73)
    b.stroke('M1063 258.3 Q1071 262 1075.72 263.78',.64)
    for(let k=0;k<7;k++)b.tip([1066+k*1.24,258+k*.56],[1066.1+k*1.24,260.61+k*.52],.43)
  }
}

function stay(b:RoadPen){
  const mount:XY=[569.6,354]
  b.fill([[562.76,350.88],[571.94,348.38],[574.75,353.36],[572.32,359.66],[563.68,357.16]],ink,.77)
  b.edge([467.52,354],mount,6.11)
  b.edge([467.52,353.6],mount,4.09,paper)
  b.edge([469.42,354.58],[567.8,354.58],.61)
  b.tip([480.27,352.8],[556.55,352.8],.46,graphite)
  for(let i=0;i<36;i++)b.tip([491+i*1.92,355.14],[491.74+i*1.92,354.2],.39)
  b.hex(mount,2.28,.19)
  b.shape('M460 346 L468 347 Q473 348 473 354 Q473 360 468 361 L457 363 Z',paper,1.34)
  b.hex([468.5,354],2.76,-.09)
}

function frame(b:RoadPen){
  // The ridged steel head casting ties the backbone to the down tube.
  b.shape('M548 170 L566 151 L603 195 L654 213 L646 229 L606 235 Q594 231 582 219 L558 203 Z',ink,1.66)
  b.stroke('M564 172 L579 193 Q585 213 604 224 L635 224',1.21,ivory)
  b.stroke('M552 188 L570 200 L581 216',.81,ivory)
  for(let i=0;i<16;i++)b.tip([586+i*1.68,216+.41*i],[584+i*1.71,222+.48*i],.64,paper)
  b.hex([585,213],3.13,.89)
  // Battery and fuse box are behind the drop tube and chain guard.
  b.shape('M776 231 L911 226 L868 290 L843 318 L806 318 L799 308 L790 273 Z',ink,1.34)
  b.stroke('M795 285 L803 298 Q808 305 817 305 L842 305',.92,paper)
  b.stroke('M802 301 L812 310 L838 310',.51,paper)
  b.shape('M801 307 L826 306 L826 327 L807 333 Z',shade,1.3)
  b.stroke('M806 316 L822 316 L822 324 L807 327 Z',.8)
  for(let i=0;i<7;i++)b.tip([807+i*2.33,307.8],[807+i*2.33,314],.7)
  b.hex([816,322],3.4,.89)
  // Paired rails join the seat pan at the top shock eye.
  tubing(b,backbone,10.7)
  tubing(b,'M902 228 C953 227 984 221 1024 208',6.7)
  tubing(b,cradle,10.8,-1)
  tubing(b,seatTube,11.31,1)
  tubing(b,diagonal,10.13,-1)
  b.shape('M883 232 L912 224 L925 227 L924 238 Q920 249 902 245 L897 249 Z',ink,1.42)
  b.stroke('M888 233 L915 227 L921 230',1.03,ivory)
  b.stroke('M907 243 L920 241',.64,ivory)
  b.hex([898.8,233.84],2.91)
  b.hex([983,224],2.35)
  // Weld bosses and the centre stand lug below the cradle.
  b.shape('M665 396 L666 419 L671 422 L688 422 L690 396 Z',ink,1.11)
  b.stroke('M668 415 L668 419 L684 419',.68,paper)
  for(const x of [672,682])b.hex([x,419],2.1,-.09)
  b.hex([786,237],3.71)
  b.hex([629,372],3.46)
  b.hex([801,373],4.48)
}

function swing(b:RoadPen){
  // Axle slot and adjuster clamp the sliding plate to the arm.
  tubing(b,arm,13.35)
  b.stroke('M808 345 Q836 344 876 347 L944 351',.83,paper)
  b.shape('M924 347 L951 343 L976 345 Q982 350 981 358 L971 364 L929 358 Z',shade,1.18)
  b.stroke('M928 349 L953 345 L975 347',.69)
  b.shape('M946 351 L971 349 Q977 350 977 355 L975 358 L945 358 Q940 355 946 351Z',ink,.84)
  b.stroke('M934 356 L936 353 L938 353 L939 357',.64)
  for(let k=0;k<12;k++)b.edge([957+1.5*k,359.11],[957+1.5*k,360.5],.47)
  b.hex(rear,7.34,-.17)
  b.disc([800,348],9.12,ink,1.38)
  b.disc([800,348],8.34,paper,.81)
  b.hex([800,348],4.91,-.54)
  b.shape('M954 350 L952 341 L957 334 L966 333 L971 348 Z',paper,1.15)
}

function damper(b:RoadPen){
  const L=norm(diff(shockFoot,shockTop))
  b.at(shockTop,bearing(shockTop,shockFoot),()=>{
    const O:XY=[0,0],F:XY=[L,0]
    const start=11.51,pitch=9.5,n=8,rad=13.87
    function helix(near:boolean){
      for(let i=0;i<n;i++){
        const axis=start+i*pitch+(near?0:pitch/2)
        const q=sample(29,t=>[axis+t*pitch/2,(near?1:-1)*rad*Math.cos(Math.PI*t)])
        b.line(q,5.67,ink)
        b.line(q,3.51,paper)
        b.line(q.map(([x,y])=>[x+.71,y]),.74)
        b.line(q.slice(0,6),1.48,graphite)
        b.line(q.slice(20),1.24,graphite)
        b.line(q.slice(21,27),.6,paper)
        b.line(q.slice(9,16),1.71,ivory)
        b.line(q.slice(7,10),.59)
        for(let k=0;k<6;k++){
          const [u,v]=q[2+k]
          b.tip([u-1.7,v+.11],[u+1.49,v-.82],.42)
        }
      }
    }
    helix(false)
    b.fill(rectangle(origin,7,-9.55,51,19.1,1.6),ink,1.06)
    for(const [y,w] of [[-6,.67],[1,.82],[4,1.73],[8,.66]])b.edge([11,y],[54,y],w,paper)
    b.fill(rectangle(origin,49,-5.26,L-54,10.52,.5),ivory,1.35)
    b.edge([52,-3.36],[L-7,-3.36],.82)
    b.edge([52,2.15],[L-7,2.15],1.35)
    for(let i=0;i<26;i++)b.tip([54+1.93*i,3.21],[55.11+1.93*i,4.83],.68)
    for(const [x,w,r] of [[5.5,5,14.4],[50,6,10.24],[80.8,6,12.1],[87,4,14.1]]){
      b.fill(roundrect(origin,x,-r,w,2*r,1.34),paper,1)
      b.edge([x+1.51,-r+1],[x+1.51,r-.77],.83)
      for(let i=0;i<8;i++)b.tip([x+.4,r-1.6*i],[x+w-.5,r-1.6*i+.11],.52)
    }
    helix(true)
    for(const p of [O,F]){
      b.disc(p,8.64,ink,.86)
      b.disc(p,7.27,paper,.94)
      b.arc(p,5.8,0,tau,.78)
      b.hex(p,4.1,.49)
    }
  })
}

export function cycle(b:RoadPen){
  mudguard(b,front,133,13,-116,9)
  mudguard(b,rear,145,12,-110,-38.37)
  stay(b)
  frame(b)
  swing(b)
  damper(b)
}
