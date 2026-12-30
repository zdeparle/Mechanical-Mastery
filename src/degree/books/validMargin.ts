// No file reference, path, PDF selection or object URL belongs to a note.
// Only the short printed reference, original application and student text.
export type Margin={reference:string,question:string,text:string}
export const maxMargin=1200
export function validMargin(part:string,v:unknown):v is Margin{
  if(!/^margin-[a-f0-9]{12}-(?:work|change)$/.test(part)||!v||typeof v!=='object'||Array.isArray(v))return false
  const m=v as Record<string,unknown>
  return Object.keys(m).length===3&&typeof m.reference==='string'&&m.reference.length<=240&&!!m.reference.trim()
    &&typeof m.question==='string'&&m.question.length<=1600&&!!m.question.trim()
    &&typeof m.text==='string'&&m.text.length>0&&m.text.length<=maxMargin
}
