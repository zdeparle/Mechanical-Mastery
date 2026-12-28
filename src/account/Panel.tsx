import {useEffect,useState} from 'react'
import type {FormEvent} from 'react'
import {ArrowRight,Check,RefreshCw} from 'lucide-react'
import {Link} from '../core/route'
import {useVault} from '../core/vault'
import {Action,Fold,Modal,Tag} from '../ui/base'
import {Select} from '../ui/controls'
import {accounts,useAccount} from './client'
import type {StartAction} from './client'
import {codeHelp,normalize,validCode,nameHelp,passHelp,nameRule} from './protocol'
import './panel.css'

const headings={login:'Sign in',register:'Create account',recover:'Recover account'}
function SignIn(){
  const db=useVault()
  const [mode,setMode]=useState<StartAction>('login')
  const [handle,change]=useState(''),[password,pass]=useState(''),[recovery,rescue]=useState('')
  const [merge,choose]=useState(false),[visible,show]=useState(false)
  const [busy,wait]=useState(false),[error,warn]=useState('')
  const guest=db.scope==='guest'&&db.export().entries.some(e=>e.value!==null)
  const sw=(action:StartAction)=>{setMode(action);pass('');rescue('');warn('');show(false);choose(false)}
  const submit=async(e:FormEvent)=>{
    e.preventDefault()
    if(busy)return
    if(!nameRule.test(normalize(handle)))return warn(nameHelp)
    if(password.length<12||password.length>128||!password.trim())return warn(passHelp)
    if(mode==='recover'&&!validCode(recovery))return warn(codeHelp)
    wait(true);warn('')
    try{await accounts.enter(mode,{handle,password,...(mode==='recover'?{recovery}:{})},merge)}
    catch(e){warn(e instanceof Error?e.message:'The request could not be completed.')}
    finally{wait(false)}
  }
  return <div className="stack">
    <Select label="Account action" value={mode} set={sw} options={[[ 'login','Sign in'],['register','Create'],['recover','Recover']]}/>
    {mode==='register'&&<p>Choose a username you can remember. No email is needed. Keep the recovery key you’ll receive in a safe place.</p>}
    {mode==='recover'&&<p>Enter your username and the recovery key you saved. This will sign out other devices, replace the password and give you a new key.</p>}
    <form className="stack" onSubmit={submit} aria-label={headings[mode]}>
      <label className="field">Username<input name="username" aria-label="Username" aria-describedby={mode==='register'?'name-hint':undefined} autoComplete="username" autoCapitalize="none" spellCheck={false} required minLength={3} maxLength={32} value={handle} onChange={e=>change(e.target.value)}/>
        {mode==='register'&&<small id="name-hint">{nameHelp}</small>}</label>
      {mode==='recover'&&<label className="field">Recovery key<input required name="recovery" type={visible?'text':'password'} autoComplete="off" maxLength={85} value={recovery} onChange={e=>rescue(e.target.value)}/></label>}
      <label className="field">{mode==='recover'?'New password':'Password'}
        <input name="password" aria-label={mode==='recover'?'New password':'Password'} aria-describedby={mode!=='login'?'pass-hint':undefined} required type={visible?'text':'password'} autoComplete={mode==='login'?'current-password':'new-password'} value={password} minLength={12} maxLength={128} onChange={e=>pass(e.target.value)}/>
        {mode!=='login'&&<small id="pass-hint">{passHelp}</small>}
      </label>
      <label className="row"><input type="checkbox" checked={visible} onChange={e=>show(e.target.checked)}/>Show password{mode==='recover'?' and key':''}</label>
      {guest&&<fieldset className="stack-tight sheet">
        <legend className="sr">Guest progress</legend>
        <h3 className="minor">Guest progress</h3>
        <label className="row"><input type="radio" name="merge" checked={!merge} onChange={()=>choose(false)}/>Keep this guest workspace separate</label>
        <label className="row"><input type="radio" name="merge" checked={merge} onChange={()=>choose(true)}/>Copy guest work into my account</label>
        {merge&&<small>Copies notes, test history, settings and saved experiments. The guest copy stays here. More recent edits win for shared notes. A submitted test counts once.</small>}
      </fieldset>}
      {mode==='register'&&<small>Work in an account syncs to private storage when online. <Link href="/about#privacy">How data is handled</Link></small>}
      <div className="actions"><button className="primary" type="submit" disabled={busy}>{busy?'Connecting…':headings[mode]} <ArrowRight size={17}/></button></div>
      {error&&<p role="alert">{error}</p>}
    </form>
  </div>
}
function KeyNotice({code}:{code:string}){
  const [copied,show]=useState(false)
  const [message,say]=useState('')
  const done=()=>accounts.dismissRecovery()
  const copy=async()=>{
    try{await navigator.clipboard.writeText(code);show(true)}catch{say('Select the key and copy it manually.')}
  }
  return <Modal title="Save your recovery key" close={done}>
    <div className="stack"><p>This is the only time we’ll show it. Keep it with your username in a password manager. Anyone with both can reset your password.</p>
      <code className="recovery-code sheet">{code}</code>
      <p>If you lose both your password and this key, we can’t recover the account. You can replace the key while signed in with your password.</p>
      {message&&<p role="status">{message}</p>}
      <div className="actions"><button className="secondary" onClick={copy}>{copied?<><Check size={15}/>Copied</>:'Copy recovery key'}</button><button className="primary" onClick={done}>I’ve saved it</button></div>
    </div>
  </Modal>
}
function SignedIn(){
  const state=useAccount()
  const {user,issue,syncing,last,connected}=state
  const db=useVault()
  const [action,select]=useState<'delete'|'rotate'|'logout'|''>('')
  const [pw,password]=useState(''),[busy,wait]=useState(false),[error,warn]=useState('')
  const [forget,confirm]=useState(false)
  const close=()=>{if(busy)return;select('');password('');warn('');confirm(false)}
  if(!user)return null
  const pending=db.dirty
  const perform=async(keep=false)=>{
    if(busy)return
    wait(true);warn('')
    try{
      if(action==='delete')await accounts.remove(pw)
      if(action==='rotate')await accounts.rotate(pw)
      if(action==='logout')await accounts.leave(keep)
      select('');password('');confirm(false)
    }catch(e){warn(e instanceof Error?e.message:'Couldn’t complete this request.')}
    finally{wait(false)}
  }
  return <div className="stack">
    <h3 className="break-word">@{user.handle}</h3>
    <div className="stack-tight">
      <div className="between"><p role="status">{syncing?'Syncing…':pending?pending+' local '+(pending===1?'change':'changes'):last?'Up to date':'Ready to sync'}</p>
        <button className="secondary" disabled={syncing||!connected} onClick={()=>accounts.sync()}><RefreshCw size={17}/>Sync now</button>
      </div>
      {last>0&&<small>Last sync {new Date(last).toLocaleString()}</small>}
    </div>
    <p>Edits save here first. When online, the workshop sends changes in batches. Sync before switching devices, then sync on the other device to pick up where you left off.</p>
    <div className="actions"><button className="link" onClick={()=>select('logout')}>Sign out</button><button className="link" onClick={()=>select('rotate')}>Replace recovery key</button></div>
    <Fold title="Remove this account"><p>Download a private copy of your work first if you want to keep it.</p>
      <button className="link oxide" onClick={()=>select('delete')}>Delete account</button>
    </Fold>
    {action&&<Modal title={action==='delete'?'Delete this account?':action==='rotate'?'Replace your key?':'Sign out?'} close={close}>
      <form className="stack" onSubmit={e=>{e.preventDefault();void perform()}}>
        {action==='delete'?<>
          <p>This permanently removes @{user.handle} and its synced work, including exam results and notes. This device’s copy will be cleared. Your separate guest workspace stays here. Exported files and offline copies on other devices must be removed there.</p>
          <label className="row"><input type="checkbox" required checked={forget} onChange={e=>confirm(e.target.checked)}/>I understand this can’t be undone.</label>
        </>:action==='rotate'?<p>Your current recovery key will stop working. Other sessions will end. Save the new key before closing this tab.</p>:<>
          <p>Signing out clears account data from this browser and reopens the guest workspace. {pending?'We’ll sync your last changes first.':''}</p>
          {(!connected||pending>0||issue)&&<p>If you can’t sync now, you can leave a local copy and switch to guest mode. Sign back in on this browser to recover unsent changes. Avoid this option on a shared computer.</p>}
        </>}
        {action!=='logout'&&<label className="field">Current password<input name="password" type="password" autoComplete="current-password" required maxLength={128} value={pw} onChange={e=>password(e.target.value)}/></label>}
        {error&&<p role="alert">{error}</p>}
        <div className="actions"><button className="primary" type="submit" disabled={busy||action==='delete'&&!forget||!connected}>{busy?'Working…':action==='delete'?'Permanently delete':action==='rotate'?'Issue new key':'Sign out & clear'}</button>
          {action==='logout'&&(!connected||pending>0||issue)&&<button className="link" disabled={busy} type="button" onClick={()=>perform(true)}>Keep a local copy & leave</button>}
          <button className="link" disabled={busy} type="button" onClick={close}>Cancel</button></div>
      </form>
    </Modal>}
  </div>
}
export function AccountPanel(){
  const state=useAccount()
  const [open,show]=useState(location.pathname==='/account')
  const {user,mode,status,issue,recovery}=state
  useEffect(()=>{void accounts.discover()},[])
  return <section className="stack head-rule identity" id="account">
    <h2>{user?'Your account':'Guest workspace'}</h2>
    {mode==='local'&&<div className="inkline"><strong>Local development</strong><p>This server uses a local test database. Accounts here are separate from Vercel.</p></div>}
    {mode==='private'&&location.host.includes('-git-')&&<p className="caption">Preview workspace · The public site keeps a separate account database.</p>}
    {!user&&<p>Guest work stays in this browser. You can start a lesson immediately or bring in progress from an export.</p>}
    {status&&<p role="status">{status}</p>}
    {issue&&<p role="alert">{issue}</p>}
    {mode==='loading'?<p role="status">Checking account availability…</p>:mode==='unavailable'?<>
      <p>This workspace is using guest storage. Account sync is unavailable here.</p>
      <button className="link" onClick={()=>accounts.discover(true)}>Check again</button>
    </>:user?<SignedIn/>:open?<SignIn/>:<button className="secondary" onClick={()=>show(true)}>Sign in or create an account</button>}
    {recovery&&<KeyNotice code={recovery}/>}
    <Link href="/about#privacy">Privacy and learning evidence</Link>
  </section>
}
export function Account(){return <div className="page narrow flow"><Tag>Mechanical Mastery</Tag><h1>Workshop access</h1><AccountPanel/><Link href="/settings#data">Export and data controls</Link></div>}
