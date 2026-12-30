import a from '../../src/degree/assess/thermo/mid-a'
import b from '../../src/degree/assess/thermo/mid-b'
import c from '../../src/degree/assess/thermo/final-a'
import d from '../../src/degree/assess/thermo/final-b'
import {verify,N,C,root as R,integral as I,log} from './reference'
import {solve} from './vector'
verify('Thermo',a,[
 N(R(x=>98-(x-950*9.81*1.8/1000)-22,0,200)),
 C(3,'The stated level leaves 300 L of vapor at 100 L/kg. The liquid takes 10 L at 1 L/kg. These records predict 13 kg rather than 12.'),
 N(I(t=>.950+.0004*t,300,600)-.29*300),
 N(.45-I(v=>180+3*(v-10)**2,10,18)/1000),
 C(1,'The pressure ratio is four with a volume ratio of one half. Products with the first power disagree while those with the square match.'),
 N(.8*250+300*(.8*.4)-.5*410-29),
 N(R(h=>.5*(290+250**2/2000-h-70**2/2000)-4,100,500)),
 C(2,'Total internal energy conservation with constant fixed positive heat capacity guarantees unchanged temperature.'),
 N(R(T=>.5*(2875+(T-220)*2.5+2855+(T-220)*2.4)-2923.8,220,260)),
 N(R(k=>320*.8**(k-1)-520*.2**(k-1),1,2)),
 C(0,'Single-inlet steady adiabatic energy balance conserves h after eliminating shaft, kinetic and elevation terms.'),
 N(solve([1,1,2.4],[390,480,2.4*520-150])[0])
])
const lowMass=3/(300*.95),highMass=8/(320*.86)
verify('Thermo',b,[
 C(2,'The port admits mass while the piston sweeps volume. Both effects must be retained.'),
 N(100*R(f=>(1-f)/.0011*(430-830)+f/.65*(2430-830),0,1)),
 N(100*(highMass-lowMass)/highMass),
 N(6.8-I(v=>12*v/1000,5,25)-12*9.81*.015),
 N(-18+I(v=>640*(.04/v)**1.5,.04,.16)),
 C(0,'Balancing the mass rates alone does not exclude a growing thermal inventory.'),
 N(.92*(1.2*(3160-2770-I(v=>v/1000,50,250))-12)),
 C(1,'For one kilogram of measured mass pV/(RT) equals 1.12 kilograms.'),
 N(R(v=>1.8*.06*14-1.2*.04*v-.36,0,100)),
 C(3,'The known net work is a 4 kJ delivery. Returning to the starting state requires 4 kJ heat input.'),
 N(4+I(v=>.3*.3*360/v,.4,1)),
 N(R(v=>v**2/2000+3-90**2/2000-48,0,500))
])
const w=(a:number)=>1200*(1-1/a)-300*(a-1)
verify('Thermo',c,[
 N(R(t=>2*(.72*t-340)+42-8,200,600)),
 C(1,'Two volumes at the same temperature can have identical internal energy and different pressures under this constitutive assumption.'),
 N(R(q=>q/300-60/750-(q-60)/250,60,300)),
 N(900*(1-285/600)-550*(1-285/300)-350),
 N(R(x=>610+(2750-610)*x-400*((1-x)*.0011+x*.46)-1030,0,1)*100),
 C(2,'The actual turbine preserves some available enthalpy. The compressor adds more than the ideal minimum. Both exits are higher.'),
 N(R(p=>p/(1.04*420)-5/(.92*350),1,10)),
 N(Math.min(R(a=>w(a+.00005)-w(a-.00005),1,4),R(a=>300*a-540,1,4))**3.5),
 C(0,'Mechanical power is traction dotted with velocity integrated over the moving face.'),
 N(5*3350-2900-4*2350-55),
 C(3,'The top leg is expansion. Work is 12.6 minus 3.6 kJ and state energy has zero cycle change.'),
 N(120+500-300*(500/375)),
 N(R(m=>m*(3+I(v=>v/1000,4,12)+.1962)+.3-4.5,0,5)),
 C(1,'The two stream energy changes sum to a 7 kW reduction, which must leave by heat.'),
 N(110-.10*110-I(t=>.5*1.02,295,470)),
 C(3,'The heat ratio .44 strictly exceeds the reversible .4, and the work plus rejection equals input.'),
 N(R(p=>I(t=>1.005/t,300,540)-I(q=>.287/q,100,p),100,1000)),
 N(100*I(v=>v/1000,150,390)/80),
 C(0,'The 2 kJ/kg excess in A supplies one hundredth of the latent heat. The cooler in B removes twice that excess and leaves single-phase liquid.'),
 N(Math.min(...[1480,1520].flatMap(x=>[425,415].flatMap(w=>[640,660].flatMap(p=>[352,368].map(r=>x-w-p-r))))))
])
verify('Thermo',d,[
 C(2,'Stationary tank stores internal energy but stream contributions include port pressure work.'),
 N(R(t=>40/330-32/t,50,330)),
 N(1.008*log(1.5)-.288*log(3)),
 N((1.8*(.6/1.8)+.2*(.4/.2))/2),
 N(R(m=>m*120/.75-.94*.8*.85*300,0,3)),
 C(3,'Substitution in the two-phase enthalpy law recovers a quality between zero and one at the saturation temperature.'),
 N(1350*(1.5/(3**(1/.4)))**.4),
 C(1,'The two ideal energy changes coincide. Only the constant-pressure process performs expansion work.'),
 N((410-250+460-410)*.9/(460-410)),
 N(I(v=>96+40+10*(v-5),5,13)/1000),
 C(0,'Fixed electric delivery fixes yield with unchanged input. The 200 kW unused heat reduces the useful fraction by .20.'),
 N(I(t=>.6*1.05,320,410)-18),
 N(R(m=>4.2*(.6*80+m*20-(.6+m)*44)-3.36,0,3)),
 C(1,'Writing h = u + pv at each port uncovers both extra pressure-work products.'),
 N(R(s=>2*.08-30/500+12/300-s,0,1)),
 N(solve([1,1,2.5],[2380,280,2.5*700])[0]),
 C(0,'The reference enthalpy at inlet entropy changes with the specified outlet pressure.'),
 N(.002*25*(800-.72*((300*9**.4+800/.72)*9**(-.4)-300))),
 C(2,'The 88 percent threshold enthalpy is 2312 kJ/kg, above the actual 2180.'),
 N(1800*(1-300/900)-510-720*(1-300/450))
])
