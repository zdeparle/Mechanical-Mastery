import {DatabaseSync} from 'node:sqlite'
import {randomUUID} from 'node:crypto'
import {dirname} from 'node:path'
import {mkdirSync,chmodSync} from 'node:fs'
import type {Store,Cell} from './store.js'
import {objectKey} from './store.js'

/** Local development only. Reads and writes use the same optimistic
 * concurrency contract and serialized documents as the hosted adapter. */
export class SQLiteStore implements Store{
  readonly mode='local'
  private db:DatabaseSync
  constructor(path:string){
    if(path!==':memory:')mkdirSync(dirname(path),{recursive:true,mode:0o700})
    const db=this.db=new DatabaseSync(path)
    if(path!==':memory:')chmodSync(path,0o600)
    db.exec('PRAGMA busy_timeout=3000; PRAGMA secure_delete=ON;')
    const revision=db.prepare('PRAGMA user_version').get()?.user_version
    if(revision===0)db.exec(`BEGIN IMMEDIATE;
      CREATE TABLE IF NOT EXISTS accounts (
        key TEXT PRIMARY KEY CHECK(length(key)=64),
        etag TEXT NOT NULL,
        value BLOB NOT NULL
      ) STRICT;
      PRAGMA user_version=1;
      COMMIT;`)
    else if(revision!==1){db.close();throw Error('Unsupported local workspace schema. Preserve a copy before migrating.')}
  }
  async read(key:string):Promise<Cell|null>{
    const r=this.db.prepare('SELECT etag,value FROM accounts WHERE key=?').get(objectKey(key))
    return r?{etag:String(r.etag),value:r.value as Uint8Array}:null
  }
  async replace(key:string,etag:string|null,value:Uint8Array){
    const record=etag===null?this.db.prepare('INSERT OR IGNORE INTO accounts(key,etag,value) VALUES (?,?,?)').run(objectKey(key),randomUUID(),value)
      :this.db.prepare('UPDATE accounts SET etag=?,value=? WHERE key=? AND etag=?').run(randomUUID(),value,objectKey(key),etag)
    return Number(record.changes)===1
  }
  async erase(key:string,etag:string){
    return Number(this.db.prepare('DELETE FROM accounts WHERE key=? AND etag=?').run(objectKey(key),etag).changes)===1
  }
  close(){this.db.close()}
}
