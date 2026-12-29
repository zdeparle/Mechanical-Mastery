import type {Step,Exercise} from './types'

export const text=(text:string,math?:string):Step=>({text,math})
export const python=(text:string,source:string,output:string,explain:string):Step=>({text,program:{source,output,explain}})
export const reading=(title:string,url:string,lookFor:string)=>({title,url,lookFor})
export const example=(title:string,prompt:string,steps:Step[],check:string)=>({title,prompt,steps,check})
export const assignment=(title:string,brief:string,deliverables:string[],review:Step[])=>({title,brief,deliverables,review})
export const section=(title:string,...steps:Step[])=>({title,steps})
export function numerical(prompt:string,label:string,unit:string,value:number,abs:number,hint:string,solution:Step[],check:string,
  slips:[number,string][]=[],math?:string):Extract<Exercise,{kind:'number'}>{
  return {kind:'number',prompt,label,unit,value,abs,hint,solution,check,math,
    slips:slips.map(([value,feedback])=>({value,feedback}))}
}
export function decide(prompt:string,options:[string,string][],correct:number,hint:string,solution:Step[],check:string,math?:string):Extract<Exercise,{kind:'choice'}>{
  return {kind:'choice',prompt,options:options.map(([text,feedback])=>({text,feedback})),correct,hint,solution,check,math}
}
export const pythonDoc=(title:string,path:string,lookFor:string)=>reading('Python tutorial · '+title,'https://docs.python.org/3/tutorial/'+path+'.html',lookFor)
export const library=(title:string,path:string,lookFor:string)=>reading('Python standard library · '+title,'https://docs.python.org/3/library/'+path+'.html',lookFor)
export const fnc=(title:string,path:string,lookFor:string)=>reading('Fundamentals of Numerical Computation · '+title,'https://fncbook.com/'+path+'/',lookFor)
