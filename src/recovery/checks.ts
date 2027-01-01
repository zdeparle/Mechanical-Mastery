import {setupId} from '../bank/scenario'
import {checkCard,checkIndex,followups} from '../bank/checks'
import type {Item} from '../bank/types'
import type {Cause} from './steps'

type Rule=Item['errors'][number]
type Step={cause:Cause,step:string}
const decisions=new Map<string,Map<string,Step>>()
const compatible=new Set<Step>()

// Each row describes a response the new problem is explicitly designed
// to elicit. A second setup cannot inherit links from its original family
// just because the labels of their distractors happen to coincide.
function pair(id:string,cause:Cause,...members:[key:string,step:string,group?:Cause,keepEarlierChecks?:true][]){
  const target=checkIndex[id]
  if(!target)throw Error('Unknown practice exercise '+id)
  const source=id.slice(0,5)+'-'+target[1]
  const entries=new Map<string,Step>()
  for(const [key,step,group,keep] of members){
    const record={step,cause:group??cause}
    entries.set(key,record)
    if(keep)compatible.add(record)
  }
  if(entries.size!==members.length||decisions.has(source))throw Error('Ambiguous practice link '+id)
  decisions.set(source,entries)
  decisions.set(id+':'+target[0],entries)
}

pair('01-02-exit','direction',
  ['inversion','Full force required for a known component'],['angle','Angle and its reference','direction',true])
pair('01-03-apply','direction',
  ['reference','Motion of the second object during an approach'],['sign','Closing speed from signed velocities'])
pair('02-02-apply','change',
  ['initial-condition','Position at the instant of a local estimate'],['time-base','Time units','units',true])
pair('02-04-exit','change',
  ['integration:high','Travel lost during the ramps'],['integration:low','Distance covered on the ramps'])
pair('03-01-apply','balance',
  ['support','Reaction at a smooth horizontal contact'],['boundary','Which end of a taut cable pulls the body'],
  ['projection','A cable force and its components','direction'])
pair('03-02-apply','motion',
  ['initial-condition','Velocity change from two nonzero readings'],['dimension','Momentum change and net force','units'])
pair('03-02-exit','direction',
  ['vector-sum','Resultant of two perpendicular forces'],['axis','Both components of acceleration'])
pair('03-03-apply','energy',
  ['integration','Work during a linear force ramp'],['operation','Work and spring rate'])
pair('04-01-exit','balance',
  ['couple:zero','Moment of an opposed force pair'],['couple:twice','Distance between the lines of a couple'],
  ['sign','Sense of rotation','direction',true])

pair('05-01-exit','materials',
  ['boundary','Area and load belonging to one rod'],['radius','Wire diameter and radius','geometry'])
pair('05-03-apply','materials',
  ['origin','Increment between two readings on the same branch'],['inversion','Stiffness and compliance'])
pair('05-03-debug','materials',
  ['gap:high','Part of the travel before contact'],['gap:low','Contribution of the later support'])
pair('05-04-apply','materials',
  ['stress-twist','Stiffness and torque capacity'],['mass-geometry','Torsional stiffness and area'],
  ['inversion','Stiffness ratio at fixed twist'])
pair('06-01-apply','change',
  ['initial-condition','Moment at the start of a shear interval'],['integration','Signed area under a linear shear record'])
pair('06-02-apply','geometry',
  ['sign','Squared offset on either side of an axis'],['sum','Number of offset terms'],
  ['distance','Distance','change',true])
pair('06-02-exit','geometry',
  ['sign','Centroid shift away from removed material'],['axis','First moment of an eccentric cutout'])
pair('07-02-apply','motion',
  ['sum','Number of rotating masses'],['sign','Inertia of opposite masses'])
pair('07-02-exit','motion',
  ['intercept','Resisting torque in a two-trial inertia measurement'],['inversion','Torque change per unit angular acceleration'])
pair('07-03-apply','motion',
  ['parallel-branch','Restoring forces of all parallel supports'],['series-parallel','Equal travel and equal force in springs'])
pair('07-04-exit','motion',
  ['time-constant','Decay to a specified amplitude fraction'],['logarithm','Logarithm','units',true])
pair('07-04-apply','motion',
  ['inversion','Relative settling times at equal fractional decay'],['frequency-decay','Equal natural frequency and different decay rates'])

pair('08-02-apply','materials',
  ['inversion','Additional bolt length from an increase in tension'],['prefix','Unit prefix','units',true])
pair('08-02-exit','materials',
  ['preload','Required tension after settling'],['reference','Change from installed preload','materials',true],
  ['prefix','Unit prefix','units',true])
pair('08-04-exit','materials',
  ['contact','Separation under the peak pull'],['preload','Initial tension','materials',true],
  ['range','Stress range and amplitude','materials',true])
pair('09-03-apply','energy',
  ['balance','Energy supplied to boundary work'],['prefix','Plate travel and swept volume','units'],
  ['sign','Direction of heat and work','direction',true])
pair('10-01-apply','flow',
  ['weight','Mass density and weight per unit volume'],['scale','Scale factor','units',true])
pair('10-03-apply','energy',
  ['efficiency','Losses between electric input and liquid power'],['inversion','Input power from a known output'],
  ['time','Time unit in the pump flow rate','units'],['volume','Volume unit in the pump flow rate','units'])
pair('11-04-exit','heat',
  ['sign','Direction of the initial temperature change'],['reference','Temperature above ambient','heat',true])
pair('12-01-exit','limits',
  ['reference','Temperature at first contact and the rise to reach it','heat'],['inversion','Clearance lost per kelvin'])
pair('12-02-apply','limits',
  ['sign','Combined departures of the stack at its limits'],['range','Width of the tolerance interval'],
  ['reference','Nominal clearance and tightest clearance'])
pair('12-02-exit','evidence',
  ['uncertainty','Independent uncertainty and hard limits'],['sign','Variance of a difference'],
  ['shape','Variance and standard uncertainty'])
pair('12-03-exit','limits',
  ['tool-access','Smallest unrelieved inside corner'],['radius','Radius at the cutting edge','geometry'],
  ['constraint','Cutter reach at the floor'])
pair('12-03-apply','limits',
  ['alignment','Offset of the cut center from the blank center'],['multiplicity','Effect of the full offset on a single wall'],
  ['extremes','Smallest outside width and widest cut'])
pair('12-03-debug','limits',
  ['extremes','Minimum stock in a narrow blank'],['multiplicity','Finishing stock on both faces'],
  ['range','Variation of total blank width'])
pair('12-04-exit','evidence',
  ['uncertainty','Statistical scale of a discrepancy'],['reference:residual','Absolute difference before normalization'],
  ['reference:uncertainty','Size of the discrepancy relative to uncertainty'])

function selector(item:Item,rule:Rule){
  const signal=rule.pattern
  if(!signal)return
  const matching=item.errors.filter(r=>r.pattern===signal)
  if(matching.length===1)return signal
  if(matching.length!==2||item.kind!=='number'||Array.isArray(rule.answer))return
  const x=Number(rule.answer),truth=item.values[0]
  if(!Number.isFinite(x)||!Number.isFinite(truth))return
  if((signal==='integration'&&item.skill==='02-04')||(signal==='gap'&&item.skill==='05-03')){
    if(x>truth)return signal+':high'
    if(x<truth)return signal+':low'
  }
  if(signal==='couple'&&item.skill==='04-01'&&truth!==0){
    if(x===0)return 'couple:zero'
    if(Math.abs(x-2*truth)<1e-9)return 'couple:twice'
  }
  if(signal==='reference'&&item.skill==='12-04'&&truth!==1&&truth>0&&x>0){
    const y=Number(matching.find(r=>r.answer!==rule.answer)?.answer)
    if(Math.abs(x/y-truth)<1e-9)return 'reference:residual'
    if(Math.abs(y/x-truth)<1e-9)return 'reference:uncertainty'
  }
}

// These intermediate results are specific to the second practice edition.
// Two forms can test the same step without claiming a link to a test error.
const addedSteps:Record<string,Step>={
  '03-02-exit/component':{cause:'direction',step:'North thrust versus the magnitude of the resultant'},
  '03-02-exit/initial-condition':{cause:'balance',step:'Allowing for the measured disturbance in the drive force'},
  '07-04-apply/interval-count':{cause:'motion',step:'Counting equal reductions in envelope amplitude'}
}
export function checkStep(item:Item,rule:Rule){
  if(item.revision===2&&rule.pattern&&checkCard(item)){
    const extra=addedSteps[item.id+'/'+rule.pattern]
    if(extra)return extra
  }
  const card=checkCard(item)
  const steps=decisions.get(card?item.id+':'+card[0]:item.id)
  const key=steps&&selector(item,rule)
  return key?steps?.get(key):undefined
}
// These second-edition checks and their papers use a separate tag for
// each decision. An older answer with the same item id keeps its original
// role, including its own ordinary check, even after the revision ships.
const pairedPapers=new Map<string,string>()
for(const [id,[setup,source]] of Object.entries(followups)){
  if(source==='transfer')continue
  const paper=id.slice(0,5)+'-'+source
  pairedPapers.set(paper,paper)
  pairedPapers.set(id+':'+setup,paper)
}
function paperFor(item:Item){
  if(item.revision!==2)return
  return pairedPapers.get(item.id)??pairedPapers.get(item.id+':'+item.setup)
}
export function checkPair(a:Item,from:Rule,b:Item,to:Rule):boolean|undefined{
  const earlier=(item:Item)=>checkCard(item)?.[1]==='transfer'
  if(earlier(a)||earlier(b)){
    const old=(item:Item)=>item.slot==='transfer'&&!item.revision&&setupId(item).endsWith(':primary')
    return from.pattern===to.pattern&&(earlier(a)||old(a))&&(earlier(b)||old(b))
  }
  const paper=paperFor(a),other=paperFor(b)
  if(paper||other)return paper===other&&from.pattern===to.pattern
  const first=checkStep(a,from)
  const second=checkStep(b,to)
  if(first&&second)return first===second
  if(checkCard(a)||checkCard(b))return false
  // Shared historical words such as sign or dimension cannot confirm
  // relative motion from a single velocity or force from an acceleration.
  // Keep the earlier matches only after checking the response itself.
  const one=first??second
  if(one&&!compatible.has(one))return false
}
