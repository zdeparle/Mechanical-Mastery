export const answers:Record<string,()=>number[]>={
  '07':()=>{
    // March the physical temperatures by the exact one-second response.
    const advance=(start:number,base:number,power:number,seconds:number)=>{
      const air=25*.05,pad=.006/(.002/.25)
      const fraction=-Math.expm1(-(air+pad)/360)
      let temp=start
      for(let i=0;i<seconds;i++){
        const input=power+air*(25-temp)+pad*(base-temp)
        temp+=input/(air+pad)*fraction
      }
      return temp
    }
    const peak=(base:number)=>{
      let temp=25
      for(let cycle=0;cycle<80;cycle++){
        temp=advance(temp,base,0,105)
        temp=advance(temp,base,80,45)
      }
      return temp
    }
    return [advance(25,25,80,45),peak(25),peak(48)]
  },
  '14':()=>{
    const target=.8*1e-3/60
    const rate=(t:number,bulk:number,km:number)=>.018*km*.075*(1.28+.072*(t-25)-bulk)
    const losses=(t:number,h:number)=>{
      const k=t+273.15,k0=295.15
      const hr=.9*5.67e-8*(k+k0)*(k*k+k0*k0)
      return (h+hr)*.075*(t-22)
    }
    const zero=(f:(v:number)=>number,lo:number,hi:number)=>{
      for(let i=0;i<65;i++){
        const mid=(lo+hi)/2
        if(f(mid)>0)hi=mid
        else lo=mid
      }
      return (lo+hi)/2
    }
    const temp=zero(t=>rate(t,.60,.014)-target,20,29)
    const energy=rate(temp,.6,.014)*2.44e6+losses(temp,16)
    const maxC=zero(c=>{
      const steady=zero(t=>rate(t,c,.021)*2.44e6+losses(t,24)-34,20,29)
      return target-rate(steady,c,.021)
    },.55,.75)
    return [temp,energy,maxC]
  }
}
