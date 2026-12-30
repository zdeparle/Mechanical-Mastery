import a from '../../src/degree/assess/statics/mid-a'
import b from '../../src/degree/assess/statics/mid-b'
import c from '../../src/degree/assess/statics/final-a'
import d from '../../src/degree/assess/statics/final-b'
import {verify,N,C,integral as I,root as R,PI,exp,hypot,sin,cos} from './reference'
import {unit,cross,dot,norm,sub,scale,solve,second} from './vector'

verify('Statics',a,[
 N(490*dot(unit(sub([3,-1,5],[1,2,-1])),unit(sub([-3,5,-1],[1,2,-1])))),
 N(solve([.6,0,-.6,0],[0,.6,-.8,0],[.8,.8,0,560])[2]),
 C(2,'Taking the lower force line for reference leaves a clockwise 90 × 0.2 N m pair.'),
 N(solve([1,0,-.6,0],[0,1,.8,300],[1,-4,0,-600+160])[0]),
 C(0,'Vertical forces have zero moment about every vertical line. The ball cannot supply a couple.'),
 N(R(x=>I(t=>(t-x)*(1+t*t/2),0,3),1,3)),
 N(R(F=>30*(0-3)-10*(2-3)-F*1.6,-60,0)),
 C(3,'Horizontal and vertical forces for each cable follow from symmetry and the vertical weight component.'),
 N(dot(cross(sub([3,1,1],[1,5,-3]),[10,30,-20]),unit([0,3,-4]))),
 N(-cross([1,-2,3],[-40,10,-60])[1]/2),
 C(1,'A cut at half length of a uniformly loaded strip through a support retains a finite fraction of the total, whereas a replacement outside the cut gives zero load.'),
 N(solve([-1,0,0,-6],[1,-.6,-1,0],[0,.8,0,12])[2])
])
const notchArea=I(t=>400*cos(t)**2,-PI/2,PI/2)
const notchFirst=I(t=>400*cos(t)**2*(100-10*cos(t)),-PI/2,PI/2)
verify('Statics',b,[
 C(1,"Only the B shift has zero cross product with (2,−1,2). Of the B anchors, the one with increasing x has a positive projection on that vector."),
 N(solve([sin(PI/3)+sin(PI/6),0,600],[cos(PI/6)-cos(PI/3),1,0])[1]),
 N(R(x=>-7*(1-x)-5*(5-x)+4*(4-x)+6,0,4)),
 C(3,'The support forces disappear from moments about the common point.'),
 N(hypot(320*(.15/.6),80*(.45/.6))),
 N(R(a=>I(x=>80*(x-76),0,160)-I(t=>800*cos(t)**2*(a+20*sin(t)-76),-PI/2,PI/2),80,140)),
 C(0,"The applied vector plus a 10 kN tensile diagonal equals (12,0) kN. The horizontal pair must contribute (−12,0) kN."),
 N(R(T=>T*dot(unit([6,-2,3]),unit([4,3,0]))-360,0,1000)),
 N(R(T=>cross([0,4,0],scale(unit([-3,-4,0]),T))[2]-300*2.5-.4*150,0,1000)),
 C(2,'Take linear combinations of two independent moment vectors. All remaining force components can be reacted at O.'),
 N(R(x=>I(t=>-4*(t-x),0,2)+I(t=>4/3*(t-2)*(t-x),2,5),-20,0)),
 N(R(T=>28-16+T*unit([-4,-3,0])[1],0,40))
])

const Ibase=I(y=>20*y*y,0,80)+I(y=>100*y*y,80,100)
const ycentroid=(I(y=>20*y,0,80)+I(y=>100*y,80,100))/3600
const wrenchR=[30,40,0],wrenchM=[50,-10,60]
const torqueAt=(r:number[])=>sub(wrenchM,cross(r,wrenchR))
const arm=[1.2,.6,0]
const secondSlope=(k:number)=>second(t=>280*cos(t)+k*t*t/2+50*sin(t)**2,0)

verify('Statics',c,[
 N(solve([.08,0,.24*40],[.05,-.02,0])[1]),
 N(-cross(arm,[120,-300,0])[2]+40+I(x=>200*x,.6,1.2)),
 C(1,'The perpendicular residual has zero dot product with (−3,4,12), attained at T = 1500/13.'),
 N(I(x=>12-x*x,0,R(x=>12-x*x,1,5))),
 C(3,"The equivalent force line has effective height 0.60 m. Its ratio of weight arm to height is 0.30/0.60, equal to the friction coefficient."),
 N(R(mu=>.16*140*(exp(220*PI/180*mu)-1)-64,0,1)),
 N(R(L=>dot([800*(.95-L),-600],unit([4,3])),0,1)),
 C(0,'The (1,1) line has a perpendicular proportional to (1,−1), producing the negative cross term.'),
 N(norm(torqueAt([1.5,0,-.92]))),
 N(-dot([200,-150],[-.120*sin(PI/3),.080*cos(PI/3)])),
 C(2,'The vertical reaction coefficients have a null direction (1,−2,1). Only compatibility can resolve the split under prescribed supports.'),
 C(1,'Use the moment equation of the unloaded hinge on either side in addition to whole-frame equilibrium.'),
 N(R(B=>1.2*B+cross([.5,0,.6],[0,0,-160])[1]+cross([0,0,.8],[60,0,0])[1],-200,0)),
 C(3,'Physical action and reaction are equal and opposite. Both axial arrows pull away from the exposed surfaces.'),
 N(1.25+.010*solve([1+.11*12/(20*PI),0,5000],[12/(20*PI)-.11,1,0])[1]),
 N(Ibase-3600*ycentroid**2),
 N((400000-notchFirst)/(8000-notchArea)),
 C(2,'The moment about the intersection removes every cut force. The remaining two scalar balances need another free body.'),
 N(R(s=>4*.4*800-3*(200*.5+600*s/5),0,5)),
 N(R(secondSlope,100,400))
])
const wedge=PI/12
const t0=PI/6,k=R(k=>-80*cos(t0)+50*sin(t0)+k*t0,0,150)
verify('Statics',d,[
 N(solve([1,0,0,0,1,0,0],[0,1,0,0,0,1,0],[0,0,0,0,-3,2,0],
    [0,0,1,0,-1,0,0],[0,0,0,1,0,-1,18],[0,0,0,0,3,4,-36])[0]),
 N(dot([-450,180],unit([-3,4]))),
 C(3,'The two known components square to one half. The vertical component equals the positive square root of the remainder.'),
 N(Math.max(6*(5-4),4.5*1.5-3*1.5**2/2)),
 C(2,'The required uphill fraction is 0.5 minus the tension ratio. It ranges from +0.20 to −0.20.'),
 N(solve([cos(wedge)-.2*sin(wedge),0,3],[-sin(wedge)-.2*cos(wedge),1,0])[1]),
 N(R(T=>dot([2,-3,6],sub([80,-100,-200],scale(unit([-2,-1,2]),-T))),0,400)),
 C(0,"The difference of squared distances of a point from the lower and upper axes is 4y. Integration gives a first moment of 3 cm³, so ȳ=0.5 cm."),
 N(norm(cross([.6,-.2,0],[-3,4,0]))/8),
 N(.6*.4/.3),
 C(1,'The pin force must have zero moment about Q since both other lines pass through Q.'),
 C(3,'Transverse reactions of opposite sign with magnitude M/L form the required couple.'),
 N(R(T=>cross([.4,-2.4,4.8],scale(unit([0,-3,4]),T))[0]+cross([0,.40,0],[0,0,-300])[0]+cross([0,0,.50],[0,120,0])[0]+36,0,400)),
 C(2,'The small piece has 3 kN down and 10 kN·m clockwise. The difference between the two right-face cut actions must be 3 kN up and 10 kN·m counterclockwise.'),
 N(R(M=>(1200-M/.1)*exp(PI*.25)-1200,0,100)),
 N(R(i=>(23-4*.5**2-i)*(14-4-i)-(2+4*.5)**2,0,10)),
 N((I(t=>8*t*4,0,1)+6*4+I(t=>10*4*(1-t),0,1))/30),
 C(0,'An infinitesimal transverse velocity creates zero rate of extension along either collinear bar.'),
 N(R(F=>F*hypot(1,.75)-.75*800,0,800)),
 N(second(t=>k*t*t/2-80*sin(t)-50*cos(t),t0))
])
