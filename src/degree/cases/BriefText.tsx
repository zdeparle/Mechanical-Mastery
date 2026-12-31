import {Measured} from '../Measured'
import {caseParagraphs} from './briefs'
import type {Part} from './types'

export function BriefText({edition,part,text}:{edition:string,part:Part,text:string}){
  return <div className="case-brief-text">{caseParagraphs(edition,part,text).map((line,i)=>
    <p key={i}><Measured text={line}/></p>)}</div>
}
