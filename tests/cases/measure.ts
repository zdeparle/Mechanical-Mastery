export const answers:Record<string,()=>number[]>={
  '07':()=>{
    // Numerically evaluate a 1 mm peak response through the supplied probe
    // and Hann acquisition, then bound the indicated bin in raw DFT units.
    const line=(n:number,fs:number,amplitude:number,lag=0)=>{
      let re=0,im=0
      for(let i=0;i<n;i++){
        const angle=2*Math.PI*70*i/fs
        const sample=.5*(1-Math.cos(2*Math.PI*i/n))*amplitude*Math.cos(angle-lag)
        re+=sample*Math.cos(angle)
        im-=sample*Math.sin(angle)
      }
      return Math.hypot(re,im)
    }
    const lag=Math.atan(70*2*Math.PI*.002)
    const probe=.4*Math.cos(lag)
    const first=line(1000,500,1)
    return [
      28.8/first,
      (28.8+line(1000,500,.005+.014))/line(1000,500,probe,lag),
      (33.6+line(1280,640,.005))/line(1280,640,probe,lag),
    ]
  },
  '14':()=>{
    const one=[2.92,3.56,2.70,3.45,3.14,3.70]
    const two=[3.28,4.04,3.30,3.90,3.56,4]
    const reversed=[2.49,3.08,2.22,3.02,2.67,3.32]
    const intercept=one.map((v,i)=>v-(two[i]-v)/(2**2-1))
    const summary=(xs:number[])=>{
      let mean=0,sum=0
      xs.forEach((v,i)=>{
        const residual=v-mean
        mean+=residual/(i+1)
        sum+=residual*(v-mean)
      })
      return {mean,lower:mean-2.571*Math.sqrt(sum/(xs.length-1)/xs.length)}
    }
    const original=summary(intercept)
    const exchange=summary(intercept.map((v,i)=>(v+reversed[i])/2))
    return [original.mean,original.lower-.18,exchange.lower]
  }
}
