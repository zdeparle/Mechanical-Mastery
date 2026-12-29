import {strict as assert} from 'node:assert'
import {scenarioId,setupId} from '../src/bank/scenario'
import {variationWindow,type Item} from '../src/bank/types'

export const reviewSeeds=Array.from({length:variationWindow},(_,i)=>i)
export const laterSeeds=[31,104729] as const

// Compare what a learner would actually have to enter. A shuffled choice
// can pick up a different ID. Order still matters for a sequence or a match.
export function workedAnswer(item:Item){
  if('choices' in item){
    const keys=Array.isArray(item.key)?item.key:[item.key]
    const labels=keys.map(key=>{
      const choice=item.choices.find(c=>c.id===key)
      assert(choice,item.id+' missing answer label')
      return choice.label
    })
    return item.kind==='multi'||item.kind==='fbd'?labels.sort():labels
  }
  if(item.kind==='design')return [item.simulator,item.key]
  return [item.kind==='vector'?item.fields:item.field,item.values]
}

/** Keys stay in the local review process. Public inventory exports counts. */
export function reviewScenarios(){
  const seen=new Map<string,string>()
  return {
    get count(){return seen.size},
    check(item:Item){
      const key=scenarioId(item)
      const prior=seen.get(key)
      const response=JSON.stringify([setupId(item),workedAnswer(item)])
      if(prior!==undefined){
        assert.equal(prior,response,item.id+' changed its answer on form '+item.form+' at seed '+item.seed)
        return false
      }
      assert(item.seed<variationWindow,item.id+' has an unseen problem outside the review window at '+item.seed)
      seen.set(key,response)
      return true
    }
  }
}
