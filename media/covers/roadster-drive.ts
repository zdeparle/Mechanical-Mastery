import { blend, diff, ink, ivory, norm, paper, sample, shade, tau, type XY } from './rail-engrave'
import { around, bearing, type RoadPen } from './roadster-pen'
import { axle, rear } from './roadster-profile'

/**
 * A 17/43 roller drive in side elevation. There are 8 and 24 pitches on
 * the two rollers' pitch polygons and 27 per free run. Solve for the
 * common pitch p from the length of the straight portion between pins,
 * (centre distance + dx p)² + (dy p)² = (27 p)². This avoids stretching
 * the last plate or forcing an extra link into the driven sprocket.
 */
const n=17,N=43,steps=27
const a=Math.PI+8*Math.PI/n,A=-24*Math.PI/N
const k=.5/Math.sin(Math.PI/n),K=.5/Math.sin(Math.PI/N)
const dx=K*Math.cos(A)-k*Math.cos(a),dy=K*Math.sin(A)-k*Math.sin(a)
const D=norm(diff(rear,axle)),phi=bearing(axle,rear)
const S=steps*steps-dx*dx-dy*dy
export const pitch=D*(dx+Math.sqrt(dx*dx+S))/S
const r=k*pitch,R=K*pitch
const upperA=around(axle,r,phi+a),upperB=around(rear,R,phi+A)
const lowerA=around(axle,r,phi-a),lowerB=around(rear,R,phi-A)

export const rollerPins=[
  ...sample(steps,t=>blend(upperA,upperB,t)),
  ...sample(24,(_,j)=>around(rear,R,phi+A+tau*j/N)).slice(1),
  ...sample(steps,t=>blend(lowerB,lowerA,t)).slice(1),
  ...sample(8,(_,j)=>around(axle,r,phi-a+tau*j/n)).slice(1),
]

function sprocket(b:RoadPen,c:XY,teeth:number,radius:number,start:number){
  const da=tau/teeth
  const rim:XY[]=[]
  for(let i=0;i<teeth;i++){
    const at=(t:number,y:number)=>around(c,radius+y,start+da*(i+t))
    rim.push(at(0,-1.77),at(.14,-1.48),at(.24,-.95),at(.35,1.05),
      at(.43,1.84),at(.57,1.84),at(.65,1.05),at(.76,-.95),at(.86,-1.48))
  }
  b.fill(rim,ivory,.96)
  for(let i=0;i<teeth;i++){
    const t=start+da*i
    b.cut(around(c,radius-3.74,t),around(c,radius+.38,t+.4*da),.57)
    b.mark(around(c,radius-3.44,t+.7*da),.32)
  }
  b.arc(c,radius-4.32,0,tau,1.26)
  b.arc(c,radius-5.43,0,tau,.53)
}

/** Behind the near side of the chain the ebonised hub is visible
 * through eight arched apertures in the steel sprocket carrier. */
function carrier(b:RoadPen){
  b.disc(rear,34.13,paper,.72)
  b.arc(rear,31.95,0,tau,.64)
  b.arc(rear,20.52,0,tau,.98)
  for(let i=0;i<8;i++){
    b.at(rear,i*tau/8-.12,()=>{
      b.shape('M20.9 -3 Q19.8 -7 26.5 -8 Q30.6 -9 30.6 -5 L30.6 5 Q30.6 9 26.5 8 Q19.8 7 20.9 3 Q21.4 0 20.9 -3Z',ink,.76)
      b.stroke('M21.9 -2 Q21 -6.1 27 -6.9 Q29.5 -7.5 29.6 -5',.83,ivory)
      b.stroke('M23 4.1 Q23.4 5.6 27.5 5.8 Q29.2 5.8 29.2 1.8',.42,paper)
      for(let j=0;j<5;j++){
        const x=24.5+j*1.1,y=2.43-j*.36
        b.tip([x,y],[x+.49,y+2.06],.44,shade)
      }
      const p=around([0,0],26.41,tau/16)
      b.hex(p,2.01,.23)
      b.edge([30.44,8.07],[26.94,9.36],.63)
      b.edge([30.16,8.93],[27.62,9.98],.47)
      b.tip([25.41,6.97],[23.15,7.28],.47)
    })
  }
  b.disc(rear,19.67,ink,1.28)
  b.disc(rear,17.4,paper,.69)
  b.arc(rear,15.9,0,tau,.9)
  b.arc(rear,12.93,0,tau,.66)
  for(let i=0;i<47;i++){
    const t=tau*i/47
    b.tip(around(rear,15.6,t),around(rear,13.14,t+.034),.48)
  }
  b.hex(rear,8.13,-.15)
}

function chain(b:RoadPen){
  b.line(rollerPins,4.74,ink)
  for(let j=0;j+1<rollerPins.length;j++){
    const p=rollerPins[j],q=rollerPins[j+1]
    const light=j%2===0
    b.at(p,bearing(p,q),()=>{
      const tone=light?ivory:shade
      b.shape('M-2 0 Q-2 -2.51 .63 -2.15 Q2.97 -1.4 5.21 -2.15 Q7.84 -2.51 7.84 0 Q7.84 2.51 5.21 2.15 Q2.97 1.4 .63 2.15 Q-2 2.51 -2 0Z',tone,.65)
      b.tip([1.19,1.56],[4.75,1.56],.51)
      if(!light)b.edge([1.74,-1.22],[4.1,-1.22],.37)
    })
  }
  for(const q of rollerPins.slice(1)){
    b.mark(q,1.13,ink)
    b.mark([q[0]-.17,q[1]-.25],.44,paper)
  }
}

export function drive(b:RoadPen){
  sprocket(b,axle,n,r,phi+a)
  sprocket(b,rear,N,R,phi+A)
  b.disc(axle,9.73,shade,1.19)
  b.hex(axle,6.54,.17)
  carrier(b)
  chain(b)
}
