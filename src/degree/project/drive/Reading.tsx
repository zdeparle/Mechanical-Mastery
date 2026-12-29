import {Locator} from '../../books/Locator'
import type {Week} from '../../types'

export function DesignReading({unit:w,live=false}:{unit:Week,live?:boolean}){
  if(!w.drive)return null
  return <div className="design-case stack">
    <Locator source={w.drive.source} live={live}/>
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
