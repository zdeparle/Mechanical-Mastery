import type {Preparation} from '../../types'
import {href} from '../../catalog'
import {numerical,text} from '../../instruction'

export const math=String.raw
/** Stable week-one fragments keep a downloaded study plan useful without
 * the original browser's attempt record. The skill number is one-based. */
export function opening(course:string,slug:string,skill:1|2|3,item:Preparation):Preparation{
  const path=href(course,'01')+'#warm-up-'+slug
  return {...item,opening:{course,slug,skill,path}}
}
export function prepare(
  title:string,setup:string,equation:string,why:string,
  question:string,label:string,unit:string,value:number,hint:string,solution:string,check:string,
  tolerance=.001
):Preparation{
  return {
    title,
    example:[text(setup,equation),text(why)],
    practice:numerical(question,label,unit,value,tolerance,hint,[text(solution)],check)
  }
}
