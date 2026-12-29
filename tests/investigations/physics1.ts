export const cases: Record<string,(rows:number[][])=>number[]> = {
  '02':r=>{
    const h=r[2][0]-r[1][0]
    const vx=(i:number)=>(r[i+1][1]-r[i][1])/h
    const v=(r[4][1]-r[0][1]-r[4][2]+r[0][2])/(r[4][0]-r[0][0])
    const t=r[6][0]-r[0][0]
    return [(vx(2)-vx(1))/h,v,r[0][3]+(r[1][3]-r[0][3])*t/h+4.9*t*(h-t)]
  },
  '05':r=>{
    const work=(col:number)=>r.slice(1).reduce((w,p,j)=>w+(p[col]+r[j][col])*(p[0]-r[j][0])/2000,0)
    const q=work(1)-work(2)
    return [work(1),q,q/.4]
  },
  '08':r=>{
    const work=([a,b,m]:number[])=>(m-.08)*(b-a)
    const I=2*(work(r[0])+work(r[1]))/(r[1][4]**2-r[0][3]**2)
    const extra=(v:number[])=>I*(v[4]-v[3])*(v[4]+v[3])/2-work(v)
    return [I,extra(r[2]),extra(r[3])/(r[3][1]-r[3][0])]
  },
  '13':r=>{
    const slope=(k:number)=>r.slice(1,4).reduce((a,v,i)=>a+(v[k]-r[i][k])/(v[0]-r[i][0]),0)/3000
    const b=slope(1),c=slope(2)
    const density=.005/((c/b)**2-1)
    return [1/b,density/b**2,density*1000]
  },
}
