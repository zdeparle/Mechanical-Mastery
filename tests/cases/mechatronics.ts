export const answers:Record<string,()=>number[]>={
  '07':()=>{
    const dt=(65536-61200+8164)*1e-6
    const rev=100/(250*4)
    const emf=.125*rev*2*Math.PI/dt
    return [dt*1000,rev*8/dt,emf+2*1.5,emf-3,emf*1.5-2*1.5**2]
  },
  '14':()=>{
    function history(delay:boolean){
      let x=0,old=0,n=0,vals:number[]=[]
      while(n++<5){
        const measure=delay?old:x
        const command=Math.min(40,Math.max(-40,80*(1-measure)))
        old=x
        x+=command*.01
        vals.push(x)
      }
      return vals
    }
    const x=history(false),z=history(true)
    return [x[2],1000*(1-x[3]),x[4],z[2],Math.max(...z)-1]
  }
}
