import {courses,findCourse,href} from './catalog'
import {topics} from './topics'

type Topic={course:string,href:string,title:string,caption:string,words:string[],order:number}
type Match=Omit<Topic,'order'|'words'>
const aliases:Record<string,string>={
  calc2:'calculus 2 calc ii integral calculus',calc3:'calculus 3 calc iii vector calculus multivariate calculus',
  physics1:'physics 1 university mechanics',physics2:'physics 2 e m electromagnetism',
  computing:'python python3 programming',graphics:'cad gd t drafting engineering drawing',
  linear:'matrices matrix algebra',solids:'strength of materials solid mechanics mechanics of solids',
  diffeq:'differential equations diff eq odes',fluids:'fluid dynamics',fea:'fem finite elements',
  'thermo/02':'steam tables vapor quality vapour dryness fraction','thermo/05':'polytropic adiabatic isothermal',
  'thermo/08':'control volume filling mixing chamber','thermo/09':'Carnot COP heat pump efficiency',
  'thermo/10':'exergy second law lost work Gouy Stodola','thermo/12':'gas turbine engine',
  'thermo/13':'steam turbine refrigeration refrigerant','thermo/14':'CHP combined heat and power',
  'fracture/07':'Paris law crack propagation','fracture/08':'POD inspection','fracture/14':'drive link fatigue fractography',
  'materials/04':'Schmid Hall Petch','materials/06':'lever rule eutectic','materials/07':'Jominy steel TTT CCT',
  'materials/09':'fracture mechanics stress intensity','materials/10':'Paris law Miner damage',
  'materials/11':'Maxwell model viscoelasticity','materials/13':'rule of mixtures Voigt Reuss',
  'numerical/02':'Gaussian elimination LU','numerical/09':'Simpson trapezoid','numerical/10':'RK4 Runge Kutta',
  'vibrations/05':'transmissibility','vibrations/11':'tuned mass damper','fea/08':'CST triangle','fea/14':'pin joint lug FEA',
  'calc2/14':'Taylor series Maclaurin','graphics/08':'gd t true position mmc','linear/13':'SVD PCA pseudoinverse'
}
const clean=(s:string)=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'')
  .replace(/[^a-z0-9\p{L}]+/gu,' ').replace(/\s+/g,' ').trim()
const wordsFor=(id:string)=>clean([findCourse(id)?.title,id,aliases[id]].join(' '))
const indexed:Topic[]=[]
const open=new Set(topics.map(r=>r[0]))
for(const c of courses)if(open.has(c.id))indexed.push({
  course:c.id,href:href(c.id),title:c.title,caption:'Course · Term '+c.term,words:[wordsFor(c.id),clean(c.question)],order:indexed.length
})
for(const [id,number,title,question,headings,examples,assignment] of topics){
  const subject=findCourse(id)!
  const label=subject.title+' · Week '+number
  const append=(fragment:string,slot:string,title:string,parts:string[])=>indexed.push({
    course:id,href:href(id,number)+fragment,title,caption:slot,words:parts.map(clean),order:indexed.length
  })
  append('',label,title,[title,aliases[id+'/'+number]??'',question,wordsFor(id)])
  headings.forEach((heading,i)=>append('#idea-'+(i+1),label+' · Reading',heading,[heading,title,wordsFor(id)]))
  examples.forEach((example,i)=>append('#example-'+(i+1),label+' · Example',example,[example,title,wordsFor(id)]))
  append('#assignment',label+' · Assignment',assignment,[assignment,title,wordsFor(id)])
}
function matches(layer:string,word:string){
  // In particular, "Physics I" must not also match "Physics II".
  if(word.length<=2||/^\d+$/.test(word))return (' '+layer+' ').includes(' '+word+' ')
  return layer.includes(word)
}
export function findStudy(query:string):Match[]{
  const q=clean(query)
  if(!q)return []
  const parts=Array.from(new Set(q.split(' '))).slice(0,20)
  return indexed.flatMap(t=>{
    const costs=parts.map(w=>t.words.findIndex(l=>matches(l,w)))
    if(costs.includes(-1))return []
    // Results should match their own title or question, not only an inherited
    // course or week name. A course hit already provides the full syllabus.
    if(t.href.includes('#')&&!costs.includes(0))return []
    if(!t.href.includes('#')&&t.words.length===4&&costs.every(v=>v===3))return []
    const direct=t.words[0]===q?-3:t.words[0].startsWith(q)?-2:t.words[0].includes(q)?-1:0
    const cost=direct+costs.reduce((n,v)=>n+v,0)
    return [{t,cost}]
  }).sort((a,b)=>a.cost-b.cost||a.t.order-b.t.order)
    .map(({t:{course,href,title,caption}})=>({course,href,title,caption}))
}
