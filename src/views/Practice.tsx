import {useEffect,useRef,useState} from 'react'
import {ArrowRight} from 'lucide-react'
import {Link,useRoute,go,shortDate,safeRoute} from '../core/route'
import {chapters,skills,titleFor,skillFor} from '../course/catalog'
import {useBook} from '../core/shelf'
import {vault,useVault,useSaved} from '../core/vault'
import {reviewLabel} from '../core/transfer'
import {reviewList} from '../core/study'
import {planForReturn,type Today} from '../core/daily'
import {timeEstimate,levelName} from '../core/practice'
import type {Submission} from '../core/study'
import {startSheet,unfinished,expireAll} from '../core/cards'
import {mixPlan,recallPlan,quizPlan,placementPlan,examPlan,chapterPlan,testMode,score} from '../core/sheets'
import type {Plan,Sheet} from '../core/sheets'
import {Action,Back,Tag,Loader,Fold} from '../ui/base'
import {Select,useAsync} from '../ui/controls'
import {probeFor} from '../course/coach'
import {RepairProbe} from './Coach'
import type {Form} from '../bank'
import {Session} from './Session'
import './practice.css'

const routeOf=(s:Sheet)=>'/session/'+s.id
export function InProgress(){
  useVault()
  const open=unfinished()
  if(!open.length)return null
  return <div className="stack head-rule"><h2 className="subhead">In progress</h2>
    <div>{open.map(s=><Link key={s.id} className="ruled-row" href={routeOf(s)}>
      <span>{s.title}<small>{testMode(s.kind)?'Form '+s.form+' · ':''}Question {s.index+1}{s.kind==='placement'?'':' of '+s.questions.length}{s.deadline?' · Clock running':''}</small></span>
      <ArrowRight size={17}/></Link>)}</div>
  </div>
}
export function ResultList(){
  const reports=useVault().list<Submission>('submit:')
  return <div className="stack head-rule"><h2 className="subhead">Test history</h2>
    {!reports.length?<p>No tests submitted yet. Your first report will show which problems you could do independently.</p>:<div>{reports.map(({value:s,at,key})=>s&&<Link key={key} className="ruled-row" href={'/session/'+s.id}>
      <span>{s.title}<small>{shortDate(at)} · {s.kind==='placement'?'Diagnostic':(s.timed?'Timed':'Untimed')+' · Form '+s.form}</small></span>
      <small>{score(s.rows).correct} of {s.rows.length} correct</small></Link>)}</div>}
  </div>
}

function launch(plan:Plan,previous=true){
  const origin=plan.origin??''
  const active=previous&&unfinished().find(s=>s.origin===origin&&s.kind===plan.kind&&s.title===plan.title&&s.form===plan.form)
  return active?Promise.resolve(active):startSheet(plan)
}
function Start({plan,label,auto=false,fresh=false}:{plan:Plan,label:string,auto?:boolean,fresh?:boolean}){
  const [busy,wait]=useState(false),[problem,warn]=useState('')
  const lock=useRef(false)
  const {url}=useRoute()
  const begin=async()=>{
    if(lock.current)return
    lock.current=true;wait(true);warn('')
    try{
      const sheet=await launch({...plan,origin:plan.origin??url},!fresh&&!testMode(plan.kind))
      if(location.pathname+location.search+location.hash===url)go(routeOf(sheet),auto)
    }catch{warn('The problem sheet couldn’t open. Check your connection and try again.')}
    finally{lock.current=false;wait(false)}
  }
  useEffect(()=>{if(auto)void begin()},[])
  return auto&&!problem?<Loader label="Opening your questions…"/>:<div className="stack-tight">
    <button className="primary" disabled={busy} onClick={begin}>{busy?'Opening…':label}<ArrowRight size={17}/></button>
    {problem&&<p role="alert">{problem}</p>}
  </div>
}
function TestStart({chapter,placement=false}:{chapter?:string,placement?:boolean}){
  const {query}=useRoute()
  const [form,select]=useState<Form>(query.get('form')==='B'?'B':'A'),[timed,limit]=useState(0)
  const plan=placement?placementPlan():chapter?chapterPlan(chapter,form,!!timed):examPlan(form,!!timed)
  const open=unfinished().find(s=>s.title===plan.title&&s.kind===plan.kind)
  return <div className="page narrow flow">
    <Back href="/practice">Practice</Back>
    <Tag>{placement?'Placement / Optional':(chapter?'Chapter test':'Exam')+' / '+plan.items.length+' questions'}</Tag>
    <h1>{plan.title}</h1>
    {open&&<div className="sheet stack"><h2 className="subhead">You have a sheet open.</h2>
      <p>Continue at question {open.index+1}. {open.deadline?'The timer continues while you’re away.':'You can stop and return any time.'}</p>
      <Action href={routeOf(open)}>Resume</Action></div>}
    {placement?<><p className="lead">Your answers guide which problems come next. A miss can lead to a prerequisite. On a return visit, expect other machines. A short check can miss things you know, so you can start any lesson.</p>
      <p>Expect 6–12 questions across the course. Pick “unsure” or skip whenever you like. The report separates the skills you tried from those you didn’t see.</p>
      <p>Bring paper and a calculator. For a useful starting point, try without hints or a formula sheet.</p>
      {!open&&<Start plan={plan} label="Try the first question"/>}
      <Link href="/learn">Skip the check and choose a lesson</Link></>:<>
      <p className="lead">{chapter?'Two problems for each skill in the chapter.':'Two problems from each of the twelve chapters. Forms A and B sample different skills.'}</p>
      {!chapter&&<Fold title="What each form covers">
        <p>Each half visits every chapter once. You’ll get three questions on each kind of reasoning per half. Interpret a record, choose a model, explain a concept and carry out a calculation.</p>
        <p>Both forms include four quick checks, thirteen standard problems and seven stretch problems. The first pass through the questions takes an estimated 38 minutes. The timed option leaves 22 more minutes for review at that pace.</p>
        <p>The forms cover different skills. Use your results to plan what to practice. The scores have no formal equivalence.</p>
      </Fold>}
      <div className="split">
        <div className="stack"><h2 className="subhead">Conditions</h2>
          <Select label="Test form" value={form} set={select} options={[[ 'A','Form A'],['B','Form B']]}/>
          <Select label="Timing" value={timed} set={limit} options={[[0,'Untimed'],[1,plan.minutes+' minutes']]}/>
          <p>{timed?'The timer starts when you open the first question. Closing this page won’t pause it. At the deadline we submit your last saved answers.':'Leave when you need to. We save answers as you go.'}</p>
        </div>
        <div className="stack"><h2 className="subhead">What to use</h2>
          <p>Scratch paper and a scientific calculator. No formula sheet, lesson notes or outside help. Each problem includes its own assumptions.</p>
          <p>Flag questions for review. You’ll see scores, hints and worked solutions only after you hand in the test.</p>
        </div>
      </div>
      <p className="caption">For practice and feedback. This is an open, self-administered assessment. It carries no academic or licensing credit.</p>
      <Start plan={plan} label={(open?'Start another test':'Start test')+' · Form '+form}/>
    </>}
  </div>
}
function Hub(){
  const book=useBook(),due=reviewList(book,48)
  const [topic,pick]=useSaved('practice-topic','')
  const [minutes,duration]=useSaved('practice-minutes',5)
  const [level,choose]=useSaved('practice-level',0)
  const pool=topic.length===2?chapters.find(c=>c.id===topic)?.lessons.map(s=>s.id):topic?[topic]:[]
  const [fill,include]=useSaved('practice-fill',false)
  const plan=mixPlan(book,minutes,pool,level,false,Date.now(),!fill)
  const origin='/practice?set='+topic+'-'+minutes+'-'+level+(level&&!fill?'-only':'')
  const existing=unfinished().find(s=>s.kind==='mix'&&s.origin===origin)
  const count=plan.items.length
  const extra=count-plan.matched
  const eligible=Object.values(book).some(e=>e.independent!==undefined)
  return <div className="page flow practice">
    <Tag>Practice</Tag>
    <h1>What can you do from memory?</h1>
    <Link href="/courses#exams" className="link">Undergraduate midterms and finals</Link>
    <div className="split">
      <div className="flow">
        <InProgress/>
        <section className="stack head-rule">
          <h2>Make a problem set</h2>
          <label className="field">Topic<select value={topic} onChange={e=>pick(e.target.value)}>
            <option value="">Mix my recent skills</option>{chapters.map(c=><optgroup label={c.name} key={c.id}>
              <option value={c.id}>{c.name} · whole chapter</option>
              {c.lessons.map(l=><option value={l.id} key={l.id}>{l.title}</option>)}
            </optgroup>)}
          </select></label>
          <div className="stack-tight"><span>Time budget</span><Select label="Time budget" value={minutes} set={duration} options={[[5,'5 min'],[15,'15 min'],[30,'30 min']]}/></div>
          <div className="stack-tight"><span>Difficulty</span><Select label="Difficulty" value={level} set={choose} options={[[0,'Mixed'],[1,'Quick'],[2,'Standard'],[3,'Stretch']]}/></div>
          {level>0&&<label className="row"><input type="checkbox" checked={fill} onChange={e=>include(e.target.checked)}/>Fill spare time with other levels</label>}
          <div className="stack-tight" role="status" aria-atomic="true" aria-label="Planned practice">
            <p><strong>{count} {count===1?'problem':'problems'} · about {timeEstimate(plan.seconds)}</strong></p>
            <p>{plan.brief.reason}</p>
            {plan.brief.question&&<p className="inkline">{plan.brief.question}</p>}
            {extra>0?<small>{plan.matched} at {levelName(level).toLowerCase()} level, then {extra} at other levels.</small>:
              plan.seconds<=minutes*60-90&&<small>That’s the full set that fits without repeating a task. {level>0&&!fill?'Include other levels or widen the topic to get more questions.':'Choose a broader topic to include more questions.'}</small>}
          </div>
          <small>No timer. The estimate covers your first answers. Take as long as you need for corrections and worked solutions.</small>
          {existing&&<Link className="link" href={routeOf(existing)}>Resume the saved set · question {existing.index+1} of {existing.questions.length}</Link>}
          <Start plan={{...plan,origin}} fresh label={existing?'Start a new set':'Start a set'}/>
          {topic.length===5&&<Link href={'/quiz/'+topic}>Take the lesson quiz instead</Link>}
        </section>
        <section className="head-rule stack"><h2>Recall</h2>
          {due.length?<><p>{due.length} due. Start with up to three.</p><div>
            {due.slice(0,3).map(e=><Link key={e.skill} className="ruled-row" href={'/review/'+e.skill}><span>{titleFor(e.skill)}<small>{reviewLabel(e)}</small></span><ArrowRight size={18}/></Link>)}
          </div></>:<p>Nothing due today. Reviews begin after you solve two kinds of problem independently, including an application.</p>}
          <Link href="/mistakes">Open your mistake notebook</Link>
          <Fold title="This week’s mystery fault">
            <p>{eligible?'One machine setting changed. Test three explanations against its recorder log. You may need an extra measurement.':'Try a camera investigation. Once you’ve demonstrated a skill independently, you’ll get a weekly fault drawn from your own work.'}</p>
            <Action href={eligible?'/practice/fault':'/practice/fault?case=s06-03'}>{eligible?'Inspect the fault':'Try the camera case'}</Action>
          </Fold>
        </section>
      </div>
      <aside className="flow">
        <section className="stack head-rule"><h2>Tests</h2>
          <p>Try a short diagnostic, check a chapter or sit a 24-question exam.</p>
          <div><Link className="ruled-row" href="/placement">Find a starting point <ArrowRight size={17}/></Link>
            {chapters.map(c=><Link key={c.id} className="ruled-row" href={'/test/'+c.id}><span><small className="mono">{c.id}</small>{c.name}</span><ArrowRight size={17}/></Link>)}</div>
          <Action href="/exam">Cumulative exam</Action>
        </section>
        <ResultList/>
      </aside>
    </div>
  </div>
}
function Repair({id}:{id:string}){
  const {query}=useRoute(),book=useBook(),e=book[id]
  const target=query.get('back')
  const returnTo=safeRoute(target)&&target.startsWith('/session/')?target:''
  const previous=skillFor(id)?.prerequisites??[]
  const missed=e.repair
  const {value:probe}=useAsync(missed?.id??'none',()=>missed?probeFor(missed):Promise.resolve(null))
  const suggested=probe?.prerequisite
  const foundation=suggested&&previous.includes(suggested.skill)?suggested.skill:
    previous.find(p=>!book[p].independent)??previous.at(-1)
  return <div className="page narrow flow">
    <Tag>Coach / {id.replace('-','.')}</Tag><h1>{titleFor(id)}</h1>
    {e.repair&&<section className="stack"><p>{e.repair.item.stem}</p><p className="inkline">{e.repair.grade.feedback}</p></section>}
    {missed&&<RepairProbe attempt={missed}/>}
    {foundation&&<div className="stack"><h2>Check the groundwork</h2>
      <p>{suggested?.skill===foundation?suggested.reason:'A quick check of '+titleFor(foundation).toLowerCase()+' can help you decide which step to revisit.'}</p>
      <Start plan={{kind:'repair',title:'Check the groundwork',form:'A',timed:false,minutes:2,items:[{skill:foundation,slot:'concept'}],returnTo:'/repair/'+id+(returnTo?'?back='+encodeURIComponent(returnTo):'')}} label="Try a prerequisite problem"/>
      <Link href={'/lesson/'+foundation+'?step=explain'}>Review {titleFor(foundation)}</Link>
    </div>}
    <Link href={'/lesson/'+id+'?step=explain'}>Read the explanation for this skill</Link>
    <Start plan={recallPlan(id,book,'repair',returnTo)} label="Check the repair on two problems"/>
    {returnTo&&<Link href={returnTo}>Return to the question</Link>}
  </div>
}
export function Practice(){
  const book=useBook(),{section,id,query}=useRoute()
  useEffect(()=>{expireAll()},[])
  if(section==='session')return <Session id={id}/>
  if(section==='test')return <TestStart chapter={id}/>
  if(section==='exam')return <TestStart/>
  if(section==='placement')return <TestStart placement/>
  if(section==='repair')return <Repair id={id}/>
  const back=query.get('back')
  const returnTo=safeRoute(back)&&['/lab/'+id,'/challenge/'+id].includes(back.split('?')[0])?back:''
  if(section==='quiz')return <Start plan={{...quizPlan(id),returnTo:returnTo||planForReturn(back,id,key=>vault.get<Today>(key))}} auto label="Try opening the quiz again"/>
  if(section==='review')return <Start plan={{...recallPlan(id,book),returnTo}} auto label="Try opening the review again"/>
  if(section==='mix')return <Start plan={mixPlan(book,5,(query.get('skills')??'').split('.'))} auto label="Open the set"/>
  return <Hub/>
}
