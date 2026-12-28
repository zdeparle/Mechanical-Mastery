import {offline} from './core/offline'
import {accounts} from './account/client'
import {createRoot} from 'react-dom/client'
import {App} from './App'
import {vault} from './core/vault'
import './ui/book.css'
async function open(){
  try{await vault.initialize()}catch{vault.problem='Your saved desk could not open. Reload before changing your work, or export anything you can see.'}
  accounts.initialize()
  createRoot(document.getElementById('root')!).render(<App/>)
  if(document.readyState==='complete')void offline()
  else window.addEventListener('load',()=>void offline(),{once:true})
}
void open()
