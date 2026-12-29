/**
 * Exact arithmetic for the rational expressions on the engineering sheets.
 * A monomial is a sorted string of letters. For instance "Mrr" represents
 * M times r squared. The empty string represents a constant. No name lookup
 * or code execution is involved. All coefficients remain integers.
 */
export type Sum=ReadonlyMap<string,bigint>
export type Fraction={top:Sum,bottom:Sum}
export const constant=(k:bigint):Sum=>k?new Map([['',k]]):new Map()
const one=constant(1n)
const big=1n<<768n
export class Complexity extends Error{}
export function literal(token:string):Fraction{
  const places=token.split('.')[1]?.length??0
  const digits=token.replace('.','')
  if(digits.length>18)throw new Complexity()
  return {top:constant(BigInt(digits)),bottom:constant(10n**BigInt(places))}
}
export const variable=(key:string):Fraction=>({top:new Map([[key,1n]]),bottom:one})
function addTerm(into:Map<string,bigint>,key:string,delta:bigint){
  const total=(into.get(key)??0n)+delta
  if(total>=big||total<=-big||key.length>40)throw new Complexity()
  if(total)into.set(key,total)
  else into.delete(key)
  if(into.size>256)throw new Complexity()
}
export const negative=(a:Fraction):Fraction=>({
  top:new Map([...a.top].map(([k,n])=>[k,-n])),bottom:a.bottom
})
export class Arithmetic{
  // The expanded expression is bounded separately from the typed input.
  private remaining=32_000
  private times(a:Sum,b:Sum):Sum{
    if(!a.size||!b.size)return constant(0n)
    if(a===one)return b
    if(b===one)return a
    if((this.remaining-=a.size*b.size)<0)throw new Complexity()
    const c=new Map<string,bigint>()
    for(const [i,x] of a)for(const [j,y] of b){
      const k=!i||!j?i+j:(i+j).split('').sort().join('')
      addTerm(c,k,x*y)
    }
    return c
  }
  multiply(a:Fraction,b:Fraction):Fraction{
    return {top:this.times(a.top,b.top),bottom:this.times(a.bottom,b.bottom)}
  }
  plus(a:Fraction,b:Fraction):Fraction{
    const top=new Map(this.times(a.top,b.bottom))
    for(const [k,n] of this.times(b.top,a.bottom))addTerm(top,k,n)
    return {top,bottom:this.times(a.bottom,b.bottom)}
  }
  power(a:Fraction,n:number):Fraction{
    if(!Number.isSafeInteger(n)||n<0||n>12)throw new Complexity()
    let result:Fraction={top:one,bottom:one}
    for(let i=0;i<n;i++)result=this.multiply(result,a)
    return result
  }
  same(a:Fraction,b:Fraction):boolean{
    const lhs=this.times(a.top,b.bottom)
    const rhs=this.times(b.top,a.bottom)
    if(lhs.size!==rhs.size)return false
    for(const [k,n] of lhs)if(n!==rhs.get(k))return false
    return true
  }
}

/** A conservative check for a denominator introduced by the student.
 * Equal polynomials can have different domains before cancellation.
 * A signed sum has no cancellation when every term has the same sign
 * and at least one term must be nonzero. A letter of unknown sign can
 * only occur with even multiplicity in such a term. */
export function signCertain(poly:Sum,positive:string){
  let sign=0,strict=false
  for(const [k,n] of poly){
    const direction=n>0n?1:-1
    if(sign&&sign!==direction)return false
    sign=direction
    let required=true
    for(let i=0;i<k.length;){
      const ch=k[i]
      let j=i+1
      while(k[j]===ch)j++
      if(!positive.includes(ch)){
        if((j-i)%2!==0)return false
        required=false
      }
      i=j
    }
    if(required)strict=true
  }
  return strict
}
function scalarCopy(a:Sum,b:Sum){
  if(!a.size||a.size!==b.size)return false
  const [key,x]=a.entries().next().value!
  const y=b.get(key)
  if(!y)return false
  for(const [k,n] of a)if(n*y!==(b.get(k)??0n)*x)return false
  return true
}
export type Guard={value:Sum,tex:string,parts?:Guard[]}
/** An expanded denominator can hide a common positive factor. Remove a
 * monomial shared by all terms only if the prompt guarantees its sign. */
function stripPositive(p:Sum,positive:string):Sum{
  let out=p
  for(const v of positive){
    while(out.size&&[...out.keys()].every(k=>k.includes(v))){
      out=new Map([...out].map(([k,n])=>[k.replace(v,''),n]))
    }
  }
  return out
}
export function established(g:Guard,accepted:Sum[],positive:string):boolean{
  if(signCertain(g.value,positive))return true
  if(accepted.some(s=>scalarCopy(s,g.value)))return true
  const reduced=stripPositive(g.value,positive)
  if(accepted.some(s=>scalarCopy(stripPositive(s,positive),reduced)))return true
  return !!g.parts?.length&&g.parts.every(p=>established(p,accepted,positive))
}
export function factors(guards:Guard[]):Sum[]{
  const result:Sum[]=[]
  const visit=(g:Guard)=>{
    result.push(g.value)
    g.parts?.forEach(visit)
  }
  guards.forEach(visit)
  return result
}

function at(p:Sum,values:Record<string,number>){
  let total=0
  for(const [letters,n] of p){
    let t=Number(n)
    for(const id of letters)t*=values[id]
    total+=t
  }
  return total
}
/** For a worked numerical counterexample only. Grading never samples. */
export const substitute=(form:Fraction,values:Record<string,number>)=>at(form.top,values)/at(form.bottom,values)
