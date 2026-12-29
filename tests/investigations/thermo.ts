export const cases: Record<string,(rows:number[][])=>number[]> = {
  '02':r=>{
    const h=r.map(([,v])=>200+2500*(v-.001))
    const gap=r.slice(0,5).map((d,i)=>h[i]-d[2])
    const delayed=r.slice(5).map((d,i)=>Math.abs(h[i+4]-d[2]))
    return [(h[4]-h[0])/200,Math.max(...gap),Math.max(...delayed)]
  },
  '05':r=>{
    const work=(start:number,end:number,b:number)=>r.slice(start+1,end+1).reduce((w,[i,v,p])=>w+(v-r[i-1][1])*((p+r[i-1][2])/2+b),0)
    const heat=(b:number)=>work(0,3,b)+1.5*((r[3][2]+b)*r[3][1]-(r[0][2]+b)*r[0][1])
    const offset=(r[3][3]-r[0][3]-heat(0))/(heat(1)-heat(0))
    return [work(0,3,0),offset,work(0,r.length-1,offset)]
  },
  '08':r=>{
    const totals=r.map(([i,m,b,t,y],j)=>({inlet:1.05*b*(m-(j?r[j-1][1]:1)),u:.75*m*t,wall:y,order:i}))
    const h=totals.filter(item=>item.order<=4).reduce((s,item)=>s+item.inlet,0)
    const heat=(h+.75*300-totals[3].u)/(totals[3].wall-300)
    const out=totals.reduce((s,item)=>s+item.inlet,.75*300)-totals[4].u-heat*(totals[4].wall-300)
    return [h,heat,out]
  },
  '13':r=>{
    const f=.030
    const [h1,h2,h3,h4,h5,h6]=r.map(d=>d[2])
    const cooling=(h3-h4-h3+h2)*f
    if(h5!==h6||h1-h6!==cooling/f)throw new Error('Cycle does not close')
    return [f*(h4-h5),cooling,cooling/((h3-h2)*f/.9+.12)]
  },
}
