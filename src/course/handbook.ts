import type {LessonRecord} from './book'
import {skills,chapterFor,skillFor} from './catalog'

// The index contains public teaching material only. Leave keyed questions,
// worked answers and model implementations in their own lazy chunks.
export function article(l:LessonRecord){
  return {
    id:l.id,title:l.title,machine:l.rig.title,objective:l.objective,
    terms:l.guide?.glossary??[],model:l.model,symbols:l.rig.symbols,
    controls:l.rig.controls.map(c=>c.label),decision:l.decision,comparison:l.comparison?.title,
  }
}
export type Article=ReturnType<typeof article>
export type Index=Article[]

export function parseHandbook(input:unknown):Index{
  if(!Array.isArray(input)||input.length!==skills.length)throw Error('Incomplete handbook')
  const seen=new Set<string>()
  for(const a of input){
    if(!a||!skillFor(a.id)||seen.has(a.id)||a.comparison!==undefined&&typeof a.comparison!=='string'||![a.title,a.machine,a.objective,a.model,a.symbols,a.decision].every(s=>typeof s==='string')
      ||!Array.isArray(a.terms)||!a.terms.every((r:unknown)=>Array.isArray(r)&&r.length===2&&r.every(v=>typeof v==='string'))
      ||!Array.isArray(a.controls)||!a.controls.every((v:unknown)=>typeof v==='string'))throw Error('This index needs a newer edition.')
    seen.add(a.id)
  }
  return input
}
// Common alternate names, symbols and field vocabulary. A term can point
// to several skills, for instance inertia can mean a mass or an area moment.
const aliases:Record<string,string>={
  '01-01':'dimensions conversion order magnitude scale',
  '01-02':'trigonometry sine cosine direction components',
  '01-03':'distance displacement conveyor reverse',
  '01-04':'gravity kinematics projectile',
  '02-01':'secant slope graph average',
  '02-02':'calculus gradient derivative tangent',
  '02-03':'integration integral quadrature area under curve',
  '02-04':'optimize extrema minimum maximum limit',
  '03-01':'FBD free body normal contact forces',
  '03-02':'sum forces ma net inertia dynamics',
  '03-03':'kinetic potential conservation power efficiency',
  '03-04':'impact collision pulse average peak impulse momentum',
  '04-01':'torque wrench line action lever arm cross product',
  '04-02':'reaction forces equilibrium pin roller statics',
  '04-03':'truss node tension compression joints',
  '04-04':'sliding overturning static friction coefficient',
  '05-01':'Young modulus Hooke law modulus elasticity',
  '05-02':'permanent set elastic plastic yield',
  '05-03':'parallel spring load sharing indeterminate',
  '05-04':'shaft shear modulus angle twist polar moment inertia',
  '06-01':'SFD BMD internal forces bending shear diagrams',
  '06-02':'area moment inertia parallel axis neutral axis centre centroid',
  '06-03':'night shoot drift sag camera rail stiffness area moment inertia EI Euler Bernoulli flexure',
  '06-04':'Euler critical buckling column mast slenderness effective length',
  '07-01':'rpm radians turn rotational speed wheel',
  '07-02':'flywheel acceleration mass moment inertia torque',
  '07-03':'eigenfrequency natural frequency vibration spring mass SDOF',
  '07-04':'ringing printer resonance decay damped vibration logarithmic decrement',
  '08-01':'gear ratio transmission shaft speed efficiency',
  '08-02':'bolted joints tightening scatter nut factor torque',
  '08-03':'bolted joints separation clamp preload load share',
  '08-04':'endurance amplitude fatigue alternating stress S N cycle SN endurance limit',
  '09-01':'control volume boundary closed system intensive extensive',
  '09-02':'piston compression expansion Boyle ideal gas equation state',
  '09-03':'PV work heat thermodynamics energy balance internal energy',
  '09-04':'Carnot efficiency entropy second law Kelvin',
  '10-01':'manometer hydrostatic head gauge absolute pressure',
  '10-02':'flow rate conservation of mass volume pipe diameter',
  '10-03':'Bernoulli pressure loss drop Darcy Weisbach Reynolds number friction factor',
  '10-04':'system curve parallel flow bypass pump operating point',
  '11-01':'Fourier thermal circuit interface paste thermal resistance',
  '11-02':'Newton cooling fan fins convection coefficient',
  '11-03':'Stefan Boltzmann emissivity surface radiation blackbody',
  '11-04':'lumped capacitance exponential thermal time constant cooling',
  '12-01':'clearance fit interference hole shaft tolerancing',
  '12-02':'metrology worst case tolerancing stack measurement uncertainty',
  '12-03':'additive manufacturing print process tooling limit',
  '12-04':'sensitivity residual error convergence experimental validation uncertainty',
}
export const normalizeQuery=(term:string)=>term.toLowerCase().normalize('NFKD')
  .replace(/[\u0300-\u036f]/g,'').replace(/\bs[-– ]n\b/g,'sn').replace(/\b(\d{1,2})[.-](\d{1,2})\b/g,(_,c,n)=>c.padStart(2,'0')+'-'+n.padStart(2,'0'))
  .replace(/[^\p{L}\p{N}-]+/gu,' ').replace(/([^0-9])-|-(?=[^0-9])/g,'$1 ').trim()
export function hits(text:string,query:string){
  const corpus=normalizeQuery(text)
  return normalizeQuery(query).split(/\s+/).every(w=>corpus.includes(w))
}
export function subjects(query:string,index:Index=[]){
  const full=normalizeQuery(query)
  if(!full)return skills
  const articles=new Map(index.map(a=>[a.id,a]))
  const words=full.split(/\s+/)
  return skills.map(s=>{
    const a=articles.get(s.id),c=chapterFor(s.id)
    const layers=[s.id,s.title,[a?.machine,...(a?.terms??[]).map(t=>t[0])].join(' '),aliases[s.id]??'',
      [c.name,c.machine].join(' '),[a?.symbols,a?.model,a?.objective,a?.decision,a?.controls.join(' ')].join(' '),c.build].map(normalizeQuery)
    const positions=words.map(w=>layers.findIndex(v=>v.includes(w)))
    const n=positions.includes(-1)?Infinity:positions.reduce((sum,v)=>sum+v,0)
    const exact=layers.findIndex(v=>v===full)
    return {s,weight:Number.isFinite(n)&&exact>=0?exact-10:n}
  }).filter(a=>Number.isFinite(a.weight)).sort((a,b)=>a.weight-b.weight).map(a=>a.s)
}

/** Include only public titles. Worked steps and choices load with one chapter. */
export function workedCases(query:string,index:Index=[]){
  if(!normalizeQuery(query))return []
  return index.flatMap(({id,comparison})=>comparison&&hits([id,'worked example case',comparison].join(' '),query)
    ?[{id,title:comparison,href:'/lesson/'+id+'/text#case'}]:[])
}
