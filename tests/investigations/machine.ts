export const cases: Record<string,(rows:number[][])=>number[]> = {
  '03':r=>{
    const count=(a:number,b:number)=>80000*2**4*(r[b][0]-r[a][0])/(8*20**3*(r[b][1]-r[a][1]))
    const F=Math.max(...r.map(v=>v[1]))
    return [count(0,4),count(4,7),(39/36+.0615)*(F*10)/(Math.PI*2**4/32)]
  },
  '06':r=>{
    const b=r.slice(0,3)
    const C=(b[2][1]-b[0][1])/(b[2][0]-b[0][0])
    const preload=b[1][1]-C*b[1][0]
    const [p,f,q]=r[3]
    return [C,preload/(1-C),(f-p)/4-q]
  },
  '09':r=>{
    const work=(i:number,k:number)=>{
      const a=r[i],b=r[i+1],dt=b[0]-a[0]
      const u=a[k],du=b[k]-u,t=a[3],d=b[3]-t
      return dt*(u*t+(u*d+du*t)/2+du*d/3)
    }
    const heat=r.slice(1).map((_,i)=>work(i,1)-work(i,2))
    return [heat[0],work(5,2),heat.reduce((a,v)=>a+v,0)]
  },
  '12':r=>{
    const variance=(a:number[])=>{
      const m=a.reduce((n,v)=>n+v,0)/a.length
      return a.reduce((s,v)=>s+(v-m)**2,0)/(a.length-1)
    }
    const both=variance(r.map(v=>v[1]))+variance(r.map(v=>v[2]))
    const g=variance(r.map(v=>60+v[1]-v[2]))
    return [Math.sqrt(g),(both-g)/2,Math.sqrt(both)]
  },
}
