import {test} from 'node:test'
import assert from 'node:assert/strict'
import {renderToStaticMarkup} from 'react-dom/server'
import {createElement} from 'react'
import {weeks} from '../../src/degree/editions'
import {DesignReading,ReviewMemo} from '../../src/degree/project/drive/Reading'
import {requirements} from '../../src/degree/project/brief'

const text=async (term:number,week:number)=>{
  const w=weeks.find(w=>w.course==='capstone'+term&&Number(w.id)===week)!
  return (await w.read()).drive!.response.join(' ')
}

test('each drive reading offers a distinct design argument after an explicit reveal',async()=>{
  const records=new Set<string>()
  const replies=new Set<string>()
  for(const row of weeks.filter(w=>w.course==='capstone1'||w.course==='capstone2')){
    const unit=await row.read()
    const drive=unit.drive!
    assert.equal(drive.source.book,'shigley')
    assert.equal(drive.response.length,2)
    assert(!records.has(drive.record))
    records.add(drive.record)
    const html=renderToStaticMarkup(createElement(DesignReading,{unit}))
    const sheet=renderToStaticMarkup(createElement(ReviewMemo,{unit}))
    const compare=html.match(/<details class="book-answer design-comparison">([\s\S]+?)<\/details>/)
    assert(compare)
    const plain=compare[1].replace(/<[^>]+>/g,'').replaceAll('&#x27;',"'").replaceAll('&amp;','&')
    assert(!html.includes('<textarea'))
    for(const s of drive.response){
      assert(s.length>=90)
      assert(!replies.has(s))
      assert(plain.includes(s),row.course+'/'+row.id)
      assert(!sheet.includes(s.slice(0,35)),row.course+'/'+row.id+' printed answer')
      replies.add(s)
    }
  }
  assert.equal(records.size,28)
  assert.equal(replies.size,56)
})

test('the drive record separates load, power, motion and measurement limits',async()=>{
  const rule=(id:string)=>requirements.find(r=>r.id===id)!.rule
  const limits=await text(1,2)
  for(const [r,number] of [['R2','80 µm'],['R3','25 µm'],['R5','2 K']]){
    assert(rule(r).includes(number))
    assert((r==='R5'?await text(2,12):limits).replaceAll('μ','µ').includes(number))
  }
  const pulls=await text(1,3)
  const testPair=(left:number,right:number)=>[(left+right)/2,(left-right)/2]
  assert.deepEqual(testPair(17,7),[12,5])
  assert.deepEqual(testPair(19,9),[14,5])
  assert.deepEqual(testPair(18,6),[12,6])
  assert.match(pulls,/Average them to recover D/)
  assert.match(pulls,/Half their difference is ma/)
  const lead=await text(1,5)
  assert.match(lead,/40 and 80 mm/)
  assert.match(lead,/steady pull is half/)
  const fixed=1/192,pinned=1/48
  assert.equal(pinned/fixed,4)
  assert.match(await text(1,13),/four times/)
})

test('check the revised drive examples independently using the stated dimensions and duty',async()=>{
  const train=await text(2,1)
  const intermediate=600*(-20/40),output=intermediate*(-15/45)
  assert.equal(output,100)
  assert.match(train,/clockwise at one sixth/)
  const pads=await text(2,2)
  const displacement=(left:number,right:number)=>right+(right-left)/150*(400-150)
  const departures=[-1,1].flatMap(a=>[-1,1].map(b=>displacement(a,b)))
  assert.equal(displacement(1,1),1)
  assert.equal(Math.max(...departures.map(Math.abs)).toFixed(2),'4.33')
  assert.match(pads,/4.33 μm/)
  assert((await text(2,5)).includes((1/Math.sqrt(2)).toFixed(3)))
  const turns=900*20*10
  assert.equal(turns,180000)
  assert((await text(2,7)).includes('180,000 turns'))
  const key=await text(2,13)
  const capacity=(length:number)=>Math.min(12*5*length,27*2*length)
  assert(capacity(16)<900&&capacity(17)>=900)
  assert.match(key,/17 mm/)
  for(const size of [5,2])assert(key.includes((900/size/17).toFixed(2)))
  assert.match(key,/Bearing controls/)
})
