import type {Exercise} from './types'
import {convertedReading} from './mark'

export function Conversion({task,entry}:{task:Exercise,entry:string}){
  const value=convertedReading(task,entry)
  if(!value)return null
  return <small className="checked-conversion">
    {value.per}{value.reading&&<> Your entry converts to {value.reading}.</>}
  </small>
}
