import type {PlateChapter} from './pen'

/** Deliberately independent of the editable rig and the graded bank. */
const chapters:Record<string,()=>Promise<{default:PlateChapter}>>={
  '01':()=>import('./01'),
  '02':()=>import('./02'),
  '03':()=>import('./03'),
  '04':()=>import('./04'),
  '05':()=>import('./05'),
  '06':()=>import('./06'),
  '07':()=>import('./07'),
  '08':()=>import('./08'),
  '09':()=>import('./09'),
  '10':()=>import('./10'),
  '11':()=>import('./11'),
  '12':()=>import('./12'),
}
export async function platesFor(id:string){
  const read=chapters[id.slice(0,2)]
  return read?(await read()).default[id]:undefined
}
