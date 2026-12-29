export const cases: Record<string,(rows:number[][])=>number[]> = {
  '02':r=>{
    const base=[2,3].map(j=>r.slice(0,4).reduce((s,d)=>s+d[j]/4,0))
    const ux=(r[1][3]-r[3][3])/2,uy=(r[3][2]-r[1][2])/2
    const missed=r.slice(4).map(([yaw,,x,y])=>{
      const angle=Math.atan2(uy,ux)+yaw*Math.PI/180
      const radius=Math.hypot(ux,uy)
      return Math.hypot(x-base[0]-radius*Math.cos(angle),y-base[1]-radius*Math.sin(angle))
    })
    return [base[0],Math.hypot(ux,uy),Math.max(...missed)]
  },
  '06':r=>{
    const [a,b]=[0,1].map(i=>{
      const plus=r[2*i],minus=r[2*i+1]
      return [2,3].map(j=>(plus[j]-minus[j])/(plus[i]-minus[i]))
    })
    const det=a[0]*b[1]-a[1]*b[0]
    const q1=(.8*b[1]-.6*b[0])/det,q2=(.6*a[0]-.8*a[1])/det
    const speed=Math.min(1.5/Math.abs(q1),2/Math.abs(q2))
    return [.8*b[0]+.6*b[1],speed*q1,speed]
  },
  '09':r=>{
    const identify=(out:number,input:number)=>{
      const test=r.slice(0,4)
      return test.reduce((v,d)=>v+d[out]*d[input],0)/test.reduce((v,d)=>v+d[input]**2,0)
    }
    const m12=identify(2,1),g=identify(3,0)/m12
    const corrected=r.slice(4).map(d=>Math.abs(d[3]/g))
    return [m12,g,Math.max(...corrected)]
  },
  '13':r=>{
    const straight=(r[0][4]-r[1][4])/(r[0][1]-r[1][1])
    const spin=(r[2][4]-r[3][4])/(r[2][2]-r[3][2])
    const mean=(r[0][3]/r[0][1]+r[1][3]/r[1][1])/2
    const [_,l,t,,yaw]=r[5]
    return [mean,2*mean/spin,yaw-((spin+straight)*t-(spin-straight)*l)/2]
  },
}
