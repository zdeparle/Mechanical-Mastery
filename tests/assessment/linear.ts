import a from '../../src/degree/assess/linear/mid-a'
import b from '../../src/degree/assess/linear/mid-b'
import c from '../../src/degree/assess/linear/final-a'
import d from '../../src/degree/assess/linear/final-b'
import {verify,N,C,root as R,sqrt,hypot} from './reference'
import {solve,cross,dot,norm,sub,scale} from './vector'
const apply=(A:number[][],x:number[])=>A.map(r=>dot(r,x))
const power=(A:number[][],n:number,x:number[])=>{for(let i=0;i<n;i++)x=apply(A,x);return x}
const det2=(a:number,b:number,c:number,d:number)=>a*d-b*c
const det3=(a:number[],b:number[],c:number[])=>dot(a,cross(b,c))
function rank(rows:number[][]){
 let k=0
 for(let j=0;j<rows[0].length&&k<rows.length;j++){
  const i=rows.findIndex((r,i)=>i>=k&&Math.abs(r[j])>1e-8)
  if(i<0)continue
  ;[rows[i],rows[k]]=[rows[k],rows[i]]
  rows[k]=scale(rows[k],1/rows[k][j])
  for(let i=k+1;i<rows.length;i++)rows[i]=sub(rows[i],scale(rows[k],rows[i][j]))
  k++
 }
 return k
}
const L=[[1,0,0],[-.5,1,0],[.25,.5,1]],U=[[4,-2,1],[0,3,1],[0,0,2]]
const product=L.map(row=>[0,1,2].map(j=>dot(row,U.map(r=>r[j]))))
const S1=solve([1,2,6],[3,-1,-2])
const test=solve([2,-1,3],[1,2,4])
const pairs=Array.from({length:5},(_,i)=>Array.from({length:5-i},(_,j)=>[i,i+j])).flat()
verify('Linear',a,[
 N(dot(S1,[-1,5])),
 C(3,'The basis substitution matrix has nonzero determinant −2 so both direction and uniqueness survive.'),
 N(dot(test,[10,-7])),
 N(solve([...product[1],-6.5],[...product[2],9.25],[...product[0],13])[0]),
 C(0,'The shifted set omits zero and is the coset of a homogeneous nullspace.'),
 N(solve([2,-1,3-4],[1,2,3+2])[1]),
 N(det3([0,0,3],[0,3,0],[3,0,0])/-9),
 C(1,'The bottom row states 0=1, even when all original unknowns are zero.'),
 N(solve([2,1,0,0],[1,2,1,1],[0,1,3,0])[0]),
 N(pairs.length-rank(Array.from({length:5},(_,i)=>pairs.map(p=>Number(p.includes(i)))))),
 C(2,'Output dimension minus rank is three, which exceeds the two independent left-null tests used.'),
 N(1.5*Math.abs(det3([4,0,2],[1,3,0],[0,1,5]))/6)
])
const A=[[1,2],[0,1]],B=[[0,-1],[1,0]],v=[4,-2]
const middle=[2,-4,1].map((x,i)=>[5,-6,7][i]-x/(-4)*(-6))
const lastRow=Math.abs(middle[0])<Math.abs(middle[2])?0:2
verify('Linear',b,[
 N(solve([1,1,1,18],[2,1,0,21],[0,-1,1,3])[2]),
 N(R(a=>det3([1,0,2],[1,2,a],[0,1,5]),-20,20)),
 C(2,'Injectivity fails exactly when a nonzero command produces a channel vector erased by the display.'),
 N([2,-4,1][lastRow]/-4),
 C(0,'One new independent output equation increases rank and row count by one, leaving the number of row dependencies fixed.'),
 N(solve([1,2,4],[2,-1,5])[1]),
 N((-2)*5*3*(-4)),
 C(1,'The scaled equation would require a solution to have both b₂ and b₂/1000 as its original row value.'),
 N(Math.min(...[[9,.6],[8,.8]].map(([limit,coefficient])=>limit/coefficient))),
 N(sub(apply(A,apply(B,v)),apply(B,apply(A,v)))[0]),
 C(3,'Moving the third entry to the front of (2,4,1) yields b. Subtraction in the original order gives (1,2,−3).'),
 N(R(q=>dot([2,-3,1,4],[5,q,7,-2]),-50,50))
])
const ls1=solve([2,1,4],[1,2,2])
const terms=Array.from({length:7},(_,i)=>i)
const sxy=solve([2,2,2],[2,8,18])
verify('Linear',c,[
 N(norm(sub([4,0,2],[ls1[0],ls1[0]+ls1[1],ls1[1]]))),
 C(2,'The prediction is the unique closest point on the model plane. A one-dimensional kernel leaves coefficients undetermined.'),
 N(R(t=>-3+2*t-4*2,0,10)),
 N(power([[11/30,13/30],[13/15,-1/15]],3,[5,-1])[0]),
 C(0,'A telescoping sum of differences must vanish. The observed sum of one cannot be removed by any common translation.'),
 N(-.5*dot([10,0],solve([6,2,10],[2,4,0]))),
 N(dot([3,-4],solve([1,2,4],[2,-1,3]))),
 C(1,'A three-unit change along the weak right vector explains 0.15 of the signal. The orthogonal 0.20 is unreachable.'),
 N(power([[2,1,0],[0,2,2],[0,0,2]],2,[2,-3,4])[1]),
 C(3,'Any displacement q gives vᵀKq=(Cv)ᵀD(Cq)=0, so the prescribed nonzero work is impossible.'),
 N(det3([4,3,1],[2,2,3],[1,-1,2])/det2(4,3,2,2)),
 C(2,'Testing orthogonality to the first basis vector for the mapped vertical vector fails.'),
 N(7-rank([terms.map(i=>Number(i>0)),terms.map(i=>Number(i>0)*(-1)**i),terms.map(i=>Number(i===1))])),
 N(sxy[0]),
 C(1,'The λ=2 eigenspace is one-dimensional. A simple root contributes at most one independent eigenvector.'),
 N(power([[.6,2],[0,.2]],5,[0,1])[0]),
 N(sqrt(dot([2,-1],apply([[10,10],[10,20]],[2,-1])))),
 C(0,'Apply each shear to the sum of the coordinate probes. Squaring the resulting coordinates gives 9 + 1 versus 1 + 1.'),
 N(norm(solve([1,1,0,4],[0,1,1,2],[-1,1,-1,0]))),
 N(sqrt(R(w=>det2(8-2*w,-2,-2,5-w),1,4)))
])
const rowB=solve([1,2,3],[2,-1,-2])
const D=Array.from({length:7},(_,i)=>terms.map(j=>Number((i+1)%7===j)-Number(j===i)))
const vB=solve([1,1,0,5],[0,1,1,2],[1,0,1,7])
verify('Linear',d,[
 N(norm(sub(solve([1,1,0,1],[0,1,1,2],[-1,1,-1,dot([-1,1,-1],[4,3,-1])]),[4,3,-1]))),
 C(0,'Orthogonal residual and independent model columns certify uniqueness of the least-squares coefficients.'),
 N(hypot(.5,sqrt(.4*.8))),
 N(power([[1/9,4/9],[8/9,5/9]],32,[1,0])[1]),
 C(2,'At k=4 subtracting twice the first row removes every coefficient and the entire right side.'),
 N(.5*dot([2,4],apply([[5,1],[1,3]],[2,4]))),
 N(Math.min(...Array.from({length:6},(_,u)=>8-u+5-u+u))),
 C(3,'Rank one leaves squared error 29. Rank two leaves squared error 13 and maximal omitted gain three.'),
 N(R(c=>dot([2,1,c],[1,3,1]),-10,10)),
 C(1,'M scales the first coordinate by two, making the cross inner product 2−2=0 for the specified shapes.'),
 N(dot(rowB,[7,1])),
 C(2,'The rank is two. Keeping a linearly independent subset of the inputs before orthogonalization gives a basis of that span.'),
 N(rank(D)),
 N(solve([2,-1,-1,5],[-1,2,-1,-7],[0,0,1,0])[1]),
 C(3,'The given inner product cannot satisfy the identity for distinct eigenvalues of a real symmetric matrix.'),
 N(power([[1,.5,0],[0,1,.5],[0,0,1]],8,[1,2,1])[0]),
 N(dot(vB,[2,3,4])),
 C(1,'AB is a map on five-dimensional space through only three coordinates. The converse product can be the three-dimensional identity.'),
 N(.12/sqrt(R(t=>det2(13-t,5,5,13-t),0,12))),
 N(dot([400+.6*.6*500,-.6*.8*500],[.1,-.1]))
])
