export const cases: Record<string,(rows:number[][])=>number[]> = {
  '03':r=>{
    const durations=(pass:number)=>r.filter(([p])=>p===pass).map(d=>d[1]).map((v,i,a)=>i===0?0:v-a[i-1]).slice(1)
    const one=durations(1),two=durations(2)
    const mean=40000/one.slice(0,4).reduce((s,t)=>s+t,0)
    return [mean,10000/Math.min(...one),mean*one[0]/two[0]]
  },
  '05':r=>{
    const [a,b]=r.filter(([k])=>k===0)
    const m=(b[2]-a[2])/(b[1]-a[1])
    const ages=(priority:number)=>[10007,10008.5,10010].map(t=>{
      const picks=r.filter(([k,,z])=>k===1&&z<=t).sort((u,v)=>v[priority]-u[priority])
      return t+.2-a[2]-m*(picks[0][1]-a[1])
    })
    return [(m-1)*1e6,Math.max(...ages(2)),.6*Math.max(...ages(1))]
  },
  '08':r=>{
    const a=r.filter(d=>d[0]===1)
    const tau=(a[3][1]-a[1][1])/Math.log(a[1][3]/a[3][3])
    const peak=(id:number)=>{
      let z=0
      const seq=r.filter(d=>d[0]===id)
      for(let n=0;n<200;n++)
        for(const [,,i] of seq)z=3*i*i+(z-3*i*i)*Math.exp(-4/tau)
      return Math.max(...seq.map(([,,i])=>z=3*i*i+(z-3*i*i)*Math.exp(-4/tau)))
    }
    return [tau,peak(1),peak(1)-peak(2)]
  },
  '12':r=>{
    const reference=(sign:number)=>{
      const calibrated=r.slice(0,6).filter(([,v])=>Math.sign(v)===sign)
      return calibrated.reduce((sum,d)=>sum+d[2],0)/calibrated.length
    }
    const last=r.slice(6)
    const delays=last.map(([,v,a,b])=>1000*Math.abs(b-a)/Math.abs(v))
    const misses=last.map(([,v,,b])=>Math.abs(b-reference(Math.sign(v))-.007*v))
    return [reference(1)-reference(-1),Math.max(...delays),Math.max(...misses)]
  },
}
