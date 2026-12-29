import {grade} from '../bank/grade'
import {close} from '../bank/units'
import {setupId} from '../bank/scenario'
import type {Item,Slot} from '../bank/types'
import type {Attempt} from '../core/study'
import {assessedStep,sameStep,type Cause} from './steps'
import {checkPair,checkStep} from './checks'
import {practiceRole} from './reviewed'

type Rule=Item['errors'][number]
type Selector=string|((rule:Rule,item:Item)=>boolean)
type Role=[branch:Slot|`${Slot}*`,signal:string,selector?:Selector,demand?:number]
type Decision={cause:Cause,step:string}
type Member={decision:Decision,selector?:Selector,demand:number}
const roles=new Map<string,Member[]>()

// Entries here are reviewed decisions, not synonyms for error tags. A star
// identifies the alternate setup, independent of form and seed. A label
// disambiguates choices sharing a tag on the same problem. Unknown wording
// cannot silently fall back to the broader tag for a registered role.
function link(skill:string,cause:Cause,step:string,...members:Role[]) {
  const decision={cause,step}
  for(const [branch,signal,selector,demand=0] of members){
    const key=skill+'/'+branch+'/'+signal
    const group=roles.get(key)??[]
    group.push({decision,selector,demand})
    roles.set(key,group)
  }
}

// A numerical pair can have two errors with one historical tag. Which
// coordinate differs determines the step. A changed response in both
// coordinates cannot support a claim about either one in isolation.
function wrongField(index:number):Selector{
  return (rule,item)=>{
    const answer=rule.answer
    return item.kind==='vector'&&Array.isArray(answer)&&answer.length===item.fields.length&&
      item.fields.every((f,i)=>Number.isFinite(Number(answer[i]))&&close(Number(answer[i]),item.values[i],f)===(index!==i))
  }
}
function pumpLimit(side:'flow'|'head'):Selector{
  return (rule,item)=>{
    if(item.kind!=='design'||item.simulator!=='pump'||!Array.isArray(rule.answer)||rule.answer.length!==1)return false
    const [lift,qMin,hMax,H=16,a=.04,k=.06]=item.params
    const q2=(H*(Number(rule.answer[0])/100)**2-lift)/(a+k)
    const head=lift+k*q2
    return q2>=0&&(side==='flow'?q2<qMin*qMin&&head<=hMax:q2>=qMin*qMin&&head>hMax)
  }
}
type PracticeBranch='apply*'|'exit*'|'mixed*'|'debug*'
function chapterCheck(skill:string,source:'test1'|'test2',target:PracticeBranch,decisions:[signal:string,cause:Cause,step:string,selector?:Selector][]){
  for(const [signal,cause,step,selector] of decisions)
    link(skill,cause,step,[source,signal,selector],[target,signal,selector])
}
chapterCheck('01-03','test1','exit*',[
  ['origin','change','Initial coordinate of a position trace'],
  ['position-velocity','change','Position during a stop'],
])
chapterCheck('02-03','test1','apply*',[
  ['path','change','Signs of the individual displacements',wrongField(0)],
  ['path','change','Total travel through a reversal',wrongField(1)],
])
chapterCheck('03-01','test2','exit*',[
  ['support','balance','Load carried by the supporting surface'],
  ['sign','direction','Direction of the other vertical loads'],
])
chapterCheck('04-01','test2','exit*',[
  ['equivalence','balance','Equivalent couple at the reporting point'],
  ['sign','direction','Sense of the replacement couple'],
])
chapterCheck('07-01','test2','exit*',[
  ['axis','motion','Tangential and inward acceleration'],
  ['dimension','motion','Speed and inward acceleration at a marked point'],
])
chapterCheck('08-03','test2','apply*',[
  ['uncertainty','materials','Seal compression at the lowest preload'],
  ['constraint','materials','Bolt tension at the highest preload'],
])
chapterCheck('10-02','test1','mixed*',[
  ['time','flow','Time unit in the volume rate',wrongField(0)],
  ['time','flow','Time unit in the mass rate',wrongField(1)],
])
chapterCheck('10-04','test2','apply*',[
  ['constraint','flow','Minimum flow at the operating point',pumpLimit('flow')],
  ['constraint','flow','Maximum head at the operating point',pumpLimit('head')],
])
chapterCheck('11-02','test2','exit*',[
  ['coefficient','heat','Convection needed to control the surface temperature'],
  ['optimization','heat','Lowest whole coefficient that still passes'],
])

link('02-01','change','Comparing speeds over unequal time intervals',
  ['exit','weighting','From 0 to 3 s'],['exit*','slope'])
link('02-01','change','Speed over the shorter travel segment',
  ['exit','weighting','From 4 to 6 s'],['exit','weighting','From 3 to 4 s'])
link('03-01','balance','Motion and the forces acting on the moving body',
  ['diagnostic','state-force'],['debug*','force-motion'],['apply','state-force'])
link('06-03','materials','Separate deflection and stress limits on a section',
  ['test2','stress-sag'],['exit*','stress-sag'])
const hasSeatLimit:Selector=(_,item)=>item.kind==='design'&&item.simulator==='rail'&&item.params[5]>0
link('06-03','limits','Width left for a seat at a chosen depth',
  ['test2','constraint',hasSeatLimit],['exit*','constraint',hasSeatLimit])
// Finding a ratio requires the distinction in the first problem. Merely
// identifying the common angular speed cannot establish the ratio.
link('07-01','motion','Linear speeds at different radii on one rotor',
  ['concept','radius','Tangential speed'],['concept*','angular-linear',undefined,1])
link('07-01','motion','Inward acceleration on the same rotor',
  ['concept','radius','Centripetal acceleration magnitude'])
link('07-03','motion','Elapsed time between consecutive positive peaks',
  ['diagnostic*','half-period'],['debug','half-cycle'])
link('08-01','motion','Direction across one external gear mesh',
  ['diagnostic','sign'],['diagnostic*','direction'],['apply','sign'],['transfer*','sign'])
link('08-01','motion','Gear speed when efficiency changes',
  ['concept','power-speed'],['concept*','loss-speed'])
// An increment reported as total tension and an initial compression
// omitted entirely both have the historical label "preload".
link('08-03','materials','Initial compression before a separating load',
  ['diagnostic','preload'],['apply','preload',rule=>Array.isArray(rule.answer)&&rule.answer.length===2&&rule.answer[1]==='0'])
link('08-03','materials','Changes in bolt and clamp force versus their totals',
  ['apply','preload',rule=>Array.isArray(rule.answer)&&rule.answer.length===2&&rule.answer.every(x=>Number(x)>0)])
link('09-01','heat','Heat transfer during a process',
  ['concept','path','Heat received during the stroke'],['concept*','state-path','Net heat received during the cycle'])
link('09-01','heat','Work transfer during a process',
  ['concept','path','Work done on the piston'],['concept*','state-path','Net work delivered during the cycle'])
// A complete selection requires every listed property. For two mistakes
// to point to the same one, the selected property must also agree.
link('09-01','heat','Mass inside a sample boundary',
  ['test1','extensive','Gas mass'],['debug*','extensive','Air mass in the sample'])
link('09-01','heat','Space inside a sample boundary',
  ['test1','extensive','Gas volume'],['test1','extensive','Total occupied volume'],['debug*','extensive','Sample volume'])
link('09-01','heat','Number of molecules in a sample',
  ['test1','extensive','Number of molecules'],['debug*','extensive','Mean molecule count in the sample'])
link('09-01','heat','Temperature in a uniform sample',
  ['test1','intensive','Temperature'],['debug*','intensive','Air temperature'])
link('09-01','heat','Pressure in a uniform sample',
  ['test1','intensive','Pressure'],['debug*','intensive','Absolute pressure'])
link('09-01','heat','Density in a uniform sample',
  ['test1','intensive','Density'],['debug*','intensive','Air mass per unit volume'])
link('09-02','heat','Pressure readings at a common temperature',
  ['test2','process'],['debug*','process'])
link('09-02','heat','Intermediate pressures along a volume change',
  ['test2','shape'],['debug*','shape'])
link('09-03','energy','Restoring the initial internal energy',
  ['test2','cycle'],['exit*','cycle'])
link('09-03','energy','Heat transfer on the final step without work',
  ['test2','work'],['exit*','work'])
link('09-03','direction','Sign of mechanical energy supplied to the contents',
  ['test2','sign'],['exit*','sign'])
link('11-01','heat','Remaining thermal resistance in a series path',
  ['test2','budget'],['transfer*','series'])
link('12-04','evidence','A fixed offset and a discrepancy that grows',
  ['debug','bias'],['debug*','offset'])

// Two plausible mistakes may have carried one broad label on an older
// sheet. Pair only the reviewed readings for each one. Editing a response
// without reviewing this list leaves it unmatched until it is checked.
function choices(skill:string,cause:Cause,branch:Role[0],signal:string,
  ...cases:[step:string,...labels:string[]][]){
  for(const [step,...labels] of cases)
    link(skill,cause,step,...labels.map((text):Role=>[branch,signal,text]))
}
choices('01-04','balance','concept','mass-gravity',
  ['Weight and acceleration in free fall','The heavier one because its weight is larger.',
    'The heavy carrier arrives first because its weight gives it greater acceleration.'],
  ['Inertia and acceleration in free fall','The lighter one because it has less inertia.',
    'The light carrier arrives first because its inertia is smaller.'])
choices('02-01','change','debug','axis-scale',
  ['Slope in physical units and angle on a screen','Measure the line angle against the screen edge.','1 mm/s'],
  ['Converting pixel height to a position change','Count only the vertical pixels between frames.','40 mm/s'])
choices('05-02','materials','concept','strength-stiffness',
  ['Effect of a lower yield limit inside the elastic range','A strains more because it yields sooner.',
    'A strains twice as much because it yields sooner.'],
  ['Effect of a higher yield limit inside the elastic range','B strains more because it can carry a larger stress.',
    'B strains four times as much because the yield stress ratio multiplies the modulus ratio.'])
link('05-02','materials','Remaining deformation after unloading',
  ['diagnostic','strength-stiffness'],['mixed*','strength-stiffness'])
link('05-02','materials','Elastic slope and strain at first yield',
  ['concept*','strength-stiffness'],['transfer','strength-stiffness',undefined,1])
choices('05-02','materials','transfer','strain-limit',
  ['Screening out the strip that would yield','Both','Both strips.'],
  ['Recognizing the strip still within its elastic range','Neither','Neither strip.'])
link('07-04','change','Decrement over a whole record versus a single cycle',
  ['debug','interval-count',(r,q)=>q.kind==='number'&&Number(r.answer)>q.values[0]])
link('07-04','change','Counting complete intervals between crests',
  ['debug','interval-count',(r,q)=>q.kind==='number'&&Number(r.answer)<q.values[0]])
choices('10-04','flow','mixed*','pump-curve',
  ['Pump head at a larger flow rate','Flow and pump head both rise.'],
  ['Pump head at a smaller flow rate','Flow and pump head both fall.'])
choices('11-01','heat','concept','energy',
  ['Rate carried through a contact','Some heat disappears at the joint.','6 W enters its face at 44 °C.'],
  ['Direction of heat flow at an interface','The total heat rate reverses direction.','12 W leaves its face toward the first plate.'])
choices('11-01','heat','mixed','budget',
  ['Resistance saved by increasing conductivity','Double the bulk conductivity.'],
  ['Resistance saved by reducing thickness','Halve thickness without changing the contact.',
    'Reduce thickness by one quarter without changing the contact.'])
choices('11-03','heat','mixed','model-scope',
  ['Convection across a gap','Air convection at the same rate','A convective plume still balances the radiation from the sensor.'],
  ['Conduction through gas in a gap','Bulk gas conduction at the same rate','Heat conducted through gas balances the emitted radiation.'])
choices('11-04','heat','concept*','rate-state',
  ['Initial energy and time to cool','The hotter one takes longer because it has more energy to lose.',
    'A takes three times as long because it loses three times the energy.'],
  ['Initial cooling rate and time to cool','The cooler one takes longer because its initial heat rate is smaller.',
    'B takes longer because its initial cooling rate is smaller.'])

function roleList(item:Item,rule:Rule) {
  const branch=item.slot+(setupId(item).endsWith(':alternate')?'*':'')
  return roles.get(item.skill+'/'+branch+'/'+rule.pattern)
}

function member(item:Item,rule:Rule) {
  const group=roleList(item,rule)
  if(!group)return
  if(group.length===1&&!group[0].selector){
    return item.errors.filter(e=>e.pattern===rule.pattern).length===1?group[0]:undefined
  }
  return group.find(({selector})=>{
    if(typeof selector==='function')return selector(rule,item)
    if(!selector||!('choices' in item))return false
    const ids=Array.isArray(rule.answer)?rule.answer:[rule.answer]
    return ids.length===1&&item.choices.some(c=>c.id===ids[0]&&c.label===selector)
  })
}

// Match the stored clue to its own snapshot. Do not rescore the learner's
// response using a current edition or presume that all matching tags on a
// multi-select question indicate the same error.
export function authoredRule(a:Attempt) {
  const tag=a.grade.pattern
  if(!tag)return
  return a.item.errors.find(e=>e.pattern===tag&&e.clue===a.grade.feedback)
}

export function decisionFor(item:Item,rule?:Rule):Decision {
  return rule&&(practiceRole(item,rule)??checkStep(item,rule)??member(item,rule)?.decision)||assessedStep(item,rule?.pattern)
}

function corresponds(source:Item,from:Rule,target:Item,to:Rule){
  if(!from.pattern||!to.pattern||source.skill!==target.skill)return false
  const firstRole=practiceRole(source,from),secondRole=practiceRole(target,to)
  if(firstRole||secondRole)return firstRole===secondRole
  const reviewed=checkPair(source,from,target,to)
  if(reviewed!==undefined)return reviewed
  if(roleList(source,from)||roleList(target,to)){
    const a=member(source,from),b=member(target,to)
    return !!a&&!!b&&a.decision===b.decision&&a.demand<=b.demand
  }
  return from.pattern===to.pattern&&sameStep(source,target,from.pattern)
}

/** Return the actual graded response rule on the candidate. A valid
 * decision link still requires the demand check in relation(). */
export function matchingRule(a:Attempt,to:Item) {
  const rule=authoredRule(a)
  if(!rule)return
  return to.errors.find(e=>{
    if(!corresponds(a.item,rule,to,e))return false
    if(e.pattern===rule.pattern)return true
    const probe=grade(to,e.answer)
    return !probe.correct&&probe.pattern===e.pattern&&probe.feedback===e.clue
  })
}

export function sameError(a:Attempt,b:Attempt) {
  const from=authoredRule(a),to=authoredRule(b)
  return !!from&&!!to&&corresponds(a.item,from,b.item,to)
}
