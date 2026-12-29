export const cases: Record<string,(rows:number[][])=>number[]> = {
  '03':r=>{
    const n=r.slice(1).map((v,i)=>20000*(v[2]-r[i][2])/(v[1]-r[i][1]))
    const res=r.map((v,i)=>(n[i-1]||0)-(n[i]||0)-v[3])
    return [n[2],res[2],res.reduce((a,f,i)=>a+f*[0,0,.10,0,-.10,0][i],0)]
  },
  '08':r=>{
    const slope=(i:number,j:number,d:number,y:number)=>(r[j][y]-r[i][y])/(r[j][d]-r[i][d])
    const a=slope(0,2,2,3),b=slope(0,1,1,4)
    return [(a+b)*1000,(b-a)/2,(slope(4,5,2,3)+slope(3,5,1,4))*80]
  },
  '10':r=>{
    const p=(i:number)=>Math.log((r[i+1][2]-r[i][2])/(r[i+2][2]-r[i+1][2]))/Math.log(r[i][0]/r[i+1][0])
    const [a,b]=r.slice(-2),q=(b[0]/a[0])**2
    return [p(0),p(3),(b[2]-q*a[2])/(1-q)]
  },
  '13':r=>{
    const force=(x:number)=>x**3-30*x*x+200*x-192
    const tangent=(x:number)=>3*x*x-60*x+200
    const viable=r.filter(v=>Math.abs(force(v[1]))<=.5&&v[2]<=1)
    let a=0,b=10
    for(let k=0;k<70;k++){const x=(a+b)/2;if(tangent(x)>0)a=x;else b=x}
    return [Math.max(...r.map(v=>Math.abs(force(v[1])))),Math.min(...viable.map(v=>tangent(v[1]))),a]
  },
}
