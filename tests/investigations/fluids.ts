export const cases: Record<string,(rows:number[][])=>number[]> = {
  '03':r=>{
    const gm=(group:number)=>{
      const trials=r.filter(d=>d[0]===group)
      const covariance=trials.reduce((s,[,x,y])=>s+x*y/1000,0)
      const variance=trials.reduce((s,[,x])=>s+x*x,0)
      return 3*variance/(150*covariance)
    }
    return [gm(1),gm(2),1000*(gm(1)-gm(2)-30*.15/150)]
  },
  '06':r=>{
    const mass=r.map(([a,b,v])=>Math.PI*(b-a)*(a+b)*1e-3*v)
    const force=mass.reduce((s,m,i)=>s+m*r[i][2],0)
    const bulk=mass.reduce((s,m)=>s+m,0)/(Math.PI*r[r.length-1][1]**2*1e-3)
    return [bulk,force,force/(bulk*mass.reduce((s,x)=>s+x,0))]
  },
  '09':r=>{
    const coefficient=([,l,u,,f]:number[])=>f/(1000*(l*u)**2)
    const reynolds=([,l,u,nu]:number[])=>1e6*l*u/nu
    const scale=(.64/r[4][1])**3
    return [reynolds(r[4])/reynolds(r[0]),100*(coefficient(r[5])/coefficient(r[2])-1),r[4][4]*scale]
  },
  '11':r=>{
    const d=(index:number)=>r.map(a=>a[index]-a[1])
    const baseline=d(2),higher=d(3)
    const g=(baseline[0]-baseline[2]+baseline[5]-baseline[7])/4
    const pressure=1000*2*2/2/1000
    const k=(baseline[0]-baseline[7]-6*g)/pressure
    return [g*.04/pressure,k,higher[0]-higher[7]]
  },
}
