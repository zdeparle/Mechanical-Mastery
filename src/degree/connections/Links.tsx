import {ArrowRight} from 'lucide-react'
import {Link} from '../../core/route'
import {useVault} from '../../core/vault'
import {findCourse} from '../catalog'
import {pairedProblems} from './pairs'
import {casePath,connectionProgress} from './record'

export function Connections({id,week}:{id:string,week?:string}){
  const db=useVault()
  const rows=pairedProblems.filter(r=>r.from===id&&(!week||r.before===week)||r.to===id&&(!week||r.after===week))
  if(!rows.length)return null
  return <section className="head-rule stack" id="connections">
    <h2>Across courses</h2>
    {!week&&<p>Study one machine in two subjects. Try the earlier problem first, then decide what has to change in the model.</p>}
    <div>{rows.map(r=>{
      const ahead=r.from===id
      const progress=connectionProgress(db,r)
      return <Link key={r.edition} href={casePath(r)} className="ruled-row">
        <span className="stack-tight">
          <small>{!week&&'Week '+(ahead?r.before:r.after)+' · '}{ahead?'Apply in ':'Review from '}{findCourse(ahead?r.to:r.from)!.title}</small>
          <strong>{r.title}</strong>
          {progress.at>=0&&<small>{progress.checked} of 2 checked{progress.editing?' · Unchecked edit':''}</small>}
        </span>
        <ArrowRight size={18} aria-hidden/>
      </Link>
    })}</div>
  </section>
}

export function ReviewLinks({course,week}:{course:string,week:string}){
  const rows=pairedProblems.filter(r=>r.to===course&&r.after===week)
  if(!rows.length)return null
  return <div className="stack-tight">{rows.map(r=><Link key={r.edition} href={casePath(r)}>
    Review {findCourse(r.from)!.title} · {r.title}
  </Link>)}</div>
}
