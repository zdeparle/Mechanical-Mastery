import {getItem,setupId,type Form,type Item,type Slot} from '../../src/bank'
import assert from 'node:assert/strict'

// Reviewed cases. These are physical setups with a new condition, not new
// setup IDs or independent families. Keep this list outside the generators.
const groups:[slot:Slot,setup:'primary'|'alternate',skills:string][]=[
  ['concept','primary','01-02 01-04 02-01 02-02 02-03 03-01 03-02 04-03 05-01 05-02 05-03 07-01 07-02 07-04 08-01 08-02 09-02 09-03 09-04 10-01 10-02 10-03 10-04 11-01 11-04 12-03 12-04'],
  ['concept','alternate','01-02 01-04 02-01 02-02 02-03 03-01 03-02 04-02 04-03 05-01 05-02 05-03 06-03 07-01 07-03 07-04 08-01 08-02 09-04 10-01 10-02 10-03 10-04 11-01 11-03 11-04 12-02 12-03 12-04'],
  ['debug','primary','01-01 02-01 02-02 06-01 07-01 07-04 11-03 12-04'],
  ['debug','alternate','03-01 06-01 07-01 12-04'],
  ['mixed','primary','01-02 02-01 02-02 02-03 03-01 03-03 03-04 04-03 04-04 05-01 05-02 05-03 06-01 06-02 06-03 06-04 07-01 07-02 07-03 07-04 08-02 09-01 09-02 10-04 11-01 11-02 11-03 11-04 12-02 12-03 12-04'],
  ['mixed','alternate','01-02 02-01 02-02 02-03 02-04 03-01 03-03 03-04 04-03 04-04 05-01 05-02 05-03 06-01 06-02 06-03 06-04 07-01 07-02 07-03 07-04 08-02 09-01 09-02 10-04 11-01 11-02 11-04 12-02 12-03 12-04'],
  ['exit','primary','02-01 05-03'],['exit','alternate','02-01'],
  ['transfer','primary','05-02 12-04'],
]

type Pair={older:Item[],added:Item[]}
export async function* conditions(){
  const seen=new Set<string>()
  for(const [slot,setup,ids] of groups)for(const skill of ids.split(' ')){
    const id=skill+'-'+slot+':'+setup
    assert.ok(!seen.has(id),id)
    seen.add(id)
    const pair:Pair={older:[],added:[]}
    const gripper=id==='12-04-transfer:primary'
    for(const form of ['A','B'] as Form[])for(let seed=0;seed<20;seed++){
      const item=await getItem(skill,slot,seed,form)
      if(setupId(item)!==id)continue
      const fresh=gripper?seed%5>=3:seed%12===5||seed%12===10
      pair[fresh?'added':'older'].push(item)
    }
    for(const items of [pair.older,pair.added])assert.deepEqual(new Set(items.map(x=>x.form)),new Set(['A','B']),id)
    assert.ok(pair.older.some(q=>q.seed===0),id)
    yield pair
  }
  assert.equal(seen.size,135)
}
