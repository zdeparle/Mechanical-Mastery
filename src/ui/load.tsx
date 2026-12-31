import type {ReactNode} from 'react'
import {Loader,Back} from './base'
import {useAsync} from './controls'
import {getLesson} from '../course/book'
import type {LessonRecord} from '../course/book'
export function Issue({error,retry}:{error?:string,retry:()=>void}){
  return error?<section className="page narrow stack" role="alert">
    <Back/><h1>We couldn’t load this part of the course.</h1>
    <p>Check your connection and try again. Your last saved work is still here.</p>
    <div className="actions"><button className="secondary" onClick={retry}>Try again</button></div>
  </section>:<Loader/>
}
export function WithLesson({id,children,withCase=false,withPlates=withCase}:{id:string,children:(v:LessonRecord)=>ReactNode,withCase?:boolean,withPlates?:boolean}){
  const key=id+(withCase?'#case':'')+(withPlates?'#plates':'')
  const {value,error,retry}=useAsync(key,()=>getLesson(id,withCase,withPlates))
  return value?<>{children(value)}</>:<Issue error={error} retry={retry}/>
}
