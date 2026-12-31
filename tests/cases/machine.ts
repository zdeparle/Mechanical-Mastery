export const answers:Record<string,()=>number[]>={
  '07':()=>{
    // Solve tangential couple from moment closure on the three pads.
    const pads=[[0,48],[-36,-24],[36,-24]]
    const load=(offset:number)=>{
      const moment=(r:number)=>pads.reduce((sum,[x,y])=>sum+x*(r*x)-y*(.70-r*y),0)
      const rate=(-offset*2.1-moment(0))/(moment(1)-moment(0))
      return Math.max(...pads.map(([x,y])=>Math.hypot(.70-rate*y,rate*x)))
    }
    const search=(residual:(x:number)=>number)=>{
      let lo=0,hi=100
      for(let i=0;i<70;i++){
        const v=(lo+hi)/2
        if(residual(v)<0)lo=v
        else hi=v
      }
      return (lo+hi)/2
    }
    const addedExtension=(9/3)/(100+300)
    const pre=(p:number)=>(p-.4)-.008/(1/100+1/300)
    const room=(p:number)=>.24*(pre(p)-300*addedExtension)
    const weak=search(p=>room(p)-load(-60))
    const strong=search(p=>p+.4+100*addedExtension-10.5)
    const y=search(y=>load(y)-room(strong))
    const hundredths=Math.round(100*y)
    if(Math.abs(y-hundredths/100)>1e-10)throw Error('Offset root is not an exact hundredth of a millimetre')
    return [load(-60),weak,hundredths/100]
  },
  '14':()=>{
    // Angular deceleration at the table. Calculate heat independently
    // from the brake work over the motor rotation during deceleration.
    const acceleration=.91*4/(.052+.002*4**2)
    const time=32/acceleration
    const rotation=4*(32*time-acceleration*time**2/2)
    const rise=.72*.91*rotation/68
    const peak=(short:number)=>{
      let v=0
      for(let i=0;i<600;i++){
        v=v*Math.exp(-(18-short)/65)+rise
        v=v*Math.exp(-short/65)+rise
      }
      return v
    }
    return [time,peak(9),peak(2)]
  }
}
