import {test} from 'node:test'
// Teacher notes for optional extensions. These do not supply grading keys.
import assert from 'node:assert/strict'
const {abs,exp,cos,PI}=Math
const close=(a:number,b:number)=>assert.ok(abs(a-b)<1e-7,a+' vs '+b)
const root=(f:(x:number)=>number,lo:number,hi:number)=>{
  const sign=Math.sign(f(lo))
  assert.ok(sign*Math.sign(f(hi))<0)
  for(let j=0;j<54;j++) {
    const mid=(lo+hi)/2
    if(sign*f(mid)>0)lo=mid
    else hi=mid
  }
  return .5*(lo+hi)
}
test('all eight extension solutions and feasible sides of the limits',()=>{
  // Integrate moment around the shifted travel limits, solve for the opposing torques.
  for(const [p,a,b] of [[.12,.051729002435192156,.06890760437701991],[.15,.07113041060806226,.08770112143474258]]){
    const d=1/40,lo=PI/2-d,hi=PI/2+d
    const work=(theta:number,f:number)=>{
      let total=0
      for(let i=0;i<4096;i++)total+=(p*cos((i+.5)*theta/4096)-f)*theta/4096
      return total
    }
    close(root(f=>work(lo,f)-.040,0,.1),a)
    close(root(f=>work(hi,f)-.010,0,.1),b)
    assert.ok(p*cos(lo)<a&&b<p)
  }
  // Symmetric bands of positive width work just as point masses at the same centroid.
  for(const [right,sign] of [[.4,1],[2/9,-1]]){
    const signedQuantityMoment=2.25*right+1.75*(-.4)
    close(signedQuantityMoment*.100*9.81,.1962*sign)
    const sum=sign*.100*9.81*signedQuantityMoment-.200
    assert.ok(abs(sum)<.05)
  }
  // Euler midpoint recurrence with two 0.2 s pulses and a 0.1 s rest.
  let x=0
  for(let i=0;i<50000;i++){
    const dt=1e-5,final=i<20000||i>=30000?.2:0
    const rate=(final-x)/.25,mid=x+.5*dt*rate
    x+=(final-mid)/.25*dt
  }
  close(x,.1433059929116736)
  close(.400/(.400-x),1.558275569177441)
  // Extra mechanical loss at half volume.
  const energyNeeded=24*((2**.4-1)/.4-.5)+.80
  const voltage=root(V=>.010*(V/.050-.500*2.32635)**2-energyNeeded,1.3,1.5)
  close(voltage,1.4697602028164147)
  close(voltage/.05,29.395204056328293)
  // The smaller guard on the two possible drawing edges limits a symmetric inspection band.
  const flow=(h:number)=>1.3-.6*(h/100)**3
  const dLo=root(d=>flow(100-d-2)-.740,0,1)
  const dHi=root(d=>flow(100+d+2)-.660,0,1)
  close(Math.min(dLo,dHi),.17459098580707)
  assert.ok(dLo<1&&dHi<1)
  // Fixed gain and linear response allow force and travel amplitude to scale together.
  const available=root(change=>Math.min(1.5-1.25*(1+change)-.1,3-1.5-1.25*(1+change)),0,1)
  close(100*available,12)
  // Pay once, receive an equal saving at each year end.
  const present=(hours:number)=>[1,2,3,4,5].reduce((value,t)=>value+1.50*.15*hours/1.05**t,-1800)
  close(root(present,1800,2000),1847.798385026144)
  assert.ok(present(1847)<0&&present(1848)>0)
  // Common hazard occurs outside the two conditional drive-failure events.
  const p=root(chance=>(1-chance)*exp(-((80/1600)**2))**2-.99,0,.01)
  close(100*p,.5037604349192981)
})
