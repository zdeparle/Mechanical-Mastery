import {PrivateStore} from '../server/blob.js'
import {endpoint} from '../server/http.js'

// Vercel supplies the private store token to this server entry point only.
const scope=process.env.VERCEL_ENV==='production'?'production':'preview'
const store=process.env.BLOB_READ_WRITE_TOKEN?new PrivateStore(scope):undefined
const handle=endpoint(store)
export const GET=(req:Request)=>handle(req)
export const POST=(req:Request)=>handle(req)
