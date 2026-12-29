export const answers:Record<string,()=>number[]>={
  '07':()=>{
    // Solve the assembled two-degree-of-freedom system, including initial strain.
    const kxx=900+500*.6**2,kyy=500*.8**2,kxy=500*.6*.8
    const det=kxx*kyy-kxy*kxy
    const fx=180+500*.1*.6,fy=120+500*.1*.8
    const x=(kyy*fx-kxy*fy)/det,y=(kxx*fy-kxy*fx)/det
    return [x,y,(.5*900*x*x+.5*500*(.6*x+.8*y-.1)**2),50-.6*160/.8, .6*160/.8]
  },
  '14':()=>{
    const g=200,kA=2,h=.20,L=h*2,k=kA/h
    // Solve nodal equilibrium, then integrate the independently known heat flux.
    function nodes(tip:number){
      const t2=(g*h/2+g*h/2)/(k/2+tip)
      return [30+(g*h+k*t2)/(2*k),30+t2]
    }
    const [mid,end]=nodes(0),linear=(30+mid)/2
    const exact=(x:number,tipPower:number)=>30+((g*L-tipPower)*x-g*x*x/2)/kA
    const [,cooled]=nodes(5),out=5*(cooled-30)
    return [end,k*(30-mid)-g*h/2,exact(.1,0)-linear,cooled,exact(L-out/g,out)]
  }
}
