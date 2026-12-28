import {createRoot} from 'react-dom/client'
import {App} from './App'
import {vault} from './core/vault'
import './ui/book.css'
async function open(){
  try{await vault.initialize()}catch{vault.problem='Your saved desk could not open. Reload before changing your work, or export anything you can see.'}
  createRoot(document.getElementById('root')!).render(<App/>)
}
void open()
