import {strict as assert} from 'node:assert'
import type {Assessment} from '../../src/degree/types'
import {evaluate} from '../../src/degree/mark'
export const verified=new Set<Assessment>()

export const {sin,cos,tan,atan,exp,log,sqrt,abs,PI,asin,hypot}=Math
export const N=(value:number)=>({value})
export const C=(index:number,proof:string)=>({index,proof})
export function integral(f:(x:number)=>number,a:number,b:number,steps=8192){
  const h=(b-a)/steps
  let sum=f(a)+f(b)
  for(let i=1;i<steps;i++)sum+=(i%2?4:2)*f(a+h*i)
  return sum*h/3
}
export function root(f:(x:number)=>number,a:number,b:number){
  assert.ok(f(a)*f(b)<=0)
  for(let i=0;i<75;i++){
    const c=a+(b-a)/2
    if(f(c)===0)return c
    if(Math.sign(f(c))===Math.sign(f(a)))a=c
    else b=c
  }
  return a+(b-a)/2
}
export function verify(title:string,p:Assessment,refs:({value:number}|{index:number,proof:string})[]){
  assert.equal(p.questions.length,refs.length)
  for(const [i,{task:q}]of p.questions.entries()){
    const r=refs[i]
    const label=title+' '+p.id+' exercise '+(i+1)
    if('value'in r){
      assert.ok(q.kind==='number',label)
      let answer=r.value
      if(q.context==='length limit'){
        // Bisection can straddle a finite decimal by a few ulps. Recover
        // the exact nanometer tick and verify the unrounded result too.
        const scale=q.unit==='μm'?1e3:1e6
        const nm=Math.round(r.value*scale)
        assert(abs(nm-r.value*scale)<1e-5,label+' reference is off the nanometer grid')
        answer=nm/scale
        assert.equal(answer,q.value,label)
      }
      assert.equal(evaluate(q,String(answer)).state,'correct',label+' reference must earn credit')
      assert.ok(abs(q.value-r.value)<=1e-8*Math.max(1,abs(r.value)),label+' gives '+q.value+' vs '+r.value)
    }else{
      assert.ok(q.kind==='choice',label)
      assert.equal(q.correct,r.index,label+' '+r.proof)
    }
  }
  assert(!verified.has(p),'Duplicate independent check for '+title+' '+p.id)
  verified.add(p)
}
