import {citations} from './citations'
import {books,type Book} from './editions'
import {readingAddress} from './readingLink'

export const citedBooks=[...new Set(citations.map(r=>r[2]))].sort()
export type Address='page'|'pdf'|'section'
export type Reference={book:Book,by:Address,at:string}

const sections=(s:string)=>s.trim().replace(/^\u00a7\s*/u,'').replace(/\s*[-‐‑–—.]\s*/gu,'.').toUpperCase()
export function lookupTarget(by:Address,at:string){
  if(!at.trim())return ''
  if(by==='section'){
    const value=sections(at)
    return /^(?:[1-9]\d?|A)(?:\.\d{1,2}){0,2}$/u.test(value)?value:null
  }
  return /^\d{1,4}$/u.test(at.trim())&&Number(at)>0?String(Number(at)):null
}
/** Match chapter and section boundaries, so 8–1 cannot include 8–10.
 * PDF coordinates use the page offsets in the checked edition only. */
export function findReadings({book,by,at}:Reference){
  const target=lookupTarget(by,at)
  if(target===null)return []
  return citations.flatMap(([course,week,source,section,page,end,viewer])=>{
    if(source!==book)return []
    if(target){
      if(by==='section'){
        const code=sections(section)
        if(code!==target&&!code.startsWith(target+'.'))return []
      }else{
        const first=by==='pdf'?viewer:page
        if(+target<first||+target>first+(end-page))return []
      }
    }
    return [{course,week,book,section,page,end,viewer,href:readingAddress(course,week)}]
  }).sort((a,b)=>a.page-b.page||a.end-b.end)
}

export const indexAnchor='#book-index'
export function indexLink({book,at,by}:Reference){
  const target=lookupTarget(by,at)
  if(target===null||!citedBooks.includes(book))throw Error('Unknown reading location.')
  return '/courses?book='+book+'&by='+by+(target?'&at='+target:'')+indexAnchor
}
export function indexQuery(params:URLSearchParams):Reference{
  const book=citedBooks.find(b=>b===params.get('book'))??'shigley'
  const by=params.get('by')
  return {book,by:by==='pdf'||by==='section'?by:'page',at:(params.get('at')??'').slice(0,18)}
}

export function shortBook(book:Book){
  const [,authors,edition]=books[book]
  const first=book==='shigley'?'Shigley’s':authors.split(/,| and /)[0]
  return first+' · '+edition
}
