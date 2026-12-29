// One snapshot of the learner's own notes. The explanation and evidence
// checklist remain editable and are deliberately separate from exam scores.
const field=/^coursework:[a-z][a-z0-9-]{1,28}:(?:0[1-9]|1[0-4]):writing-(draft|[a-f0-9]{12}-(?:reflection|item[1-9][0-9]?))$/
export function fixedDraft(key:string){
  return field.exec(key)?.[1]==='draft'
}
export function validWriting(key:string,v:unknown){
  const part=field.exec(key)?.[1]
  if(!part||!v||typeof v!=='object'||Array.isArray(v))return false
  const data=v as Record<string,unknown>
  if(Object.keys(data).length!==2)return false
  if(part==='draft')return typeof data.text==='string'&&data.text.length<=12000&&typeof data.reviewed==='boolean'
  if(part.endsWith('-reflection'))return typeof data.response==='string'&&data.response.length<=1800&&typeof data.revealed==='boolean'
  return typeof data.evidence==='string'&&data.evidence.length<=700&&
    (data.mark===''||data.mark==='shown'||data.mark==='revise'||data.mark==='unsure')
}
