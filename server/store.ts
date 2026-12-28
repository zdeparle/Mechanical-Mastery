/** One compare-and-swap per changed account. A stale reader retries against
 * the new version. Neither transport knows account names or passwords. */
export type Cell={etag:string,value:Uint8Array}
export interface Store {
  readonly mode:'local'|'private'
  read(key:string):Promise<Cell|null>
  replace(key:string,etag:string|null,value:Uint8Array):Promise<boolean>
  erase(key:string,etag:string):Promise<boolean>
}
export function objectKey(key:string){
  if(!/^[a-f0-9]{64}$/.test(key))throw new Error('Invalid storage key')
  return key
}
