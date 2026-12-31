import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readingId} from '../../src/degree/reading-id'
import {extended,earlierCases} from '../../src/degree/extended'
import {caseReading} from '../../src/degree/cases/Sources'
import {caseParagraphs} from '../../src/degree/cases/briefs'
import {caseKey} from '../../src/degree/cases/record'

test('each paragraph preserves the issued problem, and the reading follows its own week',async()=>{
  for(const r of [...extended,...earlierCases]){
    const p=await r.read(),active=extended.includes(r)
    for(const side of ['main','transfer'] as const){
      const brief=p[side].brief
      const paragraphs=caseParagraphs(r.edition,side,brief)
      assert.equal(paragraphs.join(' '),brief,caseKey(r,side))
      assert(paragraphs.every(s=>s&&s.trim()===s))
      if(active&&brief.length>310)assert(paragraphs.length>1,r.title)
    }
    const list=caseReading(r.course,p.weeks)
    assert.equal(list.length,new Set(p.weeks).size)
    for(const [i,source] of list.entries()){
      const week=p.weeks[i]
      const anchor=r.course.startsWith('capstone')?readingId(r.course,week,0):'textbook'
      assert.equal(source.href,'/courses/'+r.course+'/'+week+'#'+anchor)
      assert(source.week.endsWith('Week '+week))
      assert(source.title.startsWith('Week '+week+' · ')&&!source.title.includes('undefined'))
      assert.match(source.text,/edition · Section .+ · pp?\. \d+/)
      assert.match(source.pdf,/^PDF \d+/)
    }
  }
})
