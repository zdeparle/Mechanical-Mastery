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
  ['readings','Scene-by-scene readers',48],['projects','Design projects',3],['films','Published narrated films',48]
] as const
async function inventory():Promise<Inventory>{
  if(import.meta.env.DEV){
    const lessons=await Promise.all(skills.map(s=>getLesson(s.id)))
    const manifest=await fetch('/films/manifest.json').then(r=>r.json())
    const readers=import.meta.glob('/public/films/*.read.json')
    return {version:'local',built:'',counts:{chapters:chapters.length,lessons:lessons.filter(l=>l.guide).length,models:lessons.length,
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
  return <div className="page narrow flow">
    <Tag>Working edition / {__BUILD__}</Tag><h1>Build log</h1>
    <p className="lead">This preview is focused on the course, calculations and learning tools. New illustration and video production is paused.</p>
    {v?.built&&<p className="caption">Built {new Date(v.built).toLocaleString()} local time · {v.version}</p>}
    {v&&v.version!==__BUILD__&&<button className="primary" onClick={()=>location.reload()}>Reload the newer edition</button>}
    <div className="actions"><Action href="/lesson/06-03">Try Night shoot</Action><Link href="/today">See my desk</Link><Link href="/practice">Practice</Link></div>
    <section className="stack head-rule">
      <h2>In this build</h2>
      {error?<button className="link" onClick={retry}>Retry inventory</button>:!v?<p>Checking this edition…</p>:<>
      <div>{labels.map(([k,text,n])=><div key={k} className="ruled-row"><span>{text}</span><b className="mono">{v.counts[k]} / {n}</b></div>)}</div>
      <p>Of the {v.counts.models} experiments, {v.counts.illustrated} include technical drawings. The others use controls, readings and data tables. The short camera demonstration runs in the browser.</p>
      <p className="caption">{v.counts.instances?'During the build, the checker ran '+v.counts.instances.toLocaleString()+' sample questions, validated the prerequisite graph and exercised each model. ':''}Inventory counts describe what’s included. They do not certify a design or indicate an external expert review.</p>
      </>}
    </section>
    <section className="stack head-rule"><h2>Explore this edition</h2>
      <p>Run a conveyor with an encoder that reports the wrong units. Solve the overhanging truss. Flag a question on a chapter test, leave, and pick it up again.</p>
      <div className="actions"><Link href="/lesson/01-01">Parcel line</Link><Link href="/lab/04-02">Stage truss</Link><Link href="/test/06">Beams test</Link></div>
      <Link href="/settings">Where progress is stored</Link>
    </section>
  </div>
}
