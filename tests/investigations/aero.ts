export const cases: Record<string,(rows:number[][])=>number[]> = {
  '02':r=>{
    const re=r.map(([,l,u])=>l*u/(1e3*1.5e-5))
    const calc=([,l,u,y,z]:number[],delta=0)=>(y-z+delta)/(1.25/2*u*u*l*l/1000)
    const mate=re.findIndex((v,i)=>i!==2&&Math.abs(v-re[2])<.001)
    return [re[mate],calc(r[3])-calc(r[2]),calc(r[1],.2)-calc(r[0],-.2)]
  },
  '04':r=>{
    const samples=r.filter(([radius])=>radius===25||radius===30)
    const U=samples.reduce((s,[,f,g])=>s+(f+g)/4,0)
    const a=samples.reduce((s,[x,f])=>s+x*Math.sqrt(1-f/U)/2,0)
    const test=r.find(d=>d[0]===60)!
    return [U,a,(test[3]-U*(1-(a/test[0])**2))/(1-(a/test[0])**2)]
  },
  '08':r=>{
    const first=r[2][1]
    const mean=1.328/Math.sqrt(10*first/1.5e-5)
    const pressure=.5*1.2*10**2
    const [x,y,,d]=r[r.length-1]
    const total=(j:number)=>r.reduce((s,row)=>s+row[j],0)
    return [1000*pressure*.2*first*mean,d*.001/(pressure*.2*(y-x)),(total(3)-total(2))/total(2)*100]
  },
  '13':r=>{
    const [a,b]=r.filter(([t])=>t===0||t===6)
    const dm=b[2]-a[2],dn=b[1]-a[1]
    const hn=.25-dm/dn
    const target=.27
    const c=a[1]+(a[2]+(target-.25)*a[1])/(hn-target)
    const index=r.findIndex(d=>d[3]<0)
    const d=r[index-1],e=r[index]
    const t=(d[3]*e[0]-e[3]*d[0])/(d[3]-e[3])
    return [hn,c,t]
  },
}
