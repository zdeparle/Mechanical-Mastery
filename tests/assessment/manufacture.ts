import a from '../../src/degree/assess/manufacture/mid-a'
import b from '../../src/degree/assess/manufacture/mid-b'
import c from '../../src/degree/assess/manufacture/final-a'
import d from '../../src/degree/assess/manufacture/final-b'
import {verify,N,C,integral as I,root as R,PI,hypot,sqrt,cos,sin,tan,atan} from './reference'
const ints=Array.from({length:1000},(_,i)=>i+1)
verify('Manufacturing',a,[
 N(R(d=>d/2-.45-.80-64.10/2,60,75)),
 C(1,'From 72 to 95 s the completed freeze across the neck breaks the only feed connection.'),
 N((160+120*I(h=>1/h,40,60))*500*60/40/1000),
 N(42+28+I(()=>3+.40*2,0,2*PI/3)),
 C(3,'In 1 ms the tool accepts a 3 mm length with a 1 mm² cross section. Passing 3 mm³ through 2.4 mm² in that interval requires 1.25 m/s.'),
 N(R(t=>t*(1200/60)*.12-(18+2+1+5*tan(PI/6)),0,100)),
 N(ints.filter(n=>216*(n*2.2)**.25<=180*48**.25).length),
 C(0,'The costs of B less A at 520 and 720 pieces are respectively +560 and −840.'),
 N(R(d=>((PI*d**3/4)/(PI*d**2+PI*d**2/4))**2-144,1,100)),
 C(2,'Force peaks govern peak load. Work is the signed area under each force curve through the stroke.'),
 N((720*sqrt(.75)-240*.50)*.5/(3*.25)),
 N(60*(5*18*160/1000)/(180/(.08*6*1500/60)+12))
])
verify('Manufacturing',b,[
 C(3,'A distortion-producing operation ahead of finish location permits a single reference system for the final relation.'),
 N(100*(1-(13.2-9.9+1.1)/13.2)),
 N(I(t=>320*t*2*t,0,sqrt(.5))*24/1000),
 N(2*(24+5*PI)*1.8*280/1000),
 C(0,'At 1600 cubic millimeters per second 2 joules per cubic millimeter accounts for 3.2 kW at the edge.'),
 N(R(t=>2*(t*900/60*.20-3)-(100-20),0,50)),
 C(2,'A quadratic height prediction offers no exact conversion to average filtered surface deviation.'),
 N(R(n=>18*n/.9+1000-12*n/.8-2500,0,1000)),
 N(R(c=>88.5+(c-84)*(95.1-88.5)/6-92.9,84,90)),
 C(1,'An unmasked small coupon needs one quarter of the large time. Retaining two fifths of the area multiplies that time by 25/4, giving 25/16 overall.'),
 N(tan(atan(200/600)+10*PI/180)),
 N(ints.filter(j=>j<=28&&24970+2.5*(j-1)<=25020).length)
])
verify('Manufacturing',c,[
 N(R(t=>540*t+60*2.4-420*2.4,0,3)),
 C(2,'The missing direction may load layer interfaces rather than the stronger in-plane material.'),
 N(R(l=>2*18*5*(l-8)-12000,8,200)),
 N(36+36/240*(400-240)),
 C(1,'Two circles of equal diameter with different center offsets give different minimum radial stock about the final axis.'),
 N(R(x=>1.40-(50.15-(50+x/1000))/(3*.025),0,150)),
 N(R(m=>.045*m+1.80*.35-1.8,0,80)),
 C(3,'Inventory of distinct units divided by the rate of departures is total time through the same area.'),
 N((I(x=>90*x/4,0,4)+I(x=>90+10*(x-4),4,10)+I(x=>150-15*(x-10),10,12))/750),
 C(0,'The admitted blank set contains at least one point violating a required condition. More samples elsewhere cannot remove this counterexample.'),
 N(R(k=>88+(3+2.5*k)*PI/2-94.6,0,1)),
 C(2,"Reducing the skin contribution leaves the larger boss time as the controlling four units."),
 N(R(deg=>sin(deg*PI/180)/cos((deg-12)*PI/180)-.60,1,60)),
 N(R(p=>20*(1-p/100)*7.8-140.4,0,100)),
 C(3,'Feed per tooth scales as the actual table speed divided by spindle rate, but volume rate follows actual table speed.'),
 N(600*.24/180),
 N(R(n=>150*64**n-225*8**n,0,1)),
 C(1,'The possible interval contains 30.029 inside specification and 30.031 outside. Neither categorical rule is satisfied.'),
 N(R(c=>c*(1000-30-(90-72))-6*1000-1200-4*90,1,20)),
 N(ints.find(n=>.98**n<=.05)!)
])
verify('Manufacturing',d,[
 N(R(x=>x-x*(200-196.8)/200-220,200,300)),
 N(R(l=>6*l**3-7.50*60**3,60,90)),
 C(2,'At fixed orientation the cutter disk cannot sweep a concavity tighter than its own radius.'),
 N((.70*300*60+.80*300*90)/(60+90)),
 C(0,'Separated line contacts give translation and angular position. The independent side normal closes planar motion.'),
 N(R(n=>81*(8/12)**n-24,1,7)),
 C(3,'A future run using only the second fixture cannot be predicted by an arbitrary pooled center across a demonstrated change.'),
 N(R(h=>PI/4*(25**2*h-20**2*50),1,80)),
 N(Math.min(84*.90,78*100/(100+20+5))),
 C(1,'A claim spanning multiple suppliers and conditions demands evidence across the proposed population.'),
 N(Math.max(4*8*PI,2*60+2*40)*1.5*240/1000),
 C(3,'The more rapidly shrinking direction requires a larger initial dimension to reach a common target.'),
 N(R(f=>1000+(150/60)*f/.80-4250,10,3000)),
 N(hypot(4/2,4*75/100)),
 C(1,'With constant advance per revolution, doubling the number of active teeth halves advance per tooth.'),
 N((12.023-12)*1000-3*18/sqrt(9)),
 C(0,'Until the wear criterion is reached, an early finish failure establishes only a lower bound on wear time.'),
 N((ints.find(n=>.20*n>=48.12)!*9+27000/18+360)/60),
 N(ints.find(n=>hypot(12/sqrt(n),3)<=5)!),
 N(R(e=>40.70+2*(.5+e)-42.0,0,.5))
])
