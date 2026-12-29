export const cases: Record<string,(rows:number[][])=>number[]> = {
  '03':r=>{
    const [mx,my,mz,w]=r.reduce(([a,b,c,d],[x,y,u,v,f])=>[a+y*f,b-x*f,c+x*v-y*u,d-f],[0,0,0,0])
    return [mx/1000,my/w,mz/1000]
  },
  '06':r=>{
    let force=0,moment=0,approx=0
    for(let k=1;k<r.length;k++){
      const [a,p]=r[k-1],[b,q]=r[k],h=b-a
      const mid=(a+b)*(p+q)/4
      force+=h*(p+q)/2
      moment+=h*(a*p+4*mid+b*q)/6
      approx+=h*(a*p+b*q)/2
    }
    return [force,moment,(approx-moment)/r.at(-1)![0]]
  },
  '10':r=>{
    const slope=(a:number,b:number)=>(r[b][2]-r[a][2])/(r[b][0]-r[a][0])
    const left=slope(0,2),mid=slope(3,5),right=slope(5,7)
    return [left-mid,r[2][2]-r[3][2],-right]
  },
  '14':r=>{
    const slope=100*(r[5][1]-r[3][1])/(r[5][0]-r[3][0])
    const f=r.slice(1,-1).reduce((s,v)=>s+(v[2]-v[3])/2,0)/(r.length-2)
    const k=((r[5][2]+r[5][3])-(r[1][2]+r[1][3]))/(2*(r[5][0]-r[1][0]))
    return [slope,f,10/k]
  },
}
