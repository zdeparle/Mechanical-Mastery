import a from '../../src/degree/assess/fea/mid-a'
import b from '../../src/degree/assess/fea/mid-b'
import c from '../../src/degree/assess/fea/final-a'
import d from '../../src/degree/assess/fea/final-b'
import {C,N,integral as I,verify,root as R,PI} from './reference'
import {solve,dot} from './vector'

const u=solve([1,0,0,0],[-120,300,-180,-30],[0,0,1,.5])
const h=solve([1,0,0,0,0],[0,1,0,0,0],[1,1,1,1,6],[0,1,2,3,.004*1200])
verify('fea',a,[
 C(1,'Two collinear pin forces require only axial stiffness to recover elongation.'),
 N(180*(u[2]-u[1])),
 N(I(x=>210*(50+x/6)/300**2,0,300)),
 N(I(x=>(-300+2000*x)*(x/.6),0,.6)),
 C(0,'With coincident directions the matrix is a sum of parallel dyads of rank one.'),
 N(dot(h,[1,.5,.25,.125])),N(I(x=>(2+x/40)*6,0,120)/1000),
 C(3,'Balanced loads are in the range of K, whose kernel consists of translations.'),
 N((I(x=>800*(1-x),0,1)-800*.75)/2),
 C(2,'There is negative elastic strain and the end forces balance.'),
 N((600*.14+800*(-.03))*200*100/1000**2),
 N(-I(x=>-900*x*(1-x/2)**2,0,2)),
])
verify('fea',b,[
 N(R(k=>2/k+2*160/(40*80)-.16,1,100)),
 C(3,'Free displacement solves -12+50u=-7.'),
 N((.12+.08)*15000/250*(-.03-.02)),N((.1-.24)*7200/400),
 C(1,'Dot product unchanged when both vectors are negated.'),N(I(()=>1.8,0,2)/2),
 C(0,'An axial reaction is generally required for kinematically constrained extension.'),
 C(2,'A measured support motion can distinguish two otherwise confounded deflections.'),
 N(I(x=>450*(.6*x/300**2)**2,0,300)),
 N(I(x=>800*(1-x/1.2)*x*(1.2-x)/.6**2,0,1.2)),
 N(solve([13.6,4.8,0],[4.8,6.4,4])[0]),
 N((.0014-.0008)*84e3/(2+2*.2)),
])
const e=solve([40,10,.075],[10,30,.005])[0]
const z=solve([1,0,0,.2],[0,1,0,.1],[0,0,1,0])
const q4=(s:number,t:number)=>[20+20*s+4*s*t,10+10*t+2*s]
const diff=(a:number[],b:number[])=>a.map((x,i)=>x-b[i])
const dx=diff(q4(1,-.5),q4(0,-.5)),dy=diff(q4(.5,0),q4(.5,-1))
verify('fea',c,[
 N(e*1e6),C(3,'The product field is nonconstant but both derivatives vanish at the center.'),
 N(R(lim=>(lim-4.89)**2-(lim-4.62)*(lim-4.98),4.98,5.3)-4.98),
 N(R(t=>36-2*(t-18)-3*(t-28),10,40)),
 C(0,'The output requires a two-coordinate surface field.'),
 N(R(f=>(5000-2*(2*PI*f)**2)**2-1800**2,1,7)),
 N(dot(z,[250,-120,-130])-9),C(2,'Contact would require a tensile reaction of 25 N.'),
 N(I(x=>(4-.004*(500-x))/2000,0,500)),
 C(1,'A convergence sequence supplies no data on additional support compliance.'),
 N(I(x=>600*x/.4*(x-.1),0,.4)),
 C(3,'Only a boundary-driven affine patch with free interior tests both recovery and balance.'),
 N(dot([.6,-.8],[20*.8,10*.6])),N(dx[0]*dy[1]-dx[1]*dy[0]),
 C(2,'The relative increment is (0, 0, −6). The two translational constraints vanish while a third rigid-joint constraint would fail.'),
 N(2400*(30/30+10/20)/40),N(solve([1,-.25,35],[-.25,1,-7])[1]),
 C(0,'A single straight segment between equal endpoint temperatures cannot show curvature.'),
 N(R(p=>250*(.4+p/1000)+2750*p/1000-130,0,100)),
 N(100*(.63/I(x=>x*(2*.7-.005*40),0,1)-1)),
])
const mode=(x:number)=>1-2*x
verify('fea',d,[
 C(1,'Interpolation along an edge is identical but the transverse gradient can jump.'),
 N((0-.75)/16),N(100*(.42/.45-1)),N(R(p=>3**p-8,0,4)),
 C(0,'Five watts must accumulate and the operator has a constant null mode.'),
 N(solve([60+40,-40,10],[-40,40+20,18])[1]),N(I(x=>12*mode(x)**2,0,1)),
 C(3,'Moving the force derivative to w keeps a positive work contribution at the right.'),
 N(R(x=>140*x-196,0,2)),C(2,'Work equality under arbitrary rotations is equality of moment vectors.'),
 N(I(x=>1.5e6*.000016*60*x*x,0,1)),N(dot([.02,0,-.01],[2,.4,-.4])*1200),
 C(3,'The energy is nonnegative but perpendicular motion can be free.'),
 N(solve([1,4,164],[1,1,172])[0]),N(solve([1,-12000,24000*.006],[0,4,-2*.006])[0]),
 C(0,'Multiplying the vector by a scalar leaves the generalized eigenvalue unchanged.'),
 N(R(s=>(s+.28*50)/1e5,-100,100)),
 C(1,'A zero of the determinant between opposite signs means a singular map.'),
 N(R(t=>6*(65-t)+30-4*(t-15),15,65)),N(184*(450-60-90)/24000),
])
