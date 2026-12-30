import type {Publication} from '../paper'
import {Diagram,type Drawing} from './Ink'

export type Plates=Partial<Record<number,Drawing|false|null>>

/** Retrieve only the illustrations for this edition. A missing optional
 * resource must never keep a learner out of an existing timed paper. */
export async function examPlates(pub:Publication):Promise<Plates>{
  if(!pub.drawings)return {}
  try{return await pub.drawings.read()}
  catch{return Object.fromEntries(pub.drawings.slots.map(n=>[n,false as const]))}
}

export function PaperDiagram({plates,slot}:{plates:Plates,slot:number}){
  const item=plates[slot]
  if(item===null)return <p className="caption" role="status">Loading the diagram. You can work from the dimensions in the question.</p>
  if(item===false)return <p className="caption" role="status">The diagram is unavailable. The question includes the setup in words.</p>
  return <Diagram item={item} folio={'Fig. '+slot}/>
}
