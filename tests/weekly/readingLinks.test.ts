import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {weeks} from '../../src/degree/editions'
import {topics} from '../../src/degree/topics'
import {readingId} from '../../src/degree/reading-id'
import {ReadingAddresses} from '../../scripts/reading-addresses'

test('inserting and moving explanations leaves previously shared addresses intact',()=>{
  const before={'solids/03':['Cut','Isolate','Sum']}
  const book=new ReadingAddresses(structuredClone(before))
  assert.deepEqual(book.add('solids','03',['Cut','Draw','Sum','Label','Isolate']),[1,4,3,5,2])
  const second=new ReadingAddresses(JSON.parse(book.encode().ledger))
  assert.deepEqual(second.add('solids','03',['Cut','Label','Draw','Sum','Isolate','Check']),[1,5,4,3,2,6])
  assert.throws(()=>new ReadingAddresses(before).add('solids','03',['Cut','Sum']),/abandon/)
  assert.throws(()=>new ReadingAddresses(before).add('solids','03',['Cut','Sum','Isolate','Cut']),/duplicate/)
  assert.throws(()=>new ReadingAddresses(before).encode(),/matching lesson/)
})
test('all published section links resolve to the exact same heading in the reader and the search index',async()=>{
  const previous:Record<string,string[]>=JSON.parse(readFileSync('scripts/reading-addresses.json','utf8'))
  assert.equal(Object.keys(previous).length,weeks.length)
  let count=0
  for(const [index,row] of weeks.entries()){
    const key=row.course+'/'+row.id
    const u=await row.read()
    const order=previous[key]
    const taken=new Set<string>()
    for(const [i,title] of topics[index][4].entries()){
      assert.equal(u.sections[i].title,title,key)
      const id=readingId(row.course,row.id,i)
      assert.equal(id,'idea-'+(1+order.indexOf(title)),key+' '+title)
      assert(!taken.has(id),key+' duplicate '+id)
      taken.add(id)
      count++
    }
    assert.equal(taken.size,order.length,key)
  }
  assert(count>=1448)
})
