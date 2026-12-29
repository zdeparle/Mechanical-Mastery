import {chapters} from '../course/catalog'
import {causes,type Cause} from './steps'
import type {Entry} from './cases'

export const views=[
  ['all','All entries'],
  ['open','Needs a direct check'],
  ['due','Skill review due'],
  ['certain','Marked certain'],
  ['repeated','Same clue on two tasks'],
  ['regressed','Miss after a success'],
  ['checked','Checked independently'],
  ['mixed','Conflicting results'],
  ['partial','Partial credit'],
  ['practice','Supported or repeated'],
  ['guess','Marked as a guess'],
  ['future','Dated after this clock']
] as const

type View=typeof views[number][0]
export type Filters={chapter:string,cause:Cause|'',view:View,includeResolved:boolean}
export const defaultFilters:Filters={chapter:'',cause:'',view:'all',includeResolved:false}

/** Native select boxes may abbreviate long chapter or cause names. Repeat
 * the full active labels beside the announced results count. */
export function filterSummary(filters:Filters){
  const chapter=chapters.find(c=>c.id===filters.chapter)
  return [chapter?'Chapter '+chapter.id+' · '+chapter.name:'',
    causes.find(c=>c.id===filters.cause)?.label,
    filters.view==='all'?'':views.find(([id])=>id===filters.view)?.[1],
    filters.includeResolved?'Including resolved entries':''].filter(Boolean).join(' · ')
}

/** A recheck can return to a filtered view. Only known, nonpersonal category
 * names enter the route. A pasted URL cannot supply an answer, a record or a
 * destination. The old /mistakes link keeps its original default. */
export function filtersFrom(query:URLSearchParams):Filters {
  return {chapter:chapters.find(c=>c.id===query.get('chapter'))?.id??'',
    cause:causes.find(c=>c.id===query.get('step'))?.id??'',
    view:views.find(([view])=>view===query.get('view'))?.[0]??'all',
    includeResolved:query.get('resolved')==='1'}
}
export function notebookLink(filters:Filters) {
  const q=new URLSearchParams()
  if (chapters.some(c=>c.id===filters.chapter))q.set('chapter',filters.chapter)
  if (causes.some(c=>c.id===filters.cause))q.set('step',filters.cause)
  if (filters.view!=='all'&&views.some(([view])=>view===filters.view))q.set('view',filters.view)
  if (filters.includeResolved)q.set('resolved','1')
  return '/mistakes'+(q.size?'?'+q.toString():'')
}

export function filterEntries(entries:readonly Entry[],filters:Filters):Entry[] {
  return entries.filter(e=>{
    if (!filters.includeResolved&&e.resolved)return false
    if (filters.chapter&&e.a.item.skill.slice(0,2)!==filters.chapter)return false
    if (filters.cause&&e.cause!==filters.cause)return false
    if (filters.view==='all')return true
    if (e.status==='future')return filters.view==='future'
    switch(filters.view){
      case 'open':return e.status!=='checked'
      case 'due':return e.due
      case 'certain':return e.certain
      case 'repeated':return !!e.repeated
      case 'practice':return !e.fresh
      case 'partial':return e.a.grade.status==='partial'
      case 'guess':return e.a.confidence==='guess'
      default:return e.status===filters.view
    }
  })
}
