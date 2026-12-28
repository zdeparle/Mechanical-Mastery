import type {Entry} from '../core/records.js'
export type AccountMode='private'|'local'|'unavailable'
export type User={id:string,handle:string,expires:number}
export type PublicState={mode:AccountMode,user:User|null}
export type Recovery={user:User,code?:string}
export type SyncResult={
  account:string
  cursor:number
  more:boolean
  changes:Entry[]
  acknowledged:{key:string,rev:string}[]
}
export const maxBody=1_800_000
export const batchLimit=280
export const nameRule=/^[a-z][a-z0-9_-]{2,31}$/
export const nameHelp='Use 3–32 letters, digits, underscores or hyphens. Start with a letter.'
export const passHelp='Use 12–128 characters. A long passphrase is easiest to remember.'
export const normalize=(text:string)=>text.toLowerCase().trim()
export const codeHelp='Enter the complete eight groups of five characters from the recovery key.'
export const codeValue=(text:string)=>text.replace(/[\s-]/g,'').toLowerCase()
export const validCode=(v:string)=>/^[a-f0-9]{40}$/.test(codeValue(v))
