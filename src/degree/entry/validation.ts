// Store what the learner actually supplied. Labels and recommendations are
// derived from the relevant edition on read. The client never syncs a grade.
export const entryField=/^coursework:[a-z][a-z0-9-]{1,28}:01:entry-[0-9a-f]{12}-(initial|followup)-(answer|hint|draft)$/
export function fixedCheck(key:string){
  const part=entryField.exec(key)?.[2]
  return part==='answer'||part==='hint'
}
export function validCheck(key:string,v:unknown){
  return validResponse(entryField.exec(key)?.[2],v)
}
export function validResponse(part:string|undefined,v:unknown){
  if(part==='hint')return v===true
  if(!part||!v||Array.isArray(v)||typeof v!=='object')return false
  const fields=v as Record<string,unknown>
  const {entry,confidence,skipped,helped}=fields
  if(typeof entry!=='string'||entry.length>100||!(confidence===''||confidence==='sure'||confidence==='unsure'))return false
  if(part==='draft')return Object.keys(fields).length===2
  if(Object.keys(fields).length!==4||typeof skipped!=='boolean'||typeof helped!=='boolean')return false
  return skipped?entry===''&&confidence==='':!!entry.trim()
}
