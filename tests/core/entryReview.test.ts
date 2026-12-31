import {test} from 'node:test'
import assert from 'node:assert/strict'
import {slots,getItem} from '../../src/bank'
import type {Answer,Item} from '../../src/bank/types'
import {skills} from '../../src/course/catalog'
import {reviewEntry} from '../../src/core/entryReview'

const sealed=(item:Item,answer:Answer,unsure=false)=>reviewEntry({
  item:new Proxy(item,{get(target,prop){
    if(['solution','hints','key','values','errors','params','simulator'].includes(String(prop)))throw Error('Unsealed '+String(prop))
    return Reflect.get(target,prop)
  }}),answer,unsure
})
test('entry notes never consult a key or an engineering result',async()=>{
  const kinds=new Set<string>()
  for(const {id} of skills)for(const slot of slots)for(const form of ['A','B'] as const){
    const it=await getItem(id,slot,0,form)
    kinds.add(it.kind)
    assert.deepEqual(sealed(it,it.key),[],it.id)
    assert.deepEqual(sealed(it,''),[])
    assert.deepEqual(sealed(it,['?'],true),[])
    if(it.kind==='single'||it.kind==='multi'||it.kind==='fbd'){
      assert.deepEqual(sealed(it,it.kind==='single'?it.choices[0].id:[it.choices[0].id]),[])
    }else if(it.kind==='match'||it.kind==='order'){
      const first=it.choices[0].id
      assert.match(sealed(it,[first,first])[0].message,/used twice/)
      assert.equal(sealed(it,[first,''])[0].index,1)
    }else if(it.kind==='vector'||it.kind==='sketch'){
      const trial=[...it.key]
      trial[1]=''
      assert.deepEqual(sealed(it,trial).map(row=>row.index),[1])
    }
  }
  assert.equal(kinds.size,9)
})
test('reference, unit and discrete setting only',async()=>{
  const it=await getItem('06-03','test2',0,'B')
  assert.match(sealed(it,['3 kg'])[0].message,/steps of 1 mm/)
  assert.deepEqual(sealed(it,['0.024 m']),[])
  assert.deepEqual(sealed(it,['8 mm']),[])
  assert.equal(sealed(it,['8.5 mm'])[0].label,'Depth')
  assert.equal(sealed(it,['8.000000000000000001 mm'])[0].label,'Depth')
  assert.deepEqual(sealed(it,['0.944881889764 in']),[])
})
test('a paste that exceeds the parser limit must not lose a digit or its unit',async()=>{
  const it=await getItem('06-03','test2',0,'B')
  const bolts=await getItem('08-03','transfer',0,'B')
  const exact='24.'+'0'.repeat(97),whole='4.'+'0'.repeat(98)
  assert.deepEqual(sealed(it,[exact]),[])
  assert.deepEqual(sealed(bolts,whole),[])
  assert.match(sealed(it,[exact+'1 mm'])[0].message,/100 characters/)
  assert.match(sealed(bolts,whole+' teeth')[0].message,/100 characters/)
})
