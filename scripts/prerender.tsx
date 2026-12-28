import {mkdir,readFile,writeFile,stat} from 'node:fs/promises'
import {dirname} from 'node:path'
import {renderToStaticMarkup as html} from 'react-dom/server'
import type {ReactNode} from 'react'
import katex from 'katex'
import {skills,chapters,chapterFor} from '../src/course/catalog'
import {getLesson} from '../src/course/book'
import type {LessonRecord} from '../src/course/book'
import type {Manuscript} from '../media/types'

const origin='https://mechanical-mastery.vercel.app'
const built=new Date().toISOString()
const version=process.env.VERCEL_GIT_COMMIT_SHA?.slice(0,8)||'local'
const source=await readFile('dist/index.html','utf-8')
const inventory=JSON.parse(await readFile('.cache/inventory.json','utf8'))
const urls:string[]=[]
const escape=(text:string)=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
async function page(path:string,title:string,description:string,children:ReactNode,canonical=path){
  const address=origin+canonical
  if(path===canonical&&path!=='/404')urls.push(path)
  const meta=[
    '<title>'+escape(title)+' · Mechanical Mastery</title>',
    '<meta name="description" content="'+escape(description)+'">',
    '<meta property="og:title" content="'+escape(title)+' · Mechanical Mastery">',
    '<meta property="og:type" content="'+(path.startsWith('/lesson/')?'article':'website')+'">',
    '<meta property="og:url" content="'+address+'">',
    '<meta property="og:description" content="'+escape(description)+'">',
    '<link rel="canonical" href="'+address+'">',
    path==='/404'?'<meta name="robots" content="noindex">':''
  ].join('\n  ')
  const content=html(<div className="page narrow flow">
    <a className="brand" href="/">Mechanical Mastery</a>
    <main className="stack">{children}</main>
    <nav className="head-rule actions"><a href="/learn">Lessons</a><a href="/lab">Workshop</a><a href="/reference">Handbook</a></nav>
    <noscript>To adjust a machine or save your work, enable JavaScript. The written lessons stay available here.</noscript>
  </div>)
  const body=source.replace(/<title>[^]*?<meta property="og:type"[^>]*>/,()=>meta).replace('<!--spread-->',()=>content)
  const file=path==='/'?'dist/index.html':'dist'+path+'.html'
  await mkdir(dirname(file),{recursive:true})
  await writeFile(file,body)
}
function Written({l}:{l:LessonRecord}){
  const g=l.guide!,r=l.rig
  return <article className="stack">
    <p className="mono">{l.id.replace('-','.')} · {chapterFor(l.id).machine}</p>
    <h1>{r.title}</h1>
    <p className="lead">{g.encounter}</p>
    <h2>{g.prediction.prompt}</h2><p>{g.prediction.why}</p>
    <h3>Experiment</h3><p>{g.investigate}</p><p>{l.alt}</p>
    <h3>{l.title}</h3>{g.explain.map((p,i)=><p key={i}>{p}</p>)}
    <div className="scroll" dangerouslySetInnerHTML={{__html:katex.renderToString(r.formula,{trust:false,throwOnError:true,strict:'error',output:'mathml',displayMode:true})}}/>
    <p>{r.symbols}</p><p>{r.derive}</p><p>{r.assumptions}</p><p>{r.sign}</p>
    <h3>Where the model fails</h3><p>{r.limit}</p><p>{r.counterexample}</p>
    <h3>Worked example</h3><p>{g.example.brief}</p><p>{g.example.estimate}</p><p>{g.example.model}</p>
    <ol>{g.example.steps.map((s,i)=><li key={i}>{s}</li>)}</ol><p>{g.example.result}</p><p>{g.example.check}</p>
    <details><summary>{g.finish.prompt}</summary><p>{g.finish.solution}</p></details>
    <p>{g.takeaway}</p>
    <h3>Sources</h3><ul>{r.sources.map(a=><li key={a.url}><a href={a.url}>{a.label}</a></li>)}</ul>
    <a href={'/watch/'+l.id}>Follow the scenes</a>
  </article>
}
await page('/','How machines work','Explore a mechanical engineering workshop. Try a camera rail, a robot carriage and ten other machines.',<>
  <h1>How machines work.</h1><p className="lead">Take a machine apart. Predict what happens when you change one thing. Test your idea.</p>
  <a href="/lesson/06-03">Try Night shoot</a><a href="/learn">Browse the course</a>
</>)
for(const key of ['learn','lab','reference'] as const){
  const title={learn:'Lessons',lab:'Workshop',reference:'Equations and calculators'}[key]
  await page('/'+key,title,'Twelve machines and 48 experiments, from measuring motion to testing a design.',<>
    <h1>{title}</h1>{chapters.map(c=><section key={c.id} className="head-rule stack">
      <h2>{c.name}</h2><p>{c.build}</p>
      {c.lessons.map(s=><a href={'/lesson/'+s.id} key={s.id}>{s.title}</a>)}
    </section>)}
  </>)
}
for(const s of skills){
  const l=await getLesson(s.id)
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
await page('/404','Page not found','This page is not in this edition.',<><h1>Page not found</h1><a href="/learn">Find a lesson</a></>)
const resources={...inventory,built,version}
await writeFile('dist/inventory.json',JSON.stringify(resources,null,2))
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(v=>'<url><loc>'+origin+v+'</loc></url>').join('\n')+'\n</urlset>\n')
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /session/\nSitemap: '+origin+'/sitemap.xml\n')
console.log(urls.length+' public URLs and '+skills.length+' separate reading views generated.')
