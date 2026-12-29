export const answers:Record<string,()=>number[]>={
  '07':()=>{
    const head=3.50
    const jets=(h:number,w:number)=>{
      const east=Math.sqrt(2*9.81*h/1.4)
      const west=Math.sqrt(2*9.81*h/2.1)
      const me=1000*320e-6*east
      const mw=1000*w*1e-6*west
      return {mass:me+mw,force:mw*west-me*east}
    }
    const wet=jets(head,440)
    let lo=0,hi=10
    for(let i=0;i<70;i++){
      const h=(lo+hi)/2
      if(jets(h,.65*440).mass<wet.mass)lo=h
      else hi=h
    }
    return [wet.mass,wet.force,(lo+hi)/2]
  },
  '14':()=>{
    // Reconstruct dynamic loss with Darcy f = 64/Re and solve in branch flow.
    const drop=(ml:number,viscosity:number)=>{
      const speed=ml*1e-6/(Math.PI*.002**2)
      const re=880*.004*speed/viscosity
      return 64/re*1.8/.004*.5*880*speed**2/1000
    }
    let lo=0,hi=10
    for(let i=0;i<70;i++){
      const sample=(lo+hi)/2
      const p=drop(sample,.025)
      if(92-.3*(sample+Math.sqrt(p/1.6))**2>p)lo=sample
      else hi=sample
    }
    return [drop(5,.025),(lo+hi)/2,drop(4.8,.05)]
  }
}
