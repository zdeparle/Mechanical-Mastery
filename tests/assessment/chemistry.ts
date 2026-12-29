import a from '../../src/degree/assess/chemistry/mid-a'
import b from '../../src/degree/assess/chemistry/mid-b'
import c from '../../src/degree/assess/chemistry/final-a'
import d from '../../src/degree/assess/chemistry/final-b'
import {verify,N,C,integral as I,root as R,log,hypot,sin,cos,PI,exp} from './reference'
import {solve} from './vector'
const gas=8.314
const NA=6.022e23
const mol=(p:number,V:number,T:number)=>p*V/(gas*T)
const pv=(n:number,V:number,T:number)=>n*gas*T/V
verify('Chemistry',a,[
 N(R(m=>m*24/40+(10-m)*24/84-4.8,0,10)),
 N(1240/(1240/600+1240/900)),
 C(2,'A zero sum of four tetrahedral unit vectors becomes a unit vector when one is removed.'),
 N(.8*(.1+(.3-.075)*2)),
 N(pv(mol(180,2,300),5,350)),
 N(solve([2,0,18],[3,-3,-84])[1]),
 C(0,'Higher pressure favors smaller specific volume. The negative melting slope identifies that phase as the liquid.'),
 C(3,'Only potassium retains eighteen electrons. Proton counts 12, 11 and 9 then correspond to increasing radii at ten electrons.'),
 N(4*(8-2)/2),
 C(1,'A collection fraction of 0.7 realizes the upper bound and full collection the lower bound.'),
 N(-2.60+I(()=>150,1.2,4.2)/1000),
 N(R(T=>.6*(1.5*(313-T)+120+2.5*20)-111,273,313))
])
verify('Chemistry',b,[
 N(R(m=>2*m/(2*m+48)-.70,0,100)),
 C(1,'The 4s electron occupies an additional shell outside an argon core. Simple shielding predicts weaker binding.'),
 N(hypot(2+3*cos(2*PI/3),3*sin(2*PI/3))),
 N(100*(1-84/120)),
 C(3,'Water in excess of its 2.5 kPa saturation value is removed from the vapor. The dry pressure remains 76 kPa.'),
 N(R(h=>-h*25+110-2*(120*3.75+95),-50,0)),
 N(R(L=>L/(360*(.401-.001))-3.2,100,1000)),
 C(2,'Mass fractions stay fixed for any integer formula multiplier. A molecular molar mass of 90 fixes this integer to three.'),
 N(1240/(4.5-1.4)),
 C(0,'The three metal ions lose a total of three electrons. Both sides then have charge number six.'),
 N(R(x=>((100-x)*4+x*20)/100*mol(124.71,1,300)-.68,0,100)),
 N(R(m=>m*160+1.5*2*12-96,0,1.5))
])
const k=R(k=>6*exp(-k*40)-2.4,0,1)
const EaR=R(x=>exp(x/300-x/330)-3,0,10000)
const rNM=R(r=>7.5*NA*(4*r*1e-7/Math.sqrt(3))**3-120,0,1)
verify('Chemistry',c,[
 N(.04+(.24-.04)*.8**2),
 N(6*exp(-k*60)),
 C(1,'Upon doubling the volume of two A in equilibrium with B, the reaction quotient scales as 2 to the power 2−1.'),
 N(R(x=>x*1e-3*.004**2-3.2e-9,0,1)),
 C(3,'A reference quantity of 200 g of each powder carries one mole of each compound. Their X amounts then differ twofold.'),
 N(R(x=>12e3-320*25+gas*320*log(x),1e-6,1)),
 N(.5e-6*2.40*1.602e-19*NA*1e3),
 C(2,'Per six electrons the two reaction contributions are −6F(0.36) and −6F(0.24). Division by −6F gives the voltage.'),
 N(-1-(-1+0+0)),
 C(0,'The thermal resistance is fixed by geometry and conductivity plus interfaces. If the bulk terms are fixed, interface drops isolate the remaining modeled variable.'),
 N(solve([1,0,1,8],[0,1,.5,6],[1,1,1,10.8])[0]),
 C(3,'For a fixed kilogram of solvent the number of particles fixes the ideal depression. Three particles from each ionic unit require one third as many formula units.'),
 N(pv(mol(120-18,1,330),1,300)+Math.min(3.5,pv(mol(18,1,330),1,300))),
 N(exp(EaR/300)/exp(EaR/360)),
 C(2,'Vapor at the product side requires 42 kJ/mol more than liquid for each of two moles.'),
 N(R(c=>c-4*(.6-c)*(.4-c),.1,.4)),
 N(100*(I(()=>1.6,270,290)+110+I(()=>2.4,290,305))*.4/80),
 C(1,'Neutralization uses all four mmol of base in P. Q retains one mmol of base and eleven mmol of acid.'),
 N(I(t=>.7*(.002+.006*t/600)*54000/(96500*3),0,600)),
 N(rNM)
])
verify('Chemistry',d,[
 C(3,'With a fixed solvent mass, molality stays constant. The same amount in a 2% larger volume is reduced to 100/102 of its original concentration.'),
 N(24*(.300/.200)**2*(.400/.600)),
 N(100*(1-(2*.15*27+.35*28)/(102*.15+60*.35))),
 N(R(K=>9*4*K*K-1,0,1)),
 C(0,'Both factors triple so the product scales by nine. A quarter of saturation becomes 2.25 times saturation in the trial.'),
 N(100*(1240/480-.8*1240/640)/(1240/480)),
 N(I(T=>150*(1/T-1/360),300,360)),
 C(1,'For equivalent sites, the fixed bond-order sum of three over two bonds requires equal averages of 1.5.'),
 N(R(Q=>.420-.025*log(Q)/2-.395,1,100)),
 C(2,'Equal edge and elemental mass reduce density comparison to 2 versus 4 atoms.'),
 N(R(x=>1.5*(.4/(1-x/100)-.4)-1.8,0,99)),
 N(R(delta=>delta*(1.030-.4*.125)/1.86-.4,0,2)),
 C(1,'The first species mole fraction halves at a fixed total pressure.'),
 N(R(d=>5*(.375-2*d)**2-d,0,.1875)),
 N(R(c=>(360*100*c+300*900)/(100*c+900)-306,0,4)),
 C(0,'The sign of Gibbs energy derivative is positive for Q above K. Decreasing extent therefore decreases total Gibbs energy locally.'),
 N(R(d=>d*900/(350*.75)+6,-20,0)),
 C(3,'Observed absolute losses are 40 and 24, each 40% of the concentration present. Many mechanisms could give this law.'),
 N(R(x=>10**(5.20-x)-20/16,0,14)),
 N(Math.min(R(L=>3000*.006*L-90,0,20),R(L=>120*(.010+L/1000/(30*.006))-3,0,20)))
])
