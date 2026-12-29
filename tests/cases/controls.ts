export const answers:Record<string,()=>number[]>={
  '07':()=>{
    // Inverse return ratio without K. A purely negative real value
    // identifies the imaginary-axis crossing at the corresponding gain.
    const x=(w:number)=>-(2+12/18)*w*w
    const y=(w:number)=>12*w-2*w**3/18
    const search=(f:(x:number)=>number)=>{
      let lo=.001,hi=100
      for(let i=0;i<65;i++){
        const mid=(lo+hi)/2
        if(f(mid)<0)lo=mid
        else hi=mid
      }
      return (lo+hi)/2
    }
    const limit=search(w=>-y(w))
    const unit=search(w=>Math.hypot(x(w),y(w))-166)
    let k=1
    while([.020,.100].some(d=>Math.abs((12*.025+d-.060)/k)>.002+1e-14))k++
    return [-x(limit),Math.atan2(y(unit),-x(unit))*180/Math.PI,k]
  },
  '14':()=>{
    // Simulate both clocks using Simpson quadrature of each short
    // velocity segment. Inspect a complete cycle after transients die.
    const solve=(steps:number)=>{
      const dt=.1/800
      const drift=(t:number)=>2.5+64*Math.sin(20*Math.PI*t)
      let x=0,u=0,sample=0,motion=0,command=0
      for(let i=0;i<800*50;i++){
        const t=i*dt
        if(i%steps===0)u=-14*x
        if(i>=800*49){
          if(i%steps===0)sample=Math.max(sample,Math.abs(x))
          motion=Math.max(motion,Math.abs(x))
          command=Math.max(command,Math.abs(u))
        }
        x+=dt*(u+(drift(t)+4*drift(t+.5*dt)+drift(t+dt))/6)
      }
      return {sample,motion,command}
    }
    const slow=solve(800),fast=solve(400)
    return [slow.sample,slow.motion,fast.sample,fast.command]
  }
}
