export const cases: Record<string,(rows:number[][])=>number[]> = {
  '02':r=>{
    const line=(condition:number)=>{
      const data=r.filter(([c,t])=>c===condition&&(t===1||t===4))
      const y=data.map(([,,p,b,z])=>z/(p-b))
      const slope=(y[1]-y[0])/(data[1][1]-data[0][1])
      return [slope,y[0]-slope]
    }
    const [a,c]=line(1),[b,d]=line(2)
    return [1/(a*1000*.0025),c-d,(d+b*r[6][1])*(r[6][2]-r[6][3])]
  },
  '06':r=>{
    const amplitude=([,u,v]:number[])=>(u-20)/2+(v-20)/Math.sqrt(2)
    const first=amplitude(r[0]),next=amplitude(r[5])
    const decay=Math.log(first/next)/r[5][0]
    const alpha=decay/(Math.PI/20)**2
    let lo=0,hi=100
    for(let i=0;i<60;i++){
      const middle=(lo+hi)/2
      if(first*Math.exp(-decay*middle)>30)lo=middle;else hi=middle
    }
    return [first,alpha,hi]
  },
  '10':r=>{
    const scale=5.67e-8
    const [[,t1,j1],,,,,[,t6,j6]]=r
    const [,t5,j5]=r[4]
    const s=(j1-j5)/(t1**4-t5**4)
    const temperature=((j1-s*t1**4)/(scale-s))**.25
    return [1-s/scale,temperature,(j6-r[2][2])/(s*(500**4-t6**4))]
  },
  '12':r=>{
    const bypass=r.slice(0,3).map(([,hi,ho,ci,co])=>1-2*(hi-ho)/3/(co-ci))
    const ua=([,hi,ho,ci,co,mix]:number[],wrong=false)=>{
      const a=hi-(wrong?mix:co),b=ho-ci
      return 2*(hi-ho)*(a===b?1/a:Math.log1p((a-b)/b)/(a-b))
    }
    return [bypass.reduce((s,b)=>s+b,0)/3,ua(r[0],true),(ua(r[3])+ua(r[4]))/2]
  },
}
