export const cases: Record<string,(rows:number[][])=>number[]> = {
  '02':r=>{
    const m=r.map(([,v,a])=>v/a),t=r.map(v=>v[3])
    const n=Math.log((t[2]-t[1])/(t[1]-t[0]))/Math.log(m[1]/m[0])
    const b=(t[0]*m[2]**n-t[2]*m[0]**n)/(m[2]**n-m[0]**n)
    const idx=[4,5,6],B=idx.reduce((a,k)=>a+(t[k]-b)*m[k]**n,0)/idx.reduce((a,k)=>a+m[k]**(2*n),0)
    return [n,b,B]
  },
  '05':r=>{
    const i=(k:number)=>r[k][2]
    const K=(i(5)-i(3))/(r[5][0]*(r[5][1]-r[3][1]))
    const z=(r[3][0]*i(0)-r[0][0]*i(3))/(r[3][0]-r[0][0])
    return [K,z,(i(3)-i(1))*1.5]
  },
  '08':r=>{
    const areas=r.map(([,a,b,c,d])=>Math.sqrt((a*a+b*b)*(c*c+d*d)-(a*c+b*d)**2))
    return [areas[3],r.length*10*10*1.8/areas.reduce((s,t)=>s+t,0),r[5][5]-180/areas[5]]
  },
  '12':r=>{
    const width=3*2/Math.sqrt(4)*Math.SQRT2
    const first=r.find(v=>Math.abs(v[1]-v[2])>width)![0]
    return [width,first,Math.max(...r.map(v=>Math.abs(v[1]+v[2])/2))]
  },
}
