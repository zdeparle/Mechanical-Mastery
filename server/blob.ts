import {get,put,del,BlobPreconditionFailedError} from '@vercel/blob'
import type {Store,Cell} from './store.js'
import {objectKey} from './store.js'

/** The SDK reads the server-only BLOB_READ_WRITE_TOKEN. Never return object
 * URLs, paths, SDK errors, account documents or environment to the client. */
export class PrivateStore implements Store{
  readonly mode='private'
  private scope:'preview'|'production'
  constructor(scope:'preview'|'production'){this.scope=scope}
  private path(key:string){return 'workspace/v1/'+this.scope+'/'+objectKey(key)+'.bin'}
  async read(key:string):Promise<Cell|null>{
    const file=await get(this.path(key),{access:'private',useCache:false})
    if(!file)return null
    if(file.statusCode!==200||!file.stream||!file.blob.etag)throw Error('Store could not confirm revision')
    const bytes=new Uint8Array(await new Response(file.stream).arrayBuffer())
    return {value:bytes,etag:file.blob.etag}
  }
  async replace(key:string,etag:string|null,bytes:Uint8Array){
    try{
      await put(this.path(key),Buffer.from(bytes),{access:'private',contentType:'application/octet-stream',addRandomSuffix:false,
        ...(etag?{ifMatch:etag}:{allowOverwrite:false})})
      return true
    }catch(error){
      if(error instanceof BlobPreconditionFailedError)return false
      // In create-only mode an existing pathname is a race, not an overwrite.
      if(etag===null&&await this.read(key))return false
      throw error
    }
  }
  async erase(key:string,etag:string){
    try{await del(this.path(key),{ifMatch:etag});return true}
    catch(e){if(e instanceof BlobPreconditionFailedError)return false;throw e}
  }
}
