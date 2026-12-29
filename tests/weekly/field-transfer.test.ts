import assert from 'node:assert/strict'
import {test} from 'node:test'
import linear from '../../src/degree/linear/04'
import fields from '../../src/degree/physics2/08'
import induction from '../../src/degree/physics2/09'
import type {Exercise} from '../../src/degree/types'

function selected(q:Exercise){
  assert(q.kind==='choice')
  assert.equal(q.options.length,3)
  return q.options[q.correct].text
}

test('concentric paths sample different components for circulation and flux',()=>{
  // Sum tangential contributions on the rim and normal contributions on annuli.
  const sample=(radius:number,amperes:number)=>{
    const axial=0.00019, mu=4*Math.PI*1e-7
    let circulation=0, flux=0
    const n=64, angle=2*Math.PI/n, dr=radius/n
    for(let i=0;i<n;i++){
      const t=(i+0.5)*angle, dx=-Math.sin(t), dy=Math.cos(t)
      const a=mu*amperes/(2*Math.PI*radius)
      const B=[a*dx,a*dy,axial]
      circulation+=(B[0]*dx+B[1]*dy)*radius*angle
      flux+=B[2]*2*Math.PI*(i+0.5)*dr*dr
    }
    return {circulation,flux}
  }
  const small=sample(.017,2.3), large=sample(.051,2.3), reverse=sample(.051,-2.3)
  assert.ok(small.circulation>0&&small.flux>0)
  assert.ok(Math.abs(large.circulation/small.circulation-1)<1e-12)
  assert.ok(Math.abs(large.flux/small.flux-9)<1e-12)
  assert.equal(reverse.circulation,-large.circulation)
  assert.equal(reverse.flux,large.flux)
  assert.equal(selected(fields.practice[3]),'Circulation stays fixed and flux increases ninefold.')
})

test('a loop spanning opposite fields can have zero flux and nonzero motional emf',()=>{
  // Counterclockwise travel goes up the right edge and down the left edge.
  const h=.037, b=.041, v=.23, half=.027, dt=1e-5
  const bz=(x:number)=>x<0?b:-b
  const emf=(x:number,speed:number)=>-speed*bz(x+half)*h+speed*bz(x-half)*h
  const flux=(x:number)=>b*h*(Math.min(0,x+half)-Math.min(0,x-half)
                             -Math.max(0,x+half)+Math.max(0,x-half))
  assert.equal(flux(0),0)
  for(const x of [-half/3,0,half/3]){
    const loss=(flux(x-v*dt)-flux(x+v*dt))/(2*dt)
    assert.ok(Math.abs(loss/emf(x,v)-1)<1e-10)
    assert.ok(Math.abs(emf(x,v)/(b*h*v)-2)<1e-12)
    assert.equal(emf(x,-v),-emf(x,v))
  }
  assert.equal(emf(2*half,v),0)
  assert.equal(selected(induction.practice[1]),'+2Bhv because both edges contribute.')
})

test('change in the third channel survives a three-cycle row permutation',()=>{
  // Independent original-channel reference via column replacement.
  const A=[[1.5,2,1.5],[-.75,1,2.25],[3,0,1]]
  const L=[[1,0,0],[.5,1,0],[-.25,.5,1]], U=[[3,0,1],[0,2,1],[0,0,2]]
  const dot=(a:number[],b:number[])=>a.reduce((s,v,j)=>s+v*b[j],0)
  const column=(m:number[][],j:number)=>m.map(r=>r[j])
  assert.deepEqual(L.map(row=>[0,1,2].map(j=>dot(row,column(U,j)))),[A[2],A[0],A[1]])
  const det=([[a,b,c],[d,e,f],[g,h,i]]:number[][])=>a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)
  const solve=(b:number[])=>[0,1,2].map(j=>
    det(A.map((r,i)=>r.map((u,k)=>j===k?b[i]:u)))/det(A))
  const dx=solve([0,0,8])
  assert.deepEqual(dx,[2,-3,2])
  assert.deepEqual(A.map(r=>dot(r,dx)),[0,0,8])
  // Skipping or inverting the row permutation assigns the change to another channel.
  assert.equal(solve([0,8,0])[2],4)
  assert.equal(solve([8,0,0])[2],-2)
  assert.equal(selected(linear.practice[0]),'+2 units')
})
