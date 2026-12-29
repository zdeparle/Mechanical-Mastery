import type {Book} from './editions'

/** A single binding stays with the subject, even when a particular reading
 * comes from a second book. Each source appears on its course reading list. */
export const volumes={
  calc2:'stewart',physics1:'giancoli',computing:'kreyszig',graphics:'shigley',
  calc3:'colley',linear:'strang',chemistry:'callister',statics:'hibbeler',
  diffeq:'kreyszig',physics2:'giancoli',solids:'hibbeler',materials:'callister',
  dynamics:'giancoli',thermo:'moran',numerical:'kreyszig',circuits:'giancoli',statistics:'kreyszig',
  fluids:'white',mechanisms:'shigley',measure:'giancoli',manufacture:'callister',
  heat:'bergman',vibrations:'kreyszig',controls:'nise',machine:'shigley',
  fea:'shigley',mechatronics:'nise',energy:'moran',practice:'stewart',capstone1:'shigley',
  robotics:'strang',aero:'anderson',fracture:'dowling',capstone2:'shigley'
} as const satisfies Record<string,Book>
export type Volume=(typeof volumes)[keyof typeof volumes]
export function volumeFor(subject:string){
  if(subject==='senior-design')return volumes.capstone1
  return Object.hasOwn(volumes,subject)?volumes[subject as keyof typeof volumes]:undefined
}
