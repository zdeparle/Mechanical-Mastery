/** Test calculations only. The examples use fictional measurements or supplied ideal laws.
 * Native units appear in labels or in the variable names.
 */
import { strict as assert } from 'node:assert'

const {abs,cos,sin,PI,sqrt,log,exp,hypot}=Math
const sum=(values:number[])=>values.reduce((result,value)=>result+value,0)
function integrate(fn:(x:number)=>number,start:number,end:number){
  const n=1024,h=(end-start)/n
  let total=fn(start)+fn(end)
  for(let i=1;i<n;i++)total+=(i%2?4:2)*fn(start+i*h)
  return total*h/3
}
function root(fn:(x:number)=>number,lo:number,hi:number){
  const sign=Math.sign(fn(lo))
  assert(sign*Math.sign(fn(hi))<0)
  for(let i=0;i<64;i++){
    const m=(lo+hi)/2
    if(sign*fn(m)>0)lo=m
    else hi=m
  }
  return (lo+hi)/2
}

export function verify(){
  let count=0
  function near(label:string,actual:number,expected:number,tolerance=1e-10*Math.max(1,abs(expected))){
    assert(Number.isFinite(actual)&&abs(actual-expected)<=tolerance,label+' gave '+actual+' vs '+expected+' ± '+tolerance)
    count++
  }
  {
    // chemistry/03. Build four normalized tetrahedral directions and add all four vectors.
    const p=(a:number,b:number)=>[0,1,2].map(i=>
      sum([[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map((v,j)=>(j<2?a:b)*v[i]/sqrt(3))))
    const net=p(1.60,1),magnitude=hypot(...net)
    near('bond excess',1.60-1,.60)
    near('squared net',magnitude**2,.48)
    near('tetrahedral magnitude',magnitude,.693,.0005)
    near('bisector degrees',180/PI*Math.acos(sum(net)/(sqrt(3)*magnitude)),54.74,.005)
    near('symmetric control',hypot(...p(1,1)),0)
    near('reversed x',p(1,1.60)[0],-net[0])
  }
  {
    // chemistry/06. Price each heat contribution for the whole batch before summing.
    const amount=.25
    const heat=[80*(350-300),25000,40*(400-350)].map(q=>q*amount/1000)
    near('sensible product energy per mole', (heat[0]+heat[2])/amount,6)
    near('hot vapor kJ',sum(heat),7.75)
    near('product kJ/mol',sum(heat)/amount,31)
    const release=65*amount
    near('reaction kJ',release,16.25)
    near('contents kJ',sum(heat)-release,-8.50)
    near('sink reserve kJ',9-release+sum(heat),.50)
  }
  {
    // chemistry/13. Compare two reduction potentials evaluated separately.
    const volts=(x:number)=>-.170+.0257/3*log(x)-(-.200+.0257/2*log(1))
    near('transfer electrons',3*2,2*3)
    near('standard mV',volts(1)*1000,30)
    near('diluted mV',volts(.01)*1000,-9.45,.005)
    const edge=root(volts,.01,1)
    near('zero of cell voltage',edge,.0301,.00005)
    assert(volts(edge*.99)<0&&volts(edge*1.01)>0)
  }
  {
    // materials/02. Forward predict the two detector readings for a fixed test wavelength in nm.
    const wavelength=.154,spacing=wavelength/(2*sin(PI/6))
    const predicted=(strain:number,drift:number)=>360/PI*Math.asin(wavelength/(2*spacing*(1+strain)))+drift
    const delta=80.20-80,adjusted=root(e=>predicted(e,delta)-59.80,0,.02)
    const raw=root(e=>predicted(e,0)-59.80,0,.02)
    near('zero drift degrees',delta,.20)
    near('corrected Bragg angle',predicted(adjusted,0)/2,29.80)
    near('corrected strain',adjusted,.006089,.0000005)
    near('corrected percent',100*adjusted,.609,.0005)
    near('apparent strain',raw,.003034,.0000005)
    near('specimen movement degrees',predicted(adjusted,0)-predicted(0,0),-.40)
    assert(adjusted>.005&&raw<.005)
  }
  {
    // materials/08. Pick any gauge dimensions consistent with 1 cm³.
    const area=20,length=50,force=150*area
    near('tension work J',force*(.2*length)/1000,30)
    const sigma=(strain:number)=>force/(area/exp(strain))
    near('Cauchy work J',integrate(sigma,0,log(1.2)),30)
    near('end stress MPa',sigma(log(1.2)),180)
    near('rectangle J',sigma(log(1.2))*log(1.2),32.8,.05)
  }
  {
    // materials/13. Resolve a 100 N test on 20 mm² into serial extensions.
    const E=(65*10+5*10)/20
    const travel=(b:number)=>100/20*((250-b)/(E*1000)+b/5000)
    near('axial GPa',E,35)
    near('increase %',100*(travel(10)/travel(0)-1),24)
    near('limit mm',root(b=>travel(b)-1.1*travel(0),0,10),25/6)
    near('matrix-only ratio',travel(250)/travel(0),7)
  }
  {
    // thermo/02. Infer gas masses from total volume rather than the quality rule.
    const V=(kg:number,f:number,g:number)=>(2-kg)*f+kg*g
    const gas=(v:number,f:number,g:number)=>root(x=>V(x,f,g)-v,0,2)
    const a=gas(2.6,1,101),b=gas(2.6,1.2,41.2)
    near('rigid specific volume',V(a,1,101)/2,1.30)
    near('cold vapor g',1000*a,6)
    near('warm vapor g',1000*b,5)
    near('cold quality',a/2,.003)
    near('warm quality',b/2,.0025)
    near('vapor volume L',b*41.2,.206)
    near('liquid volume L',(2-b)*1.2,2.394)
    near('crossover L/kg',root(v=>gas(2*v,1,101)-gas(2*v,1.2,41.2),1.21,1.5),4/3)
  }
  {
    // thermo/06. Integrate separate contributions to the third velocity moment.
    const speeds=[5,15],m=speeds.map(v=>1000*.0002*v)
    near('slow kg/s',m[0],1)
    near('fast kg/s',m[1],3)
    const mean=sum(speeds)/2
    const incoming=sum(speeds.map(v=>.5*1000*.0002*v**3))
    near('exit velocity',mean,10)
    near('incoming W',incoming,350)
    near('outgoing W',.5*sum(m)*mean*mean,200)
    near('decrease W',incoming-.5*sum(m)*mean*mean,150)
  }
  {
    // thermo/10. Integrate entropy along each path and solve a common endpoint.
    const reversible=root(t=>integrate(x=>5/x,450,t)+integrate(x=>5/x,288,t),288,450)
    const contact=root(t=>5*(t-450)+5*(t-288),288,450)
    near('reversible K',reversible,360)
    near('direct K',contact,369)
    near('hot kJ',5*(450-reversible),450)
    near('cold kJ',5*(reversible-288),360)
    near('shaft kJ',10*(contact-reversible),90)
  }
  {
    // fluids/03. Integrate pressure head down the cylinder.
    const g=9.81
    const head=(d:number)=>g*(800*(.300-d)+1000*d)
    const depth=(kg:number)=>root(d=>.01*head(d)-kg*g,0,.300)
    near('upper fluid alone kg',.01*head(0)/g,2.4)
    near('initial water m',depth(2.7),.15)
    near('final water m',depth(2.8),.20)
    near('descent mm',1e3*(depth(2.8)-depth(2.7)),50)
    near('restoring N/m',.01*(head(.25)-head(.15))/.10,19.62)
    near('extra N',.01*(head(.20)-head(.15)),.981)
  }
  {
    // fluids/04. Measure angles from endpoints after small forward and backward time steps.
    const angle=(s:number,dt:number)=>Math.atan2(s+dt*(-1-2*s),1+dt*(2+3*s))
    const spin=(s:number)=>(angle(s,1e-6)-angle(s,-1e-6))/2e-6
    near('first line rad/s',spin(-1),0,1e-8)
    near('second line rad/s',spin(1),-4,1e-8)
    near('mean spin rad/s',(spin(1)+spin(-1))/2,-2,1e-8)
    const area=(t:number)=>(1+2*t)*(1-2*t)+3*t*t
    near('fractional area rate',(area(1e-6)-area(-1e-6))/2e-6,0,1e-8)
    assert(hypot(1-.001,-1+.001)<sqrt(2))
  }
  {
    // fluids/08. Use dimensional integrals on an arbitrary test tube.
    const R=.012,U=3,mu=.1
    const rate=(a:number)=>integrate(r=>2*PI*r*U*(1-(r/R)**2),0,a)
    const dissipate=(a:number)=>integrate(r=>2*PI*r*mu*(2*U*r/R**2)**2,0,a)
    near('core flow',rate(R/2)/rate(R),7/16)
    near('core dissipation',dissipate(R/2)/dissipate(R),1/16)
    near('wall annulus dissipation',1-dissipate(R/2)/dissipate(R),15/16)
  }

  {
    // heat/03. Integrate conductivity numerically from the face to the unknown center.
    const k=(T:number)=>2*(1+.020*(T-40))
    const rhs=integrate(x=>1.56e6*x,0,.010)
    const center=root(T=>integrate(k,40,T)-rhs,40,95)
    near('variable-k center C',center,70)
    near('rise K',center-40,30)
    near('constant-k center C',40+rhs/k(40),79)
    near('core k',k(center),3.2)
    near('interval k',rhs/(center-40),2.6)
    assert(40+rhs/k(40)>75&&center<=75)
  }
  {
    // heat/04. Integrate side heat loss at the trial root temperature and close the contact balance.
    const G=integrate(x=>8*Math.cosh(20*(.05-x))/Math.cosh(1),0,.05)
    const heat=(R:number)=>root(q=>G*(36-R*q)-q,0,20)
    near('fin conductance W/K',G,.30464,.000005)
    near('asymptotic transfer W',root(q=>.4*(36-2*q)-q,0,20),8)
    near('current heat W',heat(2),6.81,.005)
    near('allowable resistance K/W',root(r=>heat(r)-8,.01,2),1.2174,.00005)
    near('maximum total K/W',36/8,4.5)
    near('at limiting root K',36-2*8,20)
    assert(heat(1.20)>8&&heat(2)<8&&G<.4)
  }
  {
    // heat/10. Use a three-resistance enclosure network instead of solving for both radiosities.
    const inner=(1-.80)/(.80*.1),gap=1/.1,outer=(1-.25)/(.25*.4)
    const q=(1200-400)/(inner+gap+outer)
    near('view to sphere',.10/.40,.25)
    near('wall self-view',1-.10/.40,.75)
    near('gray transfer W',q,40)
    near('black-wall transfer W',(1200-400)/(inner+gap),64)
    near('small sphere J1',1200-q*inner,1100)
    near('wall J2',400+q*outer,700)
    near('wall irradiation',400+q*outer+q/.4,800)
    assert(q<50&&(1200-400)/(inner+gap)>50)
  }
  {
    // energy/03. Integrate differential reversible refrigerators as the stream cools.
    const work=integrate(T=>2*(300/T-1),250,300)
    const fixed=integrate(()=>2*(300/250-1),250,300)
    const loss=integrate(T=>2/T,250,300)
    near('stream cooling kW',integrate(()=>2,250,300),100)
    near('minimum work kW',work,9.39,.005)
    near('fixed-temperature cycle kW',fixed,20)
    near('entropy transfer kW/K',loss,.36464,.000005)
    near('evaporator entropy kW/K',(100+fixed)/300,.400)
    near('lost exergy kW',300*(.40-loss),10.61,.005)
    near('exergy identity',fixed-work,300*(.40-loss))
    assert(work<15&&fixed>15)
  }
  {
    // energy/06. The net work gain is the extra heater input less the exhaust rise.
    const quality=(h:number)=>(h-200)/2400
    const W=(h:number)=>1000+300-(h-2200)
    near('lower exhaust h',root(h=>quality(h)-.90,2200,2600),2360)
    near('upper exhaust h',root(h=>W(h)/3300-1000/3000,2200,2600),2400)
    near('minimum net work',W(2400),1100)
    near('highest rejection',3300-W(2400),2200)
    near('interior rejection',3300-W(2380),2180)
    near('interior output',W(2380),1120)
    near('cycle efficiency %',100*W(2380)/3300,33.94,.005)
    near('exhaust x',quality(2380),.908,.0005)
  }
  {
    // energy/10. Sweep the heating meters forward and invert at each COP endpoint.
    const meter=(B:number,c:number)=>20+B+(900-B)/c
    near('low backup kWh',root(b=>meter(b,2.8)-420,0,400),122.22,.005)
    near('high backup kWh',root(b=>meter(b,3.2)-420,0,400),172.73,.005)
    const implied=root(c=>meter(100,c)-420,1,4)
    near('pump consumption kWh',800/implied,300)
    near('reported COP',implied,2.67,.005)
    assert(implied<2.80)
  }
  {
    // aero/02. Verify the similarity ratios using normalized prototype density and sound speed.
    const Re=(rho:number,V:number,c:number)=>rho*V*c/1.5e-5
    const cycles=(f:number,c:number,V:number)=>f*c/V
    const reference=cycles(3,1.2,12)
    near('reference cycles',reference,.300)
    near('Re density ratio',root(rho=>Re(rho,12,.3)-Re(1,12,1.2),1,8),4)
    near('model transit s',.3/12,.025)
    near('drive Hz',root(f=>cycles(f,.3,12)-reference,0,20),12)
    near('timing-limited velocity',root(V=>cycles(10,.3,V)-reference,1,20),10)
    near('Mach ratio',(10/340)/(12/340),5/6)
    near('limited cycles',cycles(10,.3,12),.25)
  }
  {
    // aero/07. Set y=s sin(t) to remove the square-root endpoint before quadrature.
    const s=2
    const w0=300/integrate(t=>s*cos(t)**2,0,PI/2)
    const M=integrate(t=>w0*s*s*sin(t)*cos(t)**2,0,PI/2)
    near('elliptical moment analytic',M,800/PI,1e-8)
    near('elliptical moment Nm',M,254.6,.05)
    near('uniform moment Nm',integrate(y=>150*y,0,s),300)
    near('elliptical arm m',M/300,.849,.0005)
    assert(M<270&&300>270)
  }
  {
    // aero/10. Reconstruct mass and momentum over a streamtube with matched mass.
    const drag=(u:number)=>1.2*.100*u*(20-u)
    near('first root m/s',root(u=>drag(u)-7.68,0,10),4)
    near('second root m/s',root(u=>drag(u)-7.68,10,20),16)
    near('narrow width m',4*.1/20,.020)
    near('wide width m',16*.1/20,.080)
    near('peak N/m',drag(10),12)
  }
  {
    // circuits/03. Start with the divided feed and the resistance seen across the floating port.
    const i=(v:number)=>(2*v/3-2)/(2/3+3)
    const a=2*8.50/3-i(8.50)*2/3,b=3*i(8.50)
    near('a potential V',a,5)
    near('b potential V',b,3)
    near('reference mA',i(8.50),1)
    near('reference absorption mW',(a-b)*i(8.50),2)
    near('feed reversal V',root(i,0,8),3)
    const power=[(8.50-a)**2,a*a/2,b*b/3]
    power.forEach((p,j)=>near('branch loss mW '+j,p,[12.25,12.50,3][j]))
    near('feed power mW',8.50*(8.50-a),29.75)
    near('balance mW',8.50*(8.50-a)-sum(power),2)
  }
  {
    // circuits/04. Invert the demand using current, then recover the terminal voltage.
    const V=(i:number)=>12-4*i
    const P=(i:number)=>i*V(i)
    const good=root(i=>P(i)-5,0,1.5),bad=root(i=>P(i)-5,1.5,3)
    near('active current A',good,.5)
    near('active port V',V(good),10)
    near('undervoltage candidate V',V(bad),2)
    const high=root(i=>V(i)-8,0,3)
    near('largest current A',high,1)
    near('largest input W',P(high),8)
    near('unrestricted W',P(1.5),9)
    near('unrestricted V',V(1.5),6)
  }
  {
    // circuits/12. Direct simultaneous two-node solve with a reader conductance c.
    const reading=(c:number,R=102)=>{
      const a=1/R+.01+c,b=.02+c
      const left=(4/R*b+.04*c)/(a*b-c*c)
      const right=(.04*a+4/R*c)/(a*b-c*c)
      return 1000*(right-left)
    }
    const open=reading(0),read=reading(.001)
    near('bridge mV open',open,19.802,.0005)
    near('bridge mV read',read,18.0,.05)
    near('bridge impedance ohm',1000*(open/read-1),100.495,.0005)
    near('loss percent',100*(1-read/open),9.13,.005)
    near('5% input limit kilohm',root(r=>reading(1/r)-.95*open,1000,3000)/1000,1.91,.005)
    near('fully balanced mV',reading(.001,100),0)
    assert(reading(1/2000)>.95*open)
  }
  {
    // physics2/02. Integrate volume charge in SI and locate the maximum by slope balance.
    const a=.010,rho=(s:number)=>8.85e-6*(a/s)**2
    const field=(r:number)=>integrate(s=>2*PI*s*rho(s),a,r)/(8.85e-12*2*PI*r)
    const peak=root(r=>r*rho(r)/8.85e-12-field(r),a,4*a)
    near('position mm',1000*peak,27.2,.05)
    near('position / a',peak/a,Math.E,1e-9)
    near('peak N/C',field(peak),3679,.5)
    near('surface N/C',field(4*a),3466,.5)
    near('inner limit',field(a),0)
    assert(field(peak)>3500&&field(4*a)<3500)
  }
  {
    // physics2/07. Evaluate all four line integrals for an arbitrary nonlinear trace B(x).
    const factor=25*.600
    const force=(bias:number)=>{
      const B=(x:number)=>.080+.100*(x/.030)**2+bias
      const left=factor*B(0)*45,right=-factor*B(.030)*45
      const vertical=1000*factor*(integrate(B,.030,0)+integrate(B,0,.030))
      near('opposite runs mN',vertical,0)
      return {left,right,net:left+right}
    }
    near('left winding mN',force(0).left,54)
    near('right winding mN',force(0).right,-121.5)
    near('unbiased mN',force(0).net,-67.5)
    near('biased mN',force(.050).net,-67.5)
  }
  {
    // physics2/12. Trace at an arbitrary detector position. Unit directions listed as (x,z).
    const air=Math.asin(.60),glass=root(t=>1.50*sin(t)-sin(air),0,PI/2)
    const back=root(t=>sin(t)-1.50*sin(glass),0,PI/2)
    const dx=(s:number)=>(s+6)*Math.tan(air)-s*Math.tan(back)-6*Math.tan(glass)
    near('glass sine',sin(glass),.400)
    near('glass slope',Math.tan(glass),.43644,.000005)
    near('emergent angle',back,air)
    near('detector shift mm',dx(73),1.88,.005)
    near('ray line offset mm',dx(73)*cos(air),1.51,.005)
    near('air gap independence mm',dx(0),dx(180))
    assert(dx(0)>1.70&&dx(0)*cos(air)<1.70)
  }
  {
    // measure/02. Solve for the pressure gain that predicts the additional zero after the ramp.
    const drift=(b:number)=>305-200-5*b
    const b=root(x=>200+3*drift(x)-215,1,30)
    const response=(p:number,t:number)=>200+b*p+t*drift(b)
    near('apparent gain', (410-200)/10,21)
    near('true gain',b,20)
    near('drift mV per min',drift(b),5)
    near('upper response mV',response(10,2),410)
    near('later zero mV',response(0,4),220)
    near('corrected reading kPa',root(x=>response(x,4)-320,0,10),5)
    near('uncorrected reading kPa',10*(320-200)/(410-200),5.71,.005)
  }
  {
    // measure/10. Recover time by enforcing a common rate after applying the second tare.
    const zero=(t:number)=>1.550-.150*(10+t)
    const delay=root(t=>(2.480-zero(t))/(8+t)-(6.080-zero(t))/(20+t),0,2)
    near('extra time s',delay,.20)
    near('tare kg',zero(delay),.020)
    const flow=(2.480-zero(delay))/(8+delay)
    near('rate kg/s',flow,.300)
    near('combined high kg',flow*delay+zero(delay),.080)
    near('combined low kg',.150*delay+zero(delay),.050)
    near('extra mass low kg',.150*delay,.030)
    near('capture before tare kg',flow*(20+delay),6.060)
  }
  {
    // measure/11. Exhaust the finite set of allowed net counts.
    const register=(n:number)=>((3900+n)%4096+4096)%4096
    const allowed=(N:number)=>Array.from({length:2*N+1},(_,i)=>i-N).filter(n=>register(n)===135)
    assert.deepEqual(allowed(750),[331])
    assert.deepEqual(allowed(4500),[-3765,331,4427])
    near('count difference',135-3900,-3765)
    near('signed rpm',allowed(750)[0]/1000/(.05/60),397.2)
    near('unique bound',new Set(Array.from({length:4095},(_,i)=>register(i-2047))).size,4095)
    near('ambiguous boundary',register(-2048),register(+2048))
  }
  {
    // statistics/03. Enumerate all allocations of five labeled interruptions.
    let named=0,maximum=0,total=0
    for(let j=0;j<3**5;j++){
      const n=[0,0,0]
      for(let k=j,i=0;i<5;k=Math.floor(k/3),i++)n[k%3]++
      named+=+(n[0]>=4)
      maximum+=+(Math.max(...n)>=4)
      total+=n[0]
    }
    near('first block probability',named/3**5,11/243)
    near('first percent',100*named/3**5,4.53,.005)
    near('busiest percent',100*maximum/3**5,13.58,.005)
    near('mean count',total/3**5,5/3)
  }
  {
    // statistics/07. Build the probability from sound and missed castings and sweep sample sizes.
    const quiet=(p:number,n:number)=>((1-p)+p*.20)**n
    const upper=root(p=>quiet(p,50)-.05,0,1)
    near('upper fraction',upper,.07269,.000005)
    near('upper percent',100*upper,7.27,.005)
    near('boundary size',root(n=>quiet(.05,n)-.05,1,120),73.39,.005)
    let n=1
    while(quiet(.05,n)>.05)n++
    near('least planned sample',n,74)
    near('previous quiet',quiet(.05,n-1),.05079,.000005)
    near('first passing quiet',quiet(.05,n),.04876,.000005)
    near('plan at 40% detection',Math.ceil(log(.05)/log(1-.40*.05)),149)
  }
  {
    // statistics/09. Form every assignment by flipping the original recorded signs.
    const d=[1,2,2,2,3,-1]
    const dist=d.reduce<number[]>((s,x)=>s.flatMap(t=>[t+x,t-x]),[0])
    near('observed total N',sum(d),9)
    near('extreme total N',Math.max(...dist),11)
    near('permutations',dist.length,64)
    const one=dist.filter(s=>s>=sum(d)).length
    const two=dist.filter(s=>abs(s)>=sum(d)).length
    near('right tail count',one,3)
    near('two-tail count',two,6)
    near('one-sided percent',100*one/dist.length,4.6875)
    near('two-sided percent',100*two/dist.length,9.375)
    assert(one/dist.length<.05&&two/dist.length>.05)
  }
  return count
}

/** Anchor sign conventions, units and decision boundaries to the displayed work. */
export const visible:Record<string,string[]>={
  'chemistry/03':['excess 0.60',String.raw`2+2(-1/3)]=0.48`,'magnitude about 0.693',String.raw`54.74^\circ`],
  'chemistry/06':[String.raw`31.0\ \mathrm{kJ/mol}`,String.raw`-8.50\ \mathrm{kJ}`,'0.50 kJ of spare capacity','7.75 kJ'],
  'chemistry/13':['+0.030 V','−9.45 mV','reverse direction is favored',String.raw`\approx0.0301`],
  'materials/02':['+0.20° instrument shift','29.80° under load','0.609%','0.003034','−0.40°'],
  'materials/08':[String.raw`d\varepsilon=\frac{de}{1+e}`,String.raw`30.0\ \mathrm J`,'180 MPa','32.8 J'],
  'materials/13':['35 GPa','extension rises 24%',String.raw`b\le\frac{0.10(250)}{6}`,String.raw`\frac{25}{6}\ \mathrm{mm}`],
  'thermo/02':['1.30 L/kg','6.0 g to 5.0 g',String.raw`\tfrac43\ \mathrm{L/kg}`,'0.206 L'],
  'thermo/06':[String.raw`\dot m_2=3.00`,String.raw`350\ \mathrm W`,String.raw`200\ \mathrm W`,'150 W decrease'],
  'thermo/10':[String.raw`360\ \mathrm K`,'at most 90 kJ','369 K','2 × 5 × 9 = 90 kJ'],
  'fluids/03':['0.150 m','0.200 m','50 mm descent',String.raw`19.62\ \mathrm{N/m}`,'0.981 N'],
  'fluids/04':['shortens without turning',String.raw`-4\ \mathrm{rad/s}`,'−2 rad/s','2 − 2 = 0'],
  'fluids/08':['7/16 of the flow','1/16 of the dissipation','15/16 of the viscous power'],
  'heat/03':['30 K rise','70 °C','79 °C','2.60 W/(m·K)'],
  'heat/04':[String.raw`<\frac{36}{2.00+2.50}=8.00\ \mathrm W`,'0.30464 W/K',String.raw`1.2174\ \mathrm{K/W}`,'6.81 W'],
  'heat/10':[String.raw`F_{22}=0.75`,'J₂ = 700 W/m²','J₁ = 1100 W/m²','40.0 W','64.0 W'],
  'energy/03':['100 kW of enthalpy',String.raw`9.39\ \mathrm{kW}`,String.raw`20.0\ \mathrm{kW}`,'0.36464 kW/K','10.61 kW'],
  'energy/06':['2360 to 2400 kJ/kg inclusive','1120 kJ/kg','33.94%','0.908'],
  'energy/10':['400 kWh in total','122.22 to 172.73 kWh','COP 2.67'],
  'aero/02':[String.raw`\frac{U_pc_p}{U_mc_m}=4`,String.raw`12.0\ \mathrm{Hz}`,'5/6 of its target','0.250 cycle'],
  'aero/07':['254.6 N·m','300 N·m','0.849 m'],
  'aero/10':['4.00 and 16.0 m/s','selects 16.0 m/s','12.0 N/m'],
  'circuits/03':['5.00 V at a and 3.00 V at b','3.00 V feed','29.75 mW','2.00 mW for the reference'],
  'circuits/04':['10.0 V with 0.500 A','highest steady demand is 8.00 W','9.00 W at 6.00 V'],
  'circuits/12':[String.raw`19.802\ \mathrm{mV}`,String.raw`100.495\ \Omega`,'18.0 mV','9.13%','1.91 kΩ'],
  'physics2/02':['3679 N/C at 27.2 mm','3466 N/C','zero field'],
  'physics2/07':['−67.5 mN','+54.0 mN','−121.5 mN','same pull'],
  'physics2/12':['1.88 mm',String.raw`1.51\ \mathrm{mm}`,'both shifts vanish'],
  'measure/02':['+5 mV/min','20 mV/kPa','220 mV',String.raw`5.00\ \mathrm{kPa}`,'5.71 kPa'],
  'measure/10':[String.raw`0.300\ \mathrm{kg/s}`,String.raw`0.200\ \mathrm s`,'+0.020 kg','6.060 kg'],
  'measure/11':['+331 counts',String.raw`397.2\ \mathrm{rpm}`,'−3765, +331 and +4427','+2048 and −2048'],
  'statistics/03':['11/243','4.53%','13.58%','5/3 interruptions'],
  'statistics/07':['7.27%','74 independent castings','0.05079','0.04876','149 parts'],
  'statistics/09':[String.raw`9\ \mathrm N`,'3/64','4.6875%','6/64','9.375%'],
}
