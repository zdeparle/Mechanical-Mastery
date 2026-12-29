export const answers:Record<string,()=>number[]>={
  '07':()=>{
    // Resolve radial contact at a given height and bracket first separation.
    const m=.44,R=.65,g=9.81,v0=4.60
    const support=(y:number,v=v0)=>m*((v*v-2*g*y)/R-g*(y-R)/R)
    let low=0,high=v0*v0/(2*g)
    for(let n=0;n<75;n++){
      const y=(low+high)/2
      if(support(y)>0)low=y
      else high=y
    }
    const pre=Math.sqrt(v0*v0-2*g*R)
    let a=0,b=2
    for(let n=0;n<77;n++){
      const p=(a+b)/2
      const vEquivalent=Math.hypot(pre+p/m,Math.sqrt(2*g*R))
      if(support(2*R,vEquivalent)<0)a=p
      else b=p
    }
    return [support(0),Math.acos(1-(low+high)/(2*R))*180/Math.PI,(a+b)/2]
  },
  '14':()=>{
    // Kinetic and potential energy rates over the subsystem tied to the drum.
    const g=9.81,r=.16,s=.10,a=4.8,b=7,M=8,J=.102
    const torque=(alpha:number,A:number)=>(J+A*r*r+b*s*s)*alpha+g*(A*r-b*s)
    const support=(a+b+M)*g+12*(a*r-b*s)
    if(g-80*r>=0||g+80*s<0)throw Error('Check the acceleration constraint')
    return [torque(12,a),support,torque(-80,0)]
  }
}
