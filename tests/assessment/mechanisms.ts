import a from '../../src/degree/assess/mechanisms/mid-a'
import b from '../../src/degree/assess/mechanisms/mid-b'
import c from '../../src/degree/assess/mechanisms/final-a'
import d from '../../src/degree/assess/mechanisms/final-b'
import {verify,N,C,integral as I,root as R,sqrt,PI,exp,atan,hypot,sin,cos} from './reference'
import {solve,second} from './vector'
const deg=PI/180
const slider=(t:number)=>.030*cos(t)+sqrt(.0100-(.020-.030*sin(t))**2)
const offset=(slider(.00001)-slider(-.00001))/.00002
verify('Mechanisms',a,[
 C(2,'Joining the second and third link centers to the first gives two vector constraints.'),
 N(R(x=>hypot(x-10,40+.75*(40-x))-65,-50,40)),
 N(40*offset),
 N(solve([40,0,48+.4*30],[14,-1,0])[1]),
 C(3,'The tangent of the base circles requires a larger pressure angle at higher center distance. Normal speed at contact scales with pinion speed times base radius, hence force scales by 4/5.'),
 N(R(s=>30*(s-240)+90*(420-240),-1000,1000)),
 N(R(p=>PI*6*p*p/105000*20-1.2*1500,100,2000)),
 N(5*3-(14-1)),
 C(1,'To quadratic order the slider displacement is −0.075θ². Differentiating the force work −37.5θ² at +0.020 rad gives −1.50 N·m.'),
 C(0,'One-sided polynomial derivatives of orders one and two vanish. The third derivative is 60 on the rise side.'),
 N(R(s=>6.50*(s+2*(100-s))-100*(10.40-.26),0,100)),
 N(R(n=>-n*(24/54)*(20/80)-160,-3000,0))
])
const x=(t:number)=>{const u=PI/2+20*t+40*t*t; return .030*cos(u)+sqrt(.05**2-(.03*sin(u))**2)}
const cam=(t:number)=>.018*(1-(.25+48*t/PI)+sin(2*PI*(.25+48*t/PI))/(2*PI))
verify('Mechanisms',b,[
 N(6*3-2*(7+1)-1),
 C(0,'A collinear input can demand 44 mm between endpoints of links whose difference in length is already 50 mm.'),
 N(second(x,0,.0001)),
 C(2,'Net inward force must be 36 N, so an inward 40 N leaves 4 N outward at contact.'),
 N(420/sin(25*deg)*cos(25*deg)*124/4000),
 C(1,'Steady planet rotation balances tangential tooth forces at opposite contacts. The external torques on ring and sun have the same sign and scale with tooth count, so the sun takes +3 N·m. It does no work.'),
 N(R(T=>Math.max(1.4*T/.03/22/2.5/.30/150,1.4*T/.03/22/2.5/.38/105)-1,0,200)),
 C(3,'The tangent circles intersect uniquely. The rows of their distance Jacobian point in opposite directions.'),
 N(Math.hypot(39,13)*Math.hypot(8,44)*Math.hypot(31,31)/(2*(39*44-13*8))),
 N(second(cam,0,.0001)),
 N(R(p=>(p-120)*20+40*(300-120),-900,900)),
 N(R(p=>p*p*.75*2-1.2*520**2,100,800))
])
const [,tc]=solve([1,1,-9],[200,300,-9*500])
verify('Mechanisms',c,[
 N((720-2*720/3.6)*.080),
 C(2,'Squares of resultants are 8100, 11300 and 10000. The norm of a linear interpolant cannot exceed both endpoint norms.'),
 N(R(b=>1.5*b/180+hypot(35,35,35)/600-.60,0,160)),
 N(R(f=>hypot(60/.020,f*1000)/(PI*40*30)-1.2,0,9)),
 C(0,'A trivial locked null space excludes continuous local motion even when another assembly exists.'),
 N(Math.min(5.4/2,5.4/(.6*2+.75*1.8))),
 N(18/(.080*sin(PI/2))),
 C(1,'The second phase accumulates twice the revolutions at eight times the damage per revolution.'),
 N(-480*(-12-18)/sqrt(50**2-30**2)),
 N(Math.min(100/80,(600/540)**2,.21/.16)),
 C(3,'Velocity is the product of profile slope and cam rate. At zero slope derivative only the rate decrease contributes.'),
 N(15*Math.tan(atan(.1)-atan(.008/(.020*PI)))),
 C(1,'At opposite pitch points equal parallel forces have opposite moments about the gear axis.'),
 N((I(()=>64/1600,0,.30)+I(()=>-24/1600,.30,.80))/deg),
 N(tc*300*PI/30),
 C(2,'Stationary curvature gives a sinusoidal material fiber strain. Constant torsion stays constant in the rotating basis.'),
 N(I(t=>640*.080*18*cos(t)**2*cos(22*deg),-PI/2,PI/2)),
 C(0,'Two axial position restraints prescribe the axial separation. Thermal strains need not satisfy that constraint.'),
 N(R(p=>36000*p**3-18000*(8+125),2,5)),
 N(hypot(1500,1500*Math.tan(20*deg))*.22/.30*.08)
])
verify('Mechanisms',d,[
 C(1,'External rolling reverses rotation. The smaller wheel must develop a traction force of 100 N by friction.'),
 N((.240/100-.240/300)/deg),
 N(2*R(y=>hypot(y,30)-50,0,60)),
 N(R(k=>(1.8*75*k)**2+3*(1.4*40*k)**2-350**2,0,5)),
 C(3,'The stops bound the displacement interval from −0.15 to +0.35 mm. At the lower bound the compressive stop force on the hub points right.'),
 N(R(t=>640*.075*sin(t*deg)-30,0,90)),
 N(20+500*1000*(12e-6*35-22e-6*25)),
 C(0,'The crank torque corresponding to 200 N is −7 N·m at +20 rad/s.'),
 N(R(h=>4*(h*.60*750*60/1e6)**.30-20,0,50000)),
 C(2,'The extrema for the first are .098 and .106, whereas even the second worst case is .095.'),
 N((.012/.080)*(30*.5**2-60*.5**3+30*.5**4)),
 N(R(t=>(500-500/exp(.35*t*deg))*8-2400,0,360)),
 N(R(t=>27/cos(t*deg)+63/cos(t*deg)-96,0,60)),
 C(1,'Both area inertias scale with the fourth power. Only the bending stress also scales with fiber distance.'),
 C(3,'In the stated carrier frame the weighted relative speeds sum to 18000−14000, which must vanish.'),
 N(R(q=>1.25*((1+.8*q)*90/190+sqrt(3)*32*1.30/570)-1,0,1)),
 C(0,'Strip area at fixed peak gives half the line load. Radius must decrease in the same proportion to leave peak pressure unchanged.'),
 N(Array.from({length:80},(_,i)=>7+i).find(l=>Math.min(35*8,70*3)*(l-6)*16>=80000)!),
 N(R(t=>.35+600*60*t/1e6*(6/24)**3-.8,0,2000)),
 N(R(r=>1e6*(r*1000*2*cos(20*deg)/(27/.03))**3-1500*24/72*60*10000,0,12))
])
