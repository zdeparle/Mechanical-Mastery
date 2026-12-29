import {Link} from '../../core/route'
import {useVault} from '../../core/vault'
import {termReviews} from './index'
import {history} from './record'

export function TermLaunch({term,compact=false}:{term:number,compact?:boolean}){
  const row=termReviews[term-1]
  const {recent}=history(useVault(),row)
  return <div className="stack-tight">
    <span className="mini">Term {term} design review</span>
    <strong><Link href={recent.returnTo}>{row.title}</Link></strong>
    {!compact&&<p>Use all {row.subjects.length} subjects together. Make a recommendation, then defend or revise it when the conditions change.</p>}
    {recent.at>=0&&<small>{recent.count} of 2 parts checked · Your most recent work opens first</small>}
  </div>
}
