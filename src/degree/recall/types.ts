import type {Exercise} from '../types'
export type RecallPair={week:string,objective:string,anchor:number,checks:[Exercise,Exercise],drawings?:import('../figures/Ink').PairDrawings}
