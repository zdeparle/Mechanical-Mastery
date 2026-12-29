export const answers:Record<string,()=>number[]>={
  '07':()=>{
    const rho=1.2,V=20,b=1.6,span=b/2,q=rho*V**2/2
    let L=0
    // Integrate strips via y=(b/2) sin(theta). Chordwise midpoint is exact.
    for(let j=0;j<400;j++){
      const theta=(j+.5)*Math.PI/800
      const dy=span*Math.cos(theta)*Math.PI/800
      L+=2*300*(1-.5)*.24*Math.cos(theta)*dy
    }
    const root=L*4/(Math.PI*b)
    const gamma=root/(rho*V),w=gamma/(2*b)
    const d=L*w/V
    const b2=1.28,e=.9
    return [L,d,180/Math.PI*(w/V+root/(q*.24)/(2*Math.PI)),L**2/(Math.PI*q*e*b2**2),Math.sqrt(L**2/(Math.PI*e*q*d))]
  },
  '14':()=>{
    const lo=Math.sqrt(200),hi=25
    const drag=(v:number)=>.5*1.2*1.5*v*v*(.020+.050*(180/(.5*1.2*1.5*v*v))**2)
    const minimum=(f:(v:number)=>number)=>{
      let l=lo,h=hi
      for(let j=0;j<75;j++){
        const a=(2*l+h)/3,b=(l+2*h)/3
        if(f(a)<f(b))h=b
        else l=a
      }
      return (l+h)/2
    }
    const v=minimum(drag),p=minimum(u=>u*drag(u)),cost=(u:number)=>1000*drag(u)*u/(u-6)
    const w=minimum(cost)
    return [v,drag(v),p,w,cost(w)/1000]
  }
}
