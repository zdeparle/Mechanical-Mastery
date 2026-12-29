/** The original quiz stored the largest rounded score per topic, on the
 * same browser and origin. It has neither a learner ID nor response data.
 * Keep it out of accounts, archives and the skill evidence ledger. */
export const previousTopics=[
  ['all','All subjects',''],
  ['statics','Statics','04'],
  ['dynamics','Dynamics','03'],
  ['materials','Mechanics of Materials','05'],
  ['thermo','Thermodynamics','09'],
  ['fluids','Fluid Mechanics','10'],
  ['heat','Heat Transfer','11']
] as const

export function previousScores(raw:string|null){
  if(!raw||raw.length>8192)return []
  try{
    const scores:unknown=JSON.parse(raw)
    if(!scores||typeof scores!=='object'||Array.isArray(scores))return []
    return previousTopics.flatMap(([key,topic,chapter])=>{
      const score=Object.hasOwn(scores,key)?(scores as Record<string,unknown>)[key]:undefined
      return typeof score==='number'&&Number.isInteger(score)&&score>=0&&score<=10?
        [{topic,score,href:chapter?'/learn#chapter-'+chapter:'/learn'}]:[]
    })
  }catch{return []}
}

export function previousGuest(read:(key:string)=>string|null){
  try{
    const theme=read('mm-theme')
    return {theme:theme==='dark'?'dark' as const:theme==='light'?'paper' as const:undefined,
      scores:previousScores(read('mm-best-scores'))}
  }catch{return {theme:undefined,scores:[]}}
}

// Map only the former published navigation. Deep-link fragments used to
// focus an equation, chapter, replay or other heading remain unchanged.
const originalLinks:ReadonlyMap<string,string>=new Map([
  ['/','/'],['/learn','/learn'],['/tools','/reference'],['/sims','/lab'],
  ['/quiz','/practice'],['/reference','/reference'],
  ...previousTopics.slice(1).map(([key,,chapter])=>['/learn/'+key,'/learn#chapter-'+chapter] as const),
  ['/tools/converter','/reference'],['/tools/beam','/reference/06-01#calculator'],
  ['/tools/stress','/reference/05-01#calculator'],['/tools/torsion','/reference/05-04#calculator'],
  ['/tools/gas','/reference/09-01#calculator'],['/tools/process','/reference/09-02#calculator'],
  ['/tools/pipe','/reference/10-03#calculator'],['/tools/heat','/reference/11-01#calculator'],
  ['/tools/projectile-calc','/reference/01-04#calculator'],
  ['/sims/projectile','/lab/01-04'],['/sims/beam','/lab/06-01'],['/sims/shm','/lab/07-03']
])
export function previousLink(path:string,hash:string){
  if(path!=='/'||!hash.startsWith('#/')||hash.startsWith('#//'))return
  return originalLinks.get(hash.slice(1).replace(/\/$/,'')||'/')
}
