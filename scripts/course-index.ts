import {readdirSync,readFileSync,existsSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import katex from 'katex'
import {bookPlan} from '../src/degree/books/library'
import {courses,weeksInTerm,weekId,terms,openingWeeks} from '../src/degree/catalog'
import type {Step,Exercise,Week,Assessment} from '../src/degree/types'
import {evaluate} from '../src/degree/mark'
import {checkWordRule} from '../src/degree/unitWords'
import {publishedAddresses} from './reading-addresses'
import {indexBooks} from './book-index'
import {paperFigures} from './paper-figures'
import {indexFieldNotes} from './field-index'
import {indexTermReviews} from './term-index'
import {indexTimetable} from './timetable-index'
import {indexConnections} from './connection-index'
import {annotationEdition} from './assignment-edition'
import {indexDerivations} from './derivation-index'
import {publicTitle,sequence} from '../src/degree/labs/sequence'

// Only an earlier edition's public question is kept here. Do not publish
// a response, a key or a solution in the catalog.
const former:Record<string,Record<number,string[]>>={}
const questionsBefore:Record<string,{prompt:string,reason:string}>=JSON.parse(readFileSync('src/degree/earlier.json','utf8'))
const labEditions:Record<string,{content:string,edition:string,questions:string[]}>=JSON.parse(readFileSync('scripts/lab-editions.json','utf8'))
for(const [s,old] of Object.entries(questionsBefore)){
  const fields=/^coursework:([a-z0-9]+):(\d\d):(?:q(\d+)-([a-f0-9]{12})|lab-([a-f0-9]{12})-q(\d+))$/.exec(s)
  assert(fields&&old.prompt&&['unit','prompt','options','precision','measurement','unitWords'].includes(old.reason),s)
  const [,id,week,n,weekly,investigation,k]=fields
  const list=former[id+'/'+week+(n?'':'/lab')]??={}
  ;(list[Number(n||k)]??=[]).push(weekly||investigation)
}
const target='src/degree/editions.ts'
const text=JSON.stringify
let exercises=0,equations=0,examples=0,readings=0,programs=0,diagrams=0,illustratedWeeks=0
const records:string[]=[]
const topics:string[]=[]
const onPaper=new Set<string>()
const sectionAddresses=publishedAddresses()
const publications:string[]=[]
const issued=new Set<string>()
const live=new Set<string>()
const weeksCount=new Map<string,number>()
const seen=new Set<string>(),prompts=new Set<string>()
function math(tex?:string){
  if(tex===undefined)return
  assert(tex.trim()&&!tex.includes('$'))
  katex.renderToString(tex,{displayMode:true,strict:'error',trust:false,throwOnError:true})
  equations++
}
function steps(rows:Step[]){
  assert(rows.length>0)
  for(const step of rows){
    assert(step.text.trim());math(step.math)
    if(step.program){
      const {source,output,explain}=step.program
      assert(source.trim()&&source.length<3000&&output.trim()&&output.length<=1200&&output.split('\n').length<=12&&output.split('\n').every(s=>s.length<=170)&&explain.trim())
      programs++
    }
  }
}
function exercise(q:Exercise,archived=false){
  assert(q.prompt&&q.hint&&q.check,q.prompt)
  if(!archived){assert(!prompts.has(q.prompt),q.prompt);prompts.add(q.prompt)}
  math(q.math)
  steps(q.solution)
  assert.equal(evaluate(q,'').state,'invalid')
  if(q.kind==='number'){
    checkWordRule(q)
    if(q.context){
      const allowed={'length ratio':['με','mm/mm'],'revolutions':['rev'],'nonperiodic rate':['s⁻¹','1/s'],'length limit':['m','cm','mm','μm'],
        'specified limit':['','ratio','mrad','%','K','°C','L/min','L/s','mm²','N','kN','m/s','mm/s','s','ms','μs','h','kg','g','mg','kPa','V/V',
          '°','rad','MPa','J','USD','ΔK','mF','mA','MB','m/s²','A/s','N·m','kN·m','N·m·s','mol','kHz','N/m','cost units','s⁻²','kg/s','kJ/kg','kW·h','kW','Ω','kΩ','K/W','parts/h','m/(L/s)²']}
      assert(!q.discrete&&allowed[q.context].includes(q.unit),q.label)
      if(q.context==='length limit'||q.context==='specified limit')assert(q.abs===0&&!q.rel,q.label)
    }
    if(q.limitFeedback){
      assert(q.context==='length limit'||q.context==='specified limit',q.label)
      const {below,above}=q.limitFeedback
      assert(below.trim().length>30&&above.trim().length>30&&above!==below,q.label)
    }
    assert(q.label&&Number.isFinite(q.value)&&q.abs>=0&&(q.rel??0)>=0)
    assert.equal(evaluate(q,String(q.value)).state,'correct',q.prompt)
    for(const slip of q.slips??[])assert.equal(evaluate(q,String(slip.value)).state,'miss',q.prompt)
  }else{
    assert(q.options.length>=2&&q.options[q.correct])
    assert.equal(new Set(q.options.map(o=>o.text)).size,q.options.length)
    q.options.forEach((o,i)=>{
      assert(o.text&&o.feedback)
      assert.equal(evaluate(q,String(i)).state,q.correct===i?'correct':'miss')
    })
  }
  exercises++
  // Retire a response when the givens, options or scoring contract change.
  const key=q.kind==='choice'?[q.options.map(o=>o.text),q.correct]:[q.label,q.unit,q.value,q.abs,q.rel,...(q.discrete?[q.discrete]:[]),...(q.context?[q.context]:[]),...(q.unitWords?[q.unitWords]:[])]
  return createHash('sha256').update(text([q.prompt,q.math,key])).digest('hex').slice(0,12)
}

for(const course of courses){
  const {id,prerequisites,term}=course
  assert(/^[a-z][a-z0-9-]+$/.test(id)&&terms[term-1]&&!seen.has(id))
  for(const req of prerequisites)assert(courses.some(c=>c.id===req&&c.term<term),id+' requires '+req)
  seen.add(id)
  const dir='src/degree/'+id
  if(!existsSync(dir))continue
  const files=readdirSync(dir).filter(f=>f.endsWith('.ts')).sort()
  assert(files.length<=weeksInTerm)
  if(files.length){
    assert.equal(openingWeeks[id]?.length,weeksInTerm,'Incomplete syllabus for '+id)
    assert.equal(new Set(openingWeeks[id]).size,weeksInTerm,'Duplicate week titles in '+id)
  }
  weeksCount.set(id,files.length)
  for(const [index,file] of files.entries()){
    assert.equal(file,weekId(index)+'.ts',dir+'/'+file)
    const row:Week=(await import('../'+dir+'/'+file)).default
    assert.equal(row.id,weekId(index))
    assert.equal(row.title,openingWeeks[id][index],id+' syllabus differs from week '+row.id)
    assert(row.title&&row.question&&row.goals.length>=2&&row.needs.length&&row.sections.length>=2&&row.worked.length>=2&&row.practice.length>=3&&row.readings.length,dir+'/'+file)
    if(row.figures){
      const drawings=Object.entries(row.figures)
      assert(drawings.length,id+'/'+file+' has no diagrams')
      illustratedWeeks++
      for(const [place,fig] of drawings){
        const where=id+'/'+row.id+' '+place
        const [group,n]=place.split('-')
        const max=group==='section'?row.sections.length:group==='example'?row.worked.length:row.practice.length
        assert(place==='assignment'||(/^(?:example|problem|solution|section)-[1-9]\d*$/.test(place)&&Number(n)<=max),where)
        assert(fig&&fig.name.trim()&&fig.description.trim().length>=32&&fig.lines,where)
        assert(Number.isFinite(fig.height)&&fig.height>=50&&(fig.width??420)>=240,where)
        diagrams++
      }
    }
    if(row.model){
      assert(/^[a-f0-9]{12}$/.test(row.model.edition)&&row.model.description.trim().length>=32&&row.model.lines,dir+'/'+file)
      diagrams++
    }
    for(const prep of row.preparation??[]){
      assert(prep.title.trim()&&prep.example.length>=2&&prep.practice.hint&&prep.practice.check,dir+'/'+file)
      if(prep.figure){
        assert(prep.figure.description.trim().length>=32&&prep.figure.lines,dir+'/'+file)
        diagrams++
      }
    }
    for(const part of row.sections){assert(part.title&&part.steps.length>=2);steps(part.steps)}
    if(row.onPaper){
      const q=row.onPaper
      const period=id+'/'+[3,7,10,14].findIndex(end=>Number(row.id)<=end)
      assert(!onPaper.has(period)&&q.ask.trim()&&q.title.trim()&&q.verify.trim(),id+'/'+row.id)
      assert.equal(row.sections.filter(s=>s.title===q.after).length,1,q.after)
      assert(q.steps.length>=2&&q.steps.some(s=>s.math)&&q.steps.every(s=>!s.program),q.title)
      steps(q.steps)
      onPaper.add(period)
    }
    for(const ex of row.worked){assert(ex.title&&ex.prompt&&ex.check);steps(ex.steps);examples++}
    const a=row.assignment
    assert(a.title&&a.brief&&a.deliverables.length>=2)
    steps(a.review)
    for(const r of row.readings){assert(r.title&&r.lookFor&&new URL(r.url).protocol==='https:');readings++}
    const problems=row.practice.map(q=>exercise(q))
    // Index only the public titles. Omit assessment content, prompts, answers and submissions.
    sectionAddresses.add(id,row.id,row.sections.map(s=>s.title))
    topics.push('  '+text([id,row.id,row.title,row.question,row.sections.map(s=>s.title),row.worked.map(s=>s.title),a.title,...(row.onPaper?[row.onPaper.title]:[])])+',')
    const fields={course:id,id:row.id,title:row.title,question:row.question,examples:row.worked.length,onPaper:row.onPaper?.title,problems,former:former[id+'/'+row.id]}
    records.push('  {'+text(fields).slice(1,-1)+',read:()=>import(\'./'+id+'/'+row.id+'\').then(m=>m.default)},')
  }
}
assert.equal(onPaper.size,4*courses.length,'Each subject needs a paper check in weeks 1–3, 4–7, 8–10 and 11–14')
sectionAddresses.finish(process.argv.includes('--write'))
const code="// Built by scripts/course-index.ts from validated weekly lessons.\nimport type {WeekEntry} from './mark'\nexport const weeks:WeekEntry[]=[\n"+records.join('\n')+'\n]\n'
if(process.argv.includes('--write'))writeFileSync(target,code)
else assert(readFileSync(target,'utf8')===code,'Course index is stale. Run npm run courses:index.')
console.log({courses:courses.length,weeks:records.length,examples,exercises,readings,equations,programs})

const studyTasks=exercises,studyMath=equations
const ledger='src/degree/assess/issued.json'
const illustrations=paperFigures()
let archivedQuestions=0,archivedMath=0
const earlier:string[]=existsSync(ledger)?JSON.parse(readFileSync(ledger,'utf8')):[]
for(const {id:course} of courses){
  const path='src/degree/assess/'+course
  if(!existsSync(path))continue
  for(const file of readdirSync(path).sort()){
    if(!file.endsWith('.ts'))continue
    const pattern=/^(mid-[ab]|final-[ab])(?:-([a-f0-9]{16}))?\.ts$/.exec(file)
    assert(pattern,file)
    const [,id,archive]=pattern
    const current=!archive
    const options:Assessment=(await import('../'+path+'/'+file)).default
    assert.equal(options.id,id)
    const {title,description,minutes,questions}=options
    const length=questions.length
    const mid=id.startsWith('mid')
    assert(title&&description&&Number.isInteger(minutes)&&minutes>=1&&minutes<=480)
    assert.equal(length,mid?12:20,title)
    const limit=mid?7:14
    assert((weeksCount.get(course)??0)>=limit,'Study weeks missing before '+title)
    const mathBeforeExam=equations
    const sampled=new Set<string>()
    for(const {week,task} of questions){
      assert(week===weekId(Number(week)-1)&&Number(week)>0&&Number(week)<=limit,title)
      sampled.add(week)
      exercise(task,!current)
    }
    if(!current){archivedQuestions+=length;archivedMath+=equations-mathBeforeExam}
    assert.equal(sampled.size,limit,title)
    assert(questions.some(r=>r.task.kind==='choice')&&questions.some(r=>r.task.kind==='number'))
    const edition=createHash('sha256').update(text(options)).digest('hex').slice(0,16)
    if(!current)assert.equal(edition,archive,'Historical assessment edited in place')
    const key=course+'/'+id+'-'+edition
    assert(!issued.has(key));issued.add(key)
    if(current)live.add(course+'/'+id)
    const fields={course,id,edition,title,minutes,length,current}
    const figures=await illustrations.link(key,length)
    publications.push('  {'+text(fields).slice(1,-1)+figures+",read:()=>import('./assess/"+course+'/'+file.slice(0,-3)+"').then(m=>m.default)},")
  }
}
illustrations.finish(process.argv.includes('--write'))
for(const paper of live)assert(live.has(paper.slice(0,-1)+(paper.endsWith('a')?'b':'a')),'Missing alternate form for '+paper)
for(const key of earlier)assert(issued.has(key),'Keep the previously issued paper under src/degree/assess/'+key+'.ts')
const pages="// Generated with the weekly catalog.\nimport type {Publication} from './paper'\nexport const papers:Publication[]=[\n"+publications.join('\n')+'\n]\n'
const registry=JSON.stringify([...issued].sort(),null,2)+'\n'
const discover="// Generated from public weekly titles. No test questions.\nexport const topics:[string,string,string,string,string[],string[],string,string?][]=[\n"+topics.join('\n')+'\n]\n'
for(const [path,body] of [['src/degree/papers.ts',pages],['src/degree/topics.ts',discover],[ledger,registry]]){
  if(process.argv.includes('--write'))writeFileSync(path,body)
  else assert(readFileSync(path,'utf8')===body,'Assessment manifest needs npm run courses:index.')
}
console.log({openPapers:live.size,archivedPapers:issued.size-live.size,examQuestions:exercises-studyTasks-archivedQuestions,examEquations:equations-studyMath-archivedMath,archivedQuestions})

// Investigations ship separately. The public index contains the title and
// counts only, and a dynamic import for the case the learner actually opens.
// These exact revisions only clarify an ungraded prediction or remove a
// clue from the method. Keep the original evidence ID for the same data,
// task givens, grading and report. Any further edit has its own fingerprint.
const compatibleInvestigations=new Map([
  ['calc2/05/e271b5398cd0','67b07110c89e'],
  ['calc2/09/1e46e1419b4e','881a692ee7ca'],
  ['calc2/13/2b643f219ed8','e15e8060708c'],
  ['physics1/08/f7d06f92c5c2','6f432a469407'],
  ['physics1/13/6581685e3070','3766f7f92f66']
])
const cases:string[]=[],names=new Set<string>()
let observations=0
const countBefore=exercises,programsBefore=programs,mathBefore=equations
const folder='src/degree/labs'
for(const subject of readdirSync(folder,{withFileTypes:true})){
  if(subject.isDirectory())assert(seen.has(subject.name),'Unknown lab subject '+subject.name)
}
for(const {id:course} of courses){
  const dir=folder+'/'+course
  if(!existsSync(dir))continue
  const files=readdirSync(dir).filter(f=>f.endsWith('.ts')).sort()
  assert.equal(files.length,4,course+' needs four investigations')
  for(const f of files){
    const path=dir+'/'+f
    const week=f.slice(0,2)
    assert(/^\d\d\.ts$/.test(f)&&Number(week)>0&&Number(week)<=(weeksCount.get(course)??0),path)
    const item:import('../src/degree/labs/types').Investigation=(await import('../'+path)).default
    const {title,question,predict,record:r,context,tasks,report,readings}=item
    assert(title.trim()&&!names.has(title)&&question.trim()&&predict.trim(),path)
    names.add(title)
    assert(context.length>=2,path)
    steps(context)
    assert(r.title.trim()&&r.method.trim()&&r.columns.length>=2&&r.columns.length<=6,path)
    assert(r.columns.every(c=>c.trim()&&!/^[=+@-]|[\r\n\t]/.test(c.trim()))&&new Set(r.columns).size===r.columns.length,path)
    assert(r.rows.length>=5&&r.rows.length<=24,path)
    for(const row of r.rows)assert(row.length===r.columns.length&&row.every(Number.isFinite),path)
    observations+=r.rows.length
    assert(tasks.length>=3&&tasks.length<=5&&tasks.some(q=>q.kind==='choice')&&
      tasks.filter(q=>q.kind==='number').length>=2&&tasks.some(q=>q.kind==='number'&&q.slips?.length),path)
    const questions=tasks.map(q=>exercise(q))
    assert(report.title&&report.brief&&report.deliverables.length>=2&&report.review.length>=3,path)
    steps(report.review)
    assert(readings.length&&readings.every(r=>r.title.trim()&&r.lookFor.trim()&&new URL(r.url).protocol==='https:'),path)
    // A new reading URL or feedback edit should not wipe a student's report.
    const content=[question,predict,context,r,questions,report.brief,report.deliverables]
    const signature=createHash('sha256').update(text(content)).digest('hex').slice(0,12)
    // Updating one unit or distractor preserves the lab notebook, prediction,
    // table and all unaffected answers. A changed experiment needs a review.
    const published=labEditions[course+'/'+week]
    const recordHash=createHash('sha256').update(text([question,predict,context,r,report.brief,report.deliverables])).digest('hex').slice(0,12)
    if(published){
      assert.equal(recordHash,published.content,'Review the previous experiment and its saved notes before changing '+path)
      assert.equal(questions.length,published.questions.length,path)
    }
    const edition=published?.edition??compatibleInvestigations.get(course+'/'+week+'/'+signature)??signature
    const changed:Record<number,string>={}
    if(published)questions.forEach((hash,i)=>{
      if(hash!==published.questions[i])changed[i+1]=hash
    })
    const trials=sequence({course,week})
    const fields={course,week,title:publicTitle({course,week},title),edition,rows:r.rows.length,tasks:tasks.length,
      former:former[course+'/'+week+'/lab'],taskEditions:Object.keys(changed).length?changed:undefined,
      trials:trials.length,reserved:trials.reduce((n,t)=>n+t.cells.length,0)}
    cases.push('  {'+text(fields).slice(1,-1)+",read:()=>import('./labs/"+course+'/'+week+"').then(m=>m.default)},")
  }
}
const sampleIndex="// Generated from the supplied-data investigations.\nimport type {InvestigationEntry} from './labs/types'\nconst sources:InvestigationEntry[]=[\n"+cases.join('\n')+'\n]\n'+
  "export const investigations:InvestigationEntry[]=sources.map(row=>({...row,read:async()=>{\n"+
  "  const [source,reader]=await Promise.all([row.read(),import('./labs/sequence')])\n"+
  "  return reader.publicCopy(row,source)\n"+
  "}}))\n"
const caseFile='src/degree/investigations.ts'
if(process.argv.includes('--write'))writeFileSync(caseFile,sampleIndex)
else assert.equal(readFileSync(caseFile,'utf8'),sampleIndex,'Run npm run courses:index to refresh the investigations.')
console.log({investigations:cases.length,observations,labTasks:exercises-countBefore,labPrograms:programs-programsBefore,labEquations:equations-mathBefore})

// Extended problems are separate practice. Hash the givens and grading
// contract. A copy edit in worked feedback should not retire a student's work.
const extended:string[]=[],earlierCases:string[]=[]
const caseInventory=new Set<string>()
const issuedProblems='scripts/case-editions.json'
let retiredTasks=0,retiredMath=0
const caseStart={tasks:exercises,math:equations}
const caseRoot='src/degree/cases'
for(const subject of readdirSync(caseRoot,{withFileTypes:true})){
  if(subject.isDirectory())assert(seen.has(subject.name),'Unknown course for extended problems '+subject.name)
}
for(const {id:course} of courses){
  const dir=caseRoot+'/'+course
  if(!existsSync(dir))continue
  const files=readdirSync(dir).filter(f=>f.endsWith('.ts')).sort()
  assert.deepEqual(files.filter(f=>!f.includes('-')),['07.ts','14.ts'],course+' needs two extended problems')
  for(const f of files){
    const match=/^(07|14)(?:-([0-9a-f]{12}))?\.ts$/.exec(f)
    assert(match,f)
    const [,week,previous]=match
    const mathCount=equations
    const path=dir+'/'+f
    const item:import('../src/degree/cases/types').StudyCase=(await import('../'+path)).default
    const {title,weeks,setup,main,transfer,rubric}=item
    assert(title.trim()&&(previous||!names.has(title))&&setup.trim(),path)
    if(!previous)names.add(title)
    assert(weeks.length>=2&&weeks.length<=4&&weeks.length===new Set(weeks).size,path)
    assert(weeks.every(w=>/^(0[1-9]|1[0-4])$/.test(w)&&w<=week&&Number(w)<=(weeksCount.get(course)??0)),path)
    if(week==='14')assert(weeks.some(w=>Number(w)>7),path)
    assert(rubric.length===3&&new Set(rubric).size===3&&rubric.every(s=>s.trim()),path)
    let slips=0
    const groups=[main,transfer].map((s,i)=>{
      assert(s.brief.trim()&&s.defend.trim()&&s.review.length>=3-i,path)
      math(s.math)
      steps(s.review)
      assert(s.tasks.length>=3-i&&s.tasks.length<=(i?3:5)&&s.tasks.some(q=>q.kind==='choice')&&s.tasks.filter(q=>q.kind==='number').length>=2-i,path)
      for(const task of s.tasks)if(task.kind==='number'){
        for(const slip of task.slips??[]){
          assert(slip.feedback.trim()&&Number.isFinite(slip.value),path)
          assert.equal(evaluate(task,slip.value+' '+task.unit).note,slip.feedback,path)
          slips++
        }
      }
      return [s.brief,s.math,s.tasks.map(q=>exercise(q,!!previous)),s.defend]
    })
    assert(slips>=2&&main.defend!==transfer.defend,path)
    const edition=createHash('sha256').update(text([setup,groups,rubric])).digest('hex').slice(0,12)
    const fields={course,week,title,edition,main:main.tasks.length,transfer:transfer.tasks.length}
    const key=course+'/'+week+'-'+edition
    assert(!caseInventory.has(key),key+' already issued')
    caseInventory.add(key)
    if(previous){
      assert.equal(edition,previous,'Earlier extended problem changed in place')
      retiredTasks+=fields.main+fields.transfer
      retiredMath+=equations-mathCount
    }
    const list=previous?earlierCases:extended
    list.push('  {'+text(fields).slice(1,-1)+",read:()=>import('./cases/"+course+'/'+f.slice(0,-3)+"').then(m=>m.default)},")
  }
}
const issuedCases:string[]=JSON.parse(readFileSync(issuedProblems,'utf8'))
for(const key of issuedCases)assert(caseInventory.has(key),'Missing issued extended problem '+key)
const caseLedger=JSON.stringify([...caseInventory].sort(),null,2)+'\n'
if(process.argv.includes('--write'))writeFileSync(issuedProblems,caseLedger)
else assert.equal(readFileSync(issuedProblems,'utf8'),caseLedger,'Record the new extended problems with npm run courses:index.')
const extIndex="// Generated from extended practice problems.\nimport type {CaseEntry} from './cases/types'\nexport const extended:CaseEntry[]=[\n"+extended.join('\n')+'\n]\nexport const earlierCases:CaseEntry[]=[\n'+earlierCases.join('\n')+'\n]\n'
const extPath='src/degree/extended.ts'
if(process.argv.includes('--write'))writeFileSync(extPath,extIndex)
else assert.equal(readFileSync(extPath,'utf8'),extIndex,'Run npm run courses:index to refresh extended practice.')
console.log({extended:extended.length,caseTasks:exercises-caseStart.tasks-retiredTasks,caseMath:equations-caseStart.math-retiredMath,previousCases:earlierCases.length})

// Only names and assessment editions are public before a learner opens the
// subject. A revised worked example does not change what was asked.
const readiness:string[]=[]
const atEntry={tasks:exercises,math:equations}
for(const {id:course} of courses){
  const rows:import('../src/degree/entry/types').Entry[]=(await import('../src/degree/entry/'+course+'.ts')).default
  assert.equal(rows.length,3,course)
  assert.equal(new Set(rows.map(r=>r.skill)).size,3)
  const skills=rows.map(({skill,repair,checks})=>{
    assert(skill.trim()&&repair.title.trim()&&repair.why.trim())
    assert(repair.steps.length>=2)
    steps(repair.steps)
    const [,section,id,week]=repair.url.split('/')
    assert(/^\/(?:courses\/[a-z0-9-]+\/(?:0[1-9]|1[0-4])|lesson\/\d\d-\d\d\/text|math\/\d\d-\d\d)$/.test(repair.url),repair.url)
    if(section==='courses'){
      const other=courses.find(c=>c.id===id)!
      assert(other&&other.term<courses.find(c=>c.id===course)!.term&&existsSync('src/degree/'+id+'/'+week+'.ts'),repair.url)
    }
    assert.equal(checks.length,2)
    assert.notEqual(checks[0].kind,checks[1].kind)
    const questions=checks.map(q=>exercise(q))
    const edition=createHash('sha256').update(text([course,questions])).digest('hex').slice(0,12)
    return {title:skill,edition}
  })
  readiness.push('  {'+text({course,skills}).slice(1,-1)+",read:()=>import('./entry/"+course+"').then(m=>m.default)},")
}
const entryIndex="// Generated from the course prerequisite checks.\nimport type {SubjectCheck} from './entry/record'\nexport const readiness:SubjectCheck[]=[\n"+readiness.join('\n')+'\n]\n'
const entryPath='src/degree/readiness.ts'
if(process.argv.includes('--write'))writeFileSync(entryPath,entryIndex)
else assert.equal(readFileSync(entryPath,'utf8'),entryIndex,'Run npm run courses:index to refresh prerequisite checks.')
console.log({prerequisiteChecks:readiness.length,skills:readiness.length*3,checks:exercises-atEntry.tasks,equations:equations-atEntry.math})

const retiredPairs:{course:string,week:string,anchor:number,edition:string,checks:{prompt:string}[]}[]=JSON.parse(readFileSync('src/degree/recall/archive/earlier.json','utf8'))
const retiredIds=new Set(retiredPairs.map(r=>r.edition))
assert.equal(retiredIds.size,retiredPairs.length)
const atReturn={tasks:exercises,math:equations}
const recall:string[]=[]
const editions=new Set<string>()
const banks=readdirSync('src/degree/recall').filter(p=>p.endsWith('.ts')&&!['record.ts','validation.ts','types.ts','queue.ts'].includes(p))
for(const name of banks)assert(courses.some(c=>name===c.id+'.ts'),'Unknown review set '+name)
for(const {id:course} of courses){
  if(!banks.includes(course+'.ts'))continue
  const rows:import('../src/degree/recall/types').RecallPair[]=(await import('../src/degree/recall/'+course+'.ts')).default
  assert.equal(rows.length,weeksInTerm,course)
  const items=await Promise.all(rows.map(async({week,anchor,checks,objective},i)=>{
    assert.equal(week,weekId(i))
    const row:Week=(await import('../src/degree/'+course+'/'+week+'.ts')).default
    assert(Number.isInteger(anchor)&&row.practice[anchor-1]&&objective.trim().length>15)
    assert.deepEqual(checks.map(q=>q.kind).sort(),['choice','number'])
    assert(checks.every(q=>q.solution.length>=2))
    const questions=checks.map(q=>exercise(q))
    const edition=createHash('sha256').update(text([course,week,questions])).digest('hex').slice(0,12)
    assert(!editions.has(edition));editions.add(edition)
    const previous=retiredPairs.filter(r=>r.course===course&&r.week===week)
    for(const r of previous){
      assert(r.edition!==edition&&/^[0-9a-f]{12}$/.test(r.edition))
      assert(r.checks.length===2&&r.checks.every(q=>q.prompt))
      assert(retiredIds.delete(r.edition))
    }
    const prior=previous.filter(r=>r.anchor===anchor).map(r=>r.edition)
    return prior.length?{week,anchor,edition,prior}:{week,anchor,edition}
  }))
  recall.push('  {'+text({course,items}).slice(1,-1)+",read:()=>import('./recall/"+course+"').then(m=>m.default)},")
}
assert.equal(retiredIds.size,0,'An archived review lost its week.')
const recallIndex="// Generated from fresh practice pairs. No answer keys.\nimport type {SetInfo} from './recall/record'\nexport const recallSets:SetInfo[]=[\n"+recall.join('\n')+'\n]\n'
const recallFile='src/degree/returns.ts'
if(process.argv.includes('--write'))writeFileSync(recallFile,recallIndex)
else assert.equal(readFileSync(recallFile,'utf8'),recallIndex,'Run npm run courses:index to refresh spaced review.')
console.log({reviewSubjects:recall.length,reviewWeeks:editions.size,freshQuestions:exercises-atReturn.tasks,equations:equations-atReturn.math})

const guides:string[]=[]
let writingWeeks=0,evidence=0
const pagesRead=new Set<string>()
for(const {id:course} of courses){
  if(!existsSync('src/degree/writing/'+course+'.ts'))continue
  const rows:import('../src/degree/writing/record').Guide[]=(await import('../src/degree/writing/'+course+'.ts')).default
  assert.equal(rows.length,weeksInTerm,course)
  const items=await Promise.all(rows.map(async({week,criteria,excerpt,diagnosis,revision},i)=>{
    assert.equal(week,weekId(i))
    const {assignment:a}:Week=(await import('../src/degree/'+course+'/'+week+'.ts')).default
    assert.equal(criteria.length,a.deliverables.length,course+'/'+week)
    assert(criteria.length>0&&criteria.length<100)
    for(const line of [...criteria,excerpt,diagnosis,revision]){
      assert(typeof line==='string'&&line.trim().length>=18&&!/[\r\n]|\b(?:TODO|TBD|undefined|NaN)\b/.test(line))
      assert(!pagesRead.has(line),'Repeated review text in '+course+' '+week+' '+line)
      pagesRead.add(line)
    }
    writingWeeks++
    evidence+=criteria.length
    // The student keeps the same first draft when a review is improved.
    const edition=annotationEdition(course,week,a,excerpt)
    return {week,edition,size:criteria.length}
  }))
  guides.push('  {'+text({course,items}).slice(1,-1)+",read:()=>import('./writing/"+course+"').then(m=>m.default)},")
}
const guideIndex="// Assignment review metadata. The reader opens the selected subject on demand.\nimport type {Publication} from './writing/record'\nexport const writing:Publication[]=[\n"+guides.join('\n')+'\n]\n'
const guideFile='src/degree/assignments.ts'
if(process.argv.includes('--write'))writeFileSync(guideFile,guideIndex)
else assert.equal(readFileSync(guideFile,'utf8'),guideIndex,'Run npm run courses:index to refresh assignment reviews.')
console.log({assignmentGuides:guides.length,writingWeeks,evidence})

const guidedRows:string[]=[]
let guidedExamples=0
const questionCount=prompts.size
for(const {id:course} of courses){
  if(!existsSync('src/degree/tutorial/'+course+'.ts'))continue
  const rows:import('../src/degree/tutorial/schema').Tutorial[]=(await import('../src/degree/tutorial/'+course+'.ts')).default
  assert.equal(rows.length,weeksInTerm,course)
  const items=await Promise.all(rows.map(async({week,example,after,start,pause},i)=>{
    const where=course+'/'+week
    assert.equal(week,weekId(i))
    const source:Week=(await import('../src/degree/'+course+'/'+week+'.ts')).default
    const exercise=source.worked[example-1]
    assert(Number.isInteger(example)&&exercise,where)
    assert(Number.isInteger(after)&&after>0&&after<exercise.steps.length,where)
    const pair=[start,pause].map(f=>{
      assert(f.prompt.trim().length>10&&f.prompt!==exercise.prompt&&!prompts.has(f.prompt),where+' '+f.prompt)
      prompts.add(f.prompt)
      math(f.math)
      assert.equal(f.options.length,3,where)
      assert(Number.isInteger(f.correct)&&f.options[f.correct],where)
      assert.equal(new Set(f.options.map(o=>o.text.trim().toLowerCase())).size,3,where)
      assert.equal(new Set(f.options.map(o=>o.feedback.trim())).size,3,where)
      for(const o of f.options)assert(o.text.trim()&&o.feedback.trim().length>=12,where)
      return [f.prompt,f.math,f.options.map(o=>o.text),f.correct]
    })
    const edition=createHash('sha256').update(text([course,week,example,exercise.prompt,after,pair])).digest('hex').slice(0,12)
    guidedExamples++
    return {week,example,edition}
  }))
  guidedRows.push('  {'+text({course,items}).slice(1,-1)+",read:()=>import('./tutorial/"+course+"').then(m=>m.default)},")
}
const tutorialIndex="// Generated course and example pointers. No answer keys.\nimport type {Library} from './tutorial/record'\nexport const tutorials:Library[]=[\n"+guidedRows.join('\n')+'\n]\n'
const guidedFile='src/degree/tutorials.ts'
if(process.argv.includes('--write'))writeFileSync(guidedFile,tutorialIndex)
else assert.equal(readFileSync(guidedFile,'utf8'),tutorialIndex,'Run npm run courses:index to refresh the guided examples.')
console.log({guidedSubjects:guidedRows.length,guidedExamples,exampleDecisions:prompts.size-questionCount})

// Build one small subject bundle. Opening a study sheet must not fetch the
// exercises and answer keys for fourteen entire weeks, or load a live exam.
const sheets:string[]=[]
// Once a question is issued it retains its own notes. Slot zero predates
// version suffixes. Other slots use the question text, independent of order.
const questionsPath='scripts/sheet-questions.json'
const sheetHistory:Record<string,string[]>=JSON.parse(readFileSync(questionsPath,'utf8'))
const changedSheets:Record<string,{active:string,past:string[]}>={}
const seenSheets=new Set<string>()
let promptsForReview=0,reviewEquations=0
function refreshSheet(path:string,body:string){
  if(process.argv.includes('--write'))writeFileSync(path,body)
  else assert.equal(readFileSync(path,'utf8'),body,'Rebuild the study sheets with npm run courses:index.')
}
for(const {id:course} of courses){
  const path='src/degree/review/'+course+'.ts'
  if(!existsSync(path))continue
  const notes:import('../src/degree/review/schema').Note[]=(await import('../'+path)).default
  assert.equal(notes.length,weeksInTerm)
  const titles=new Set<string>()
  const earlier:Record<string,string[]>={}
  for(const n of notes){
    const place=course+'/'+n.week
    const history=sheetHistory[place]??=[]
    seenSheets.add(place)
    if(!history.includes(n.question))history.push(n.question)
    assert(new Set(history).size===history.length&&history.every(s=>typeof s==='string'&&s.trim()&&s.length<=200),place)
    if(history.length===1)continue
    const ids=history.map((q,i)=>i?createHash('sha256').update(q).digest('hex').slice(0,12):'')
    const active=ids[history.indexOf(n.question)]
    assert.equal(new Set(ids).size,ids.length,place)
    changedSheets[place]={active,past:ids.filter(id=>id!==active)}
    earlier[n.week]=history.filter(s=>s!==n.question)
  }
  const readings=await bookPlan(course)
  const refs=await Promise.all(notes.map(async(n,i)=>{
    const place=course+'/'+n.week
    assert.equal(n.week,weekId(i),place)
    assert(n.title&&!titles.has(n.title),place)
    titles.add(n.title)
    const week:Week=(await import('../src/degree/'+place+'.ts')).default
    assert(!prompts.has(n.question)&&week.question!==n.question&&!week.worked.some(w=>w.prompt===n.question),place)
    prompts.add(n.question)
    for(const [line,limit] of [[n.title,62],[n.question,200],[n.answer,225],[n.conditions,255],[n.check,225]] as const)
      assert(line.trim()===line&&line.length>=3&&line.length<=limit&&!/[\r\n]|\b(?:TBD|TODO)\b|^(?:undefined|NaN)$/.test(line),place)
    const source=week.readings[n.reading-1]
    assert(Number.isInteger(n.reading)&&source?.url.startsWith('https://'),place)
    if(n.math){
      assert(n.math.trim()&&n.math.length<=220,place)
      math(n.math)
      reviewEquations++
    }
    promptsForReview++
    const {book,section,page,end,week:assigned}=readings[i]
    assert.equal(assigned,n.week,place)
    return {lesson:week.title,title:source.title,url:source.url,lookFor:source.lookFor,passage:{book,section,page,end}}
  }))
  const body="// Generated reading pointers for this course’s review sheet.\nimport notes from '../"+course+"'\nimport {withReadings} from '../schema'\nexport default withReadings(notes,[\n"+refs.map(r=>'  '+text(r)+',').join('\n')+'\n]'+(Object.keys(earlier).length?','+text(earlier):'')+')\n'
  refreshSheet('src/degree/review/sources/'+course+'.ts',body)
  sheets.push('  {'+text({course,size:notes.length}).slice(1,-1)+",read:()=>import('./review/sources/"+course+"').then(m=>m.default)},")
}
assert.deepEqual(new Set(Object.keys(sheetHistory)),seenSheets,'A study question lost its week.')
refreshSheet(questionsPath,JSON.stringify(sheetHistory,null,2)+'\n')
refreshSheet('src/degree/review/versions.ts','// Generated by the course index. Only weeks with changed questions need a mapping.\nexport const versions:Record<string,{active:string,past:string[]}>=\n'+JSON.stringify(changedSheets,null,2)+'\n')
refreshSheet('src/degree/reviews.ts',"// Generated from subject study sheets.\nimport type {ReviewSet} from './review/schema'\nexport const reviews:ReviewSet[]=[\n"+sheets.join('\n')+'\n]\n')
console.log({studySheets:sheets.length,promptsForReview,reviewEquations})
await indexDerivations(process.argv.includes('--write'))
indexTimetable(process.argv.includes('--write'))
await indexConnections(process.argv.includes('--write'),exercise)
await indexTermReviews(process.argv.includes('--write'),exercise,steps,math)
await indexFieldNotes(process.argv.includes('--write'))
await indexBooks(process.argv.includes('--write'),{diagrams,illustratedWeeks})
