import type {Proof} from './common'
import {integral} from './common'

const means=[[1,1],[2,2],[1,2]].map(([n,r])=>integral(t=>Math.cos(t)*Math.cos(n*t+r*Math.PI/3),0,2*Math.PI)/(2*Math.PI))
export default [
  {answer:integral(t=>4*t*Math.cos(t),0,Math.PI/2), slip:4*Math.PI/2, pick:Math.abs(3*Math.log(3)-integral(Math.log,1,3)-2)<1e-9?1:-1,
    reason:"Set P and L to unity. The excess from quadrature is +2, excluding zero and a deficit."},
  {answer:integral(t=>2*(2+3*Math.sin(t))**2,0,2*Math.PI)/(2*Math.PI), slip:2*(integral(t=>2+3*Math.sin(t),0,2*Math.PI)/(2*Math.PI))**2, pick:means.findIndex(v=>Math.abs(v+.25)<1e-9),
    reason:"Integrating the three products independently over a turn gives 1/4, 0 and −1/4 respectively."},
  {answer:8*Math.asin(.5), slip:2-(-2), pick:0,
    reason:"At the first endpoint the candidates are 2.5, −2.5 and 5√3/2. The true root is 2.5 and the sign of cosine stays negative."},
  {answer:integral(x=>1/(x*(x+2)),1,3), slip:integral(x=>1/(x*(x+2)),3,1), pick:1,
    reason:"At zero the first derivative candidate gives 2.5 instead of 1.5. The last starts negative and the middle has both required properties."},
  {answer:integral(z=>360*z,0,1/6), slip:integral(z=>360*z,0,1/2), pick:2,
    reason:"Under t=1/z the first integrand has a simple pole at zero. The second grows only as z^(−1/2), so only its integral exists."},
  {answer:Math.PI*(8+integral(x=>x*x,2,3)), slip:Math.PI*3*4, pick:0,
    reason:"The lower endpoint passes through zero exactly once at x=1. At x=0.5 the axis is inside and at 1.5 it is outside."},
  {answer:integral(x=>x*(4+2*x),0,3)/integral(x=>4+2*x,0,3), slip:3/2, pick:1,
    reason:"The pair has net moment −10mg in centimeter units about 40. About 35 the pair cancels and the pan contributes +5Mg. The zero is interior."},
  {answer:.75/Math.sqrt(4), slip:(.5*3*3-.5*3*1)/(3-1), pick:2,
    reason:"Taking x=−t and y=t−t²/2 at t=0 gives slope −1 with time derivative +1. Eliminating t gives y=−x−x²/2 and second spatial derivative d²y/dx²=−1."},
  {answer:integral(t=>((3+Math.cos(t))**2-4)/2,0,Math.PI/2), slip:integral(t=>(1+Math.cos(t))**2/2,0,Math.PI/2), pick:0,
    reason:"The outer mean circumference is 10π and the inner is 4π. Equal widths give ratio 5/2, excluding 1 and 4."},
  {answer:Array.from({length:100},(_,i)=>30*.6**(i+3)).reduce((a,b)=>a+b,0), slip:30*.6**2/(1-.6), pick:1,
    reason:"Grouping corrections in pairs yields +4.5, +1.125, … with ratio 1/4. The sum is 6. The other choices are a term limit and a total variation."},
  {answer:integral(u=>72*u,0,1/12), slip:integral(u=>72*u,0,1/13), pick:2,
    reason:"Partial summation through 10000 gives roughly .048671. Adding at most .0001 for the rest keeps it strictly between .047619 and .05."},
  {answer:Array.from({length:12},(_,n)=>n).find(n=>50/(n+1)**2+.50<=1)!, slip:Array.from({length:12},(_,n)=>n).find(n=>50/(n+1)**2<=1)!, pick:0,
    reason:"With subsequent terms shrinking by 1/10 the limit is 17.2−0.6/1.1 ≈ 16.655 N, excluding both alternatives. Alternating bounds prove the stated interval generally."},
  {answer:[8,9,10,11,12,13].filter(x=>(x-8)**2/9<=1).at(-1)!, slip:9**(.5), pick:1,
    reason:"At 3.5 the base is 1 and each block from m through 2m−1 contributes more than 1/4. At 6.5 it is −1. Adjacent pairs have summable differences of order n^−2 and any unpaired last term vanishes."},
  {answer:75*4**3/(6*1000), slip:75*.4**3, pick:2,
    reason:"A law with constant curvature 2×0.12/16 kPa/K² attains both bounds. Direct integration from 0 to 2 gives 0.03 kPa and excludes the other scalings."},
] satisfies Proof[]
