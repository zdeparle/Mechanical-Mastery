export const cases: Record<string,(rows:number[][])=>number[]> = {
  '03':r=>{
    const a=(r[0][1]-r[4][1])/2,d=(r[0][1]+r[4][1])/2-r[2][1]
    let lo=a,hi=1000
    for(let k=0;k<80;k++){const m=(lo+hi)/2;if(m-Math.sqrt(m*m-a*a)>d)lo=m;else hi=m}
    const pairs=r.slice(5).map(([t,x])=>Math.abs(x-r.find(v=>v[0]===360-t)![1]))
    return [a,hi,Math.max(...pairs)]
  },
  '06':r=>{
    const w=(r[1][2]-r[0][2])/(r[1][0]-r[0][0])
    const residual=([s,g,c]:number[])=>c-w*s-(1-w)*g
    const b=r.slice(0,4).reduce((t,v)=>t+residual(v),0)/4
    return [1/w-1,b,Math.max(...r.slice(4).map(v=>Math.abs(residual(v)-b)))]
  },
  '09':r=>{
    const bending=(v:number[])=>Math.hypot(v[1],v[2])
    const stress=(m:number,t:number,d:number)=>16000*Math.sqrt(4*m*m+3*t*t)/(Math.PI*d**3)
    const peaks=r.slice(1).map((v,i)=>{
      const x=(v[0]+r[i][0])/2,d=x>300&&x<500?28:32,t=x>200&&x<400?80:0
      return stress(Math.max(bending(v),bending(r[i])),t,d)
    })
    return [Math.max(...r.map(bending)),stress(bending(r[3]),0,28),Math.max(...peaks)]
  },
  '13':r=>{
    const turns=r.map(([t,v])=>Math.abs(t*v))
    const N=turns.reduce((x,y)=>x+y,0)
    const D=r.reduce((a,v,i)=>a+turns[i]*(v[2]/12)**3/1e6,0)
    return [N,12*Math.cbrt(D*1e6/N),r.reduce((a,v)=>a+v[0],0)/(60*D)]
  },
}
