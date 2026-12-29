export const answers:Record<string,()=>number[]>={
  '07':()=>{
    function sample(R:number,C:number){
      const V=(pC:number,age:number)=>pC/C/Math.exp(age/(R*C*.001))
      return V(-360,14.4)+V(144,4.8)
    }
    return [-360/Math.exp(.0096/(160e6*120e-12)),sample(160,120),sample(1/(1/160+1/80),120+30)]
  },
  '14':()=>{
    // Integrate the loop equation on both sides of reversal. Interpolate the crossing.
    const R=.540,L=.0108,B=.35,w=.180,dt=1e-6
    function advance(i:number,v:number){
      const f=(x:number)=>(-B*w*v-R*x)/L
      const a=f(i),b=f(i+a*dt/2),c=f(i+b*dt/2),d=f(i+c*dt)
      return i+dt*(a+2*b+2*c+d)/6
    }
    let i=0
    for(let n=0;n<27000;n++)i=advance(i,.72)
    const mA=i*1000
    for(let n=0;n<100000;n++){
      const next=advance(i,-.36)
      if(next>=0)return [mA,mA*w*B,1e3*dt*(n-i/(next-i))]
      i=next
    }
    throw Error('No zero found')
  }
}
