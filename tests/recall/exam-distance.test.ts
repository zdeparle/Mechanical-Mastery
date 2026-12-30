import assert from 'node:assert/strict'
import {test} from 'node:test'
import {readiness} from '../../src/degree/readiness'
import {recallSets} from '../../src/degree/returns'
import {bookPlan} from '../../src/degree/books/library'
import {papers} from '../../src/degree/papers'
import type {Exercise} from '../../src/degree/types'

// A change of punctuation, unit spacing or purely numerical substitution
// should not disguise the same prompt. Short shared phrases are a cue for
// an editor to inspect, never evidence that two underlying problems match.
function words(s:string){
  return s.normalize('NFKC').toLowerCase().replace(/[−–]/g,'-').match(/[+-]?\d+(?:\.\d+)?|[\p{L}]+/gu)??[]
}
function template(s:string){
  return words(s).map(x=>/\d/.test(x)?'#':x).join(' ')
}
function stems(s:string,n:number){
  const list=words(s)
  const out=new Set<string>()
  for(let j=n;j<=list.length;j++)out.add(list.slice(j-n,j).join(' '))
  return out
}
type Prompt={id:string,text:string,q?:Exercise}
function entry(id:string,q:Exercise){return {id,text:q.prompt,q}}

test('no current exam repeats a prerequisite, reading or return prompt with only numerical substitutions',async t=>{
  const issued:Prompt[]=[],study:Prompt[]=[]
  for(const p of papers.filter(p=>p.current)){
    const set=await p.read()
    set.questions.forEach(({task},i)=>issued.push(entry(p.course+'/'+p.id+'/'+(i+1),task)))
  }
  for(const row of readiness){
    const list=await row.read()
    list.forEach((pair,i)=>pair.checks.forEach((q,j)=>study.push(entry(row.course+'/E'+(i+1)+(j?'b':'a'),q))))
    for(const item of await bookPlan(row.course)){
      const text='ask' in item?item.ask:item.record
      study.push({id:row.course+'/book/'+item.week,text})
    }
  }
  for(const row of recallSets){
    for(const pair of await row.read()){
      pair.checks.forEach((q,j)=>study.push(entry(row.course+'/'+pair.week+(j?'b':'a'),q)))
    }
  }
  assert.equal(issued.length,2176)
  assert.equal(study.length,204+476+952)
  const formal=new Map<string,string[]>()
  const phrases=new Map<string,Prompt[]>()
  for(const p of issued){
    const key=template(p.text)
    formal.set(key,[...formal.get(key)??[],p.id])
    for(const s of stems(p.text,7))phrases.set(s,[...phrases.get(s)??[],p])
  }
  const edits:string[]=[],coincidences:string[]=[]
  for(const probe of study){
    const copy=formal.get(template(probe.text))
    if(copy)edits.push(probe.id+' and '+copy.join(', '))
    const runs=new Map<Prompt,number>()
    for(const s of stems(probe.text,7)){
      for(const other of phrases.get(s)??[])runs.set(other,(runs.get(other)??0)+1)
    }
    for(const [other,n] of runs){
      const q=probe.q,p=other.q
      const same=q?.kind==='number'&&p?.kind==='number'&&q.unit===p.unit&&q.value===p.value
      coincidences.push(probe.id+' and '+other.id+' · '+n+' shared sequences'+(same?' · same numerical answer and units':''))
    }
  }
  t.diagnostic(study.length+' study prompts, '+issued.length+' exam questions, '+coincidences.length+' pairs share seven consecutive tokens')
  if(process.env.MM_SHOW_OVERLAP==='1')t.diagnostic(coincidences.join('\n'))
  assert.deepEqual(edits,[])
})
