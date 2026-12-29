export const cases: Record<string,(rows:number[][])=>number[]> = {
  '02':r=>{
    const forces=r.map(([s,t,u,v])=>{
      const f=6*(v-u)*(v+u)/s
      const y0=12*t*u*u/s,y1=12*t*v*v/s
      return [f,(y0+y1)/2,Math.max(Math.hypot(f,y0),Math.hypot(f,y1))]
    })
    return [forces[3][0],forces[3][1],Math.max(...forces.map(v=>v[2]))]
  },
  '05':r=>{
    const base=(r[0][1]+r.at(-1)![1])/2
    let impulse=0
    for(let i=2;i<r.length-1;i++)impulse+=((r[i][1]+r[i-1][1])/2-base)*(r[i][0]-r[i-1][0])/1000
    const net=impulse-.5*9.8*(r.at(-2)![0]-r[1][0])/1e3
    return [impulse,-2.4+net/.5,.5*(.742+2.4)-net]
  },
  '09':r=>{
    const torques=r.map(([,x,y,u,v])=>.2*(v-y)/.4)
    const forces=r.map(([,x,y,u,v])=>2*(v+y))
    const e=(torques[1]-torques[3])/(forces[1]-forces[3])
    return [Math.sqrt((r[2][1]-r[2][3])/.4),1000*e,torques[5]-e*forces[5]]
  },
  '12':r=>{
    const split=(x:number[][])=>{
      const equal=x.filter(([s,t])=>s*t>0).map(v=>v[2])
      const opposite=x.filter(([s,t])=>s*t<0).map(v=>v[2])
      const p=equal[0]+equal[1],q=opposite[0]+opposite[1]
      return [(p+q)/4,(p-q)/4]
    }
    const [b,m]=split(r.slice(0,4)),J=m/Math.abs(r[0][0]*r[0][1])
    return [b,J,split(r.slice(4))[1]-J*Math.abs(r[4][0]*r[4][1])]
  },
}
