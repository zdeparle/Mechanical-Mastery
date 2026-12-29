/** Optional classroom calculations. Pure functions. Nothing here saves, grades or uploads a record. */
export type Kind='spread'|'gain'|'rate'|'budget'|'error'|'balance'|'bound'|'screen'
export type Origin='observed'|'paper'|'simulation'
export type Column={name:string,unit:string,min:number,max:number,step?:number}
export interface Activity {
 course:string
 week:string
 companion:string
 title:string
 origin:Origin
 rig?:string
 decision:string
 collect:string
 hold:string
 size:number
 analysis:Kind
 columns:Column[]
 limit:number
 unit:string
 calculate:string
 interpret:string
 check:string
 repeat:string
 limitation:string
}
export type Outcome='within'|'outside'|'open'
export type Summary={
 // Each row has a signed contribution, or the lower and upper endpoints of a bound.
 readings:number[][]
 // An ordered pair of endpoints for a bounded maximum, one value otherwise.
 result:number[]
 outcome:Outcome
 // Optional context for interpreting this sample. It never supplies a grade.
 stats:Record<string,number>
}
export const methods:Record<Kind,{name:string,inputs:number,row:string[],target:string}>={
 spread:{name:'Repeat spread',inputs:1,row:['Reading'],target:'Largest minus smallest'},
 gain:{name:'Paired change',inputs:2,row:['B minus A'],target:'Smallest change'},
 rate:{name:'Rate per unit',inputs:2,row:['Amount divided by basis'],target:'Largest rate'},
 budget:{name:'Total contribution',inputs:2,row:['Quantity times weight'],target:'Sum of contributions'},
 error:{name:'Prediction error',inputs:2,row:['Result minus prediction'],target:'Largest absolute error'},
 balance:{name:'Balance',inputs:3,row:['First minus second minus third'],target:'Largest absolute remainder'},
 bound:{name:'Bounded reading',inputs:2,row:['Lower','Upper'],target:'Bounds on the largest value'},
 screen:{name:'Detection check',inputs:2,row:['Call minus truth'],target:'Misses and false calls'},
}
export type ActivitySheet={activity:Activity,example:Example}
export type FieldRow=Pick<Activity,'course'|'week'|'companion'|'title'|'origin'|'size'|'analysis'>&{
 edition:string
 width:number
 read:()=>Promise<ActivitySheet>
}
export type FieldPublication=FieldRow&{previous?:FieldRow[]}

export interface Example {course:string,origin:'synthetic',rows:number[][],expected:number[],outcome:Outcome,note:string}

/** Exact comparisons on entered decimals. No claim about the accuracy of the original measurement. */
const scale=10n**9n
const num=(v:bigint)=>Number(v)/Number(scale)
const abs=(v:bigint)=>v<0n?-v:v
function low(a:bigint[]){return a.reduce((x,y)=>x<y?x:y)}
function high(a:bigint[]){return a.reduce((x,y)=>x>y?x:y)}
function integer(x:number){
 if(!Number.isFinite(x)||Math.abs(x)>1e6)throw new RangeError('Use a finite number in the printed unit.')
 const [s,e='0']=Math.abs(x).toString().split('e')
 const [whole,fraction='']=s.split('.')
 const decimals=9+Number(e)-fraction.length
 if(decimals<0)throw new RangeError('Use at most nine places after the decimal point.')
 return (x<0?-1n:1n)*BigInt(whole+fraction)*10n**BigInt(decimals)
}
/** Text adapter for a single cell. An empty or incomplete field is never a zero. */
export function readCell(text:string):number{
 const s=text.trim().replace(/^−/,'-')
 if(!/^[+-]?(?:\d+(?:\.\d{1,9})?|\.\d{1,9})$/.test(s))throw new RangeError('Enter one number in the unit shown. Keep a missing reading blank and return to it before comparing.')
 const n=Number(s)
 integer(n)
 return n
}

function cellValue(c:Column,x:number,i:number){
 const v=integer(x),lo=integer(c.min)
 const key='Row '+(i+1)+', '+c.name
 if(v<lo||v>integer(c.max))throw new RangeError(key+' must be between '+c.min+' and '+c.max+' '+c.unit+'.')
 if(c.step!==undefined&&(c.step<=0||(v-lo)%integer(c.step)!==0n))throw new RangeError(key+' uses increments of '+c.step+' '+c.unit+'.')
 return v
}
export function parseReading(c:Column,text:string,i:number){
 const x=readCell(text)
 cellValue(c,x,i)
 return x
}

export function analyze(a:Pick<Activity,'size'|'columns'|'analysis'|'limit'>,rows:number[][]):Summary {
 const m=methods[a.analysis]
 if(!Number.isInteger(a.size)||a.size<3||a.size>6||rows.length!==a.size)throw new RangeError('Complete the stated number of rows before comparing.')
 if(!m||a.columns.length<m.inputs||a.columns.length>4)throw new RangeError('Review this table’s column definitions.')
 const data=Array.from({length:rows.length},(_,i)=>{
  const row=rows[i]
  if(!Array.isArray(row)||row.length!==a.columns.length)throw new RangeError('Fill every column in row '+(i+1)+'.')
  return a.columns.map((c,j)=>cellValue(c,row[j],i)).slice(-m.inputs)
 })
 const L=integer(a.limit)
 const value=(v:bigint[],x:bigint,stats:Record<string,number>={},atLeast=false):Summary=>({
  readings:v.map(y=>[num(y)]),result:[num(x)],stats,outcome:(atLeast?x>=L:x<=L)?'within':'outside'
 })
 switch(a.analysis){
  case 'spread':{
   const ys=data.map(([y])=>y),hi=high(ys),lo=low(ys)
   return value(ys,hi-lo,{minimum:num(lo),maximum:num(hi),mean:num(ys.reduce((s,v)=>s+v,0n))/ys.length})
  }
  case 'gain':case 'error':{
   const d=data.map(([x,y])=>y-x)
   return a.analysis==='gain'?value(d,low(d),{maximum:num(high(d))},true):value(d,high(d.map(abs)))
  }
  case 'rate':{
   if(data.some(([x])=>x<=0n))throw new RangeError('Every basis must be positive. A missing denominator cannot define a rate.')
   const readings=data.map(([x,y])=>[Number(y)/Number(x)])
   const top=data.reduce((p,q)=>p[1]*q[0]>=q[1]*p[0]?p:q)
   return {readings,result:[Number(top[1])/Number(top[0])],outcome:top[1]*scale<=L*top[0]?'within':'outside',stats:{}}
  }
  case 'budget':{
   const contributions=data.map(([x,y])=>x*y),total=contributions.reduce((s,x)=>s+x,0n)
   const units=(x:bigint)=>Number(x)/Number(scale*scale)
   return {readings:contributions.map(z=>[units(z)]),result:[units(total)],outcome:total<=L*scale?'within':'outside',stats:{}}
  }
  case 'balance':{
   const d=data.map(([a,b,c])=>a-b-c)
   return value(d,high(d.map(abs)))
  }
  case 'bound':{
   if(data.some(([,u])=>u<0n))throw new RangeError('A half-width cannot be negative.')
   const intervals=data.map(([x,u])=>[x-u,x+u])
   const lo=high(intervals.map(([l])=>l)),hi=high(intervals.map(([,h])=>h))
   return {readings:intervals.map(p=>p.map(num)),result:[num(lo),num(hi)],outcome:hi<=L?'within':lo>L?'outside':'open',stats:{}}
  }
  case 'screen':{
   if(data.some(p=>p.some(x=>x!==0n&&x!==scale)))throw new RangeError('Use 1 for yes and 0 for no.')
   const e=data.map(([truth,flag])=>flag-truth)
   const misses=e.filter(x=>x<0n).length,falseCalls=e.filter(x=>x>0n).length
   const positives=data.filter(([truth])=>truth===scale).length
   const s=value(e,scale*BigInt(misses+falseCalls),{misses,falseCalls,positives,negatives:data.length-positives})
   // A demonstrated error still counts. A one-class set can never support a favorable conclusion.
   if(s.outcome==='within'&&(!positives||positives===data.length))s.outcome='open'
   return s
  }
 }
}
