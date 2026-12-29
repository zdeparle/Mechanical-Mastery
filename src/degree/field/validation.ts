/** A backup can carry unfinished edits. Only a complete grid can be a receipt. */
const slot=/^fieldnote:[a-z][a-z0-9-]{1,28}:[a-f0-9]{12}:s([3-6])c([1-4]):(prediction|argument|challenge|[ab]-(?:cells|first|last))$/
const text=(x:unknown,n:number):x is string=>typeof x==='string'&&x.length<=n
export const fixedFieldNote=(key:string)=>key.endsWith('-first')&&slot.test(key)
export function validFieldNote(key:string,value:unknown){
  const parts=slot.exec(key)
  if(!parts)return false
  if(value===null)return !fixedFieldNote(key)
  const [,height,width,part]=parts
  if(!part.includes('-'))return text(value,part==='prediction'?1600:4000)
  const complete=!part.endsWith('-cells')
  const entry=(s:unknown)=>text(s,32)&&(!complete||
    (/^[+−-]?(?:\d+(?:\.\d{1,9})?|\.\d{1,9})$/.test(s.trim())&&Math.abs(Number(s.trim().replace(/^−/,'-')))<=1e6))
  const grid=(rows:unknown)=>Array.isArray(rows)&&rows.length===Number(height)&&
    Array.from(rows).every(row=>Array.isArray(row)&&row.length===Number(width)&&Array.from(row).every(entry))
  if(!complete)return grid(value)
  if(!value||typeof value!=='object'||Array.isArray(value))return false
  const v=value as Record<string,unknown>
  return Object.keys(v).length===2&&Object.hasOwn(v,'prediction')&&Object.hasOwn(v,'cells')&&text(v.prediction,1600)&&grid(v.cells)
}
