import {keepReading} from './core/readingStart'
import {offline} from './core/offline'
import {observeDeadlines} from './core/deadlines'
import {accounts} from './account/client'
import {createRoot} from 'react-dom/client'
import {App} from './App'
import {vault} from './core/vault'
import './ui/book.css'
async function open(){
  try{await vault.initialize()}catch{vault.problem='Your saved desk could not open. Reload before changing your work, or export anything you can see.'}
  accounts.initialize()
  const stopDeadlines=observeDeadlines()
  if(import.meta.hot)import.meta.hot.dispose(stopDeadlines)
  keepReading()
  createRoot(document.getElementById('root')!).render(<App/>)
  if(document.readyState==='complete')void offline()
  else window.addEventListener('load',()=>void offline(),{once:true})
}
void open()
