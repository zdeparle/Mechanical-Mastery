import {useEffect} from 'react'
import {ArrowUpRight} from 'lucide-react'
import {Link} from '../core/route'
import {useAsync} from '../ui/controls'
import {Action,Tag} from '../ui/base'
import {chapters,skills} from '../course/catalog'
import {slots} from '../bank/types'
import {getLesson} from '../course/book'
type Inventory={version:string,built:string,counts:Record<string,number>}
const labels=[
  ['chapters','Chapters',12],['lessons','Written lessons',48],['models','Experiments',48],['challenges','Chapter design reviews',12],
  ['families','Question families',480],['chapterForms','Chapter test forms',24],['examForms','Cumulative exam forms',2],
  ['faults','Mystery faults',48],['coached','Skills with follow-up questions',48],
  ['readings','Scene-by-scene readers',48],['projects','Design projects',3],['films','Published narrated films',48]
] as const
const checkpoints=[
  {
    title:'What changed on the machine?',
    changes:[
      ['/practice/fault?case=s06-03','Diagnose the second take','The camera drops by the same amount at two positions. Use the force at the left support to tell them apart.'],
      ['/practice/fault?case=s01-01','Challenge the conveyor log','Try three settings. If two explanations fit, ask for another measurement before naming the cause.'],
      ['/quiz/04-01','Check a step with the coach','After a missed question, try a short comparison. The coach can show a reading from the experiment without changing your grade.'],
      ['/progress','See how a skill holds up','Separate assisted work and retries from new applications you solved without help at least a week later.'],
      ['/projects/ghost','Inspect a failed print','Replay the critical interval, pin a note and compare your revised design with the first one you submitted.'],
      ['/test/06','Try another beam problem','Retakes change the scenario and solution. A timed test still ends if you visit a different page.'],
      ['/placement','Choose a starting point','See which skills the check actually covered. The report keeps skipped questions separate from skills you never saw.'],
    ]
  },
  {
    title:'Pick up where you left off',
    changes:[
      ['/today','Plan a study session','Choose 5, 15 or 30 minutes. Compare two simulated trials, explain the result and find your note in the notebook.'],
      ['/account','Move between devices','Keep your guest work separate or copy it into an account. Use Sync now on each device before continuing an open test.'],
      ['/lesson/06-03/text','Check the rail numbers','Compare runs from the same model as the lab. Load a row, change the setup and keep your reading for later.'],
      ['/lab/08-03','Test a joint','Adjust the separating force. Follow a question into a prerequisite check and come back to your original settings.'],
      ['/projects/cooling','Check the cooling margin','Compare the specified studio conditions with warmer air before defending a fan setting.'],
      ['/index','Search across the course','Look up a technical term, a lesson number or an abbreviation such as FBD. Open the equation or its experiment.'],
    ]
  },
  {
    title:'The first workshop edition',
    changes:[
      ['/lesson/06-03','Night shoot','Try turning the rail or swapping its ends. Run the same shot again and compare the sag.'],
      ['/test/06','Beams and stability','Work through a chapter test. Flags and scratch notes stay with the questions when you leave.'],
      ['/projects','Three design projects','Choose a rail for a rover, trace a ghost print or diagnose a hot camera. Then try a revised brief.'],
    ]
  }
]
async function inventory():Promise<Inventory>{
  if(import.meta.env.DEV){
    const lessons=await Promise.all(skills.map(s=>getLesson(s.id)))
    const [{cases},{guideFor}]=await Promise.all([import('../course/faults'),import('../course/coach')])
    const coaches=await Promise.all(skills.map(s=>guideFor(s.id)))
    const manifest=await fetch('/films/manifest.json').then(r=>r.json())
    const readers=import.meta.glob('/public/films/*.read.json')
    return {version:'local',built:'',counts:{chapters:chapters.length,lessons:lessons.filter(l=>l.guide).length,models:lessons.length,
      faults:Object.keys(cases).length,coached:coaches.filter(Boolean).length,probes:coaches.reduce((sum,c)=>sum+(c?.probes.length??0),0),
      illustrated:lessons.filter(l=>l.rig.presentation!=='readings').length,challenges:lessons.filter(l=>l.rig.challenge).length,
      families:slots.length*lessons.length,readings:Object.keys(readers).length,chapterForms:chapters.length*2,examForms:2,
      projects:Object.keys(import.meta.glob('../projects/index.tsx')).length?3:0,films:manifest.films.length}}
  }
  const res=await fetch('/inventory.json',{cache:'no-store'})
  if(!res.ok)throw Error()
  return res.json()
}
export function Status(){
  const {value:v,error,retry}=useAsync('edition',inventory)
  const fresh=Boolean(v&&v.version!==__BUILD__)
  useEffect(()=>{
    if(import.meta.env.DEV||fresh)return
    const check=()=>{if(!document.hidden)retry()}
    document.addEventListener('visibilitychange',check)
    return ()=>document.removeEventListener('visibilitychange',check)
  },[fresh])
  return <div className="page narrow flow">
    <Tag>Working edition / {__BUILD__}</Tag><h1>Build log</h1>
    <p className="lead">This preview focuses on the course, calculations and learning tools. New illustration and video production is paused.</p>
    <div className="between">
      <p className="caption" role="status">{v?.built?(fresh?'New build available':'Built')+' · '+new Date(v.built).toLocaleString()+' local time · '+v.version:!v&&!error?'Checking the latest edition…':''}</p>
      {fresh?<button className="primary" onClick={()=>location.reload()}>Open newer edition</button>:<button className="link" onClick={retry}>Check for updates</button>}
    </div>
    <div className="actions"><Action href="/lesson/06-03">Try Night shoot</Action><Link href="/today">See my desk</Link><Link href="#inventory">Course inventory</Link></div>
    {checkpoints.map(({title,changes},i)=><section key={title} className="stack head-rule">
      <Tag>{i?'Earlier':'Latest changes'}</Tag>
      <h2>{title}</h2>
      <div>{changes.map(([path,name,body])=><Link className="ruled-row" href={path} key={path}>
        <span className="stack-tight"><strong>{name}</strong><small>{body}</small></span>
        <ArrowUpRight size={18}/>
      </Link>)}</div>
    </section>)}
    <section className="stack head-rule" id="inventory">
      <h2>Course inventory</h2>
      {error?<button className="link" onClick={retry}>Retry inventory</button>:!v?<p>Checking this edition…</p>:<>
      <div>{labels.map(([k,text,n])=><div key={k} className="ruled-row"><span>{text}</span><b className="mono">{v.counts[k]} / {n}</b></div>)}</div>
      {!!v.counts.probes&&<p>After an error, the coach can choose from {v.counts.probes} short follow-up questions. Each includes a result from the relevant simulation.</p>}
      {!!v.counts.setups&&<p>The question bank covers {v.counts.setups} distinct setups. Changing a number alone still counts as the same setup.</p>}
      {!!v.counts.ambiguous&&<p>In {v.counts.ambiguous} fault investigations, two different changes can produce the same first pair of readings. Choose another measurement to separate them.</p>}
      <p>Of the {v.counts.models} experiments, {v.counts.illustrated} include technical drawings. The others use controls, readings and data tables. The short camera demonstration runs in the browser.</p>
      <p className="caption">{v.counts.instances?'The build checker ran '+v.counts.instances.toLocaleString()+' sample questions, validated the prerequisite graph and exercised each model. ':''}The counts show what’s included. No design certification or independent expert review is implied.</p>
      </>}
    </section>
    <Link href="/settings">Where progress is stored</Link>
  </div>
}
