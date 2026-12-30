import {Measured} from '../../Measured'
import {MarginEditor} from '../../books/Margin'
import {Locator} from '../../books/Locator'
import type {Week} from '../../types'

export function DesignReading({unit:w,course,live=false}:{unit:Week,live?:boolean,course?:string}){
  if(!w.drive)return null
  const comparison=<details className="book-answer design-comparison">
    <summary>Compare your design reasoning</summary>
    {w.drive.response.map((text,i)=><p key={i}><Measured text={text}/></p>)}
  </details>
  return <div className="design-case stack">
    <Locator source={w.drive.source} live={live}/>
    <div className="stack-tight">
      <h3>For the design record</h3>
      <p><Measured text={w.drive.record}/></p>
    </div>
    {live&&course?<MarginEditor course={course} item={{...w.drive.source,week:w.id,record:w.drive.record,title:w.sections[0].title}}>
      {comparison}
    </MarginEditor>:comparison}
    <div className="actions">
      <a href={'#example-'+w.worked.length}>Worked design example</a>
      <a href={'#problem-'+(w.practice.length-1)}>Solve the drive problem</a>
    </div>
    <small>Apply the reading to this simulated scanner. Each problem gives its own trial dimensions and loads.</small>
  </div>
}
export function ReviewMemo({unit:w}:{unit:Week}){
  return w.drive?<p className="inkline"><strong>For the design record. </strong>{w.drive.record}</p>:null
}
