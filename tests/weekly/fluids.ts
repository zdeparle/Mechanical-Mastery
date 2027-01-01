// Independent calculations in the answer units. Midpoint integration
// checks the hydrostatic resultant and area-weighted velocity profile.
function integrate(f:(x:number)=>number,a=0,b=1){
  const h=(b-a)/8192
  let s=0
  for(let i=0;i<8192;i++)s+=f(a+(i+.5)*h)*h
  return s
}
export const values:Record<string,()=>number[]>={
  '01':()=>[1.7/(2e-3),.012/1000*1e6,.4/(.5e-3/.06)],
  '02':()=>[99.3-18,3*9.81,9.81*.2*(3.5-1)],
  '03':()=>[9.81*2*2,integrate(z=>z*z,0,3)/integrate(z=>z,0,3),.08*950],
  '04':()=>[(2+2*2)*2,(1+3*5)-(1+3*4),.5*(6-2)],
  '05':()=>[.04**2/.02**2,2.5-(.5+.8),integrate(r=>12*r*(1-r*r))],
  '06':()=>[2*(15-0),2*(0-5),4*(.25*12-0)],
  '07':()=>[Math.sqrt(32000/500),9.81*2,5*9.81*6*4/3],
  '08':()=>[integrate(s=>1.2*s),4000*Math.PI*.004**2/(4*Math.PI*.008),3.75*(.5**-4)],
  '09':()=>[1.5*.03/1.5e-6,4/(1/3),15*Math.sqrt(1/25)],
  '10':()=>[2*12/((4/3)*.2*15**2),integrate(y=>1-y/10,0,10),1.5*2e3*.004],
  '11':()=>[4*(16/1600),.02*(20/.04)*.5,(.5+1+1.5)*4/20],
  '12':()=>[Math.sqrt((25-5)/(.4+.4)),(105-5)/10-3-1,1+.4+.2**2],
  '13':()=>[170/340,300*(1+(.4/2)),Math.exp(1.4/.4*Math.log(5/6))],
  '14':()=>[1e3*(16e3/(4e3*5))/1000,1.8/(1+Math.sqrt(16/4)),1*10*6/.75]
}
