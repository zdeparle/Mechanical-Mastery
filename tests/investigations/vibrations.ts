export const cases: Record<string,(rows:number[][])=>number[]> = {
  '03':r=>{
    const a=(k:number)=>Math.abs(r[k][1]-1.5),b=(k:number)=>Math.abs(r[k][2]-1.5)
    const delta=Math.log(a(0)/a(2))
    const force=1200*(b(0)**2-b(1)**2)/((b(0)+b(1))*2000)
    return [delta,force,b(0)*Math.exp(-delta*r[7][0]/(r[2][0]-r[0][0]))-b(7)]
  },
  '06':r=>{
    const h=(i:number,j:number)=>(r[j+1][i]-r[0][i])/r[j+1][j]
    const a=h(2,0),b=h(2,1),c=h(4,0),d=h(4,1)
    const x=(b*r[0][4]-d*r[0][2])/(a*d-b*c)
    const [p,q,x1,y1]=r[4]
    return [c,x,Math.hypot(x1-r[0][2]-p*a-q*b,y1-r[0][3])]
  },
  '10':r=>{
    const p=(id:number)=>(r[id][1]-r[id][3])/2
    const a=p(3)/1000
    const energy=[1,0,-1].reduce((x,h)=>x+.5*.5*(h*a*2*Math.PI*10)**2,0)
    return [p(0),energy*1000,Math.max(...r.slice(7).map(([,l,c,u])=>Math.abs(c-.5*(l+u))))]
  },
  '13':r=>{
    const inferred=(j:number)=>{
      const h=(r[j+1][0]-r[j-1][0])*.0005
      const acc=1e-3*((r[j+1][1]-r[j][1])/h-(r[j][1]-r[j-1][1])/h)/h
      return 2*acc+.5*r[j][1]
    }
    const h=(r[1][0]-r[0][0])/1000,coef=2/h**2
    return [inferred(3),inferred(7)-r[7][2],(2*coef+Math.abs(500-2*coef))*.000005]
  },
}
