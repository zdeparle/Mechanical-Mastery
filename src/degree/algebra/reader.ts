import {Arithmetic,Complexity,literal,negative,variable,type Fraction,type Guard} from './polynomial'
import {combine,describe,dimension,match,scalar,type Dimension} from './dimension'

import {formulaLength} from './validation'

export type SymbolRow={name:string,unit:string,meaning:string}
export {formulaLength}
type Node={
  dim:Dimension
  value:Fraction
  tex:string
  guard:Guard
  constantZero:boolean
}
export type Expression=Node&{divisors:Guard[]}
export class Issue extends Error{
  constructor(readonly kind:'input'|'dimension'|'undefined',message:string){super(message)}
}
function input(message:string):never{throw new Issue('input',message)}
const isNumber=(s:string)=>/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)
const isSymbol=(s:string)=>/^[A-Za-z]$/.test(s)
function inverseOf(x:Node,divisors:Guard[]):Fraction{
  if(!x.value.top.size)throw new Issue('undefined','A denominator simplifies to zero for every input. Recheck the factors on the bottom.')
  divisors.push(x.guard)
  return {top:x.value.bottom,bottom:x.value.top}
}
const digits='⁰¹²³⁴⁵⁶⁷⁸⁹'
function tokenize(source:string){
  if(source.length>formulaLength)input('Shorten the expression to '+formulaLength+' characters or fewer.')
  if(!source.trim())input('Enter an expression using the listed symbols.')
  const s=source.replace(/[−–]/g,'-').replace(/[×·⋅]/g,'*').replaceAll('÷','/').replaceAll('**','^')
    .replace(/⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,t=>'^'+t.split('').map(c=>c==='⁻'?'-':digits.indexOf(c)).join(''))
  if(s.includes('='))input('Enter only the expression to the right of the equals sign.')
  if(/(?:sin|cos|tan|log|exp|sqrt|abs|pow)\s*\(/i.test(s))input('Use only the given symbols, arithmetic and integer powers. No functions are needed here.')
  const tokens=s.match(/(?:\d+(?:\.\d*)?|\.\d+)|[^\s]/gu)??[]
  if(tokens.length>112)throw new Complexity()
  return tokens
}

/** Grammar, from loose to tight binding, is sum, product, sign, power,
 * primary. Only single-letter variables from the problem are admitted.
 * TeX is assembled exclusively from those tokens, never from the raw input. */
export function readFormula(source:string,inputs:SymbolRow[]):Expression{
  const tokens=tokenize(source)
  const vars=new Map(inputs.map(v=>[v.name,dimension(v.unit)]))
  const arith=new Arithmetic(),divisors:Guard[]=[]
  let index=0,depth=0
  const peek=()=>tokens[index]??''
  const take=()=>tokens[index++]??''
  const accept=(s:string)=>s===peek()&&!!take()
  function node(value:Fraction,dim:Dimension,tex:string,parts?:Guard[],zero=false):Node{
    return {value,dim,tex,guard:{value:value.top,tex,parts},constantZero:zero}
  }
  function primary():Node{
    const t=take()
    if(!t)input('Complete the expression. An operator needs a value on each side.')
    if(t==='('){
      if(++depth>16)throw new Complexity()
      if(peek()===')')input('Put a value or expression inside the parentheses.')
      const x=sum()
      if(!accept(')'))input('Close each opening parenthesis and check the operators inside it.')
      depth--
      return node(x.value,x.dim,'\\left('+x.tex+'\\right)',[x.guard],x.constantZero)
    }
    if(t===')')input('An extra closing parenthesis interrupts this expression.')
    if(isNumber(t)){
      const k=literal(t)
      return node(k,scalar,t,undefined,!k.top.size)
    }
    if(isSymbol(t)){
      const d=vars.get(t)
      if(!d)input('The symbol '+t+' is not in this problem. Check uppercase and lowercase letters. Leave units out of the expression.')
      return node(variable(t),d,t)
    }
    input('Use a listed symbol or number here. Use * for multiplication and / for division.')
  }
  function power():Node{
    const x=primary()
    if(!accept('^'))return x
    const grouped=accept('(')
    const minus=accept('-')
    if(!minus)accept('+')
    const arg=take()
    if(!/^\d+$/.test(arg)||Number(arg)>12||grouped&&!accept(')'))
      input('Use an integer exponent between −12 and 12, such as x^2 or x^(-1).')
    if(peek()==='^')input('Use parentheses to show the order of the powers.')
    const k=(minus?-1:1)*Number(arg)
    if(!k&&!x.value.top.size)throw new Issue('undefined','Zero to the power zero is undefined here.')
    if(!k)divisors.push(x.guard)
    const base=k<0?inverseOf(x,divisors):x.value
    return node(arith.power(base,Math.abs(k)),combine(scalar,x.dim,k),x.tex+'^{'+k+'}',k>0?[x.guard]:undefined)
  }
  function signed():Node{
    if(accept('+'))return power()
    if(!accept('-'))return power()
    const x=power()
    return node(negative(x.value),x.dim,'-'+x.tex,[x.guard],x.constantZero)
  }
  function product():Node{
    let x=signed(),lastWasDivision=false
    while(true){
      const op=peek()
      const implicit=isSymbol(op)||op==='('
      if(implicit&&lastWasDivision)input('Use parentheses after a slash. For example, (a/b)*c and a/(b*c) give different results.')
      if(op==='*'||op==='/')take()
      else if(!implicit)break
      const y=signed()
      lastWasDivision=op==='/'
      const value=arith.multiply(x.value,lastWasDivision?inverseOf(y,divisors):y.value)
      const dim=combine(x.dim,y.dim,lastWasDivision?-1:1)
      const tex=lastWasDivision?'\\frac{'+x.tex+'}{'+y.tex+'}':x.tex+(implicit?'\\,':'\\cdot ')+y.tex
      x=node(value,dim,tex,lastWasDivision?[x.guard,{value:y.value.bottom,tex:y.tex}]:[x.guard,y.guard])
    }
    return x
  }
  function sum():Node{
    let x=product()
    while(peek()==='+'||peek()==='-'){
      const op=take(),y=product()
      if(!match(x.dim,y.dim)&&!x.constantZero&&!y.constantZero){
        throw new Issue('dimension','The terms joined by '+(op==='+'?'+':'−')+' have different dimensions ('+
          describe(x.dim)+' and '+describe(y.dim)+'). Convert each term to the same physical quantity before combining them.')
      }
      const value=arith.plus(x.value,op==='-'?negative(y.value):y.value)
      x=node(value,x.constantZero?y.dim:x.dim,x.tex+op+y.tex,undefined,x.constantZero&&y.constantZero)
    }
    return x
  }
  const tree=sum()
  if(index!==tokens.length){
    if(peek()===')')input('Check for an extra closing parenthesis.')
    if(isNumber(peek()))input('Put * before the next number. Use ^ to indicate a power.')
    input('Check the symbols. Only letters, decimal numbers, parentheses and + − * / ^ are supported.')
  }
  return {...tree,divisors}
}
