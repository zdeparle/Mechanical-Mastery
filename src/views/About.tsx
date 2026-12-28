import {useState} from 'react'
import {useRoute,Link} from '../core/route'
import {Action,Tag} from '../ui/base'
import {skillFor,skills} from '../course/catalog'
export function About(){
  const {query}=useRoute()
  const initial=query.get('lesson')??''
  const [lesson,select]=useState(skillFor(initial)?initial:'')
  const [description,write]=useState('')
  const report='https://github.com/zdeparle/Mechanical-Mastery/issues/new?title='+encodeURIComponent('Course feedback '+lesson)+'&body='+encodeURIComponent('Edition '+__BUILD__+'\n'+(lesson?'Lesson '+lesson+'\n':'')+description)
  return <article className="page narrow flow">
    <Tag>Mechanical Mastery</Tag><h1>How the workshop works</h1>
    <p className="lead">Make a prediction. Test it on a machine. Decide which parts of the result would survive a change in the design.</p>
    <section className="stack head-rule"><h2>Evidence for learning</h2>
      <p>Guided examples are a place to practice. You can use every hint without losing progress. We look for correct, unassisted first attempts on two different kinds of problem, including an application, before calling a skill independent.</p>
      <p>To check what lasted, we ask for an unfamiliar application in a later session, at least seven days later. A mistake prompts a short repair and a follow-up. It never erases earlier work.</p>
      <p>These are self-checks for learning. They do not confer a qualification. Lab readings are simulations under stated assumptions. For real equipment, use verified material data, applicable standards, tests and appropriate engineering review.</p>
      <Link href="/progress">See my evidence</Link>
    </section>
    <section className="stack head-rule" id="privacy"><h2>Privacy</h2>
      <p>Guest work lives in this browser, including notes, settings, saved machine states and the questions and answers you tried. Clearing site data or closing a private session can erase it. The preview and public site have separate browser storage.</p>
      <p>With an account, this browser caches work for use offline and syncs it to private storage when connected. Your username, protected password and recovery key verifiers, session records and study work are stored for access on other devices. There’s no email requirement. Keep credentials and the recovery key private.</p>
      <p>Account sessions last up to 30 days. Use Sign out &amp; clear on a shared device. Delete an account through Settings to remove its cloud records and this device’s account copy. Remove downloads and offline copies on other devices separately. A guest copy is independent.</p>
      <p>The site calculates your progress here. It uses no advertising trackers and sends no answers to a tutor service. The hosting provider processes ordinary network requests and may keep technical logs. External references open on their own sites.</p>
      <p>Exports are readable files. Keep them private and remove copies from shared devices.</p>
      <Link href="/settings#data">Export, import or clear work</Link>
    </section>
    <section className="stack head-rule" id="correction">
      <h2>Report a problem</h2>
      <p>A unit, sign or missing assumption can change the answer. Tell us where you saw it and what you expected. The link opens a draft on GitHub for your review. Posted issues are public. Leave names, notes and personal data out.</p>
      <label className="field">Lesson<select value={lesson} onChange={e=>select(e.target.value)}><option value="">General feedback</option>{skills.map(s=><option key={s.id} value={s.id}>{s.id} · {s.title}</option>)}</select></label>
      <label className="field">What should we check?<textarea rows={4} maxLength={700} value={description} onChange={e=>write(e.target.value)}/></label>
      <div className="actions"><a className="secondary" rel="noopener noreferrer" target="_blank" href={report}>Review draft on GitHub</a></div>
    </section>
  </article>
}
