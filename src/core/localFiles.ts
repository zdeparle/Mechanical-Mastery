// Session-only PDF handles. Do not expose filenames or put a binary or a
// browser object URL into the journal, history, account or offline shell.
const links=new Map<string,string>()
const listeners=new Set<()=>void>()
const pending=new Map<string,symbol>()
function notify(){listeners.forEach(fn=>fn())}
export function observeFiles(fn:()=>void){
  listeners.add(fn)
  return ()=>{listeners.delete(fn)}
}
export function currentPDF(key:string){return links.get(key)}
export function forgetPDF(key:string){
  pending.delete(key)
  const prior=links.get(key)
  if(prior){
    URL.revokeObjectURL(prior)
    links.delete(key)
    notify()
  }
}
export function clearLocalFiles(){
  pending.clear()
  if(!links.size)return
  for(const link of links.values())URL.revokeObjectURL(link)
  links.clear()
  notify()
}
export async function selectPDF(key:string,file:Blob){
  const token=Symbol()
  pending.set(key,token)
  try{
    const header=await file.slice(0,5).text()
    // A profile switch, a second selection or a reset may have occurred
    // while the operating system was opening the file.
    if(token!==pending.get(key))return 'cancelled'
    if(header!=='%PDF-')return 'invalid'
    const prior=links.get(key)
    const url=URL.createObjectURL(new Blob([file],{type:'application/pdf'}))
    if(prior)URL.revokeObjectURL(prior)
    links.set(key,url)
    notify()
    return 'selected'
  }finally{
    if(pending.get(key)===token)pending.delete(key)
  }
}
