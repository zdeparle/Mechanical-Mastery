/** Check the generated, script-free formula exercises without a browser. */
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {derivations} from '../src/degree/derivations'
import {courses,href} from '../src/degree/catalog'
import {formulaPath} from '../src/degree/algebra/record'

function text(value:string){
  return value.replaceAll(/<[^>]+>/g,'')
    .replaceAll('&#x27;',"'").replaceAll('&quot;','"').replaceAll('&lt;','<')
    .replaceAll('&gt;','>').replaceAll('&amp;','&')
}
const page=(path:string)=>readFileSync('dist'+path+'.html','utf8')
let targets=0,steps=0,expressions=0
for(const subject of courses){
  const rows=derivations.filter(r=>r.course===subject.id)
  const syllabus=page(href(subject.id))
  assert.equal(rows.length,14)
  assert.equal(new Set(rows.map(r=>r.week)).size,14)
  for(const row of rows){
    const address=formulaPath(row)
    const q=await row.read()
    assert(syllabus.includes('href="'+address+'"'),address)
    const html=page(href(row.course,row.week))
    assert.equal(html.split('id="derive"').length,2,address)
    assert(html.includes('href="#derive"'),address)
    const section=html.split('id="derive"')[1].split('</section>')[0]
    assert(!section.includes('katex-error')&&!section.includes('<details open'),address)
    const header=text(section.split('<details>')[0])
    assert(header.includes(q.title)&&header.includes(q.prompt),address)
    assert.equal(section.match(/<details>/g)?.length,2,address)
    assert.equal(section.match(/<dt>/g)?.length,q.variables.length,address)
    const hint=section.split('Formula hint</summary>')[1].split('</details>')[0]
    const answer=section.split('Show derivation</summary>')[1].split('</details>')[0]
    assert(text(hint).includes(q.hint),address)
    assert(text(answer).includes(q.check),address)
    for(const line of q.derivation)assert(text(answer).includes(line),address+' '+line)
    const maths=section.match(/<math\b/g)?.length??0
    assert.equal(maths,1+(q.givenMath?.length??0)+(q.stepMath?.filter(Boolean).length??0),address)
    targets++
    steps+=q.derivation.length
    expressions+=maths
  }
}
console.log({targets,steps,expressions})
