import a from '../../src/degree/assess/solids/mid-a'
import b from '../../src/degree/assess/solids/mid-b'
import c from '../../src/degree/assess/solids/final-a'
import d from '../../src/degree/assess/solids/final-b'
import {verify,N,C,integral as I,root as R,PI,sqrt,hypot,cos,sin} from './reference'
import {solve,dot} from './vector'
const sig=(x:number,y:number,t:number)=>[(x+y)/2+hypot((x-y)/2,t),(x+y)/2-hypot((x-y)/2,t)]
const euler=(I:number,L:number)=>PI**2*2e11*I/L**2
const thermal=(N:number)=>.5*(N/(100e9*.00025)+.0008)+.3*(N/(150e9*.0004)+.0002)
verify('Mechanics of materials',a,[
 N(dot([-36e3/.000375*.5,0],[.5,sin(PI/3)])/1e6),
 C(2,'The vertical segment turns clockwise by three milliradians, the horizontal by one. Their mean turn is two and their angle closes by two.'),
 N((.4*12000/(1e11*.0002)+.6*(12000/(1e11*.0003)-.00045))*1e3),
 C(0,'Twice the vertical stiffness at equal movement gives twice the reaction. Its off-center resultant has a moment the guide must oppose.'),
 N(I(x=>(40+150*x)/(75e9*42000e-12),0,.8)*180/PI),
 N(R(h=>I(y=>60*(y-h),0,20)+I(y=>180*(y-h),20,30),0,30)),
 N(I(x=>(24-48*(x/.6)**2)*.000072/.000018,0,.6)),
 C(3,'The nominal area ratio equals 2 × 1/2. There is no local stress distribution in the nominal model.'),
 N(I(x=>12*x/900*x/36e6,0,900)),
 N(R(thermal,-5e4,0)/400),
 C(1,'The limiting material lines run side by side and have the same curvature and ordinate. Their axial moduli differ by a factor of four.'),
 N(R(y=>12000*I(h=>h*40,y,45)/(40*I(h=>40*h*h,-45,45))-3.2,0,45))
])
const bar=solve([1,1,1,15],[0,1,3,30],[2/10,-3/30,1/20,0])
verify('Mechanics of materials',b,[
 N(Math.max(.6*28000/1500,.4*28000/800)),
 N(R(e=>(e-.425)*120/.15+210,0,.275)/250*1e6),
 C(1,'The axial force diagram has zero slope and a zero endpoint. The derivative of displacement therefore equals the linear free strain.'),
 N(bar[1]),
 N(18000/(900*PI/30)*.016/I(r=>2*PI*r**3,.012,.016)*1e-6),
 C(3,'The strain vanishes three quarters of the way from y=10 to y=50. Either modulus can dominate even at fixed strain.'),
 N((55-31)*1e3/800),
 C(0,'The mechanical loop integral is force times travel per original volume. During the cycle there is no net change of recoverable energy.'),
 N(20*R(x=>60*(.36-x)-20*x,0,.36)),
 N(R(t=>(180+t)/6000+t/3000,-180,0)),
 C(2,'The first-moment integral has a continuous limit across a jump in width. Dividing by web width raises the stress.'),
 N(I(y=>80000*(y*.060/200)*y*25,-2,2)/1000)
])
const rosette=sig((500-.3*100)*.104/.91,(-100+.3*500)*.104/.91,800*.04)
verify('Mechanics of materials',c,[
 N(R(theta=>2*theta+I(x=>(2-x)*.1*(1-x/2),0,2),-.3,0)),
 C(3,'Any positive upward reaction reduces displacement and increases a gap that is already positive at zero force.'),
 N(dot([.6,.8],[85*(-.8)-20*.6,-20*(-.8)+25*.6])),
 N(2*R(e=>.5*420+.5*(-80)-e-370,-500,500)),
 C(1,'Use an arbitrary gross area of two and a net area of one. The nominal stress and reported peak both double.'),
 N(R(s=>s*PI*300*3+18000-.6*1.4*PI*150**2,-100,100)),
 N(120e6/(2*.001)*1e-9),
 C(2,'At the higher minimum the Goodman index falls by 50 × (1/160 − 1/640).'),
 N(I(x=>18000/(24e6*3**(x/1.2)),0,1.2)*1000),
 N(R(x=>euler(12000e-12,x)-euler(27000e-12,1.8),.1,5)*1000),
 C(0,'The two force increments oppose and sum to zero. The bar with the greater natural length is shortened from it.'),
 C(3,'A point force changes the third-order bending response, with no added point couple. M and beam slope remain continuous.'),
 N(.5*(120*.02+(-80)*(-.02))),
 N(I(x=>.30*x*x*(6-x)/(6*48),1,2)*1000),
 C(2,'Half the ranges among the restricted and full sets of principal values are 45 and 67.5 MPa.'),
 N(rosette[0]),
 N((I(y=>4e9*y*y,-.01,.01)+2*I(y=>80e9*y*y,.01,.012))*.05*.03),
 C(1,'A linear function has midpoint value equal to its exact average on a centered interval.'),
 N(R(k=>4+1.12*140*k*sqrt(.0025*PI)-24,0,10)),
 N(solve([6,0,12*.45],[18,-6,0])[1])
])
const [q0,q1]=sig(150,50,50)
verify('Mechanics of materials',d,[
 C(1,'A negative derivative followed by a positive one determines the minimum. First contact depends on displacement.'),
 N(R(r=>(I(x=>4*(1-x)*(1.5-x),0,1)-I(x=>r*(1.5-x)**2,0,1.5))/45-.003,0,4)),
 N(36000/20*(.4/4-.6/8)),
 N(R(t=>dot([cos(-PI/12),sin(-PI/12)],[30*sin(PI/12)+t*cos(PI/12),t*sin(PI/12)-90*cos(PI/12)]),-90,0)),
 C(3,'An unknown isotropic shift adds a multiple of the identity, leaving eigenvalue spacing unchanged.'),
 N((.033+.027)/75*1e6),
 N(R(s=>(80-s)*(40-s)-225,81,200)),
 C(2,'With force zero the predicted extension equals the prescribed movement. The positive axial stiffness makes this unique.'),
 N(300/sqrt(((q0-q1)**2+q1*q1+q0*q0)/2)),
 C(0,'At half length the old eigenvalue scales to 440 MPa, outside the range of the stated material law.'),
 N(R(f=>(f+2.5)/42-(12-f-2.5)/18,-3,13)),
 N((.6*R(m=>1.2*m+.5*.012*1.2**2+.002,-1,1)+.5*.012*.6**2)*1000),
 C(2,'At equal length and angle of twist, the torque scales as d⁴ and the maximum stress as d.'),
 N(R(t=>(80-95)*(-20-95)-t*t,0,100)),
 N(-I(y=>(-18-1.2*y)*30*y,-30,30)/1000),
 C(0,'Pure shear can be added without changing a single one of the three readings.'),
 N(32000*(I(y=>8*y,0,50)+I(y=>75*y,50,66))/(8.8e6*8)),
 C(1,'An end cap and a hemisphere are held by the same 2πrt wall area. A longitudinal cylinder split gives double the stress.'),
 N(R(s=>(s-30)/300+(s+30)/1200-1,30,600)),
 N(100*(Math.min(euler(16e-9,1),euler(40e-9,2))/euler(16e-9,2)-1))
])
