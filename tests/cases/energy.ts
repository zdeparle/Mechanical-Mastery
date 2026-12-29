export const answers:Record<string,()=>number[]>={
  '07':()=>{
    const run=(C:number,stack:number)=>{
      const m=Math.min(C*(500-230-20)/(2800-1000),C*(500-stack)/(2800-340))
      return {m,exit:500-m*(2800-340)/C,join:500-m*(2800-1000)/C}
    }
    const a=run(400,150),b=run(340,210)
    return [a.m,a.exit,(73000+a.m*560)/2500,b.m,b.join]
  },
  '14':()=>{
    const direct=70,short=120-direct,duration=4
    const heat=short*duration/.8,charge=heat/.9
    const cost=(60*5+charge)/4*.10+direct/2.5*duration*.25
    const early=Math.min(56,120-60)*4*.9*.8
    const backup=duration*short-early
    return [heat,charge/5,cost,backup,(direct/2.5)+backup/duration]
  }
}
