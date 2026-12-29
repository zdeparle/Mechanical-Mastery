export const answers:Record<string,()=>number[]>={
  '07':()=>{
    // Displacement in real time. Centered differences independently assess the derivatives.
    const model=(rpm:number,u:number)=>{
      const omega=rpm*20/60*2*Math.PI/60
      const rise=2*Math.PI/3/omega
      const position=(t:number)=>.024*(t/rise-Math.sin(2*Math.PI*t/rise)/(2*Math.PI))
      const t=rise*u,h=rise/1000
      const v=(8*(position(t+h)-position(t-h))-position(t+2*h)+position(t-2*h))/(12*h)
      const a=(-position(t+2*h)+16*position(t+h)-30*position(t)+16*position(t-h)-position(t-2*h))/(12*h*h)
      return {v,a,omega}
    }
    const slow=model(720,.25), fast=model(1080,.75)
    const force=76+2*slow.a
    const pinionTorque=force*slow.v/(3*slow.omega)
    return [force,1.40*(pinionTorque/.020)/(8*2*.31),8-2*fast.a]
  },
  '14':()=>{
    const xyz=(a:number,y:number,z:number)=>{
      const by=y*(-60-a)/(240-a),bz=z*(150-a)/(240-a)
      return [Math.hypot(y-by,z-bz),Math.hypot(by,bz)]
    }
    const old=xyz(0,2.4,1.6)
    const weighted=(a:number,i:number,blocks:number)=>{
      const p=xyz(a,2.4,1.6)[i],c=xyz(a,0,1.6)[i]
      const rev=18*420+12*1260
      const fraction=(rating:number,load:number)=>1e-6*(load/rating)**3
      let lo=0,hi=50
      for(let j=0;j<80;j++){
        const rating=(lo+hi)/2
        const damage=blocks*(18*420*fraction(rating,p)+12*1260*fraction(rating,c))
        if(damage>1)lo=rating
        else hi=rating
      }
      return (lo+hi)/2/Math.cbrt(blocks*rev*1e-6)
    }
    return [old[0],weighted(0,0,1),weighted(-120,1,16000)*Math.cbrt(362.88)]
  }
}
