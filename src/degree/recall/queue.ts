import {weeks} from '../editions'
import {recallSets} from '../returns'
import {anchorKey,joinTopics,studyStart,startKey} from './record'
import type {Vault} from '../../core/vault'
import {practiceEntry} from '../first'

export const topics=joinTopics(recallSets,weeks)
export const byWeek=new Map(topics.map(t=>[t.row,t]))


const byQuestion=new Map(topics.map(t=>[anchorKey(t),t]))
export function rememberStart(db:Pick<Vault,'get'|'entry'|'put'>,key:string){
  const topic=byQuestion.get(key)
  if(!topic||db.get(startKey(topic)))return
  const marker=studyStart(topic,practiceEntry(db,key))
  if(marker)db.put(startKey(topic),marker)
}
