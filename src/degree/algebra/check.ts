import {dimension,describe,match} from './dimension'
import {Arithmetic,Complexity,established,factors,substitute} from './polynomial'
import {Issue,readFormula,type Expression,type SymbolRow} from './reader'

export type Sample={values:Record<string,number>,result:number}
export type Application={
  course:string,week:string,edition:string,title:string,prompt:string,variables:SymbolRow[],
  quantity:string,unit:string,positive:string,expected:string,derivation:string[],check:string,
  givenMath?:string[],stepMath?:(string|null)[],hint:string,errors:{expression:string,why:string}[],samples:Sample[]
}
export type Verdict={
  state:'invalid'|'miss'|'correct'
  reason:'input'|'dimension'|'undefined'|'domain'|'calculation'|'equivalent'
  note:string,tex?:string,example?:{sample:Sample,obtained:number}
}
export function previewFormula(q:Application,raw:string){
  try{return readFormula(raw,q.variables).tex}
  catch(e){
    if(e instanceof Issue||e instanceof Complexity)return ''
    throw e
  }
}
function alternative(q:Application,expr:Expression){
  for(const m of q.errors){
    let trial:Expression
    try{trial=readFormula(m.expression,q.variables)}
    catch(e){
      if(e instanceof Issue&&e.kind==='dimension')continue
      throw e
    }
    if(match(trial.dim,expr.dim)&&new Arithmetic().same(expr.value,trial.value))return m.why
  }
}
function witness(q:Application,expr:Expression){
  for(const sample of q.samples){
    const result=sample.result
    const obtained=substitute(expr.value,sample.values)
    if(Number.isFinite(obtained)&&Math.abs(obtained-result)>1e-6*Math.max(1e-8,Math.abs(obtained),Math.abs(result)))
      return {sample,obtained}
  }
}
function evaluate(q:Application,raw:string):Verdict{
  const expr=readFormula(raw,q.variables)
  const {tex}=expr
  if(!match(expr.dim,dimension(q.unit))){
    return {state:'miss',reason:'dimension',tex,note:alternative(q,expr)??
      'Your result has dimensions '+describe(expr.dim)+'. The requested quantity is '+describe(dimension(q.unit))+'. Check the power on each factor before trying a numerical value.'}
  }
  const ref=readFormula(q.expected,q.variables)
  const equal=new Arithmetic().same(expr.value,ref.value)
  // A cancellation can introduce a hole in the domain. The reference
  // divisions are justified under the stated assumptions of this problem.
  const allowed=factors(ref.divisors)
  const extra=expr.divisors.find(d=>!established(d,allowed,q.positive))
  if(extra&&equal)return {state:'invalid',reason:'domain',tex,
    note:'This rearrangement agrees wherever it is defined. I cannot confirm that every divisor stays nonzero under the given assumptions. Remove extra divisions and try again.'}
  if(equal)return {state:'correct',reason:'equivalent',tex,note:q.check}
  return {state:'miss',reason:'calculation',tex,note:alternative(q,expr)??
    'The units agree. The expression gives a different result for some inputs. Check the sign, numerical factors and the dependence on each quantity.',
    example:extra?undefined:witness(q,expr)}
}

/** Failures of the input grammar or proof limits leave the attempt open. */
export function compareFormula(q:Application,raw:string):Verdict{
  try{return evaluate(q,raw)}
  catch(e){
    if(e instanceof Complexity)return {state:'invalid',reason:'input',
      note:'Simplify the expression before checking. Use at most 18 digits in each number and keep large products factored.'}
    if(e instanceof Issue)return {state:e.kind==='dimension'?'miss':'invalid',reason:e.kind,note:e.message}
    throw e
  }
}
