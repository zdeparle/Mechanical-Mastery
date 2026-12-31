export const answers:Record<string,()=>number[]>={
  '07':()=>{
    const n=30+2
    let first=0,a=0,b=0,c=0
    for(let i=0;i<n;i++){
      a+=9;b=Math.max(b,a)+16;c=Math.max(c,b)+8
      if(!i)first=c
    }
    const finish2=9+n*16+7
    return [first,c,Math.floor((540-9-8)/16)-30,n*(9+8),finish2]
  },
  '14':()=>{
    const F=10,L=.25,EI=2500,h=.100
    const tip=F*L**3/(3*EI),slope=F*L*L/(2*EI)
    const head=1e6*(tip+h*slope)
    const remaining=50-8-5
    const scale=12/10
    const hmax=1e3*(remaining*1e-6-scale*tip)/(scale*slope)
    if(Math.abs(hmax-Math.round(hmax))>1e-10)throw Error('Extension limit is not a whole millimetre')
    return [head,50-8-5-head,EI*head/remaining,Math.round(hmax),50-8-5-scale*head]
  }
}
