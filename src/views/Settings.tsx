import {PreviousScores} from './PreviousScores'
import {AccountPanel} from '../account/Panel'
import {useAccount} from '../account/client'
import {useState,useRef} from 'react'
import {useVault,usePrefs,useSaved,defaults,vault} from '../core/vault'
import type {Prefs} from '../core/vault'
import {parseArchive} from '../core/records'
import type {Entry} from '../core/records'
import {Link} from '../core/route'
import {Modal,Tag} from '../ui/base'
import {Select} from '../ui/controls'

export function downloadArchive(){
  downloadFile(vault.export(),'mechanical-mastery')
}
function downloadFile(contents:unknown,name:string){
  const data=JSON.stringify(contents)
  const url=URL.createObjectURL(new Blob([data],{type:'application/json'}))
  const a=document.createElement('a')
  a.href=url;a.download=name+'-'+new Date().toISOString().slice(0,10)+'.json'
  document.body.append(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function DataPanel(){
  const db=useVault(),file=useRef<HTMLInputElement>(null)
  const {user}=useAccount()
  const account=user?.id===db.scope?user:null
  const destination=<strong className="break-word">{account?'@'+account.handle:'your guest workspace'}</strong>
  const [msg,say]=useState(''),[error,warn]=useState('')
  const [pending,confirm]=useState<Entry[]|null>(null)
  const [reset,ask]=useState(false)
  const load=async(f?:File)=>{
    if(!f)return
    warn('');say('')
    try{
      if(f.size>32e6)throw Error('Select an export smaller than 32 MB.')
      confirm(parseArchive(await f.text()))
    }catch(e){warn(e instanceof SyntaxError?'That file is not readable JSON. Your saved work is unchanged.':e instanceof Error?e.message:'The file couldn’t be read.')}
    finally{if(file.current)file.current.value=''}
  }
  const recover=()=>{
    const file=db.recovery()
    if(file.entries.length)downloadFile(file,'mechanical-mastery-local-recovery')
    const saved=file.entries.length
    say('Recovery file · '+saved+' '+(saved===1?'entry':'entries')+(file.omitted?' · '+file.omitted+' excluded because the data or profile could not be verified.':'.'))
  }
  const clear=async()=>{
    try{await db.clear();ask(false);say('Guest progress cleared on this device.')}
    catch{warn('We couldn’t clear the data. Close other tabs and try again.')}
  }
  return <section className="stack head-rule" id="data">
    <h2>Your data</h2>
    {db.setAside>0&&<section className="stack-tight inkline">
      <h3>Saved entries that couldn’t open · {db.setAside}</h3>
      <p>These entries may be damaged or from a different edition. They stay in this browser, separate from your progress, normal export and account sync.</p>
      <p>Save a private recovery file before clearing local data. It contains the original text where readable. Keep it for inspection or a later repair. This file can’t be imported as progress.</p>
      <button className="link" onClick={recover}>Download recovery file</button>
    </section>}
    <p>Exports and imports apply to {destination}. Save an export before clearing this browser or changing devices. It contains answers, notes and settings. Keep it private.</p>
    <div className="actions">
      <button className="secondary" onClick={downloadArchive}>Export my work</button>
      <button className="link" onClick={()=>file.current?.click()}>Import a copy</button>
      <input type="file" accept="application/json,.json" hidden aria-label="Progress export" ref={file} onChange={e=>load(e.currentTarget.files?.[0])}/>
    </div>
    {db.scope==='guest'&&<button className="link" onClick={()=>ask(true)}>Clear guest work on this device</button>}
    <p role="status">{msg}</p>{error&&<p role="alert">{error}</p>}
    {pending&&<Modal title="Merge this export?" close={()=>confirm(null)}><div className="stack">
      <p>Merge {pending.length} saved {pending.length===1?'record':'records'} into {destination}? {account?'Changes will sync to your other devices.':'Changes stay in this browser.'}</p>
      <p>Newer notes and settings replace older copies with the same ID. Separate attempts keep their IDs. Each submitted test counts once.</p>
      {pending.some(e=>e.value===null)&&<p>This export includes deletions. A newer deletion can remove an older entry here. <button className="link" onClick={downloadArchive}>Export current work first</button></p>}
      <div className="actions"><button className="primary" onClick={()=>{const n=db.merge(pending);say(n===0?'No records changed.':n===1?'1 record updated.':n+' records updated.');confirm(null)}}>Merge work</button><button className="link" onClick={()=>confirm(null)}>Cancel</button></div>
    </div></Modal>}
    {reset&&<Modal title="Clear guest work?" close={()=>ask(false)}><div className="stack">
      <p>This removes your guest notes, settings, test answers and progress from this browser. Keep a copy if you’ll need to undo it.</p>
      {db.setAside>0&&<p>This will also remove the entries set aside for recovery. <button className="link" onClick={recover}>Download recovery file</button></p>}
      <div className="actions"><button className="primary" onClick={downloadArchive}>Export first</button><button className="link" onClick={clear}>Clear guest data</button><button className="link" onClick={()=>ask(false)}>Cancel</button></div>
    </div></Modal>}
  </section>
}
const toggles=[['captions','Show captions'],['continuous','Continue through video questions'],['read','Use larger reading text'],['celebrate','Allow a little motion after success'],['reminders','Show review reminders on Today'],['streaks','Show consecutive practice days']] as const
export function Settings(){
  const [p,update]=usePrefs()
  const [sound,setSound]=useSaved('film-sound',{muted:false,volume:1})
  return <div className="page flow">
    <Tag>Preferences</Tag><h1>Settings & data</h1>
    <div className="split">
      <section className="flow">
        <div className="head-rule stack"><h2>Workspace</h2>
          <h3 className="minor">Appearance</h3><div><Select label="Appearance" options={[[ 'paper','Paper'],['dark','Dark'],['system','Device']]} value={p.theme} set={theme=>update({theme})}/></div>
          <h3 className="minor">Motion</h3><div><Select label="Motion" options={[[ 'system','Device'],['reduced','Reduced']]} value={p.motion} set={motion=>update({motion})}/></div>
          <h3 className="minor">Graphics</h3><div><Select label="Graphics" options={[[ 'auto','Full'],['light','Light'],['diagram','Diagram']]} value={p.detail} set={detail=>update({detail})}/></div>
          <h3 className="minor">Controls on wide screens</h3><div><Select label="Side for controls" options={[[ 'left','Left'],['right','Right']]} value={p.hand} set={hand=>update({hand})}/></div>
          <div><label className="ruled-row">Mute film narration<input type="checkbox" checked={sound.muted} onChange={e=>setSound({...sound,muted:e.target.checked})}/></label>{toggles.map(([k,text])=><label key={k} className="ruled-row">{text}<input type="checkbox" checked={p[k]} onChange={e=>update({[k]:e.target.checked})}/></label>)}</div>
          <button className="link" onClick={()=>{update(defaults);setSound({muted:false,volume:1})}}>Restore default preferences</button>
        </div>
      </section>
      <div className="flow">
        <AccountPanel/>
        <DataPanel/>
        <PreviousScores/>
        <Link href="/status">Check this edition</Link>
      </div>
    </div>
  </div>
}
