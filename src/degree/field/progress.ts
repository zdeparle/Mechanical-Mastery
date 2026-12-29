import type {Vault} from '../../core/vault'
import type {FieldPublication,FieldRow,Origin} from './analysis'
type Book=Pick<Vault,'entry'>
export type Letter='a'|'b'
type Area='prediction'|'argument'|'challenge'|`${Letter}-${'cells'|'first'|'last'}`
export const sources:Record<Origin,string>={observed:'Observation',paper:'Paper model',simulation:'Simulation'}
export const fieldUrl=(id:string)=>'/courses/'+id+'/field-notes'
export const key=(r:FieldRow,part:Area)=>'fieldnote:'+r.course+':'+r.edition+':s'+r.size+'c'+r.width+':'+part
const areas:Area[]=['prediction','a-cells','a-first','a-last','b-cells','b-first','b-last','argument','challenge']

export function history(db:Book,live:FieldPublication,requested?:string|null){
  const locate=(row:FieldRow)=>{
    let at=-1,anchor=''
    for(const part of areas){
      const entry=db.entry(key(row,part))
      if(entry?.value&&entry.at>=at){
        at=entry.at
        anchor=part[1]==='-'?'set-'+part[0]:part
      }
    }
    const path=fieldUrl(live.course)+(row===live?'':'?edition='+row.edition)
    return {row,at,path,resume:path+(anchor?'#'+anchor:'')}
  }
  const choices=[locate(live),...(live.previous??[]).map(locate).filter(o=>o.at>=0)]
  const recent=choices.reduce((a,b)=>a.at>=b.at?a:b)
  const active=choices.find(o=>o.row.edition===requested)??recent
  return {active,recent,others:choices.filter(o=>o!==active)}
}
