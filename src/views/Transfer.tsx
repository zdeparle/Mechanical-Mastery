import {Link} from '../core/route'
import type {Evidence} from '../core/study'
import {familiarOnly,testOption} from '../core/transfer'

export function TransferOption({skill:e}:{skill:Evidence}){
  if(!familiarOnly(e))return null
  const option=testOption(e)
  return <div className="stack-tight inkline">
    <p>You’ve seen the available practice setups for this skill. New numbers can help with recall. Retention needs an unfamiliar application.</p>
    {option?<><p>There’s an unused setup in a separate {option.length}-question test. You can take it untimed.</p>
      <Link href={option.href}>{option.title}</Link></>:
      <p>All the current test setups have appeared too. We’ll keep your independent result and leave retention unconfirmed.</p>}
  </div>
}
