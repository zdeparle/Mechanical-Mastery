import assert from 'node:assert/strict'
import {test} from 'node:test'
import {physicalReference} from './physicalReference'
import {existsSync} from 'node:fs'
import {weeks} from '../../src/degree/editions'
import {evaluate} from '../../src/degree/mark'

// Math references index numerical exercises in order. Mechanical design references
// index the entire practice set from 1, including intervening conceptual questions.
type Reference = {
  values?:Record<string,()=>number[]>
  oracles?:Record<string,()=>Record<number,number>>
}

for(const course of new Set(weeks.map(row=>row.course))){
  const path=new URL('./'+course+'.ts',import.meta.url)
  if(!existsSync(path)){
    // Earlier subjects retain their independent suites in tests/core.
    const separate:Record<string,string>={computing:'computing',graphics:'matterAndGraphics',chemistry:'matterAndGraphics'}
    test(course+' has a dedicated independent answer suite',()=>{
      assert(Object.hasOwn(separate,course),course+' needs solutions under tests/weekly')
      assert(existsSync(new URL('../core/'+separate[course]+'.test.ts',import.meta.url)))
    })
    continue
  }
  test(course+' weekly solutions agree with independent calculations and pass with explicit units',async()=>{
    const {values,oracles}:Reference=await import(path.href)
    for(const row of weeks.filter(row=>row.course===course)){
      const u=await row.read()
      const list=values?.[u.id]?.()
      const indexed=oracles?.[u.id]?.()
      assert(list||indexed,course+' missing reference for '+u.id)
      let count=0
      for(const [i,task] of u.practice.entries()){
        if(task.kind!=='number')continue
        const ref=list?list[count]:indexed![i+1]
        assert(Number.isFinite(ref),task.prompt)
        const answer=String(physicalReference(task,ref))+' '+task.unit
        assert.equal(evaluate(task,answer).state,'correct',task.prompt+' → '+answer)
        for(const slip of task.slips||[]){
          const reply=evaluate(task,String(slip.value))
          assert.equal(reply.state,'miss',task.prompt)
          assert.equal(reply.note,slip.feedback,task.prompt)
        }
        count++
      }
      assert.equal(count,list?.length??Object.keys(indexed!).length,u.title)
    }
  })
}
