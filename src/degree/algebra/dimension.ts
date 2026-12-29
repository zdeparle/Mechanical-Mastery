import {Complexity} from './polynomial'

/** kg, m, s, A, K, mol, cd. Angles are measured in radians. */
export type Dimension=ReadonlyArray<number>
const base=['kg','m','s','A','K','mol','cd']
export const scalar:Dimension=base.map(()=>0)
const unit=(m:number,l:number,t:number,i=0,k=0,n=0)=>[m,l,t,i,k,n,0]
const catalogue=new Map<string,Dimension>([
  ...base.map((id,i)=>[id,base.map((_,j)=>Number(i===j))] as [string,Dimension]),
  ['1',scalar],['rad',scalar],['Hz',unit(0,0,-1)],['N',unit(1,1,-2)],
  ['Pa',unit(1,-1,-2)],['J',unit(1,2,-2)],['W',unit(1,2,-3)],
  ['C',unit(0,0,1,1)],['V',unit(1,2,-3,-1)],['ohm',unit(1,2,-3,-2)],
  ['F',unit(-1,-2,4,2)],['H',unit(1,2,-2,-2)],['T',unit(1,0,-2,-1)],
  ['Wb',unit(1,2,-2,-1)],['S',unit(-1,-2,3,2)]
])
export const match=(a:Dimension,b:Dimension)=>a.length===b.length&&a.every((k,i)=>k===b[i])
export function combine(a:Dimension,b:Dimension,scale=1):Dimension{
  return a.map((k,i)=>{
    const n=k+b[i]*scale
    if(!Number.isInteger(n)||Math.abs(n)>128)throw new Complexity()
    return n
  })
}
/** The authoring syntax uses a slash for the next factor only. */
export function dimension(s:string):Dimension{
  if(!s||s.length>48||!/^(?:1|[A-Za-z]+)(?:\^-?[1-9])?(?:[*/][A-Za-z]+(?:\^-?[1-9])?)*$/.test(s))throw Error('Invalid SI expression '+s)
  let result=scalar
  for(const [,op,id,n] of s.matchAll(/([*/]?)(1|[A-Za-z]+)(?:\^(-?[1-9]))?/g)){
    const val=catalogue.get(id)
    if(!val)throw Error('Unknown SI unit '+id)
    result=combine(result,val,(op==='/'?-1:1)*Number(n??1))
  }
  return result
}
const superText=(n:number)=>n===1?'':String(n).split('').map(ch=>ch==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(ch)]).join('')
export const pretty=(s:string)=>s.replaceAll('*','·').replace(/\^(-?\d+)/g,(_,p)=>superText(Number(p))).replaceAll('ohm','Ω')
export const describe=(d:Dimension)=>d.map((n,i)=>n?base[i]+superText(n):'').filter(Boolean).join('·')||'dimensionless'
