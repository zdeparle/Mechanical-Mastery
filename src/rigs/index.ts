import type { Rig } from './types'
export type * from './types'
export * from './physics'

// Static import specifiers let the production bundler split chapters reliably.
const chapters: Record<string,()=>Promise<{default:Rig[]}>>={
  '01':()=>import('./motion'),
  '02':()=>import('./calculus'),
  '03':()=>import('./forces'),
  '04':()=>import('./statics'),
  '05':()=>import('./materials'),
  '06':()=>import('./beams'),
  '07':()=>import('./vibration'),
  '08':()=>import('./machine'),
  '09':()=>import('./thermo'),
  '10':()=>import('./fluids'),
  '11':()=>import('./heat'),
  '12':()=>import('./judgment'),
}
export async function loadRig(id:string):Promise<Rig> {
  const loader=chapters[id.slice(0,2)]
  if (!loader) throw new RangeError('Unknown chapter.')
  const rig=(await loader()).default.find(r=>r.id===id)
  if (!rig) throw new RangeError(`Unpublished rig ${id}.`)
  return rig
}
