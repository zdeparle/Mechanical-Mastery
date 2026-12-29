import {clearLocalFiles} from './core/localFiles'
import {previousLink} from './core/previous'
import {keepCourseLink} from './core/courseLink'
import {keepReading} from './core/readingStart'
import {offline} from './core/offline'
import {observeDeadlines} from './core/deadlines'
import {accounts} from './account/client'
import {createRoot} from 'react-dom/client'
import {App} from './App'
import {vault} from './core/vault'
import './ui/book.css'
import './degree/figures/figures.css'
function restoreBookmark(){
  const to=previousLink(location.pathname,location.hash)
  if(to)history.replaceState(history.state,'',to)
}
async function open(){
  restoreBookmark()
  window.addEventListener('hashchange',restoreBookmark)
  if(import.meta.hot)import.meta.hot.dispose(()=>window.removeEventListener('hashchange',restoreBookmark))
  try{await vault.initialize()}catch{vault.problem='Your saved desk could not open. Reload before changing your work, or export anything you can see.'}
  window.addEventListener('pagehide',clearLocalFiles)
  if(import.meta.hot)import.meta.hot.dispose(()=>window.removeEventListener('pagehide',clearLocalFiles))
  accounts.initialize()
  const stopDeadlines=observeDeadlines()
  if(import.meta.hot)import.meta.hot.dispose(stopDeadlines)
  keepReading()
  const root=document.getElementById('root')!
  keepCourseLink(root)
  createRoot(root).render(<App/>)
  if(document.readyState==='complete')void offline()
  else window.addEventListener('load',()=>void offline(),{once:true})
}
void open()
