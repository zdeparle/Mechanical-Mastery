export const answers:Record<string,()=>number[]>={
  '07':()=>{
    const f=(t:number)=>.003+(12.003600-.003)*t/12
    const stamp=10.004900070
    const invert=(s:number)=>{
      let l=9,h=11
      for(let i=0;i<65;i++){const m=(l+h)/2;if(f(m)<s)l=m;else h=m}
      return (h+l)/2-10
    }
    const d=invert(stamp),speed=40e3
    const peak=(jump:number)=>speed*(d+.00015+jump)+3
    const bound=(pause:number)=>{
      const x=peak(pause)
      if(Math.abs(x-Math.round(x))>1e-8)throw Error('Expected a whole micrometre after clock interpolation')
      return Math.round(x)
    }
    return [((f(12)-f(0))/12-1)*1e6,1e3*d,bound(0),bound(.0004),(65-3)/(d+.00055)/1000]
  },
  '14':()=>{
    function trials(offset:number){
      const grid=Array.from({length:13},(_,i)=>i+4)
      const bounds=(k:number)=>{
        const x=k-4
        const data=[21+1.5*x,18+1.8*x,1.2+.08*x]
        return [data[0]-1-27,data[1]-1.2-offset-27,1.95-data[2]-.1]
      }
      const good=grid.filter(k=>bounds(k).every(n=>n>=-1e-10))
      return {good,minDark:grid.find(k=>bounds(k)[1]>=-1e-10)!,maxHeat:Math.max(...grid.filter(k=>bounds(k)[2]>=-1e-10)),at12:bounds(12)}
    }
    const base=trials(0),change=trials(2.7)
    return [base.good[0],base.maxHeat,base.at12[2],change.minDark,change.at12[1]]
  }
}
