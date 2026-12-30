import type {Drawing} from '../../figures/Ink'
import type {Passage} from '../../books/editions'
import type {Week,Exercise} from '../../types'

export type Study={
  goal:string
  reading:Passage
  lesson:Week['sections'][number]
  worked:Week['worked'][number]
  calculation:Extract<Exercise,{kind:'number'}>
  judgment:Extract<Exercise,{kind:'choice'}>
  diagram:Drawing
  record:string
  response:[string,string]
}
export function shigley(section:string,page:number,end:number,focus:string):Passage{
  // The cover and preliminary pages precede page 1 in the complete US 11th ed.
  return {book:'shigley',section,page,end,viewer:page+21,focus}
}

/** Put the machine analysis first. Append the new example and questions so
 * printed references, response keys and earlier guided steps stay stable. */
export function withDrive(w:Week,l:Study):Week{
  return {
    ...w,goals:[l.goal,...w.goals],sections:[l.lesson,...w.sections],
    worked:[...w.worked,l.worked],practice:[...w.practice,l.calculation,l.judgment],
    drive:{source:l.reading,record:l.record,response:l.response},
    figures:{...w.figures,[`problem-${w.practice.length+1}`]:l.diagram}
  }
}
