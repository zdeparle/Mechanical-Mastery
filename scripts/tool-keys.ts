import type {Tool} from '../src/tools/types'

/** A small schema for synced drafts. No front-end solver, worked example or
 * private response needs to be bundled with the workspace endpoint. */
export function draftKeys(tools:Tool[]){
  const rows:Record<string,[string,string,number]>={}
  for(const t of tools)for(const c of t.cases){
    const inputs=c.inputs.map(f=>f.key)
    const defaults=Object.fromEntries(c.inputs.map(f=>[f.key,f.initial]))
    const outputs=new Set<string>()
    for(const v of [defaults,...c.examples.map(e=>e.values)]){
      for(const reading of c.solve(v).readings)outputs.add(reading.key)
    }
    rows['tool:'+t.id+':'+c.id]=[inputs.sort().join(' '),[...outputs].sort().join(' '),c.examples.length]
  }
  return rows
}
