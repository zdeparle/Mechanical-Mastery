import a from '../../src/degree/assess/materials/mid-a'
import b from '../../src/degree/assess/materials/mid-b'
import c from '../../src/degree/assess/materials/final-a'
import d from '../../src/degree/assess/materials/final-b'
import {verify,N,C,root as R,integral as I,sqrt,log,exp,PI,sin,asin} from './reference'
import {dot,norm,unit,solve,second} from './vector'
const o=unit([1,2,0])
verify('Materials',a,[
 N(R(A=>Math.max(12000/A/160,(.18+12000*800/(125000*A))/.90)-1,1,300)),
 N(R(edge=>2*edge/norm([2,2,0])*sin(PI/6)-.15,.01,1)),
 C(1,'A dislocation line, a grain boundary surface and a vacancy point have dimensions one, two and zero.'),
 N(dot(unit([1,1,0]),o)*dot(o,unit([1,-1,0]))*150),
 N(R(c=>2*(10-c)-.5*(c-2),2,10)),
 C(3,'One gram of the starting liquid becomes one gram of eutectic microconstituent regardless of the internal phase balance.'),
 N(R(x=>52-(x-8)-2-44,8,20)),
 C(0,'Moving one x intercept and back by one y intercept preserves the in-plane intercept sum, with z arbitrary.'),
 N(solve([1,-1000/(8.314*900),log(.0001)],[1,-1000/(8.314*750),log(.00001)])[1]),
 C(2,'Variation in processing strain supplies a second possible cause for a dislocation-dependent yield response.'),
 N(R(t=>.81/sqrt(2.25*t)-.36/2,.1,100)),
 N(R(y=>.14*1.4+.6*y/100-.32*2,0,100))
])
const grainCount=2e12/(8*12*24)
const [base,gradient]=solve([1,1/6,230],[1,1/3,290])
verify('Materials',b,[
 C(3,'At fixed load, length and displacement the active area is proportional to 1/E, giving cost proportional to price times density divided by E.'),
 // Use picometers so the two reported decimal readings remain exact.
 N(sqrt((420/140)**2-2**2-2**2)),
 N(grainCount*(8*12+8*24+12*24)*1e-12),
 C(1,'The tensile axis is perpendicular to the proposed slip direction. There is no tangential component on that normal plane.'),
 N(5e-10*second(x=>12+400*x-3e6*x*x,0,.00001)),
 N(R(x=>.6*.15+x*.15+(.4-x)*.75-(.6*.15+.4*.55),0,.4)*100),
 C(0,'Temperature varies before and after the crossing. The isothermal time labels say nothing quantitative about that path.'),
 N([.005,.006,.007].map(r=>PI*r*r).filter(A=>A*70e9/.55>=14e6)[0]*.55*2600),
 C(2,'At fixed wavelength a lower angle means higher spacing but both thermal and mechanical strains can contribute.'),
 N(R(d=>base+gradient/sqrt(d)-270,9,36)),
 N(R(m=>.60*(3+m)*.68+.40*(3+m)*.18-.24*3-m,0,4)),
 N(R(f=>f*.02+(100-f)*6.67-(64*.76+36*.02),0,100))
])
const n=R(n=>2**n-1.28e-6/1.6e-7,0,10)
verify('Materials',c,[
 N(R(x=>x+14.4*(.025+50/(180*32))-1,0,1)),
 C(0,'Plane strain can increase constraint. No relationship between the measured critical energies was established.'),
 N(Array.from({length:100},(_,i)=>i).filter(i=>.23+i*(6/150+9/450)<=.80).at(-1)!),
 N(R(t=>1.28e-6*.75**n*t-.0027,0,1e5)),
 C(3,'Only a transverse working-range stress-strain derivative directly tests the needed directional modulus.'),
 N(R(s=>6e-6*50+s/220000-11e-6*50,-100,100)),
 N(100*((2*.1818)**3-.36**3)/.36**3),
 C(2,'Compatibility cancels common strain in each contribution to the force fraction.'),
 N(99.90/(1+80/48*64/20)),
 C(1,'Only [88,94] fits the acceptance interval.'),
 N(R(p=>Math.max(.48*p/48,.36*p/30)-1,0,1000)),
 C(1,'The gauge and starting area are known, but neck area and strain are unmeasured.'),
 N(R(x=>x*x/(90+4*30)-.28**2/60,0,1)),
 N(R(G=>sqrt(G*72e9/(1-.30**2))-18e6,100,10000)),
 C(3,'With twice the specific volume, alpha occupies two of every three units of space.'),
 N((.012/(80*sqrt(.5*PI))**3)*(60*sqrt(1.125*PI))**3),
 N(R(t=>.6*log(t/.2)-.4*log(125/t),.2,125)),
 C(0,'Zero spring stress eliminates spring extension. The viscous strain rate becomes zero and its previous integral remains.'),
 N((120000*(.6/1800)+4000*(.4/1200))*.0008/(.6/1800+.4/1200)),
 N(R(p=>Math.max(p*1000/(120*180),(.015*p+p*600/(80*180))/.85)-1,0,100))
])
const ab=solve([1,-6,log(28)],[1,-30,log(7)])
verify('Materials',d,[
 C(2,'The proof-stress criterion sets the horizontal offset of the reference line to the stated strain.'),
 N(Math.max(...[.0046,.0054].flatMap(a=>[150,170].map(p=>1.08*p*sqrt(PI*a/2))))),
 N(R(E=>75/(15*E)+.010-.120/1.80,1,300)),
 N(.5*(180+36)*1.15*sqrt(.00080*PI)),
 C(3,'The late increments rise outside the earlier narrow band, violating a constant-rate extrapolation.'),
 N(asin(dot(unit([2,1,-2]),unit([1,2,0])))*180/PI),
 N(R(ms=>(.4*1000/ms)-(8/1.6),1,1000)),
 C(0,'A single prism supplies the counterexample. A transverse section can be smaller at unchanged bulk volume.'),
 N(R(s=>s*.6/6000+s*1.4/70000-.004,1,100)),
 C(1,'Measuring the displacement jumps most directly tests whether they account for the total differential.'),
 N(92+240*64**(-.5)-240*16**(-.5)),
 N(R(stress=>log(stress*16*PI/14000)-.180,10,500)),
 C(2,'A pillbox at a massless source-free interface must have zero net flux.'),
 N(I(x=>1/(.002*x*x),.1,.25)),
 N((12*.6*3+54*.4*9)/(.6*3+.4*9)),
 C(1,'A change of tension face changes the mode-I opening condition, and fractographic origins match the altered sites.'),
 N(R(x=>56-21*(x-10)/15-(50-6*(x-10)/15),10,25)),
 C(3,'At the full critical point the smaller frozen Y still predicts an intensity below the criterion.'),
 N(R(t=>exp(ab[0]-ab[1]*t)-3.5,30,60)),
 N(Array.from({length:50},(_,i)=>(i+1)*10).find(A=>8000/A<=100&&8*(200/(100*100)+400/(70*A))<=.6)!)
])
