export const cases: Record<string,(rows:number[][])=>number[]> = {
  '02':r=>{
    const avg=(i:number)=>(r[i][2]+r[i][3]-r[0][2]-r[0][3])/2
    const E=(r[4][1]-r[1][1])*1e3/200/((avg(4)-avg(1))*1e-6)/1000
    return [E,(r[0][4]-r[3][4])/avg(3),r[6][2]-r[4][2]-avg(6)+avg(4)]
  },
  '05':r=>{
    const jump=(i:number)=>r[3][i]-r[2][i]
    const stiffness=20e3/(jump(3)-jump(2))
    return [40*(r[2][0]-r[0][0])/((r[2][3]-r[0][3])/1000*10000e-12)/1e9,stiffness,jump(4)-60e3/stiffness]
  },
  '08':r=>{
    const mid=r[3],L=r.at(-1)![0],s=(r.at(-1)![1]-r[0][1])/L
    const EI=600*L**3/(48*(r[0][1]+s*mid[0]-mid[1])*1e-3)
    const sag=(x:number)=>{const z=Math.min(x,L-x);return 600e3*z*(3*L*L-4*z*z)/(48*EI)-s*x-r[0][1]}
    let a=0,b=L
    for(let j=0;j<90;j++){const x=a+(b-a)/3,y=b-(b-a)/3;if(sag(x)>sag(y))b=y;else a=x}
    return [s,EI,(a+b)/2]
  },
  '11':r=>{
    const [,a,b,c]=r[4],gamma=2*b-a-c
    const phi=.5*Math.atan2(gamma,a-c)
    const principal=a*Math.cos(phi)**2+c*Math.sin(phi)**2+gamma*Math.cos(phi)*Math.sin(phi)
    return [gamma,principal,Math.max(...r.slice(5).map(([,x,d,y,f])=>d+f-x-y))]
  },
}
