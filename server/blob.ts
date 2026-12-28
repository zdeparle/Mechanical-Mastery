import {get,put,del,head,BlobPreconditionFailedError,BlobNotFoundError} from '@vercel/blob'
import type {Store,Cell} from './store.js'
import {objectKey} from './store.js'

type Storage={
  get(path:string,options:Parameters<typeof get>[1]):Promise<null|{statusCode:number,stream:ReadableStream<Uint8Array>|null,blob:{etag:string}}>
  head(path:string):Promise<{etag:string}>
  put(path:string,bytes:Buffer,options:Parameters<typeof put>[2]):Promise<unknown>
  del(path:string,options:Parameters<typeof del>[1]):Promise<unknown>
}

/** The SDK reads the server-only BLOB_READ_WRITE_TOKEN. Never return object
 * URLs, paths, SDK errors, account documents or environment to the client. */
export class PrivateStore implements Store{
  readonly mode='private'
  private scope:'preview'|'production'
  private storage:Storage
  constructor(scope:'preview'|'production',storage:Storage={get,head,put,del}){
    this.scope=scope
    this.storage=storage
  }
  private path(key:string){return 'workspace/v1/'+this.scope+'/'+objectKey(key)+'.bin'}
  async read(key:string):Promise<Cell|null>{
    const file=await this.storage.get(this.path(key),{access:'private',useCache:false,headers:{'Accept-Encoding':'identity'}})
    if(!file)return null
    if(file.statusCode!==200||!file.stream||!file.blob.etag)throw Error('Store could not confirm revision')
    const bytes=new Uint8Array(await new Response(file.stream).arrayBuffer())
    return {value:bytes,etag:file.blob.etag}
  }
  // A consistent download can arrive with a weak HTTP validator after
  // transport encoding. Only the store's strong ETag can guard a mutation.
  // Check metadata on demand, preserving a conditional write even if another
  // device edits the document between HEAD and PUT or DELETE.
  private async guard(path:string,etag:string){
    if(!etag)return null
    if(!etag.startsWith('W/'))return etag
    const metadata=await this.storage.head(path)
    const current=metadata.etag
    return current&&!current.startsWith('W/')&&etag==='W/'+current?current:null
  }
  async replace(key:string,etag:string|null,bytes:Uint8Array){
    const path=this.path(key)
    try{
      const current=etag===null?null:await this.guard(path,etag)
      if(etag!==null&&!current)return false
      await this.storage.put(path,Buffer.from(bytes),{access:'private',contentType:'application/octet-stream',addRandomSuffix:false,
        ...(current?{ifMatch:current}:{allowOverwrite:false})})
      return true
    }catch(error){
      if(error instanceof BlobPreconditionFailedError||error instanceof BlobNotFoundError)return false
      if(etag===null&&await this.read(key))return false
      throw error
    }
  }
  async erase(key:string,etag:string){
    const path=this.path(key)
    try{
      const current=await this.guard(path,etag)
      if(!current)return false
      await this.storage.del(path,{ifMatch:current})
      return true
    }catch(e){
      if(e instanceof BlobPreconditionFailedError||e instanceof BlobNotFoundError)return false
      throw e
    }
  }
}
