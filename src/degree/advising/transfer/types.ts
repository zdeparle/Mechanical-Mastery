import type {Drawing} from '../../figures/Ink'
import type {Exercise} from '../../types'

export type Application={task:Exercise,drawing?:Drawing}
export type Method={
  course:string
  week:string
  title:string
  /** Only these exact issued items sample this method. A week is not a skill. */
  sources:string[]
  /** Each check changes the reasoning required, not just the input numbers. */
  editions:string[]
  repair:{title:string,why:string,path:string}
  read:()=>Promise<Application[]>
}
