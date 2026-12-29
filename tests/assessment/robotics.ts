import a from '../../src/degree/assess/robotics/mid-a'
import b from '../../src/degree/assess/robotics/mid-b'
import c from '../../src/degree/assess/robotics/final-a'
import d from '../../src/degree/assess/robotics/final-b'
import {C,N,root as R,integral as I,verify,PI,cos,sin,exp} from './reference'
import {solve,dot,sub,scale,add,cross,norm} from './vector'
const u=(a:number)=>[cos(a*PI/180),sin(a*PI/180)]
const rot=(p:number[],a:number)=>add(scale(u(a),p[0]),scale(u(a+90),p[1]))
function chain(...terms:[number,number][]){
 let p=[0,0],ang=0
 for(const [length,q] of terms){ang+=q;p=add(p,scale(u(ang),length))}
 return p
}
const arm1=chain([.40,30],[.30,60],[.08,90])
const edge=(a:number[],b:number[],c:number[])=>{
 const r=sub(b,a),s=sub(c,a)
 const p=Math.max(0,Math.min(1,dot(s,r)/dot(r,r)))
 return norm(sub(s,scale(r,p)))
}
verify('robotics',a,[
 N(1000*(edge([-.50,.24],[.4,.24],[0,0])-(.55-.25))),
 N(add([.6,-.15],rot([.18,.32],90))[0]-.05),
 C(1,'Only this vector maps the rotated pivot back onto the same location.'),N(arm1[0]),
 C(3,'Positive shoulder with negative elbow adds two orthogonal positive link vectors.'),
 N(solve([-.30,-.20,-.12],[.30,0,.06])[1]),
 N(R(d=>.04*(.04*d-.012)+.03*.03*d,0,1)),
 C(0,'Heading freedom reduces three scalar requirements to two.'),
 N(norm(sub([83,89],add([100,70],rot([15,20],90))))),
 N(sub([.8,.5,0],cross([0,0,3],[.4,-.2,0]))[1]),
 C(2,'Both columns are perpendicular to the common horizontal radius.'),
 N(solve([1,2,10],[-2,1,0])[1]),
])
verify('robotics',b,[
 C(2,'The nearest guide point is exactly at folded reach of 0.4 m.'),
 N(solve([.6,-.8,40],[.8,.6,70])[0]),
 N(norm(add(cross([0,0,4],[0,.25,.5]),[0,0,.048]))),
 C(0,'Both coordinates are local. Rotation must act after their composition.'),
 N(R(q=>norm(chain([.5,0],[.3,q]))-norm([.5,.3]),0,180)),
 N(R(v=>solve([.2,.1,v],[.3,-.1,0])[1]-1.5,.1,.3)),
 C(3,'The independent task mismatch is forty times the permitted residual.'),
 N(rot(rot([200,0],75),-30)[1]),C(1,'No spatial origin motion does not imply zero velocity off the axis.'),
 N(chain([300,40-10],[180,-70+10])[1]),N(((-155-175)%360+360)%360),
 N(solve([1,1,.10],[0,1,.02])[0]),
])
verify('robotics',c,[
 N(dot([12,-20],[-.10,.35])+1.2),C(0,'Two nonzero orthogonal columns give a diagonal positive Gram matrix.'),
 N(.6*(2*.8*.8+2*.5*(-.4))),
 N(edge([0,0],[160,120],[50,100])-18-22),
 C(3,'The only admissible rate in the null space of a full-rank square matrix is zero.'),
 N(R(x=>x/600+x/1500-.007,0,10)),
 N(add([.5,-.1],rot(add([.1,.2],rot([.3,.05],-90)),90))[0]),
 C(2,'The rolling constraint precludes a lateral body velocity without excluding paths to lateral endpoints.'),
 N(add([.15,-.05],rot([.25,.15],90))[0]-.40),
 C(1,'The lower bound is six and the sampled minimum is eleven. Eight lies between.'),
 N(chain([.2,90],[.25,-90],[.13,-90])[1]),
 C(3,'Two friction capacities of 12 N do not support 30 N.'),
 N(R(q=>chain([.3,q],[.3,120])[1],-90,-30)),
 N(dot([.8,.15],[-2,4])+.3+2.8),C(1,'The unique exact inverse exceeds the rate cap. The reduced command fits.'),
 N(R(t=>Math.max(1.8/t/1.5,7.2/t**2/3.2)-1,.1,10)),
 N(10-30*R(d=>.030*(.030*d-.010)+.040**2*d,0,.5)),
 C(0,'Valid geometric edges are required even if the nodes are collision free.'),
 N(I(t=>.45*sin(.6*t),0,1)),N(R(k=>4.8+6/k**2-7.2,1,4)),
])
verify('robotics',d,[
 C(1,'The signed force moment vanishes when its line passes through both points.'),
 N(dot([.4,.3],[-.2,.1])*2.5),N(R(r=>.45+.35-(.5+r),0,.8)),
 N(R(a=>Math.max(Math.abs(2*a+1)-6,Math.abs(2-3*a)-4),0,5)),
 C(2,'Finite graph failure cannot rule out a continuous path that uses unrepresented poses.'),
 N(sub([.32,.50],rot([-.08,.12],-90))[1]),N(6*exp(-2)),
 C(0,'A point shifted parallel to the axis contributes no additional moment arm.'),
 N(cross([0,0,(.50-.30)/.4],[.24,0,0])[1]),
 C(3,'A static geometric interference survives a change in timing.'),
 N(rot([.30,.35],90)[0]),N(Math.max(...solve([1,1,24],[-.04,.04,.24]))/.5),
 C(2,'Sign reversal of a continuous elbow sine requires a zero.'),
 N((30*.5**2*(1-.5)**2)*Math.max(.8/1,1.5/2.5)),
 N(cross([0,0,.6],[.3,.1,0])[0]+cross([0,0,.6-.8],[-.05,.35,0])[0]),
 C(0,'Normal effort can be regulated while tangent position is prescribed.'),
 N(norm(solve([.5,0,0],[0,.02,.006]))),
 C(3,'A payload already in the mass matrix supplies its own acceleration term.'),
 N(46-I(()=>600*.06+250*.08,0,.5)),N(2+.8*.625+4*.625**2),
])
