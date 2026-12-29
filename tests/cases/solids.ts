export const answers:Record<string,()=>number[]>={
  '07':()=>{
    // Integrate the torque of circular rings with shear proportional to radius.
    // Simpson quadrature is exact for the cubic integrand.
    const stiffness=(a:number,b:number,G:number)=>{
      const d=(r:number)=>2*Math.PI*G*r**3/.6
      return (b-a)*(d(a)+4*d((a+b)/2)+d(b))/6
    }
    const core=stiffness(0,.012,26e9),tube=stiffness(.013,.016,78e9)
    const rotate=(gap:number)=>{
      let l=0,h=.15
      for(let i=0;i<80;i++){
        const a=(h+l)/2
        if(core*a+tube*Math.max(0,a-gap)<148)l=a
        else h=a
      }
      return (l+h)/2
    }
    const a=rotate(0)
    return [148-core*a,a*180/Math.PI,rotate(Math.PI/720)*180/Math.PI]
  },
  '14':()=>{
    // Transform plane stress and compute the invariant from principal values.
    const ex=620e-6,ey=(737-303)*1e-6-ex,nu=.30,E=208000
    const sx=E*(ex+nu*ey)/(1-nu**2)
    const tau=E*(737+303)*1e-6/(2*(1+nu))
    const torque=2*Math.PI*tau*14**3/4/1e3
    const vm=(x:number)=>{
      const a=x/2,r=Math.hypot(a,tau)
      return Math.hypot(2*r,a+r,a-r)/Math.SQRT2
    }
    return [tau,torque,Math.max(vm(sx-55),vm(-sx-55))]
  }
}
