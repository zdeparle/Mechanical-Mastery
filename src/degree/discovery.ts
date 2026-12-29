import {courses,findCourse,href} from './catalog'
import {investigations} from './investigations'
import {extended} from './extended'
import {caseUrl} from './cases/record'
import {labUrl} from './labs/record'
import {readingId} from './reading-id'
import {topics} from './topics'
import {fieldNotes} from './field'
import {fieldUrl,sources} from './field/progress'
import {termReviews} from './termReview'
import {reviewUrl} from './termReview/record'
import {pairedProblems} from './connections/pairs'
import {casePath} from './connections/record'
import {deriveAt} from './derivations'

type Topic={course:string,href:string,title:string,caption:string,words:string[],order:number}
type Match=Omit<Topic,'order'|'words'>
const aliases:Record<string,string>={
  calc2:'calculus 2 calc ii integral calculus',calc3:'calculus 3 calc iii vector calculus multivariate calculus',
  physics1:'physics 1 university mechanics',physics2:'physics 2 e m electromagnetism',
  computing:'python python3 programming',graphics:'cad gd t drafting engineering drawing',
  linear:'matrices matrix algebra',solids:'strength of materials solid mechanics mechanics of solids',
  diffeq:'differential equations diff eq odes',fluids:'fluid dynamics',fea:'fem finite elements',
  heat:'heat transfer thermal engineering mass transport',practice:'economics engineering ethics engineering economy',
  aero:'aerodynamics airfoil wind tunnel airplane wing',
  'aero/02':'Reynolds number similarity wind tunnel','aero/04':'inviscid velocity potential cylinder',
  'aero/05':'Kutta condition Kutta Joukowski circulation','aero/06':'thin airfoil theory lift slope aerodynamic center angle of attack',
  'aero/07':'aspect ratio span efficiency downwash induced drag','aero/08':'laminar Blasius boundary layer skin friction',
  'aero/10':'momentum deficit wake drag','aero/11':'Mach Pitot compressibility stagnation pressure',
  'aero/12':'drag polar glide ratio best range','aero/13':'pitch trim neutral point static margin',
  capstone1:'capstone 1 senior design I engineering design project scanner archival drawings development',
  capstone2:'capstone 2 senior design II scanner system integration testing qualification engineering project',
  'capstone1/02':'engineering requirements traceability requirements matrix',
  'capstone1/04':'trigger rate line rate queue buffer exposure latency',
  'capstone1/05':'morphological chart concept generation','capstone1/06':'trade study weighted decision matrix sensitivity analysis',
  'capstone1/07':'PDR preliminary design review','capstone1/08':'Abbe error angular misalignment metrology loop',
  'capstone1/11':'FMEA fault analysis failure modes common cause','capstone1/13':'test matrix binomial zero failures verification plan',
  'capstone1/14':'CDR critical design review','capstone2/01':'bill of materials BOM baseline configuration management',
  'capstone2/02':'nonconformance inspection','capstone2/04':'scale calibration linear regression bias',
  'capstone2/05':'modal identification logarithmic decrement settling time','capstone2/06':'state machine control interlock',
  'capstone2/07':'TRR test readiness review','capstone2/10':'factorial design interaction effect DOE',
  'capstone2/11':'engineering change root cause analysis corrective action','capstone2/12':'user validation service acceptance',
  'capstone2/13':'service records maintenance availability downtime','capstone2/14':'capstone defense evidence review final release',
  energy:'energy systems thermal engineering power plants HVAC heating cooling',
  'energy/01':'load duration capacity factor operating profile','energy/02':'HHV LHV combustion air fuel ratio',
  'energy/03':'exergy destruction availability lost work','energy/04':'compressor maps turbine efficiency operating point',
  'energy/05':'Brayton gas turbine cycle','energy/06':'Rankine steam cycle bleed fraction',
  'energy/07':'HRSG heat recovery steam generator','energy/08':'CHP combined heat power',
  'energy/09':'refrigeration evaporator throttle COP subcooling','energy/10':'heat pump COP seasonal bins balance point',
  'energy/11':'HVAC psychrometrics dew point humidity ratio condensate','energy/12':'TES ice storage chilled water',
  'energy/13':'district heating pump affinity laws','energy/14':'district heating steam plant electrification',
  'heat/02':'critical insulation radius Fourier law contact resistance','heat/03':'heat generation finite difference method',
  'heat/04':'extended surface fin efficiency','heat/05':'Biot number thermal time constant',
  'heat/06':'Fourier number semi infinite transient conduction','heat/07':'Nusselt number Prandtl laminar external flow',
  'heat/08':'constant wall flux temperature entrance length','heat/09':'Rayleigh Grashof Richardson numbers',
  'heat/10':'Stefan Boltzmann emissivity view factor','heat/11':'boiling critical heat flux film condensation',
  'heat/12':'LMTD NTU counterflow exchanger effectiveness','heat/13':'Fick diffusion Schmidt Sherwood number',
  'practice/03':'net present value NPV','practice/05':'incremental internal rate of return IRR',
  'practice/09':'EVPI expected value perfect information','practice/11':'life cycle assessment LCA',
  'practice/12':'CPM critical path','practice/13':'conflict of interest ethics',
  circuits:'circuit analysis electronics fundamentals',
  'circuits/02':'KCL KVL Kirchhoff','circuits/04':'Thevenin Norton equivalents','circuits/06':'time constant RC RL',
  'circuits/07':'RLC damping','circuits/08':'rms reactance impedance','circuits/09':'low pass Bode cutoff filters',
  'circuits/10':'flyback diode MOSFET','circuits/11':'op amp opamp CMRR','circuits/12':'wheatstone strain gauges',
  'circuits/13':'adc nyquist aliasing quantization','circuits/14':'force transducer conditioning',
  'manufacture/04':'sheet metal bending allowance','manufacture/06':'CNC machining','manufacture/09':'3D printing',
  'manufacture/12':'SPC Cp Cpk capability control charts','measure/03':'uncertainty propagation','measure/07':'FFT spectral leakage',
  'measure/08':'strain gage load cell','measure/12':'GRR gage R R gauge repeatability',
  'controls/05':'routh hurwitz','controls/07':'bode phase margin','controls/09':'PI PD PID integral controller',
  'controls/10':'controllability','controls/11':'observability','controls/12':'sampled data z domain',
  'mechatronics/03':'quadrature decoding','mechatronics/05':'data latency synchronization',
  'mechatronics/07':'pulse width modulation PWM','mechatronics/12':'homing state machine',
  'robotics/04':'forward kinematics FK','robotics/05':'analytical IK','robotics/06':'singular jacobian',
  'robotics/07':'numerical IK','robotics/11':'path planning obstacles','robotics/13':'dead reckoning',
  'fluids/03':'metacentric height GM center pressure','fluids/04':'material derivative vorticity streakline',
  'fluids/05':'continuity control volume','fluids/07':'pitot static energy grade line',
  'fluids/08':'Hagen Poiseuille Couette pipe flow','fluids/09':'Buckingham Pi Reynolds Froude',
  'fluids/11':'Darcy Weisbach Moody Colebrook','fluids/12':'NPSH operating point pump curve',
  'fluids/13':'Mach number sonic choked nozzle',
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
for(const [id,number,title,question,headings,examples,assignment,onPaper] of topics){
  const subject=findCourse(id)!
  const label=subject.title+' · Week '+number
  const append=(fragment:string,slot:string,title:string,parts:string[])=>indexed.push({
    course:id,href:href(id,number)+fragment,title,caption:slot,words:parts.map(clean),order:indexed.length
  })
  append('',label,title,[title,aliases[id+'/'+number]??'',question,wordsFor(id)])
  headings.forEach((heading,i)=>append('#'+readingId(id,number,i),label+' · Reading',heading,[heading,title,wordsFor(id)]))
  if(onPaper)append('#on-paper',label+' · Try it on paper',onPaper,[onPaper,'try it on paper',title,wordsFor(id)])
  examples.forEach((example,i)=>append('#example-'+(i+1),label+' · Example',example,[example,title,wordsFor(id)]))
  const formula=deriveAt(id,number)
  if(formula)append('#derive',label+' · Derive a formula',formula.title,[formula.title,'derive a formula symbolic expression',title,wordsFor(id)])
  append('#assignment',label+' · Assignment',assignment,[assignment,title,wordsFor(id)])
}
for(const r of investigations){
  const subject=findCourse(r.course)!
  indexed.push({course:r.course,href:labUrl(r),title:r.title,caption:subject.title+' · Week '+r.week+' · Investigation',
    words:[clean(r.title),'investigation data lab',clean(openingTitle(r.course,r.week)),wordsFor(r.course)],order:indexed.length})
}
for(const r of extended){
  const subject=findCourse(r.course)!
  indexed.push({course:r.course,href:caseUrl(r),title:r.title,caption:subject.title+' · Week '+r.week+' · Extended problem',
    words:[clean(r.title),'extended problem case study',clean(openingTitle(r.course,r.week)),wordsFor(r.course)],order:indexed.length})
}
for(const r of fieldNotes){
  const subject=findCourse(r.course)!
  indexed.push({course:r.course,href:fieldUrl(r.course),title:r.title,caption:subject.title+' · Week '+r.week+' · Field notes',
    words:[clean(r.title),'field notes readings '+clean(sources[r.origin]),clean(openingTitle(r.course,r.week)),wordsFor(r.course)],order:indexed.length})
}
for(const r of termReviews){
  indexed.push({course:r.subjects[0].course,href:reviewUrl(r.term),title:r.title,caption:'Term '+r.term+' · Design review',
    words:[clean(r.title),'term '+r.term+' design review',...r.subjects.map(s=>clean(s.method)+' '+wordsFor(s.course))],order:indexed.length})
}
for(const r of pairedProblems){
  const a=findCourse(r.from)!,b=findCourse(r.to)!
  indexed.push({course:r.to,href:casePath(r),title:r.title,caption:'Across courses · '+a.title+' to '+b.title,
    words:[clean(r.title),'across courses paired problems',clean(openingTitle(r.from,r.before)+' '+openingTitle(r.to,r.after)),wordsFor(r.from)+' '+wordsFor(r.to)],order:indexed.length})
}
function openingTitle(course:string,week:string){
  return topics.find(([id,w])=>course===id&&week===w)?.[2]??''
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
