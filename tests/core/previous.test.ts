import {test} from 'node:test'
import assert from 'node:assert/strict'
import {previousGuest,previousLink,previousScores,previousTopics} from '../../src/core/previous'

test('the original site keeps rounded scores separate from attempts and guest themes are optional',()=>{
  const seen:string[]=[]
  const old=previousGuest(k=>{
    seen.push(k)
    return k==='mm-theme'?'light':'{"all":8,"heat":0,"statics":10,"dynamics":5.5,"fluids":"9","unknown":9}'
  })
  assert.deepEqual(seen,['mm-theme','mm-best-scores'])
  assert.equal(old.theme,'paper')
  assert.deepEqual(old.scores.map(v=>[v.score,v.href]),[[8,'/learn'],[10,'/learn#chapter-04'],[0,'/learn#chapter-11']])
  for(const v of [null,'not json','{}','null','{"all":100}','{"all":-1}','[]','{"__proto__":{"all":10}}','x'.repeat(10000)]){
    assert.deepEqual(previousScores(v),[])
  }
  assert.deepEqual(previousGuest(()=>{throw Error('unavailable')}),{theme:undefined,scores:[]})
  assert.equal(previousGuest(()=> 'dark').theme,'dark')
  assert.equal(previousGuest(()=> 'blue').theme,undefined)
})

test('only published hash routes on the old home reopen a related page',()=>{
  for(const [id,,chapter] of previousTopics.slice(1)){
    assert.equal(previousLink('/','#/learn/'+id+'/'),'/learn#chapter-'+chapter)
  }
  assert.equal(previousLink('/','#/'),'/')
  assert.equal(previousLink('/','#/sims/shm'),'/lab/07-03')
  assert.equal(previousLink('/','#/tools/torsion'),'/reference/05-04#calculator')
  for(const hash of ['#step-3','#chapter-01','#/quiz-other','#//quiz','#/quiz?goto=elsewhere','#/learn/missing','#/tools/../heat']){
    assert.equal(previousLink('/',hash),undefined)
  }
  assert.equal(previousLink('/lab/08-04','#/quiz'),undefined)
})
