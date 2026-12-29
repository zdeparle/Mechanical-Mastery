export const cases: Record<string,(rows:number[][])=>number[]> = {
  '03':r=>{
    const e=(m:number,t:number)=>m*4.18*(t-290-290*Math.log(t/290))
    const groups=(data:number[][])=>{
      const m=data.reduce((s,d)=>s+d[1],0)
      const t=data.reduce((s,d)=>s+d[1]*d[2],0)/m
      return {t,x:e(m,t)}
    }
    const full=groups(r)
    const initial=r.reduce((s,[,m,t])=>s+e(m,t),0)
    const paired=[1,2].reduce((s,k)=>s+groups(r.filter(([id])=>k===id)).x,0)
    return [full.t,initial-full.x,paired-full.x]
  },
  '07':r=>{
    const [a,b]=[r[0],r[4]]
    const gasA=2000*(b[1]-a[1])/(a[3]-b[3])
    const gasB=2000*(a[2]-b[2])/(b[4]-a[4])
    const equal=r.find(d=>d[1]===d[2])!
    const target=gasA*(400-a[5])/2000
    return [gasB,Math.min(equal[3],equal[4])-200,target]
  },
  '10':r=>{
    let thermal=0,total=0,extra=0,minimum=1
    for(const [i,[end,out,inside,main,aux]] of r.entries()){
      const t=(end-(i?r[i-1][0]:0))/60
      thermal+=(out-inside)*t
      total+=(main+aux)*t
      extra+=aux*t
      minimum=Math.min(minimum,1+thermal+extra-10*end/60)
    }
    return [thermal,(thermal+extra)/total,minimum]
  },
  '13':r=>{
    const set=r.map(([,,,x,y])=>{
      let p=200
      while(Math.min(x,y)-5+(p-5-200)>=40)p-=5
      return p
    })
    const kwh=r.map(([h,a,b],i)=>h*(a+b)*set[i]/720)
    const base=r.reduce((s,[h,a,b])=>s+h*(a+b)*200/720,0)
    const energy=kwh.reduce((s,v)=>s+v,0)
    return [set[1]-set[0],energy,100*(1-energy/base)]
  },
}
