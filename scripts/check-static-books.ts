import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {courses,href,weeksInTerm} from '../src/degree/catalog'
import {weeks} from '../src/degree/editions'
import {readingId} from '../src/degree/reading-id'
import {bookPlan} from '../src/degree/books/library'
import {volumeFor} from '../src/degree/books/volumes'
import {phaseWeek,strategies} from '../src/degree/project/drive/exposure'
import {phasePlate} from '../src/degree/project/drive/Phase'
import {bookTotals} from '../src/degree/books/totals'
import {books,pages} from '../src/degree/books/editions'

const page=(path:string)=>readFileSync('dist'+path+'.html','utf8')
function text(html:string){
  return html.replaceAll(/<[^>]*>/g,'').replaceAll('&#x27;',"'").replaceAll('&quot;','"')
    .replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&')
}
/** Catch malformed numeric output even in a path like MNaN,19.
 * Text alternatives may legitimately refer to nanocoulombs or infinity. */
export function checkDiagram(markup:string,label:string){
  assert(!/<(?:image|script|foreignObject)\b/i.test(markup),label)
  for(const tag of markup.match(/<[^>]+>/g)??[]){
    const attributes=tag.replace(/\s(?:aria-label|title)="[^"]*"/g,'')
    assert(!/(?:NaN|Infinity|undefined)/.test(attributes),label+' · '+attributes.slice(0,78))
  }
}
export async function checkStaticBooks(){
  let diagrams=0,illustratedWeeks=0,checked=0,followUp=0
  for(const {id} of courses){
    const plan=await bookPlan(id)
    const index=page(href(id))
    const volume=volumeFor(id)
    assert(volume&&plan.some(r=>r.book===volume),id+' · companion text must be assigned')
    assert(index.includes('data-volume="'+volume+'"')&&index.includes('class="volume-cover"'),id)
    const plate=index.split('class="volume-plate">')[1]?.split('</div>')[0]
    assert(plate?.includes('aria-hidden="true"')&&plate.includes('<svg'),id)
    checkDiagram(plate,id)
    assert.equal(plan.length,weeksInTerm,id)
    assert.equal(index.match(/class="book-entry"/g)?.length,weeksInTerm,id)
    for(const r of plan){
      const link=href(id,r.week)
      const anchor='ask' in r?'textbook':readingId(id,r.week,0)
      assert(index.includes('href="'+link+'#'+anchor+'"'),link)
      const html=page(link)
      const week=await weeks.find(w=>w.course===id&&w.id===r.week)!.read()
      assert(html.includes('data-volume="'+volume+'"'),link)
      const heading=html.split('class="chapter-running"')[1]?.split('</div>')[0]
      assert(heading?.includes('href="#'+anchor+'"')&&text(heading).includes(books[r.book][0])&&text(heading).includes(pages(r)),link)
      assert.equal(html.split('id="'+anchor+'"').length,2,link)
      assert.equal(html.split('class="book-locator stack-tight"').length,2,link)
      assert(!/(?:file:\/\/|\/Users\/|class="own-copy"|type="file")/.test(html),link)
      const label=text(html.split('class="book-locator stack-tight"')[1].split('</p>')[0])
      for(const required of [books[r.book][0],r.section,pages(r),'PDF page '+r.viewer,r.focus]){
        assert(label.includes(required),link+' · '+required.slice(0,35))
      }
      if('ask' in r){
        const study=html.split('id="textbook"')[1].split('</section>')[0]
        const [ask,explain]=study.split('<details class="book-answer">')
        assert(text(ask).includes(r.ask)&&!text(ask).includes(r.explain),link)
        assert(explain&&text(explain.split('</details>')[0]).includes(r.explain),link)
      }else{
        assert.equal(week.sections[0].title,r.title,link)
        assert(text(html).includes(r.record),link)
      }
      const figures=Object.values(week.figures??{})
      if(week.model)figures.push(week.model)
      for(const item of week.preparation??[])if(item.figure)figures.push(item.figure)
      const extra=phaseWeek(id,r.week)?strategies.map(phasePlate):[]
      assert.equal(html.match(/class="engineering-plate"/g)?.length??0,figures.length+extra.length,link)
      if(figures.length)illustratedWeeks++
      const plates=html.split('<figure class="engineering-plate">').slice(1).map(f=>f.split('</figure>')[0])
      for(const f of [...figures,...extra]){
        assert(f)
        const item=plates.find(plate=>text(plate).includes(f.description))
        assert(item&&text(item).includes(f.name),link+' · '+f.name)
        assert(item.includes('role="img"')&&item.includes('Enlarge diagram')&&item.includes('tabindex="0"'),link)
        checkDiagram(item,link+' · '+f.name)
        if(extra.includes(f))followUp++
        else diagrams++
      }
      checked++
    }
  }
  assert.equal(checked,bookTotals.passages)
  assert.equal(diagrams,bookTotals.diagrams)
  assert.equal(illustratedWeeks,bookTotals.illustratedWeeks)
  assert.equal(followUp,strategies.length)
  console.log('Verified script-free weekly study',{checked,diagrams,illustratedWeeks,followUp})
}
