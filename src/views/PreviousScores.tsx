import {useMemo} from 'react'
import {previousGuest} from '../core/previous'
import {usePrefs,useVault} from '../core/vault'
import {Link} from '../core/route'
import {Fold} from '../ui/base'

export function PreviousScores(){
  const db=useVault()
  const [prefs,update]=usePrefs()
  const older=useMemo(()=>db.scope==='guest'?previousGuest(key=>localStorage.getItem(key)):undefined,[db.scope])
  if(!older||(!older.scores.length&&!older.theme))return null
  const {theme,scores}=older
  return <Fold title="Earlier workshop on this browser">
    <p>These settings and scores came from the original site. Anyone who used this browser could have saved them. They stay on this device.</p>
    {scores.length>0&&<>
      <p>The earlier quiz kept only the highest rounded score for each subject. It saved no questions or attempts, so these scores carry no skill credit.</p>
      <table>
        <caption>Previous best scores</caption>
        <thead><tr><th scope="col">Related lessons</th><th scope="col">Score</th></tr></thead>
        <tbody>{scores.map(row=><tr key={row.topic}>
          <th scope="row"><Link href={row.href}>{row.topic}</Link></th><td>{row.score} / 10</td>
        </tr>)}</tbody>
      </table>
    </>}
    {theme&&<div className="stack-tight">
      <p>Your previous theme was {theme==='paper'?'light':'dark'}.</p>
      {theme!==prefs.theme?<button className="link" onClick={()=>update({theme})}>Use this theme for guest work</button>:
        <small role="status">Your guest theme matches.</small>}
    </div>}
    <small>Clearing the new guest workspace leaves the original site’s records in place.</small>
  </Fold>
}
