export const answers:Record<string,()=>number[]>={
  '07':()=>{
    const Y=1.12,start=.0018
    function integral(low:number,high:number,range:number){
      const da=(high-low)/4000
      let sum=0
      for(let i=0;i<4000;i++)sum+=da/(Y*range*Math.sqrt(Math.PI*(low+da*(i+.5))))**3
      return sum
    }
    const C=integral(.0012,start,100)/85000
    const intensity=(a:number)=>Y*220*Math.sqrt(Math.PI*a)
    let lo=start,hi=.004
    for(let j=0;j<60;j++){const m=(lo+hi)/2;if(intensity(m)>20)hi=m;else lo=m}
    const critical=lo
    lo=start;hi=.004
    for(let j=0;j<60;j++){const m=(lo+hi)/2;if(integral(start,m,100)/C>50000)hi=m;else lo=m}
    return [critical*1000,1e9*C*(Y*80*Math.sqrt(Math.PI*start))**3,Math.round(integral(start,critical,80)/C),lo*1000,intensity(lo)]
  },
  '14':()=>{
    const prob=[.88,.12],negative=[.975,.4],fail=[.02,.75]
    const run=(paired:boolean)=>{
      let total=0,suspect=0,lost=0,left=0
      for(let a=0;a<2;a++)for(let b=0;b<2;b++){
        const weight=prob[a]*(paired?Number(a===b):prob[b])*negative[a]*negative[b]
        total+=weight
        suspect+=a*weight
        left+=fail[a]*weight
        lost+=weight*(.01+.99*fail[a]*fail[b])
      }
      return [suspect/total*100,left/total*100,lost/total*100]
    }
    const first=run(false),second=run(true)
    return [...first,second[0],second[2]]
  }
}
