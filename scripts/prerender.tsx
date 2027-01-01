import {buildOffline} from './offline'
import {AssemblyReading} from './assembly-reading'
import {assemblyPath,assemblyTitle} from '../src/degree/project/brief'
import {volumeFor} from '../src/degree/books/volumes'
import {readiness} from '../src/degree/readiness'
import {entryPath} from '../src/degree/entry/record'
import {extended} from '../src/degree/extended'
import {caseUrl} from '../src/degree/cases/record'
import {investigations} from '../src/degree/investigations'
import {labUrl} from '../src/degree/labs/record'
import {writing} from '../src/degree/assignments'
import {tutorials} from '../src/degree/tutorials'
import {reviews} from '../src/degree/reviews'
import {deriveAt} from '../src/degree/derivations'
import {sheetPath} from '../src/degree/review/plan'
import {termReviews} from '../src/degree/termReview'
import {reviewUrl} from '../src/degree/termReview/record'
import {TermReading,FieldReading} from './course-reading'
import {fieldNotes} from '../src/degree/field'
import {fieldUrl} from '../src/degree/field/progress'
import {pairedProblems} from '../src/degree/connections/pairs'
import {casePath} from '../src/degree/connections/record'
import {checkStaticBooks} from './check-static-books'
import {bookPlan,checkAt} from '../src/degree/books/library'
import {PairReading,SheetReading,CatalogReading,CourseReading,ReadinessReading,WeekReading,LabReading,ExtendedReading,DesignReading,RecallReading} from './course-reading'
import {courses,href} from '../src/degree/catalog'
import {weeks} from '../src/degree/editions'
import {publicEntry} from './entry'
import {mkdir,readFile,writeFile,stat} from 'node:fs/promises'
import {dirname} from 'node:path'
import {renderToStaticMarkup as html} from 'react-dom/server'
import type {ReactNode} from 'react'
import {skills,chapters} from '../src/course/catalog'
import {getLesson} from '../src/course/book'
import {article,parseHandbook,type Index} from '../src/course/handbook'
import {Written} from './reading'
import {StaticTool,StaticUnits} from './tool-reading'
import {allTools,converterInfo} from '../src/tools/catalog'
import {mathTitles,loadMath} from '../src/refresh/catalog'
import type {Manuscript} from '../media/types'

const origin='https://mechanical-mastery.vercel.app'
const preload=await publicEntry()
const built=new Date().toISOString()
const version=process.env.VERCEL_GIT_COMMIT_SHA?.slice(0,8)||'local'
const source=await readFile('dist/index.html','utf-8')
const inventory=JSON.parse(await readFile('.cache/inventory.json','utf8'))
const urls:string[]=[]
const handbook:Index=[]
const escape=(text:string)=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
async function page(path:string,title:string,description:string,children:ReactNode,canonical=path){
  const address=origin+canonical
  if(path===canonical&&path!=='/404')urls.push(path)
  const meta=[
    '<title>'+escape(title)+' · Mechanical Mastery</title>',
    '<meta name="description" content="'+escape(description)+'">',
    '<meta property="og:title" content="'+escape(title)+' · Mechanical Mastery">',
    '<meta property="og:type" content="'+(path.startsWith('/lesson/')||/^\/courses\/[^/]+\/(?:(?:(?:lab|case)-)?\d\d|from-[a-z0-9-]+|field-notes)$/.test(path)?'article':'website')+'">',
    '<meta property="og:url" content="'+address+'">',
    '<meta property="og:description" content="'+escape(description)+'">',
    '<link rel="canonical" href="'+address+'">',
    path==='/404'?'<meta name="robots" content="noindex">':''
  ].join('\n  ')
  const content=html(<div className="page narrow flow">
    <a className="brand" href="/">Mechanical Mastery</a>
    <main className="stack" data-volume={path.startsWith('/courses/')?volumeFor(path.split('/')[2]):undefined}>{children}</main>
    <nav className="head-rule actions"><a href="/courses">Courses</a><a href="/learn">Lessons</a><a href="/lab">Workshop</a><a href="/reference">Handbook</a></nav>
    <noscript>To adjust a machine or save your work, enable JavaScript. The written lessons stay available here.</noscript>
  </div>)
  // Start the main module before admitting the lesson's smaller chunks.
  // Keep the CSS cascade identical on a direct link and a client-side visit.
  const body=source
    .replace(/<title>[^]*?<meta property="og:type"[^>]*>/,()=>meta)
    .replace('<script type="module"','<script type="module" fetchpriority="high"')
    .replace('</head>',()=>preload(path)+'\n </head>')
    .replace('<!--spread-->',()=>content)
  const file=path==='/'?'dist/index.html':'dist'+path+'.html'
  await mkdir(dirname(file),{recursive:true})
  await writeFile(file,body)
}
await page('/','How machines work','Explore a mechanical engineering workshop. Try a camera rail, a robot carriage and ten other machines.',<>
  <h1>How machines work.</h1><p className="lead">Take a machine apart. Predict what happens when you change one thing. Test your idea.</p>
  <a href="/lesson/06-03">Try Night shoot</a><a href="/learn">Browse the course</a>
</>)
for(const key of ['learn','lab','reference'] as const){
  const title={learn:'Lessons',lab:'Workshop',reference:'Equations and calculators'}[key]
  await page('/'+key,title,'Twelve machines and 48 experiments, from measuring motion to testing a design.',<>
    <h1>{title}</h1>{key==='reference'&&<a href="/tools">Engineering tools and unit converter</a>}{chapters.map(c=><section key={c.id} className="head-rule stack">
      <h2>{c.name}</h2><p>{c.build}</p>
      {c.lessons.map(s=><a href={'/lesson/'+s.id} key={s.id}>{s.title}</a>)}
    </section>)}
  </>)
}
const tools=await allTools()
await page('/tools','Engineering tools','Work through beam bending, axial loading, torque, gas processes, flow, heat transfer, projectile motion and unit conversions.',<>
  <h1>Engineering tools</h1>
  {[converterInfo,...tools].map(tool=><section key={tool.id} className="stack-tight head-rule">
    <h2><a href={'/tools/'+tool.id}>{tool.title}</a></h2><p>{tool.prompt}</p>
  </section>)}
</>)
await page('/tools/converter','Unit converter',converterInfo.prompt,<StaticUnits/>)
for(const tool of tools)await page('/tools/'+tool.id,tool.title,tool.prompt,<StaticTool tool={tool}/>)
await page('/math','Math refreshers','Start with a worked calculation, then test a different case in any of the 48 lessons.',<>
  <h1>Math refreshers</h1>
  {chapters.map(c=><section className="stack head-rule" key={c.id}>
    <h2>{c.name}</h2>{c.lessons.map(s=><a key={s.id} href={'/math/'+s.id}>{mathTitles[s.id]}</a>)}
  </section>)}
</>)
for(const s of skills){
  const l=await getLesson(s.id)
  const math=await loadMath(s.id)
  await page('/math/'+s.id,math.title,math.connection,<>
    <a href="/math">Math refreshers</a><h1>{math.title}</h1><p>{math.connection}</p>
    <section className="stack"><h2>Worked example</h2><p>{math.example}</p>
      <ol>{math.steps.map((line,i)=><li key={i}>{line}</li>)}</ol></section>
    <section className="stack"><h2>Try it</h2><p>{math.prompt}</p>
      <details className="fold"><summary>Hint</summary><p>{math.hint}</p></details>
      <details className="fold"><summary>Solution</summary><p>{math.solution}</p><p>{math.verify}</p>
        <a href={math.reference.url} rel="noreferrer">{math.reference.label}</a></details>
    </section>
    <a href={'/lesson/'+s.id+'/text'}>Read the lesson · {s.title}</a>
  </>)
  handbook.push(article(l))
  const path='/lesson/'+s.id
  const name=s.id==='06-03'?'Night shoot':l.rig.title
  await page(path,name+' · '+l.title,l.objective,<Written l={l}/>)
  await page(path+'/text',l.title,l.objective,<Written l={l}/>,path)
  const script:Manuscript=JSON.parse(await readFile('public'+l.media.companion,'utf-8'))
  await page('/watch/'+s.id,script.title+' · Scene by scene',l.objective,<>
    <h1>{script.title}</h1>
    {script.chapters.map((ch,i)=><section key={i} className="stack">
      <h2>{ch.title}</h2><p className="caption">{ch.description}</p>
      {ch.lines.map((t,j)=><p key={j}>{t}</p>)}{ch.decision&&<p>{ch.decision.prompt}</p>}
    </section>)}
    <a href={path}>Try the lesson</a>
  </>)
}
await page('/courses/recall','Practice from memory','Plan a short review session after working through a lesson.',<RecallReading/>)
await page('/courses/senior-design','Senior design notebook','Follow the archive scanner across two terms, from the project charter to the final defense.',<>
  <a href={assemblyPath}>Drive study · {assemblyTitle}</a>
  <DesignReading/>
</>)
await page(assemblyPath,assemblyTitle,'Choose a shaft, pulley and bearing pair for a scanner. Check the design at two loads and test a prediction against an independent mark.',<AssemblyReading/>)
await page('/courses','Undergraduate coursework','Start with Calculus II and Physics I. Explore the eight-term engineering sequence.',<CatalogReading/>)
for(const course of courses){
  const rows=weeks.filter(w=>w.course===course.id)
  if(!rows.length)continue
  const walkthroughs=await tutorials.find(r=>r.course===course.id)?.read()
  const guidance=await writing.find(r=>r.course===course.id)?.read()
  const sheet=reviews.find(r=>r.course===course.id)
  if(sheet)await page(sheetPath(course.id),'Study sheet · '+course.title,
    'Review '+course.title+' with a weekly question, explanation, assumptions and an independent check.',
    <SheetReading course={course} pages={await sheet.read()}/>)
  const check=readiness.find(r=>r.course===course.id)
  if(check)await page(entryPath(course.id),'Prerequisite check · '+course.title,
    'Sample three starting skills for '+course.title+' with worked examples and follow-up questions.',
    <ReadinessReading course={course} entries={await check.read()}/>)
  await page(href(course.id),course.title,course.question,<CourseReading course={course} rows={rows} items={await bookPlan(course.id)}/>)
  for(const [i,row] of rows.entries()){
    const unit=await row.read()
    await page(href(course.id,row.id),row.title+' · '+course.title,row.question,
      <WeekReading course={course} unit={unit} check={await checkAt(course.id,row.id)} problem={await deriveAt(course.id,row.id)?.read()} next={rows[i+1]} guide={guidance?.[i]} tutorial={walkthroughs?.[i]}/>)
  }
}
for(const row of fieldNotes){
  const sheet=await row.read()
  await page(fieldUrl(row.course),row.title+' · Field notes',sheet.activity.decision,<FieldReading sheet={sheet}/>)
}
for(const row of termReviews){
  const p=await row.read()
  await page(reviewUrl(row.term),p.title+' · Term '+row.term+' design review',p.lead,<TermReading p={p}/>)
}
for(const row of pairedProblems){
  const pair=await row.read()
  await page(casePath(row),pair.title+' · Across courses',pair.setup,<PairReading pair={pair}/>)
}
for(const row of investigations){
  const lab=await row.read()
  const course=courses.find(c=>c.id===row.course)!
  await page(labUrl(row),row.title+' · '+course.title,lab.question,
    <LabReading course={course} row={row} lab={lab}/>)
}
for(const row of extended){
  const problem=await row.read()
  const course=courses.find(c=>c.id===row.course)!
  await page(caseUrl(row),row.title+' · '+course.title,problem.setup,
    <ExtendedReading course={course} row={row} problem={problem}/>)
}
await page('/404','Page not found','This page is not in this edition.',<><h1>Page not found</h1><a href="/learn">Find a lesson</a></>)
await writeFile('dist/handbook.json',JSON.stringify(parseHandbook(handbook)))
await checkStaticBooks()
await buildOffline(source)
const resources={...inventory,built,version}
await writeFile('dist/inventory.json',JSON.stringify(resources,null,2))
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(v=>'<url><loc>'+origin+v+'</loc></url>').join('\n')+'\n</urlset>\n')
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /session/\nSitemap: '+origin+'/sitemap.xml\n')
console.log(urls.length+' public URLs and '+skills.length+' separate reading views generated.')
