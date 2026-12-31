import {lazy,Suspense,useMemo} from 'react'
import {ArrowRight} from 'lucide-react'
import {Link,useRoute} from '../../core/route'
import {useVault} from '../../core/vault'
import {Back,Tag,Loader} from '../../ui/base'
import {findCourse,href,openingWeeks} from '../catalog'
import {PrintBlank,PaperProblems} from '../Worksheet'
import {recordPath} from '../record/path'
import {Checkpoint} from '../WeekReader'
import {assignmentFor} from '../entry/assignment'
import {volumeFor} from '../books/volumes'
import {Measured} from '../Measured'
import {casePath,caseRecord,connectionProgress,publishedPair,questionKey,versionPath} from './record'
import type {Pair,LinkRow,StudyLink} from './types'

function Sheet({pair,url}:{pair:Pair,url:string}){
  return <article className="study-print pair-print">
    <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Across courses</span></div>
    <p className="study-print-course">{findCourse(pair.from)!.title} · Week {pair.before} / {findCourse(pair.to)!.title} · Week {pair.after}</p>
    <h1>{pair.title}</h1>
    <p><Measured text={pair.setup}/></p>
    <PaperProblems tasks={[pair.recall,pair.apply]} figures={{'problem-1':pair.drawings?.a,'problem-2':pair.drawings?.b}}
      headers={[pair.from,pair.to].map(id=>({subject:findCourse(id)!.title,book:volumeFor(id)}))}/>
    <section>
      <h2>What carries over?</h2>
      <p><Measured text={pair.compare}/></p>
      <div className="study-print-lines" aria-hidden="true"><i/><i/><i/></div>
      <p className="study-print-return">Check both answers in Mechanical Mastery · {url}</p>
    </section>
  </article>
}

function Lesson({id,week,answered}:{id:string,week:string,answered:boolean}){
  const url=href(id,week)
  const reference=answered?assignmentFor(url):undefined
  return <div className="stack-tight paired-week">
    <span className="mini">Read the lesson · Week {week}</span>
    <Link className="link" href={url}>{openingWeeks[id][Number(week)-1]} <ArrowRight size={16}/></Link>
    {reference&&<div className="pair-reading stack-tight">
      <Link href={reference.href}>{reference.text}</Link>
      <small>{reference.pdf}</small>
    </div>}
  </div>
}

function Questions({row,version,pair}:{row:StudyLink,version:LinkRow,pair:Pair}){
  const db=useVault()
  const a=findCourse(pair.from)!,b=findCourse(pair.to)!
  const archived=row.edition!==version.edition
  const status=caseRecord(db,version)
  const earlier=connectionProgress(db,row).older
  const lessons=[{course:a,week:pair.before},{course:b,week:pair.after}]
  const complete=status.items.every(r=>r.tried||r.revealed)
  return <article className="page degree reader flow paired">
    <header className="stack">
      <div className="between">
        <Back href={href(b.id)+'#connections'}>{b.title}</Back>
        <PrintBlank label="Print both problems"><Sheet pair={pair} url={versionPath(row,version)}/></PrintBlank>
      </div>
      <Tag>Across courses / {a.title} to {b.title}</Tag>
      <h1>{pair.title}</h1>
      {archived?<p className="inkline">Earlier edition · Changes here stay with the original questions. <Link href={casePath(row)}>Open the current pair</Link></p>:
        earlier.length>0&&<div className="stack-tight">{earlier.map((v,i)=><Link key={v.path} href={v.path}>
          Reopen earlier work · {v.row.title}{earlier.length>1?' · Copy '+(i+1):''}
        </Link>)}</div>}
    </header>
    <div className="degree-spread">
      <aside className="head-rule stack" id="setup" aria-label="Shared conditions">
        <span className="mini">Use for both problems</span>
        <p><Measured text={pair.setup}/></p>
        <nav className="stack-tight" aria-label="Both problems">
          {status.items.map((answer,i)=><Link key={i} href={'#problem-'+(i+1)}>
            Problem {i+1} · {answer.editing?'Unchecked edit':answer.tried?'Checked':answer.revealed?'Solution opened':answer.guided?'Hint opened':'Untried'}
          </Link>)}
        </nav>
        {status.checked>0&&<small>{status.checked} of 2 checked · {status.first} correct on the first check without help</small>}
      </aside>
      <div className="flow">
        {lessons.map(({course,week},i)=><article className="stack paired-problem" data-volume={volumeFor(course.id)} key={course.id}>
          <Checkpoint task={i===0?pair.recall:pair.apply} slot={questionKey(version,i===0?1:2)}
            index={i} heading={course.title} diagram={pair.drawings?.[i===0?'a':'b']}/>
          <Lesson id={course.id} week={week} answered={status.items[i].tried||status.items[i].revealed}/>
          {i===0&&<Link className="paired-return" href="#setup">Review the shared conditions</Link>}
        </article>)}
        <section className="head-rule stack">
          <h2>What carries over?</h2>
          <p><Measured text={pair.compare}/></p>
          {complete?<p className="inkline"><Measured text={pair.reason}/></p>:
            <small>Check each answer or open its solution to compare the two models here.</small>}
          <div className="actions">
            <Link href={href(b.id,version.after)}>Continue to {b.title} · Week {version.after}</Link>
            <Link href={recordPath(b.id)}>Course record</Link>
          </div>
        </section>
      </div>
    </div>
  </article>
}

export default function PairReader({row}:{row:StudyLink}){
  const version=publishedPair(row,useRoute().query.get('edition'))
  const Page=useMemo(()=>version&&lazy(async()=>{
    const pair=await version.read()
    return {default:()=> <Questions row={row} version={version} pair={pair}/>}
  }),[row,version])
  if(!Page)return <section className="page narrow stack">
    <h1>Edition unavailable</h1>
    <p>Check for an update to reopen this version. Saved answers stay with their original questions.</p>
    <Link href="/status">Check for updates</Link><Link href={casePath(row)}>Open the current pair</Link>
  </section>
  return <Suspense fallback={<Loader label="Opening both problems…"/>}><Page/></Suspense>
}
