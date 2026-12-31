import {useId,useLayoutEffect,useRef,useState,useSyncExternalStore} from 'react'
import {books,pages,type Passage} from './editions'
import {currentPDF,observeFiles,forgetPDF,selectPDF} from '../../core/localFiles'

function LocalCopy({refPage:r}:{refPage:Passage}){
  const link=useSyncExternalStore(observeFiles,()=>currentPDF(r.book),()=>undefined)
  const [warning,warn]=useState('')
  const [offset,setOffset]=useState(String(r.viewer))
  const [loading,setLoading]=useState(false)
  const picker=useRef<HTMLDetailsElement>(null)
  const restore=useRef(false)
  const id=useId()
  function rememberFocus(){
    restore.current=!!picker.current?.contains(document.activeElement)
  }
  // The file chooser and page number replace one another. Do not change
  // focus if the reader left the picker while a file was opening.
  useLayoutEffect(()=>{
    if(!restore.current||loading)return
    restore.current=false
    if(picker.current?.open&&document.activeElement===document.body){
      picker.current.querySelector('input')?.focus()
    }
  },[link,loading])
  const page=/^[1-9]\d{0,4}$/.test(offset)?Number(offset):0
  async function select(file:File){
    rememberFocus()
    setLoading(true)
    warn('')
    try{
      if(await selectPDF(r.book,file)==='invalid')warn('Choose a PDF of this book.')
    }catch{warn('This browser could not open the file. Use the section and printed page in your own copy.')}
    finally{setLoading(false)}
  }
  return <details className="own-copy" ref={picker}>
    <summary>Read alongside my PDF</summary>
    <div className="stack-tight">
      {link?<><label>PDF page to open <input type="text" maxLength={5} inputMode="numeric" value={offset} aria-invalid={!page||undefined} aria-describedby={page?undefined:id} onChange={e=>setOffset(e.currentTarget.value)}/></label>
        <small>If your viewer opens at the cover, enter the PDF page there. In a different edition, look for the section and printed page above.</small>
        <div className="actions">{page?<a href={link+'#page='+page} rel="noopener noreferrer" target="_blank">Open PDF at page {page} in a new tab</a>:<small role="alert" id={id}>Enter a positive page number.</small>}
          <button type="button" className="link" onClick={()=>{rememberFocus();forgetPDF(r.book)}}>Forget this PDF</button></div>
      </>:<>
        <p>Choose a PDF you own. Your browser opens it locally. Reloading the page clears the link.</p>
        <label>Choose your copy of {books[r.book][0]}
          <input type="file" accept="application/pdf,.pdf" disabled={loading} onChange={event=>{
            const field=event.currentTarget,file=field.files?.[0]
            field.value=''
            if(file)void select(file)
          }}/>
        </label>
        {loading&&<small role="status">Opening locally…</small>}
        {warning&&<p role="alert">{warning}</p>}
      </>}
    </div>
  </details>
}
export function Locator({source:r,live=false}:{source:Passage,live?:boolean}){
  const [title,author,edition]=books[r.book]
  return <div role="note" className="book-locator stack-tight" aria-label="Read alongside">
    <span className="mini">Section {r.section}</span>
    <div><cite>{title}</cite> · <span className="folio-ref">{edition} edition</span></div>
    <small>{author} · <span className="folio-ref">{pages(r)}</span> · <span className="folio-ref">PDF page {r.viewer}</span></small>
    <p>{r.focus}</p>
    {live&&<LocalCopy key={r.book+r.section+r.page} refPage={r}/>}
  </div>
}
