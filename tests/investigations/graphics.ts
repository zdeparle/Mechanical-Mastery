export const cases: Record<string,(rows:number[][])=>number[]> = {
  '02':r=>{
    const sign=(r[3][4]-r[0][4])/(r[3][3]-r[0][3])
    const b=r.slice(0,4).reduce((s,v)=>s+v[4]-sign*v[3],0)/4
    const d=Math.hypot(...[0,1,3].map(j=>r[3][j]-r[1][j]))
    return [b,d,r[5][4]-sign*r[5][3]-b]
  },
  '06':r=>{
    const holes=r.map(v=>v[1]), pins=r.map(v=>v[3])
    const eligible=(h:number,p:number)=>h-p-3>=12&&h-p+3<=20
    function match(i:number,left:number[]):number {
      if(i===holes.length)return 0
      return Math.max(match(i+1,left),...left.map((p,k)=>eligible(holes[i],p)?1+match(i+1,left.filter((_,j)=>j!==k)):0))
    }
    return [Math.min(...holes.flatMap(h=>pins.map(p=>h-p-3))),20-12-2*(1.5+1.5),match(0,pins)]
  },
  '08':r=>{
    const [dx,dy]=[3,4].map(j=>r.reduce((n,v)=>n+v[j],0)/r.length)
    const diameter=(x:number,y:number)=>2*Math.sqrt(Math.max(...r.map(v=>(v[3]-x)**2+(v[4]-y)**2)))
    return [Math.hypot(dx,dy),diameter(0,0),diameter(dx,dy)]
  },
  '13':r=>{
    const values=r.map(([,a,b,c])=>(a-b+c-b)/2)
    const n=values.length,m=values.reduce((a,b)=>a+b,0)/n
    const u2=(values.reduce((a,d)=>a+d*d,0)-n*m*m)/(n*(n-1))
    return [m,Math.sqrt(u2),2*Math.sqrt(u2+1.4**2)]
  },
}
