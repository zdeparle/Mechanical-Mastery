import { graphite, ink, ivory, limit, mix, paper, rectangle, roundrect, sample, shade, tau, type XY } from './rail-engrave'
import { around, origin, spacing, type RoadPen } from './roadster-pen'
import { barrelPath, casePath, crankPath } from './roadster-profile'
import { course, tubing } from './roadster-tube'

/** A cast cap and its gasket sit above each rocker. The bright cuts
 * follow meridians on the dome and narrow as they turn out of sight. */
function rocker(b:RoadPen,c:XY){
  const rnd=spacing(c[0])
  b.at(c,0,()=>{
    b.shape('M-20 1 L-20 -6 Q-19 -18 0 -18.1 Q17.4 -18 19.7 -6 L19.7 .3 Z',ink,1.34)
    b.shape('M-18.1 -.7 L-18.1 -6.3 C-17.7 -13.34 -12.36 -17 0 -17 C13.24 -17 17.04 -13.61 17.4 -6.3 L17.4 -.7 Z',ivory,1.16)
    b.stroke('M-16.45 -2.7 L-16.32 -7 Q-14.42 -17.12 -.69 -15.55',.69)
    b.stroke('M15.91 -1.4 Q17.4 -16.26 4.79 -15.6',1.04)
    for(let k=0;k<15;k++){
      const x=-14.77+2.14*k
      const h=limit(Math.abs(x/15))
      const top=mix(-8.11+2.42*rnd(),-12.8,Math.max(0,(h-.53)*1.22))
      const stroke=sample(9,t=>[x*(1-.14*t*t),mix(-.93,top,t)])
      b.line(stroke,.48+.41*h)
      b.mark([x*.83,top+.38-rnd()*2.16],.29)
      b.mark([x+.83,-2.03-rnd()*4.46],.27+.12*h)
      if(k%2===1)b.mark([x-.63,-10.4+rnd()*2.55],.33)
    }
    b.edge([-14.1,-2.8],[13.9,-2.8],.59)
    b.edge([-15.6,-4.1],[-3.88,-4.1],.49)
    b.fill(roundrect(origin,-21.33,-1.78,42.66,4.74,1.89),paper,1.16)
    b.edge([-19.6,.38],[20.26,.38],.83)
    for(let k=0;k<9;k++)b.tip([6.4+k*1.56,-1.44],[6.6+k*1.56,1.41],.69)
  })
}

function fins(b:RoadPen){
  const rnd=spacing(63911)
  b.shape(barrelPath,ink,1.54)
  // Dark galleries between the head fins. The lower stack steps in on
  // the cylindrical bore. The last cut is the lip above the crankcase.
  const outline=[
    [626.82,720.2,249.32,2.67],[626,720.55,253.64,2.51],
    [626.55,720.45,257.56,2.61],[627.27,719.7,261.73,2.38],
    [628.31,719.7,265.72,2.22],[628.05,719.3,270.04,2.5],
    [630.44,718.1,274.27,2.41],[634.57,715.21,278.49,2.28],
    [638.39,712.36,282.55,2.16],[641.29,710.56,286.41,2.33],
    [643.92,708.45,290.12,2.19],[646.01,706.11,293.78,2.18],
    [648.68,703.44,297.69,2.16],[650.34,701.9,301.32,2.24],
    [651.92,700.37,304.68,2.46],
  ]
  outline.forEach(([l,r,y,h],i)=>{
    const bow=i<8?.27:1.59
    const yDrop=(t:number)=>Math.sin(t*Math.PI)*bow+.38*(1-t)
    const row=(dy:number,a=0,z=1)=>sample(45,u=>{
      const t=mix(a,z,u)
      return [mix(l,r,t),y+dy+yDrop(t)]
    })
    b.line(row(.16),h+1.69,ink)
    b.line(row(-.91,.008,.99),h*.42,paper)
    b.line(row(-.49,.038,.927),.41,ivory)
    b.line(row(.89,.06,.35),.41,graphite)
    b.line(row(-1.21,.44,.996),.38)
    const n=i<8?4:9
    for(let k=0;k<n;k++){
      const x=l+1.12+k*1.54
      b.tip([x,y+.13],[x+.26,y-1.57],.59)
      if(k>2)b.tip([r-1.61-k*1.39,y+.1],[r-.86-k*1.39,y-1.37],.41)
    }
    for(let k=0;k<11;k++){
      const t=.1+rnd()*.81
      if(rnd()>.29)b.mark([mix(l,r,t),y-.61+yDrop(t)],.23+.16*rnd())
    }
  })
  b.stroke('M672 249 L672 257.1 L677 257.1 L677 249',1.58)
  b.stroke('M673 248.3 L673.1 255.26',.87,ivory)
  b.stroke('M676.31 249 L676.41 256.3',.71,ivory)
  b.stroke('M631 245.6 Q630 228 649 227.15 M678.2 241 Q681.5 225.31 699.34 226.81',.81)
  b.stroke('M675.25 229 L675.14 244.17',.79,paper)
}

function skirt(b:RoadPen){
  b.shape('M649.13 303.67 L702.65 304.8 L706 322.89 L688 336 L648 331 Z',ink,1.23)
  b.shape('M652.3 306 L699.13 306.7 L701.84 321 L650 332 Z',ivory,1.03)
  b.stroke('M656.56 307 L655.1 326.11 M658.34 307 L657.11 326.31 M697.83 306.81 L699.03 322',.84)
  b.stroke('M657 310 Q670 314 698.11 309.7',.73)
  b.stroke('M657.41 312 Q681 316.96 698.11 311.42',.5)
  for(let k=0;k<29;k++){
    const x=653.83+k*1.59
    b.tip([x,305.93],[x-.16,312.23+.91*(k%3)],.46+.17*Math.sin(k*.37))
    b.tip([x,322.42],[x+.17,316.22+3.2*Math.sin(k*.26)],.53)
    b.mark([x-.34,314.21],.31)
  }
  b.fill(roundrect(origin,650.68,303.12,51.26,4.97,2.19),shade,.88)
  b.edge([652.45,305.27],[700.63,305.27],.71)
  for(let k=0;k<22;k++)b.tip([653+k*2.1,304],[653+k*2.1,307.2],.53)
}

function intake(b:RoadPen){
  // Slide cap, idle adjuster and the float bowl share the inlet centre.
  tubing(b,'M733 243 Q733 229 720 221',2.28)
  tubing(b,'M745 266 L756 263 Q769 262 782 272',12.08)
  tubing(b,'M749 272 Q746 288 753 303 L752.61 315',1.82)
  b.shape('M724 248 L724 238 L731 234 L740 235 L744 239 L744 247 L750 249 L750 276 Q750 283 742 284 L731 284 Q726 282 726 278 L726 274 L719 270 L719 250 Z',ink,1.47)
  b.fill(roundrect(origin,724.35,237,18.8,6.21,2.25),shade,.93)
  b.fill(rectangle(origin,728.65,233.57,9.78,4.65,1.15),paper,1.07)
  b.fill(rectangle(origin,727.4,242.73,12.94,10.27,1.03),ivory,.99)
  for(let i=0;i<7;i++){
    b.tip([727.4+i*2.1,238.01],[727.4+i*2.1,242.46],.82)
    b.tip([728+i*1.63,243],[728+i*1.63,249.7],.62)
  }
  b.fill(rectangle(origin,718,250.57,51.31,19.74,1.94),ink,1.15)
  b.fill(rectangle(origin,718,252.46,51.31,7.03,1.24),paper,.78)
  for(const [x,w,r] of [[719,4.81,13.35],[726,6.8,14.84],[735,10.06,14.22],[747.12,4.33,14.64],[754.3,8.28,12.91]]){
    const y=260.42
    b.fill(roundrect(origin,x,y-r,w,2*r,1.89),ivory,1.25)
    b.edge([x+1.61,y-r+.79],[x+1.61,y+r-.73],.68)
    b.fill(rectangle(origin,x+.46,y-1.4,w-1.04,5.97),ink)
    b.edge([x+.22,y+3.1],[x+w-.61,y+3.1],.46,paper)
    for(let j=0;j<5;j++)b.tip([x+.22,y+5.13+j*1.46],[x+w-.96,y+5.13+j*1.46],.47+.07*j)
    b.tip([x+.46,y-r+2.16],[x+w-.84,y-r+2.16],.69)
  }
  b.shape('M728 271.4 L745.87 271.4 L745.87 278.1 Q745.61 282 741.32 282.3 L732.7 282.3 Q728.11 282.3 728 278.1 Z',paper,1.12)
  b.stroke('M728.4 274.41 L745.23 274.41 M729.18 279 L745 279',.86)
  for(let k=0;k<6;k++)b.tip([734.5+1.62*k,275.2],[734.71+1.62*k,281.23],.48)
  b.hex([736.83,282],2.34)
  b.hex([741,256.22],2.81,.33)
  b.hex([759.15,264.07],1.93)
  b.at([753.16,302.41],-.25,()=>{
    b.fill(rectangle(origin,-2.17,-3.4,4.34,6.8,.81),paper,.87)
    for(const y of [-1.78,.23,2.09])b.edge([-1.86,y],[1.83,y],.61)
  })
  b.shape('M728 292 Q734 287 741 292 L747 311 L733 316 Z',ink,1.28)
  b.stroke('M729.71 293.34 L734.36 309 M740.2 295.11 L743.4 305.32',.83,paper)
  b.stroke('M735.11 294.44 Q729.4 292.74 728.16 287.27 L726.2 274',2.43)
  b.stroke('M734 293.87 Q729.7 292.4 728.67 287.31 L726.64 274',.72,paper)
  b.hex([735,294.76],3.06)
}

function casting(b:RoadPen){
  // Bright sand-cast flange surrounds the polished primary cover.
  b.shape(casePath,shade,2.18)
  const q=course(casePath.slice(0,-1))
  b.line(q.ribbon(1.9),.71)
  b.line(q.ribbon(2.87,.08,.66),.59)
  const rnd=spacing(485993)
  b.clipped(casePath,()=>{
    for(let j=0;j<271;j++){
      const t=j/271
      b.tip(q.point(t,3.15),q.point(t+.0023,6.1+7*rnd()),.47+.31*rnd())
      b.mark(q.point(t,7+5*rnd()),.21+.19*rnd())
    }
    b.shape('M626 354 Q631 343 641 340 L669 330 L682 394 L663 398 Q630 397 626 354Z',ink,0)
    b.stroke('M631 354 Q634 345 641 344 Q657 338 659 334',.9,ivory)
    b.stroke('M633 353 Q640 347 643 347 Q634 381 658 391',1.08,paper)
    for(let i=0;i<15;i++)b.tip([634+i*.35,357+i*2.06],[642+i*.46,355+i*2.09],.59,paper)
    b.stroke('M645.36 325.92 Q676 310.32 731 311.8',.87)
    b.stroke('M653 394.1 L692 395.2 L755 381.4',.91)
    b.stroke('M653 392.2 L693 393.2',.76)
  })
  b.shape('M632 326 L642 318 L651.72 322.41 L652.51 331.24 L643.7 340.61 L634 338.43 Z',ivory,1.15)
  b.stroke('M633 329.41 Q637 321.14 644.27 321.63 L649 325',.74)
  b.hex([638.97,328.52],3.91,-.4)
  b.fill(roundrect(origin,629.4,357.65,14.17,11.04,3.16),shade,1.42)
  b.hex([636,363.51],3.54,-.7)
  b.hex([656.26,389.21],3.27)
  b.hex([691.33,392.97],2.88)
  const p:XY=[784.81,333.24]
  b.hex(p,3.2)
}

function primary(b:RoadPen){
  const rnd=spacing(1821)
  const q=course(crankPath.slice(0,-1))
  b.shape(crankPath,ivory,2.76)
  b.line(q.ribbon(-2.01),.71,paper)
  b.line(q.ribbon(1.57),.67)
  b.line(q.ribbon(3.46,.06,.43),.51)
  b.line(q.ribbon(3.7,.44,.98),1.01)
  b.clipped(crankPath,()=>{
    // Stipple swells on the lower half, bending with the drawn metal.
    for(let j=0;j<54;j++){
      const t=j/53
      for(let i=0;i<72;i++){
        const s=i/71,x=649.61+i*1.86+.93*(j%2)+.42*rnd()
        const y=327.91+1.57*j-27*s+5.22*Math.sin(t*Math.PI)-3.21*Math.cos(4.69*s)+.4*rnd()
        const depth=limit(t+.1*Math.sqrt(s))
        const value=limit(.04+.84*depth*depth+.47*s-.11*Math.sin(5.5*s))
        if(rnd()>value+.27)continue
        const r=.23+.45*value+.08*rnd()
        if(value<.68)b.mark([x,y],r)
        else b.tip([x-.22,y+.37],[x+.54,y-.64],r*1.36)
      }
    }
    for(let i=0;i<201;i++){
      const t=i/201
      const density=limit(.48+.47*Math.sin(t*tau-1.84))
      if(rnd()<=density+.15)b.tip(q.point(t,1.68),q.point(t+.0012,3.42+2*rnd()),.39+.36*density)
      if(t>.37)b.mark(q.point(t,5.36+1.18*rnd()),.24+.12*density)
    }
    b.stroke('M653.78 353.4 C658.6 330.41 696.47 325.14 731.46 321.31',1.64,ivory)
    b.stroke('M653.58 361.37 Q652 350.4 661.1 342.67',.53)
    b.stroke('M661.47 375 Q674 386.9 694.21 383.22',.53)
  })
  for(const t of [.052,.154,.293,.38,.486,.692,.827,.937]){
    const p=q.point(t,1.44)
    b.disc(p,3.91,ivory,.74)
    b.hex(p,2.27,t*tau)
  }
  const plug:XY=[667.48,359.24]
  b.disc(plug,4.78,paper,.88)
  b.arc(plug,3.61,0,tau,.54)
  b.hex(plug,2.11,-.42)
  b.edge([666.06,359.81],[669.07,358.57],.57)
}

/** Footrest, control spindle and the short link between the lever and
 * its clevis. The toe-piece is seen end-on at the rear of the link. */
function controls(b:RoadPen){
  const joint:XY=[729.32,379.03],toe:XY=[789.36,382.61],foot:XY=[764.86,374.98]
  b.shape('M747 379 L755 368 Q766 359 772 370 L774 384 L756 391 L748 390 Z',ink,1.43)
  b.stroke('M749 381 Q759.6 364 766.11 367.8',1.34,paper)
  b.disc(foot,8.86,shade,1.27)
  b.arc(foot,6.84,0,tau,.84)
  b.disc(foot,5.91,ink,.66)
  for(let i=0;i<8;i++){
    const t=.16+i*tau/8
    b.tip(around(foot,4.73,t),around(foot,2.16,t+.16),.78,paper)
  }
  b.hex(foot,1.98)
  b.shape('M713 383 Q714 374 725 373 L736 373.61 L741.44 382.72 L736 391.5 L713.9 394 Z',ivory,1.27)
  b.stroke('M716 391 Q715.3 378.5 723 376.7 L733 376',.91)
  b.hex([719.17,387.71],2.46,.17)
  b.disc(joint,7.67,shade,1.14)
  b.shape('M728 374 Q735 372.7 750 377.1 Q771 383 787 378 L792 378.5 Q796 385.52 792 386 Q765 392.73 741.48 385.11 Q723.18 383.5 728 374Z',ink,1.29)
  b.stroke('M730 375 Q741 374.87 748.86 378.31 Q772.18 384.71 790 379.1',1.2,ivory)
  b.stroke('M737 378.26 Q764 388.33 788 383.4',.93,paper)
  b.stroke('M747 384.94 Q762 389 784 386.2',.67,paper)
  for(let k=0;k<10;k++)b.tip([740+k*1.72,380.46+.43*k],[741.3+k*1.72,383.46+.49*k],.47,paper)
  b.hex(joint,3.63,-.68)
  b.disc(toe,5.71,paper,1.23)
  b.hex(toe,3.12,.41)
}

export function engine(b:RoadPen){
  b.shape('M617.24 327 L635.55 317 L654.26 316 L656 387 L644 389 L623 360 Z',ink,1.32)
  b.stroke('M620 328 L635 321 M624 332 L635 327',.98,paper)
  b.hex([624.6,335],3.21)
  b.shape('M767 321 L782 310 L796 314.55 L802 342 L798 373 L772 388 L752 388 Z',ink,1.46)
  b.stroke('M770 322 L784 314 L794 316.2 L800 340',.83,paper)
  b.hex([787.21,319.2],3.26,-.83)
  b.hex([789.37,360.19],3.42)
  b.stroke('M668 231 L668 251 L678 253 L678 232',3.19)
  rocker(b,[650.48,245.53])
  rocker(b,[696.42,245.53])
  fins(b)
  skirt(b)
  intake(b)
  casting(b)
  primary(b)
  controls(b)
}
