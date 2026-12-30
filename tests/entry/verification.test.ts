import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import katex from 'katex'
import {courses,openingWeeks} from '../../src/degree/catalog'
import {evaluate} from '../../src/degree/mark'
import {mathTitles} from '../../src/refresh/catalog'
import {proofs} from './answers'
import type {Entry} from '../../src/degree/entry/types'

import {test} from 'node:test'
import {readiness} from '../../src/degree/readiness'

test('independent calculations cover every prerequisite, targeted error, earlier reading and choice',async()=>{
  assert.deepEqual(Object.keys(proofs).sort(),courses.map(c=>c.id).sort())
  const prompts=new Set<string>(), names=new Set<string>(), titles=new Set<string>()
  let nums=0,choices=0,maths=0,slips=0,graded=0,subjects=0
  const placements=[0,0,0]
  const less=(a:number,b:number)=>Math.abs(a-b)<=1.1e-7*Math.max(1,Math.abs(a),Math.abs(b))
  const checkMath=(m?:string)=>{if(!m)return;assert(!m.includes('$'));katex.renderToString(m,{strict:'error',throwOnError:true});maths++}
  for (const id of Object.keys(proofs)){
    const course=courses.find(c=>c.id===id)!
    assert(course,id)
    const rows:Entry[]=await readiness.find(r=>r.course===id)!.read()
    subjects++
    assert.equal(rows.length,3,id)
    assert.equal(proofs[id].length,6,id)
    const links=[]
    for (const [rowIndex,row] of rows.entries()){
      assert.equal(row.checks.length,2)
      assert(!names.has(row.skill),row.skill); names.add(row.skill)
      assert(!titles.has(row.repair.title),row.repair.title); titles.add(row.repair.title)
      assert(row.repair.why.length>36&&row.repair.steps.length>=2)
      const url=row.repair.url
      links.push(url)
      const [_,route,source,week]=url.split('/')
      if(route==='courses'){
        const src=courses.find(c=>c.id===source)!
        assert(src&&src.term<course.term,id+' → '+url)
        if(course.prerequisites.length)assert(course.prerequisites.includes(source),id+' → '+url)
        assert(openingWeeks[source]?.[Number(week)-1]&&existsSync('src/degree/'+source+'/'+week+'.ts'),url)
      } else {
        assert.equal(course.term,1,id+' → '+url)
        assert(url==='/math/'+source||url==='/lesson/'+source+'/text',url)
        assert(mathTitles[source],url)
      }
      for(const s of row.repair.steps){assert(s.text);checkMath(s.math)}
      for(const [qIdx,q] of row.checks.entries()){
        const i=2*rowIndex+qIdx
        const pos=id+' #'+(i+1)+' '+q.prompt
        assert(!prompts.has(q.prompt),pos); prompts.add(q.prompt)
        assert(q.prompt.length>35&&q.hint.length>=14&&q.solution.length>=2&&q.check.length>=18,pos)
        for(const s of q.solution){assert(s.text);checkMath(s.math)}
        checkMath(q.math)
        const exp=proofs[id][i]
        const verify=(v:string,expected:string,note?:string)=>{
          const read=evaluate(q,v);assert.equal(read.state,expected,pos+' '+v+' '+JSON.stringify(read))
          if(note)assert.equal(read.note,note,pos)
          graded++
        }
        verify('','invalid')
        if(q.kind==='number'){
          assert(!Array.isArray(exp),pos)
          assert(Number.isFinite(q.value)&&q.abs>=0&&less(exp.right,q.value),pos+' '+JSON.stringify(exp))
          verify(String(exp.right),'correct');verify(q.value+' '+q.unit,'correct')
          assert.equal(exp.slips.length,q.slips?.length,pos)
          for(const [j,v] of exp.slips.entries()){
            const s=q.slips![j]
            assert(less(v,s.value),pos+' '+JSON.stringify({v,s}))
            verify(String(v),'miss',s.feedback);slips++
          }
          nums++
        } else {
          assert(Array.isArray(exp)&&exp.length===3&&exp.filter(Boolean).length===1,pos+' '+JSON.stringify(exp))
          assert.equal(q.options.length,3,pos)
          assert.equal(new Set(q.options.map(o=>o.text)).size,3)
          for(const [j,o] of q.options.entries()){
            assert(o.feedback.length>=15,pos)
            verify(String(j),exp[j]?'correct':'miss',o.feedback)
          }
          placements[q.correct]++;choices++
        }
      }
    }
    assert.equal(new Set(links).size,3,id+' '+links.join(', '))
    for(const source of course.prerequisites){
      assert(links.some(url=>url.startsWith('/courses/'+source+'/')),id+' needs a check from '+source)
    }
  }
  assert.equal(subjects,courses.length)
  assert.equal(choices,3*subjects)
  assert.equal(nums,choices)
  assert(graded>=920&&slips>=204&&maths>0)
  assert(placements.every(n=>n>0))
})
