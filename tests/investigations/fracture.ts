export const cases: Record<string,(rows:number[][])=>number[]> = {
  '03':r=>{
    const field=r.map(([x,p])=>Math.sqrt(2*Math.PI*p*p*x/1000))
    const middle=field.slice(3,7)
    const average=middle.reduce((a,b)=>a+b,0)/middle.length
    return [average,Math.max(...middle)-Math.min(...middle),field[0]-average]
  },
  '07':r=>{
    const rate=([,,,n,a]:number[])=>a/n
    const m=Math.log(rate(r[2])/rate(r[0]))/Math.log(r[2][2]/r[0][2])
    const test=r.filter(([id])=>id===4)
    const baseline=test.reduce((s,[,,k,n])=>s+n*rate(r[0])*Math.pow(k/r[0][2],m),0)
    return [m,baseline,100*(test.reduce((s,[,,,,a])=>s+a,0)/baseline-1)]
  },
  '10':r=>{
    const times=r.map(([,s,e,d])=>[e-s,d]).sort((a,b)=>a[0]-b[0]||b[1]-a[1])
    const h=times.reduce((s,[t])=>s+t,0)
    const p=times.reduce((x,[t,d],i)=>x*(1-(t<=75?d:0)/(r.length-i)),1)
    return [h,p,Math.exp(-75*times.reduce((s,[,d])=>s+d,0)/h)]
  },
  '13':r=>{
    const benefits=[0,1].map(route=>{
      const groups=r.filter(([,j])=>j===route).sort((a,b)=>a[0]-b[0])
      const total=groups.reduce((s,[,,n,y])=>s+n*y,0)
      const mean=total/groups.reduce((s,[,,n])=>s+n,0)
      const target=groups.reduce((s,[i,,,y])=>s+[.35,.45,.2][i-1]*y,0)
      return [mean,target,...groups.map(d=>d[3])]
    })
    const dif=benefits[0].map((v,i)=>v-benefits[1][i])
    return [dif[0],Math.min(...dif.slice(2)),dif[1]]
  },
}
