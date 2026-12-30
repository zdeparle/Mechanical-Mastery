import test from 'node:test'
import assert from 'node:assert/strict'
import {typesetQuantities} from '../../src/degree/quantityText'
import {papers} from '../../src/degree/papers'
import {paragraphs,paragraphBreaks} from '../../src/degree/paragraphs'

test('long prompts keep every character when displayed in separate paragraphs',async t=>{
  const expected=new Set(Object.entries(paragraphBreaks).flatMap(([ed,questions])=>Object.keys(questions).map(slot=>ed+'/'+slot)))
  let count=0,blocks=0,longest=0
  for(const pub of papers){
    if(!pub.current&&!paragraphBreaks[pub.edition])continue
    const paper=await pub.read()
    for(const [i,{task}] of paper.questions.entries()){
      const label=pub.course+'/'+pub.id+' #'+(i+1)
      const parts=paragraphs(pub.edition,i+1,task.prompt)
      assert.equal(parts.join(' '),task.prompt,label)
      const preserved=parts.map(s=>typesetQuantities(s).map(p=>typeof p==='string'?p:p.quantity).join('')).join(' ')
      assert.equal(preserved,task.prompt,label)
      if(pub.current)assert(parts.every(r=>r.length<=390),label+' needs another paragraph')
      if(parts.length<2)continue
      assert(expected.delete(pub.edition+'/'+(i+1)),label)
      assert(parts.every(r=>r.length>40&&r===r.trim()),label)
      assert(parts.slice(0,-1).every(r=>/[.?]$/.test(r)),label)
      if(pub.current){
        blocks+=parts.length
        count++
        longest=Math.max(longest,...parts.map(r=>r.length))
      }
    }
  }
  assert.deepEqual([...expected],[])
  assert(count>=207)
  t.diagnostic(count+' marked-up prompts, '+blocks+' paragraphs, '+longest+' characters in the longest revised paragraph')
})


test('short tolerance bands stay together while the words on either side can wrap',()=>{
  for(const text of ['25.64 ± 0.03 mm','−2.1 ± 0.2 V','1.2e−3 N','0.25 mm','± 4 μm','1,500 N']){
    const measured=typesetQuantities('Read '+text+' today.')
    assert.deepEqual(measured,['Read ',{quantity:text},' today.'])
  }
  assert.deepEqual(typesetQuantities('With 4 bearings, try 5 fits.'),['With 4 bearings, try 5 fits.'])
  assert.deepEqual(typesetQuantities('Use 2 m ± 2 mm.'),['Use ',{quantity:'2 m'},' ',{quantity:'± 2 mm'},'.'])
})

test('measurement breaks preserve the original examples and printed problem text',async t=>{
  const {weeks}=await import('../../src/degree/editions')
  let checked=0,count=0
  for(const w of weeks){
    const unit=await w.read()
    for(const {prompt} of [...unit.worked,...unit.practice]){
      const pieces=typesetQuantities(prompt)
      assert.equal(pieces.map(p=>typeof p==='string'?p:p.quantity).join(''),prompt,w.course+'/'+w.id)
      for(const v of pieces)if(typeof v!=='string'){
        assert(v.quantity.length<=18,w.course+'/'+w.id+' long measurement '+v.quantity)
        count++
      }
      checked++
    }
  }
  assert.equal(checked,3591)
  t.diagnostic(checked+' examples and exercises, '+count+' measurements')
})
