import {grade} from '../bank/grade'
import {setupId} from '../bank/scenario'
import type {Item,Slot} from '../bank/types'
import type {Attempt} from '../core/study'
import {assessedStep,sameStep,type Cause} from './steps'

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

link('02-01','change','Comparing speeds over unequal time intervals',
  ['exit','weighting','From 0 to 3 s'],['exit*','slope'])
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
  return rule&&member(item,rule)?.decision||assessedStep(item,rule?.pattern)
}

function corresponds(source:Item,from:Rule,target:Item,to:Rule){
  if(!from.pattern||!to.pattern||source.skill!==target.skill)return false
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
