import type {Form} from '../../src/bank'

// Independent of the generators. On an ordinary slot the parity of the
// seed and the selected form decide which historical branch was due.
export function reviewExpected(id:string,seed:number,form:Form){
  const primary=(seed%2===0)===(form==='A')
  if(id==='01-04-apply'||(id==='02-04-mixed'&&primary))return [6,11].includes(seed%20)
  if(['05-03-exit','06-01-debug','12-04-mixed'].includes(id))return [6,9].includes(seed%12)
  return [6,11].includes(seed%12)
}
