import a from '../../src/degree/assess/graphics/mid-a'
import b from '../../src/degree/assess/graphics/mid-b'
import c from '../../src/degree/assess/graphics/final-a'
import d from '../../src/degree/assess/graphics/final-b'
import {verify,N,C,root as R,PI,cos,sin,atan,hypot,sqrt} from './reference'
import {solve} from './vector'
const diag=(u:number[],v:number[])=>hypot(...u.map((a,i)=>a-v[i]))
const sleeve=(t:number)=>119.9-116.46-2*(t+.04)
const contact=(x0:number,x1:number,y0:number,y1:number,x:number)=>y0+(x-x0)*(y1-y0)/(x1-x0)

verify('Graphics',a,[
 C(1,'Installed tip-to-seat response at the stated service load is directly observable. Static testing alone cannot establish a dynamic claim.'),
 N(diag([12,sqrt(400-144),sqrt(169-144)],[0,0,0])),
 N(R(d=>2*sqrt(d*d/4-36)-16,12,50)),
 N(R(t=>sleeve(t)-.4,1,2)),
 C(2,'At equal x both side restraints have the same row in the planar motion equations. Base and end restraints provide only four more independent rows.'),
 N(20+25020*23e-6*20-25000*12e-6*80),
 N(Math.min(...Array.from({length:501},(_,i)=>{const b=(i-200)/1000,r=[2,22-20*b,26-60*b];return Math.max(...r)-Math.min(...r)}))),
 N(solve([1,-1,48],[40,0,140*36+70*12])[1]),
 C(0,'A circular top opening terminating above the base has a vertical axis and blind depth.'),
 N(R(L=>2*(9-L)+8-18,0,9)),
 C(3,'Two independent controls are the edge location and pitch. A separate fixed second location would close the same loop.'),
 N(contact(0,60,10,-20,180))
])
const diag1=[0,17],diag2=[12,-3]
verify('Graphics',b,[
 C(3,'A continuous installation envelope under the prescribed fixed interfaces tests clearance over motion.'),
 N(sqrt(39**2+20**2-15**2)),
 C(0,'The local cut faces measure axial lengths independently of the y offsets represented in the cutting trace.'),
 N(R(L=>(L-.2)-16.1-8.08-2*1.55-6.1-2,30,40)),
 N(R(L=>contact(0,L,.02,.02+.015,240)-.05,20,200)),
 N(Math.max(...[40018,40032].flatMap(s=>[39992,40006].map(b=>(s-b)/2)))),
 C(2,'A least-squares enclosure is an upper bound on the minimum range. A failed upper bound alone cannot rule out a feasible better orientation.'),
 N(R(theta=>.036+180*theta-.09,0,.01)),
 N(R(D=>D*cos(PI/3)-9,9,50)),
 N(Math.ceil(1000*R(t=>(t-18)*sqrt(3)-6,18,30))/1000),
 C(1,'Exhausting all shared offset extremes leaves the same pitch window, because both generated positions contain the same signed d.'),
 N(Math.abs((diag1[0]+diag1[1]-diag2[0]-diag2[1])/2))
])
const frame=[.03,.04,-.06,.045]
const C0=R(W=>3.08+W+.02-6.98-.52,4,5)
const theta=atan(40/30)
const marker=[45*cos(theta),45*sin(theta)]
verify('Graphics',c,[
 N(Math.min(8.024-2*hypot(frame[0],frame[1]),8.048-2*hypot(frame[2],frame[3]))-7.9),
 C(0,'With each center 12 mm from its respective edge, changing width by 20 must change pitch by 20 while keeping the offsets.'),
 N((PI*30**2*8+PI*16**2*12-PI*10**2*20)*2.7/1000),
 N(48-.15-10.05-1.20),
 C(3,'The frictionless seat and clamp have no force component along the requested restraint direction.'),
 C(2,'Align design authority, applicability, tooling and inspection before including old and new material in one release.'),
 N(Math.asin(20/diag([25,28,26],[10,8,6]))*180/PI),
 N(Math.min(...[-.01,.01].flatMap(z=>[-.004,.004].flatMap(b=>[-.006,.006].map(a=>30.08-z-b-(30-z-a)))))),
 N(R(h=>23.9-9.2-h-.15-2.5,0,20)),
 C(1,'The installed tool gap tests only one pose. Service clearance explicitly requires evidence of the full path.'),
 N(C0),
 C(2,'A lateral translation leaves the perpendicularity zone and size check possible, while the required position changes.'),
 N((99.94-100.08)-(69.9-69.96)),
 N(6-2-2-1),
 C(1,'Changing the flange thickness with the common axis fixed preserves the through bore and independent round.'),
 N(diag(marker,[30,40])-4-3),
 N(R(g=>2*(g+hypot(15,20))-56,0,50)),
 C(3,'Adding exact points can only remove feasible enclosures. It cannot enable a smaller width for the original subset.'),
 N(Math.min(...[194,231].flatMap(x=>[x-180,240-x]))),
 N(Math.min(R(P=>P*.09+1.2-4.8,0,60),R(P=>.028+.002*P-.1,0,60)))
])

verify('Graphics',d,[
 N(Math.floor(1000*R(z=>2*hypot(.03+.002*z,.04)-.2,0,100))/1000),
 C(3,'The two circles intersect at heights plus and minus 24, either of which meets both distance constraints.'),
 N((80*60-4*PI*4**2)*12-4*PI*(7**2-4**2)*5),
 N(52-Math.max(...[0,atan(3/4),PI/2].map(t=>40*cos(t)+30*sin(t)))),
 C(0,'Neither absolute deflection nor an unpowered pose is the requested relative dynamic error.'),
 C(1,'Applying the same zone diameter under a different secondary reference can change location or orientation on a physical part.'),
 N(contact(10,70,50,14,30)),
 N(R(v=>v+.012-.005-15.028,15,16)),
 N(18-hypot(3,4)-10),
 C(2,'All three gate comparisons are inclusive. Only the third case satisfies the threshold and evidence conditions together.'),
 N(Math.min(100200-20035-30055-50040,50040+19965+29945-99800)),
 C(0,'An ideal internal hole at MMC acquires an extra diameter allowance with increased opening. RFS does not link the two properties.'),
 N(18.020-(18+.06)),
 N(8-2-2-1),
 C(1,'A true end offset must remain invariant as the stock length and corner radius vary independently.'),
 N(42+15+3+.2+.4+.3+1.5),
 N(Math.floor(10*R(T=>20.030-20*(1+12e-6*(T-20))-.010,20,200))/10),
 C(3,'The four heights of z=kxy violate coplanarity whenever k is nonzero, even though every axis-parallel trace is a line.'),
 N(Array.from({length:64},(_,i)=>i+1).find(n=>2*hypot(12/sqrt(n),3)<=8)!),
 N(Math.max(...Array.from({length:301},(_,i)=>17900+i).filter(w=>18060-(w+10+20)>=30&&18120-(w-10)<=140))/1000)
])
