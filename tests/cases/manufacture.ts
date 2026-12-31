export const answers:Record<string,()=>number[]>={
  '07':()=>{
    const d=36,h0=2.40,hf=1.50
    const volume=Math.PI*(d/2)**2*h0
    const load=(h:number)=>1.12*420*Math.log(h0/h)**.18*(volume/h)/1000
    // Simpson integration in a displacement coordinate with a smooth start.
    const work=(height:number)=>{
      const n=4096
      let sum=0
      for(let i=1;i<=n;i++){
        const u=i/n,h=h0-(h0-height)*u**5
        sum+=(i===n?1:i%2?4:2)*load(h)*5*(h0-height)*u**4
      }
      return sum/(3*n)
    }
    const total=work(hf)
    let lo=hf,hi=h0
    for(let i=0;i<55;i++){
      const stop=(lo+hi)/2
      if(work(stop)>total/2)lo=stop
      else hi=stop
    }
    return [4*2*Math.PI*18*245*h0/1000,load(hf),total,(lo+hi)/2]
  },
  '14':()=>{
    const index=(mu:number,s:number)=>(.11-Math.abs(mu-59.990))/(3*s)
    // Four equally weighted points reproduce both conditional moments.
    const points=[59.947-.012,59.947+.012,60.029-.016,60.029+.016]
    const mean=points.reduce((a,b)=>a+b,0)/4
    const sd=Math.hypot(...points.map(p=>p-mean))/2
    // Use whole hundredths of a micrometre for the specified margin.
    // The process moves +8 micrometres per second from 24 above the lower limit.
    const margin=3*133*12,initial=100*(59904-59880),rate=100*8
    const first=(margin-initial)/rate
    return [100*(1-59.947/60.7),Math.min(index(59.947,.012),index(60.029,.016)),index(mean,sd),first]
  }
}
