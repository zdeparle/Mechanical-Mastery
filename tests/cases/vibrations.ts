export const answers:Record<string,()=>number[]>={
  '07':()=>{
    // Real sine and cosine coefficients of the absolute equation.
    const y=.0002,w=90,m=6,k=60000,d=96*w,a=k-m*w*w
    const response=(force:number)=>{
      const xx=k*y+force,xy=d*y
      const u=(a*xx+d*xy)/(a*a+d*d),v=(a*xy-d*xx)/(a*a+d*d)
      return {travel:1000*Math.hypot(u-y,v),absolute:1000*Math.hypot(u,v)}
    }
    const locked=response(-800e-6*w*w)
    let lo=0,hi=25
    for(let i=0;i<65;i++){
      const grams=(lo+hi)/2
      if(response((800-32*grams)*1e-6*w*w).travel>.75)lo=grams
      else hi=grams
    }
    return [locked.travel,locked.absolute,(lo+hi)/2]
  },
  '14':()=>{
    // The added inertia acts back through the unloaded point receptance.
    // Integrate mode mass by a midpoint sum and recover the left response
    // from X = X0 + H(left,left) m omega² X.
    const n=4096
    let mass=0
    for(let i=0;i<n;i++)mass+=5*1.5/n*Math.sin(2*Math.PI*(i+.5)/n)**2
    const w=179
    const flexibility=(wn:number,zeta:number)=>{
      const a=mass*(wn**2-w*w),b=2*mass*zeta*wn*w
      return [a/(a*a+b*b),-b/(a*a+b*b)]
    }
    const [a,b]=flexibility(45,.020),[c,d]=flexibility(180,.012)
    const free=2*3.20*Math.hypot(c,d)
    const loaded=free/Math.hypot(1-.120*w*w*(.5*a+c),.120*w*w*(.5*b+d))
    return [mass,1000*free,1000*loaded]
  }
}
