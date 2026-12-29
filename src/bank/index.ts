import { prerequisites } from '../course/catalog'
import { buildItem } from './author'
import type { Chapter } from './author'
import type { Form, Item, Slot } from './types'

export * from './types'
export { grade, simulate, answerText } from './grade'
export { buildItem } from './author'
export { convertQuantity, parseQuantity, unitChoices } from './units'

const books: Record<string,()=>Promise<{ default: Chapter }>> = {
  '01': ()=>import('./ch01'),
  '02': ()=>import('./ch02'),
  '03': ()=>import('./ch03'),
  '04': ()=>import('./ch04'),
  '05': ()=>import('./ch05'),
  '06': ()=>import('./ch06'),
  '07': ()=>import('./ch07'),
  '08': ()=>import('./ch08'),
  '09': ()=>import('./ch09'),
  '10': ()=>import('./ch10'),
  '11': ()=>import('./ch11'),
  '12': ()=>import('./ch12'),
}

export async function getItem(skill: string, slot: Slot, seed=0, form: Form='A'): Promise<Item> {
  const loader=books[skill.slice(0,2)]
  if (!loader) throw new RangeError('Unknown skill.')
  const chapter=(await loader()).default
  return buildItem(chapter,skill,slot,seed,form,prerequisites(skill))
}
export { scenarioId, setupId, setupIds, setupLabel } from './scenario'
export { blueprint, comparable, contrastFor, examProfile, isPracticeSlot, practiceOptions, purposeLabel } from './blueprint'
export type { Blueprint, Contrast, ExamProfile, PracticeOption, PracticeSlot } from './blueprint'
