import {useEffect,useRef,useState} from 'react'
import type {FormEvent} from 'react'
import {ArrowRight,Check,RefreshCw} from 'lucide-react'
import {Link} from '../core/route'
import {useVault} from '../core/vault'
import {Fold,Modal,Tag} from '../ui/base'
import {Select} from '../ui/controls'
import {accounts,useAccount} from './client'
import type {StartAction} from './client'
import {codeHelp,normalize,validCode,nameHelp,passHelp,nameRule} from './protocol'
import './panel.css'

const headings={login:'Sign in',register:'Create account',recover:'Recover account'}
function focusAccount(){
  // A change of workspace removes the previous form and its submit button.
  requestAnimationFrame(()=>{
    if(document.activeElement===document.body)document.getElementById('account-heading')?.focus()
  })
}
function SignIn(){
  const db=useVault()
  const {connected}=useAccount()
  const [mode,setMode]=useState<StartAction>('login')
  const [handle,change]=useState(''),[password,pass]=useState(''),[recovery,rescue]=useState('')
  const [merge,choose]=useState(false),[visible,show]=useState(false)
  const [busy,wait]=useState(false),[error,warn]=useState('')
  const guest=db.scope==='guest'&&db.export().entries.some(e=>e.value!==null)
  const sw=(action:StartAction)=>{if(busy||mode===action)return;setMode(action);pass('');rescue('');warn('');show(false);choose(false)}
  const submit=async(e:FormEvent)=>{
    e.preventDefault()
    if(busy||!connected)return
    if(!nameRule.test(normalize(handle)))return warn(nameHelp)
    if(password.length<12||password.length>128||!password.trim())return warn(passHelp)
    if(mode==='recover'&&!validCode(recovery))return warn(codeHelp)
    wait(true);warn('')
    try{await accounts.enter(mode,{handle,password,...(mode==='recover'?{recovery}:{})},merge);focusAccount()}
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
      {mode==='recover'&&<label className="field">Recovery key
        <input required name="recovery" aria-label="Recovery key" aria-describedby="key-hint" type={visible?'text':'password'} autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={85} value={recovery} onChange={e=>rescue(e.target.value)}/>
        <small id="key-hint">Eight groups of five characters. You can leave out the hyphens.</small>
      </label>}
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
        {merge&&<small>Copies notes, test history, settings and saved experiments. Anyone using this browser can still open the guest copy. For shared notes, the newer edit wins. Each submitted test counts once.</small>}
      </fieldset>}
      {db.needsStorage&&<label className="row"><input type="checkbox" required/>I understand that opening an account can discard guest edits saved only in this tab.</label>}
      {mode==='register'&&<small>Work in an account syncs to private storage when online. <Link href="/about#privacy">How data is handled</Link></small>}
      <div className="actions"><button className="primary" type="submit" disabled={busy||!connected}>{busy?'Connecting…':headings[mode]} <ArrowRight size={17}/></button></div>
      {error&&<p role="alert">{error}</p>}
    </form>
  </div>
}
function KeyNotice({code,handle}:{code:string,handle:string}){
  const [copied,show]=useState(false)
  const [closing,confirm]=useState(false)
  const [message,say]=useState('')
  const key=useRef<HTMLElement>(null)
  const primary=useRef<HTMLButtonElement>(null)
  useEffect(()=>{primary.current?.focus({preventScroll:true})},[closing])
  const done=()=>{accounts.dismissRecovery();focusAccount()}
  const close=()=>copied||closing?done():confirm(true)
  const copy=async()=>{
    try{await navigator.clipboard.writeText(code);show(true);say('')}
    catch{key.current?.focus();say('Copy the selected key with your keyboard or device menu.')}
  }
  return <Modal title={closing?'Close without saving?':'Save your recovery key'} close={close}>
    {closing?<div className="stack">
      <p>You won’t see this key again. To get a replacement, sign in with your password and choose <strong>Replace recovery key</strong>.</p>
      <div className="actions"><button ref={primary} className="primary" onClick={()=>confirm(false)}>Show key again</button><button className="link" onClick={done}>Close without saving</button></div>
    </div>:<div className="stack">
      <p>Save this key with <strong className="break-word">@{handle}</strong> in your password manager. We’ll only show it once.</p>
      <code ref={key} tabIndex={0} onFocus={e=>window.getSelection()?.selectAllChildren(e.currentTarget)} className="recovery-code sheet">{code}</code>
      <p>Anyone with the username and key can reset your password. If you lose the password and key, we can’t restore your account.</p>
      {message&&<p role="status">{message}</p>}
      <div className="actions"><button ref={primary} data-initial-focus className="secondary" onClick={copy}>{copied?<><Check size={15}/>Copied</>:'Copy recovery key'}</button><button className="primary" onClick={done}>I’ve saved it</button></div>
    </div>}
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
  const canKeep=!connected||pending>0||!!issue||!!error||db.needsStorage
  const syncState=syncing?'Syncing…':db.needsStorage?'Check browser storage':pending?pending+' local '+(pending===1?'change':'changes'):
    !connected?'Offline':issue?'Sync incomplete':last?'Up to date':'Ready to sync'
  const perform=async(keep=false)=>{
    if(busy)return
    wait(true);warn('')
    try{
      if(action==='delete')await accounts.remove(pw)
      if(action==='rotate')await accounts.rotate(pw)
      if(action==='logout')await accounts.leave(keep,forget)
      select('');password('');confirm(false)
      focusAccount()
    }catch(e){warn(e instanceof Error?e.message:'Couldn’t complete this request.')}
    finally{wait(false)}
  }
  return <div className="stack">
    <h3 className="break-word">@{user.handle}</h3>
    <div className="stack-tight">
      <div className="between"><p role="status">{syncState}</p>
        <button className="secondary" disabled={syncing} onClick={()=>accounts.sync()}><RefreshCw size={17}/>Sync now</button>
      </div>
      {last>0&&<small>Last sync {new Date(last).toLocaleString()}</small>}
    </div>
    <p>{db.needsStorage?'Some changes could not be saved in this browser. Export your work before closing this tab.':
      connected?'Edits save here first. Before switching devices, choose Sync now here and wait for the update. Then sync on the other device to pick up where you left off.':
      'Your work stays in this browser while you’re offline. If you’ve reconnected, choose Sync now to check your account and send any waiting changes.'}</p>
    <div className="actions"><button className="link" onClick={()=>select('logout')}>Sign out</button><button className="link" disabled={!connected} onClick={()=>select('rotate')}>Replace recovery key</button></div>
    <Fold title="Remove this account"><p><Link href="/settings#data">Export your work</Link> first if you want to keep a copy.</p>
      <button className="link oxide" disabled={!connected} onClick={()=>select('delete')}>Delete account</button>
    </Fold>
    {action&&<Modal title={action==='delete'?'Delete this account?':action==='rotate'?'Replace your key?':'Sign out?'} close={close}>
      <form className="stack" onSubmit={e=>{e.preventDefault();void perform()}}>
        {action==='delete'?<>
          <p>This permanently removes @{user.handle} and its synced work, including exam results and notes. This device’s copy will be cleared. Your separate guest workspace stays here. Exported files and offline copies on other devices must be removed there.</p>
          <label className="row"><input type="checkbox" required checked={forget} onChange={e=>confirm(e.target.checked)}/>I understand this can’t be undone.</label>
        </>:action==='rotate'?<p>Your current recovery key will stop working. Other sessions will end. Save the new key before closing this tab.</p>:<>
          <p>{connected?'Sign out & clear syncs pending edits, removes your account copy from this browser and reopens the guest workspace.':'Reconnect to sync your edits and clear this browser’s account copy.'}</p>
          {db.needsStorage?<>
            <p>Some edits are in this tab only. <Link href="/settings#data" onClick={close}>Export your work</Link> before leaving. Previously saved account data may stay on this device.</p>
            <label className="row"><input type="checkbox" checked={forget} onChange={e=>confirm(e.target.checked)}/>I understand that leaving without syncing may discard unsaved edits.</label>
          </>:canKeep&&<p>On a device you trust, you can keep a local copy and switch to guest mode. Sign back in here to sync unsent changes. Avoid this option on a shared computer.</p>}
        </>}
        {action!=='rotate'&&db.setAside>0&&<p>A local copy includes entries set aside for recovery. <Link href="/settings#data" onClick={close}>Download the recovery file</Link> before clearing this browser.</p>}
        {action!=='logout'&&<label className="field">Current password<input name="password" type="password" autoComplete="current-password" required maxLength={128} value={pw} onChange={e=>password(e.target.value)}/></label>}
        {error&&<p role="alert">{error}</p>}
        <div className="actions"><button className="primary" type="submit" disabled={busy||action==='delete'&&!forget||!connected}>{busy?'Working…':action==='delete'?'Permanently delete':action==='rotate'?'Issue new key':'Sign out & clear'}</button>
          {action==='logout'&&canKeep&&<button className="link" disabled={busy||db.needsStorage&&!forget} type="button" onClick={()=>perform(true)}>{db.needsStorage?'Leave without syncing':'Keep a local copy & leave'}</button>}
          <button className="link" disabled={busy} type="button" onClick={close}>Cancel</button></div>
      </form>
    </Modal>}
  </div>
}
export function AccountPanel(){
  const state=useAccount()
  const db=useVault()
  const [open,show]=useState(location.pathname==='/account')
  const {user,mode,status,issue,recovery}=state
  useEffect(()=>{void accounts.discover()},[])
  return <section className="stack head-rule identity" id="account">
    <h2 id="account-heading" tabIndex={-1}>{user?'Your account':'Guest workspace'}</h2>
    {mode==='local'&&<div className="inkline"><strong>Local development</strong><p>This server uses a local test database. Accounts here are separate from Vercel.</p></div>}
    {mode==='private'&&location.host.includes('-git-')&&<p className="caption">Preview workspace · The public site keeps a separate account database.</p>}
    {!user&&<p>{db.needsStorage?'Some guest edits are in this tab only. Export your work before opening an account or closing this tab.':
      'Guest work stays in this browser. You can start a lesson immediately or bring in progress from an export.'}</p>}
    {status&&<p role="status">{status}</p>}
    {!state.connected&&!user&&<p role="status">Your browser reports that you’re offline. If you’ve reconnected, check again to create or reopen an account.</p>}
    {issue&&state.connected&&<p role="alert">{issue}</p>}
    {mode==='unavailable'&&state.connected&&<p>This workspace is using guest storage. Account sync is unavailable here.</p>}
    {!user&&(mode==='unavailable'||!state.connected)&&<button className="link" disabled={state.syncing} onClick={()=>accounts.discover(true)}>Check again</button>}
    {mode==='loading'?<p role="status">Checking account availability…</p>:mode==='unavailable'?null:
      user?<SignedIn/>:open?<SignIn/>:<button className="secondary" onClick={()=>show(true)}>Sign in or create an account</button>}
    {user&&recovery&&<KeyNotice code={recovery} handle={user.handle}/>}
    <Link href="/about#privacy">Privacy and learning evidence</Link>
  </section>
}
export function Account(){return <div className="page narrow flow"><Tag>Mechanical Mastery</Tag><h1>Workshop access</h1><AccountPanel/><Link href="/settings#data">Export and data controls</Link></div>}
