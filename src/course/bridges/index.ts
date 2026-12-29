import type {Bridge} from './author'
export type {Bridge} from './author'

const books:Record<string,()=>Promise<{default:Bridge[]}>>={
  '01':()=>import('./01'),
  '02':()=>import('./02'),
  '03':()=>import('./03'),
  '04':()=>import('./04'),
  '05':()=>import('./05'),
  '06':()=>import('./06'),
  '07':()=>import('./07'),
  '08':()=>import('./08'),
  '09':()=>import('./09'),
  '10':()=>import('./10'),
  '11':()=>import('./11'),
  '12':()=>import('./12'),
}
export async function bridgeFor(id:string){
  const chapter=id.slice(0,2)
  if(!Object.hasOwn(books,chapter))throw RangeError('Unknown chapter')
  const {default:cases}=await books[chapter]()
  const found=cases.find(c=>c.id===id)
  if(!found)throw RangeError('Unknown comparison')
  return found
}
