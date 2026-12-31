export const answers:Record<string,()=>number[]>={
  '07':()=>{
    const x=.42-.02,y=.15+.15,L=.4,l=.3
    const q2=Math.acos((x*x+y*y-L*L-l*l)/(2*L*l))
    const q1=Math.atan2(y,x)-Math.atan2(l*Math.sin(q2),L+l*Math.cos(q2))
    const a=-y,b=-l*Math.sin(q1+q2),c=x,d=l*Math.cos(q1+q2)
    const solve=(slide:number)=>((-.15-slide)*-c+a*.08)/(a*d-b*c)
    const elbow=solve(0)
    const slide=(.24-elbow)/(solve(1)-elbow)
    const whole=(n:number)=>{
      if(Math.abs(n-Math.round(n))>1e-10)throw Error('Unexpected nonintegral limit')
      return Math.round(n)
    }
    return [q2*180/Math.PI,elbow,whole(Math.min(.28/Math.abs((-.15*d-.08*b)/(a*d-b*c)),.24/elbow)*100),whole(slide*1000),solve(-.06)]
  },
  '14':()=>{
    const fraction=(e:number)=>(e+.04)/.08
    const right=(e:number,acc:number)=>fraction(e)*1.25*(9.8+acc)
    function feasible(T:number){
      for(let i=0;i<=100;i++){
        const u=i/100
        if(6*.45*u*(1-u)/T>.52||right(.012,6*.45*(1-2*u)/T**2)>.35*28)return false
      }
      return true
    }
    let lo=.01,hi=5
    for(let i=0;i<70;i++){
      const t=(lo+hi)/2
      if(feasible(t))hi=t
      else lo=t
    }
    const maxOffset=.08*.35*28/(1.25*9.8)-.04
    const shift=(.026-maxOffset)*1e3
    if(Math.abs(shift-Math.round(shift))>1e-10)throw Error('Shift is not an exact millimetre value')
    return [right(.012,2.7),(.35*28-right(.012,0))/fraction(.012)/1.25,hi,right(.026,0),Math.round(shift)]
  }
}
