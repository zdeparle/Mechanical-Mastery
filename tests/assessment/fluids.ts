import a from '../../src/degree/assess/fluids/mid-a'
import b from '../../src/degree/assess/fluids/mid-b'
import c from '../../src/degree/assess/fluids/final-a'
import d from '../../src/degree/assess/fluids/final-b'
import {verify,N,C,integral as I,root as R,sqrt,PI,exp,log} from './reference'
import {solve} from './vector'
const g=9.81
const [,tau]=solve([.1/.0005,-1,0],[.3/.00075,1,.90*.3/.00075])
verify('Fluids',a,[
 N(tau),
 N(R(p=>p+1000*g*.25-750*g*.40,-5000,5000)),
 C(3,'A uniform excess adds force with no additional centroidal moment.'),
 N(2+3*(-3)),
 C(0,'The boundary overtakes the fluid at two meters per second.'),
 N(.010*(120000+1000*3**2)-.002*1000*15**2),
 N(R(h=>85000+500*4-(62000+500*16+1000*g*(h+1.2)),0,3)),
 C(2,'The water and the denser fluid lie on opposite traverses, with the denser fluid rising toward low pressure.'),
 N(solve([1,1,18],[1.1,.8,16.8])[0]),
 N(I(r=>2*PI*r*12*(1-(r/.1)**2)*(1+.6*(r/.1)**2),0,.1)),
 C(1,'The angular momentum per mass remains fixed at twice the tangential speed times half the radius.'),
 N(R(w=>w*1000*.90*.75-12*(g*8+g*2.5+30),0,10))
])
verify('Fluids',b,[
 C(1,'A fixed velocity gradient and kinematic viscosity set shear per unit density.'),
 N(R(z=>29000+998*g*z-96000,0,20)),
 N(R(x=>I(s=>(s-x)*(.5+s/2),0,1.50),0,1.5)),
 C(3,'The velocity gradient is both traceless and symmetric.'),
 N((.050+.30*.15)-.018*4),
 N(25*((80*.24)*8-(80*.10)*(-3))/1000),
 C(0,'The pressure and velocity contributions to the radial derivative have equal positive signs.'),
 N(I(r=>.060*(50*r/.0004)**2*2*PI*r*.0004,0,.12)/50),
 C(2,'With G 0.80 m above B, neutral roll occurs at I = 19.2 m⁴. Dividing each departure from that by 24 gives −0.05 m and +0.20 m.'),
 N(.5*exp(-.40*(log(.8/.2)/.4))),
 N(1000*600e-6*(16-6)*(16-6)),
 N(R(h=>8000+1.05*4500-2*4500-1000*g*h,0,2))
])
const h=.0012
verify('Fluids',c,[
 N(1000*I(y=>900*g*.5*(h-y)**2/.090,0,h)/h),
 C(2,'Velocity drops by four and characteristic dimension drops by sixteen.'),
 N(I(s=>(2*s-s*s)*(1-s)**2,0,1)*9),
 N(R(k=>(k+1.40+.024*10/.04)*2-18,0,5)),
 C(3,'Constant velocity gradient leaves the dissipation density unchanged in twice the volume.'),
 N(2*R(q=>30-.20*q*q-6-.10*(2*q)**2,0,10)),
 N(R(p=>p+.86*g*2-1*g*2-5,0,20)),
 C(1,'Area and speed derivatives have the same sign above Mach one, opposing the pressure derivative.'),
 N(R(x=>.40+3.2/4-(.8*1.05+.2*(1.05+x)),0,2)),
 C(0,'Branches at .42 and .49 can pass while .30 and .61 cannot. Both pairs sum to .91.'),
 N(1+2*6+2*(-7)),
 C(2,'Gravity cancels pressure forcing, and the remaining log solution is ruled out by regularity and no slip.'),
 N(R(rho=>rho*.040*15-1.20*8*.025-.42,0,4)),
 N(R(f=>f*800*100/(1000*25)-96,0,200)),
 C(1,'An imaginary pressure at the wetted patch completes a closed constant-pressure distribution of zero net resultant.'),
 N(I(x=>.664/sqrt(10*x/1.5e-5)*60*.5*1000,.10,.40)),
 N(R(h=>.08*(350-100+8-2)-17-.08*g*h,0,10)),
 C(3,'Poiseuille flow has a constant resistance, hence power scales with flow squared.'),
 N(R(p=>((98+p)/165)**(2/7)-1.2,0,500)),
 N(R(k=>4.20*5*sqrt(16/(2+1.5+k))-33.6,0,10))
])
verify('Fluids',d,[
 C(0,'The streamwise pressure force per unit length of pipe equals the wall perimeter times the opposing shear.'),
 N(42*(.060/15)/(.30/9)),
 N(R(mu=>mu*.001/(.204/.000240)-46e-6,0,100)),
 N(2*I(y=>1.25*.60*(14+60*y)*(6-60*y),0,.1)),
 C(2,'A fourfold decrease in reference speed reduces its square by sixteen.'),
 N(R(h=>g*(1000*h+1050*(21-h))-210000,0,21)),
 N(R(z=>980*g*(z+1.60+3.20+.80)+12000-91000,0,10)),
 C(3,'The extra pressure is uniform over a closed surface and cannot change either resultant or moment.'),
 N(sqrt(1.4*287*300)*sqrt(5*(342/300-1))),
 C(1,'The low endpoint of flow is below .65 but the high endpoint of rise stays below four.'),
 N((4*.5-(-4))/2),
 N(R(q=>[.004,.002].reduce((p,D,j)=>p+32*.08*(q*1e-6/(PI*D**2/4))*(.5/(j+1))/D**2,0)-90000,0,5)),
 C(2,'A 20 percent density decrease is compensated by multiplying the speed by 5/4.'),
 N(solve([.6*.1*144,1,7.32],[.6*.1*400,1,15])[0]),
 N(-2*(5/2)*12*.30),
 C(1,'The pump surplus at each positive flow decreases. The old zero becomes negative.'),
 N(R(v=>1.2*v*v/2+1.2*g*.024-998*g*.024,0,100)),
 C(0,'Four groups remain by dimensional rank. Each includes a different nonrepeating variable.'),
 N((.02*100*.8**2+.025*100*(.8/.25)**2+.50*3.2**2)/(2*g)),
 N(R(H=>{const h=H/(1+3*(1/sqrt(8)+1/sqrt(18))**2);return Math.min(sqrt(h/8)/.90,sqrt(h/18)/.70)-1},0,100))
])
