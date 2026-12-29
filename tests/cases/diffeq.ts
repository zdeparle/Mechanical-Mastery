export const answers:Record<string,()=>number[]>={
  '07':()=>{
    // Fourth-order Runge–Kutta integration with 0.01 s steps. No use of the geometric fixed-point formula.
    const interval=(x:number,w:number,air:number,h:number,s:number)=>{
      const rate=(T:number)=>(w-h*(T-air))/60
      for(let j=0;j<s*100;j++){
        const a=rate(x),b=rate(x+.005*a),c=rate(x+.005*b),d=rate(x+.01*c)
        x+=.01*(a+2*b+2*c+d)/6
      }
      return x
    }
    const print=(x:number)=>interval(x,24,0,1.5,24)
    const settled=(air:number,h:number)=>{
      let x=0
      for(let j=0;j<28;j++)x=print(interval(x,0,air,h,36))
      return x
    }
    return [print(0),settled(0,1.5),settled(2,3)]
  },
  '14':()=>{
    // Find the root in diffusivity space from each measured ratio.
    function infer(multiplier:number,ratio:number){
      let l=0,h=20
      for(let i=0;i<75;i++){
        const d=(l+h)/2
        if(Math.exp(-d*105*multiplier*(Math.PI/120)**2)>ratio)l=d
        else h=d
      }
      return (l+h)/2
    }
    const first=infer(1,10/15)
    const field=(B:number)=>[15,B].reduce((s,v,i)=>s+v*Math.sin((i+1)*Math.PI/4)*Math.exp(-first*105*((i+1)*Math.PI/120)**2),0)
    const ratios=(2.40/(2*4.5))/(10/15)
    return [first,Math.max(field(-5.5),field(5.5)),infer(3,ratios)]
  }
}
