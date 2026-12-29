import {reviews} from '../bank/checks/reviews'
import {setupId} from '../bank/scenario'
import type {Item} from '../bank/types'
import type {Cause} from './steps'

type Rule=Item['errors'][number]
type Decision={cause:Cause,step:string}
type Source='P'|'P*'|'1'|'2'|'E'|'E*'
type Role=[signal:string,step:string]
type Group=[source:Source,cause:Cause,...roles:Role[]]

// P is a diagnostic, 1 and 2 are the chapter forms and E is cumulative.
// A star narrows the comparison to the second application. Each row below
// corresponds to a graded wrong response on both practice conditions.
// A leading underscore keeps that response local to the practice problem.
// @ distinguishes multiple reviewed alternatives with one historical tag.
export const reviewed:Record<string,Group>={
  '01-01-concept':['P','units',
    ['dimension@0','Distance and speed on an instrument'],
    ['dimension@1','Duration and speed on an instrument'],
    ['dimension@2','Speed and acceleration units']],
  '01-01-exit':['1','units',
    ['inversion','Converting meters per second into kilometers per hour'],
    ['_time-base','Seconds in an hour and meters in a kilometer'],
    ['_calibration','Travel between two marks']],
  '01-02-debug':['1','geometry',
    ['axis','Reconstructing a missing orthogonal component'],
    ['_sign','Sign of a horizontal component']],
  '01-04-concept':['P','motion',
    ['velocity-acceleration@0','Acceleration at an instant of rest'],
    ['_sign','Choosing the vertical acceleration sign'],
    ['velocity-acceleration@1','Speed and acceleration units at reversal']],
  '01-04-debug':['1','motion',
    ['initial-condition','Release velocity and the gravity increment'],
    ['_sign','Signed increment from downward acceleration']],
  '01-04-mixed':['E','change',
    ['origin','A time offset and changes in speed'],
    ['_sign','A reversed axis and changes in speed'],
    ['_acceleration','Acceleration inferred from successive speed changes']],
  '02-01-apply':['1','change',
    ['slope','Interpolating between measured coordinates'],
    ['_origin','Initial position and a signed change']],
  '02-01-debug':['2','change',
    ['sign','Direction of change in a calibration'],
    ['_origin','An offset shared by every reading'],
    ['_slope','Gain of a displacement channel']],
  '02-02-debug':['E','change',
    ['operation','Slope and area of a position trace'],
    ['E*:interval','Placing the trigger in the middle of an interval'],
    ['slope','Position and local velocity'],
    ['E*:dimension','Units of a three-point velocity estimate']],
  '02-02-exit':['2','change',
    ['initial-condition','Initial velocity in a position command'],
    ['_derivative-order','Differentiating the quadratic term']],
  '02-04-concept':['P*','limits',
    ['bound&P:constraint','Whether a permitted limit has to be attained'],
    ['_objective','Choosing a cost to minimize'],
    ['inequality','Which side of a time limit is allowed']],
  '02-04-debug':['2','limits',
    ['constraint','Screening every performance limit'],
    ['_objective','Ranking the eligible settings']],
  '03-03-exit':['1','energy',
    ['initial-condition','Kinetic energy carried into an interval'],
    ['_energy','Signed change in kinetic energy']],
  '04-03-concept':['P*','balance',
    ['tension','Pin force on a stretched or compressed link'],
    ['line-of-action&P:line-of-action','The line joining the end pins'],
    ['equilibrium','Forces required at both ends of a loaded link']],
  '04-03-debug':['2','balance',
    ['line-of-action','Where the two unwanted force lines meet'],
    ['equilibrium','Removing both unwanted forces at once'],
    ['_axis','Direction of a force balance']],
  '04-03-mixed':['E','balance',
    ['determinacy','Stability beyond a matching count'],
    ['model-scope','Material data and independent balance equations'],
    ['mass-geometry','Member area and independence of constraints']],
  '04-04-apply':['1','balance',
    ['dimension','A dimensionless slip limit'],
    ['_inversion','Tangential and normal forces at slip']],
  '04-04-debug':['2','balance',
    ['moment','Moment balance and the location of normal support'],
    ['_pivot','Height of a horizontal push and its moment arm']],
  '05-01-apply':['1','materials',
    ['area-scale','Both dimensions of a rectangular section'],
    ['_sign','Signed stress in a solid section']],
  '05-01-concept':['P','materials',
    ['inversion','Direction of a stress ratio'],
    ['force-stress','Equal load and unequal loaded areas'],
    ['_length','Effect of test length on axial stress']],
  '05-01-debug':['2','materials',
    ['boundary','Force carried across one section of a link'],
    ['_scale','Kilonewtons and newtons in an area check']],
  '05-02-apply':['1','units',
    ['prefix','Fractional strain and microstrain'],
    ['_scale','Common stress units in Hooke’s law']],
  '05-02-concept':['P*','materials',
    ['plasticity','Permanent extension at zero force'],
    ['stiffness','Inferring stiffness from paired force and extension readings'],
    ['P:force-stress','Peak load and the evidence for permanent deformation']],
  '05-02-debug':['2','materials',
    ['slope','Initial proportional branch and onset of yielding'],
    ['_yield-ultimate','First yield and maximum engineering stress']],
  '05-04-concept':['P*','materials',
    ['uniform&P:distribution','Radial variation of torsional shear'],
    ['exponent','Power of radius in the local shear field'],
    ['axis','Where the twisting stress goes to zero']],
  '05-04-mixed':['E','materials',
    ['model-scope','Shape assumptions in torsional stress'],
    ['mass-geometry','Equal areas and torsional response'],
    ['_section-property','Bending and torsion properties']],
  '06-01-mixed':['2','change',
    ['slope','Zero shear and constant nonzero moment'],
    ['_load-center','Lever arm to the near point load']],
  '06-04-concept':['P','materials',
    ['orientation','Axial compression and sideways deformation'],
    ['sign','Tension and compression in stability'],
    ['P*:area','Weak bending axis of a column'],
    ['_axis','Comparing principal moments for column stability']],
  '07-01-concept':['P','motion',
    ['path','Accumulated angle and final orientation'],
    ['_sign','Positive angular direction'],
    ['_angle','Radians in a complete turn']],
  '07-01-mixed':['E','motion',
    ['radius&E*:radius','Instantaneous contact radius in rolling'],
    ['inversion','Angular speed at fixed surface speed'],
    ['state-force&E*:torque','Speed matching and torque readings'],
    ['E*:integration','Matching speed at an instant and over a turn history']],
  '07-02-debug':['E','motion',
    ['inversion','Rotational inertia and angular acceleration ratio'],
    ['_net-force','Equal torque on different rotational inertias'],
    ['_axis','Initial speed and the change in speed']],
  '07-03-concept':['P','motion',
    ['forcing','Free response after an initial disturbance'],
    ['dimension@0','Frequency and damping ratio'],
    ['dimension@1','Oscillations per second and translational speed'],
    ['P*:reciprocal','Period and frequency'],
    ['P*:cycle-count','Counting complete cycles in a trace']],
  '08-01-apply':['2','motion',
    ['constraint@0','Minimum output torque at a chosen tooth ratio'],
    ['constraint@1','Minimum output speed at a chosen tooth ratio']],
  '08-01-debug':['E','motion',
    ['reference','Tooth counts on opposite sides of the same mesh'],
    ['E*:event','One pulse per revolution and one per tooth'],
    ['_efficiency','Mesh frequency and power loss']],
  '08-03-debug':['E','materials',
    ['boundary&E*:local-global','Global clamp force and local contact loss'],
    ['constraint&E*:boundary','Whether the interface can lift away'],
    ['E*:dimension','Distinguishing bolt force from local pressure'],
    ['_contact','Local pressure requirement at each point']],
  '08-03-exit':['1','materials',
    ['reference','Choosing the pull increment as the reference load'],
    ['_load-share','Separating clamp relief from added bolt tension']],
  '08-04-apply':['1','materials',
    ['reference','Distinguishing the lost amplitude from the remaining allowance'],
    ['_mean','Accounting for the tensile mean stress']],
  '08-04-debug':['E','materials',
    ['reference','Spatially steady bending and a rotating material point'],
    ['geometry','Position of the gauge relative to the neutral axis'],
    ['model','Normal bending stress and torsional shear'],
    ['E*:amplitude','Alternating amplitude of a constant axial load']],
  '09-01-exit':['E','heat',
    ['E*:boundary','Electrical transfer and the location of the source'],
    ['work&E*:work','Boundary motion and mechanical work'],
    ['boundary&E*:heat>heat','Heat between parts inside an enclosure'],
    ['heat','Electrical work through an insulated enclosure']],
  '09-01-mixed':['2','heat',
    ['equilibrium','Inferring equilibrium from readings at selected points'],
    ['reference&local-reading','Replacing a temperature field with a chosen reading'],
    ['boundary','Heat exchange inferred from temperature readings'],
    ['axis','Temperature changes in space and time'],
    ['pressure-from-temperature>reference','Independent data needed to infer pressure']],
  '09-02-mixed':['E','heat',
    ['equilibrium','Equilibrium endpoints and a nonuniform transient'],
    ['reference','Initial vacuum and settled pressure'],
    ['_boundary','Fixed outer volume and the volume occupied by gas']],
  '09-03-debug':['1','energy',
    ['path','Weighting equal and opposite volume changes by the pressure on each stroke'],
    ['_sign','Following the work sign on each stroke']],
  '09-04-apply':['1','heat',
    ['inversion','Referencing the temperature difference to the hot reservoir'],
    ['_reference','Using the rejected fraction in the temperature ratio']],
  '09-04-concept':['P','heat',
    ['entropy','Equal energy transfers and unequal entropy changes'],
    ['rate','A transfer amount and its duration'],
    ['P*:temperature','Reservoir temperature and its entropy change'],
    ['P*:dimension','Entropy units and energy units']],
  '09-04-debug':['E','heat',
    ['entropy&E*:reversibility','Energy closure and entropy production'],
    ['E*:energy','Checking energy accounting over a complete cycle'],
    ['E*:limit','Comparing efficiency with the reversible limit']],
  '09-04-exit':['2','heat',
    ['entropy','Allowing for the compulsory heat rejection of a reversible engine'],
    ['_reference','Distinguishing maximum work from the shortfall']],
  '10-01-concept':['P*','flow',
    ['change','Pressure increase and final pressure'],
    ['ratio','Which depth belongs in the pressure ratio'],
    ['depth','Pressure changes below a free surface'],
    ['P:loss','Static pressure and flow resistance']],
  '10-01-exit':['1','flow',
    ['head','Converting pressure per density to elevation head'],
    ['_scale','Matching kilopascals to SI density and gravity']],
  '10-02-apply':['2','flow',
    ['inversion','Choosing the speed ratio for a downstream diameter'],
    ['_area-scale','Taking the square root of the area ratio']],
  '10-02-exit':['E','flow',
    ['sign','Assigning the sign of a free-surface change from the net flow'],
    ['_time','Converting a level rate from minutes to seconds']],
  '10-03-concept':['P*','flow',
    ['direction','Change of pressure with elevation at fixed speed'],
    ['speed','Canceling equal velocity heads'],
    ['_elevation','Elevation change in the mechanical energy balance']],
  '10-03-debug':['E','energy',
    ['work','Shaft work retained in the mechanical energy equation'],
    ['balance&E*:mass-energy','Mass continuity and mechanical energy'],
    ['E*:pressure','Static pressure change and total head change'],
    ['_loss','Internal losses through a machine']],
  '10-04-concept':['P*','flow',
    ['sign','Surplus or shortfall at a trial flow'],
    ['balance','Head supplied and required at the same rate'],
    ['P:boundary','Circuit demand and available pump head'],
    ['P:slope','Equality of head and equality of slope']],
  '10-04-exit':['1','flow',
    ['shape','Using squared flow to identify a quadratic loss coefficient'],
    ['_elevation','Subtracting static lift before finding pipe loss']],
  '10-04-mixed':['E','flow',
    ['boundary','Flow through existing parallel branches at fixed head'],
    ['constraint','Total rate supplied by a head regulator'],
    ['E*:boundary','Change of pressure drop at fixed total rate'],
    ['E*:exponent','Head loss and branch rate squared']],
  '11-01-apply':['1','heat',
    ['sign','Stepping from the cooler end to the hotter end of a path'],
    ['_reference','Converting a temperature rise to an endpoint reading']],
  '11-01-concept':['P','heat',
    ['gradient@0','Thickness and the size of the temperature gradient'],
    ['gradient@1','A fixed temperature difference and a changing gradient'],
    ['P*:resistance','Area and resistance of a layer'],
    ['P*:flux','Total heat rate and heat flux'],
    ['P*:area','The area factor in a heat rate']],
  '11-01-exit':['2','heat',
    ['sign','Reducing the available resistance by the fixed series contribution'],
    ['_budget','Separating the whole-path allowance from the remaining allowance']],
  '11-02-mixed':['E','heat',
    ['coefficient&E*:difference','Surface temperature rise in a rate comparison'],
    ['E*:coefficient','Convection coefficient in a rate comparison'],
    ['inversion','Canceling equal exposed areas'],
    ['E*:ratio','The product of convection coefficient and temperature difference'],
    ['P:coefficient','Direction of heat flow and the sign of the temperature difference']],
  '12-01-apply':['P','units',
    ['prefix','Converting a signed fit from millimeters to micrometers'],
    ['_sign','Subtracting the guided part from the available opening']],
  '12-02-debug':['P','units',
    ['prefix','Converting the full allowed width to micrometers'],
    ['_range','Distinguishing the two-sided interval from its half-width']],
  '12-03-mixed':['E','limits',
    ['tool-access@0&E*:access','Access from outside the printed part'],
    ['process','Layer settings and support removal'],
    ['tool-access@1&E*:support','Space for removal and a connected exit'],
    ['E*:reach','Reach through a bent internal passage']],
  '12-04-concept':['P','evidence',
    ['validation','Analytical agreement and physical validation'],
    ['uncertainty','Uncertainty in inputs after a numerical check'],
    ['P*:repeatability','Repeated computations and independent observations']],
  '12-04-debug':['2','evidence',
    ['validation','Numerical convergence and physical agreement'],
    ['certainty','Evidence for residual numerical error'],
    ['_convergence','Signed change under successive mesh refinements']],
}

type Response={pattern:string,decision:Decision}
const targets=new Map<string,Response[]>()
const origins=new Map<string,Decision>()
for(const [id,[source,cause,...roles]] of Object.entries(reviewed)){
  const card=reviews[id]
  if(!card)throw Error('Missing practice setup '+id)
  const target=roles.map(([signal,step])=>{
    const decision={cause,step}
    const [recipe,own]=signal.split('>')
    const rules=recipe.split('&')
    const code=(part:string)=>part.split(':').at(-1)!.replace(/^_/,'').split('@')[0]
    for(const rule of rules){
      if(rule.startsWith('_'))continue
      const [branch,pattern]=rule.includes(':')?rule.split(':'):[source,rule]
      const key=[id.slice(0,5),branch,pattern].join('/')
      if(origins.has(key))throw Error('Repeated assessment role '+key)
      origins.set(key,decision)
    }
    return {pattern:own??code(rules[0]),decision}
  })
  targets.set(id+':'+card[0],target)
}

export function practiceRole(item:Item,rule:Rule) {
  const branch=setupId(item)
  const target=targets.get(branch)
  const actual=(e:Rule)=>e.pattern===rule.pattern&&e.clue===rule.clue
  if(target){
    const role=target[item.errors.findIndex(actual)]
    return role?.pattern===rule.pattern?role.decision:undefined
  }
  const source=item.slot==='diagnostic'?'P':item.slot==='test1'?'1':item.slot==='test2'?'2':item.slot==='exam'?'E':null
  if(!source||!rule.pattern)return
  const origin=source+(branch.endsWith(':alternate')?'*':'')
  const matches=item.errors.filter(e=>e.pattern===rule.pattern)
  const index=matches.findIndex(actual)
  if(index<0)return
  const suffix=matches.length>1?'@'+index:''
  let signal=rule.pattern+suffix
  // The probe log has two distinct written versions. One asks whether
  // a local reading represents the gas. The other asks what can be
  // inferred from two sensors that agree at two sample times.
  if(item.id==='09-01-test2'&&!item.figure){
    const signature=item.errors.map(e=>e.pattern).join('/')
    if(signature==='equilibrium/reference/boundary'&&signal==='boundary')signal='local-reading'
    else if(signature==='equilibrium/boundary/reference'&&signal==='reference')signal='pressure-from-temperature'
    else if(!['equilibrium/reference/boundary','equilibrium/boundary/reference'].includes(signature))return
  }
  return origins.get([item.skill,origin,signal].join('/'))
}
