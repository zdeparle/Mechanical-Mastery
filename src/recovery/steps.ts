import type {Item} from '../bank/types'
import {checkCard} from '../bank/checks'
import {practiceRetakeTitle,setupId,setupLabel} from '../bank/scenario'
import {isPracticeSlot} from '../bank/blueprint'
import {titleFor} from '../course/catalog'

/** The broad headings serve the filter only. For evidence we compare the
 * specific step on a particular skill, never membership in one of these lists.
 * Each line gives the bank signal followed by a learner-facing phrase. */
const groups = [
  ['units','Units, scale and ratios',`
arc-units Radian measure for rim travel
dimension Physical dimensions
quantity The measured quantity
quantity-unit Quantity and unit
unit Unit conversion
prefix Unit prefix
time-base Time units
percent Percent and fraction
area-scale Area and its scale
volume-scale Volume conversion
scale Scale factor
scaling Change of scale
ratio Ratio
inversion Which way a quantity changes
inverse Inverse relation
reciprocal Reciprocal
factor Scale factor
factor-two Factor of two
exponent Exponent
root Square root
logarithm Logarithm
fraction Fraction of a starting value
difference Difference between readings
sum Adding contributions
rounding Rounding and whole parts
operation Choice of operation
double-count Counting a contribution twice
multiplicity Number of contributing parts`],
  ['direction','Direction, coordinates and reference values',`
axis Choice of axis
frame Frame of reference
origin Coordinate origin
reference Reference value
baseline Starting level
offset Offset from the reference
absolute Absolute reading
direction Direction
observer Velocity in the observer’s frame
final-sense Direction of motion after both impulses
sign Sign convention
reverse Reversing direction
reversal Change of direction
orientation Orientation
magnitude Magnitude
vector-sum Vector addition
projection Projection onto an axis
component Vector component
angle Angle and its reference
relative-motion Relative motion
cancellation Opposing contributions
symmetry Conditions for symmetry`],
  ['change','Graphs, rates and accumulation',`
stagger Time elapsed before the second release
release-speed Velocity already present at release
level-rate Matching values and unequal one-sided rates
incoming-rate Incoming rate versus a change at the switch
rate-order Order of subtraction across a switch
clock-origin Which clock to use for a local slope
rate-change Comparing both one-sided rates
axis-scale Scale of a plot
slope Slope of a trace
intercept Intercept
slope-area Slope and area
integration Accumulated change
derivative-order Order of a derivative
mean-instant Average and instantaneous values
average-local Average and local values
local-global Local and overall behavior
local Local behavior
weighting Weights in an average
one-sided One-sided readings
smoothness Smoothness at a point
extremum Local maximum or minimum
duration Duration
interval Time or distance interval
interval-count Number of intervals
time Elapsed time
change Change from the initial value
initial-condition Starting condition
rate Rate of change
rate-state Rate and accumulated quantity
path Dependence on the path
shape Shape of the trace
turning-point Turning point
position-velocity Position and velocity
velocity-acceleration Velocity and acceleration
speed Speed
acceleration Acceleration
distance Distance
displacement Displacement
peak-average Peak and average values
free-fall Free fall
event Order of events
time-constant Time constant
decay Rate of decay`],
  ['geometry','Geometry and load placement',`
geometry Shape and dimensions
alignment Alignment
area Area
length Length
radius Radius
diameter Diameter
depth Depth
volume Volume
distance-power Power of a distance
length-power Power of a length
area-inertia Area and second moment
local-inertia Centroidal second moment
mass-geometry Mass and geometry
section-property Section property
first-second First and second moments
fixed-area Fixed area
fixed-width Fixed width
weak-axis Weak axis
span Support spacing
load-center Resultant load position
location Location
distribution Distribution along the part
void Removed material
collinearity Alignment of action lines
parallel Parallel arrangement
series Series arrangement
series-parallel Series and parallel arrangements
parallel-branch Parallel branch
shared-path Shared path
gap Gap between parts`],
  ['balance','Forces and moments',`
couple-origin Effect of a reference point on a pure couple
force-origin Signed arm from the reporting point to a force
load-systems Effect of moving the reporting point for different resultants
force Force
net-force Resultant force
force-motion Force and motion
state-force State of motion and force
velocity-force Velocity and force
action-reaction Interaction pair
interaction Interacting bodies
equilibrium Equilibrium
joint-equilibrium Forces at a joint
balance Balance of contributions
determinacy Sufficiency of the equilibrium equations
compatibility Compatibility of displacements
support Support conditions
reaction Support reaction
contact Contact condition
friction Friction
friction-area Friction and contact area
friction-cap Limiting friction
tension Tension
weight Weight
mass Mass
mass-gravity Mass and weight
rest Conditions at rest
line-of-action Line of action
moment-arm Moment arm
arm Perpendicular distance
moment Moment about a point
couple Applied couple
pivot Choice of pivot
torque Torque
net-torque Resultant torque
cut Forces at a cut
equivalence Equivalent loads
moving-support Motion of a support
load Applied load
rigidity Rigid-body assumption`],
  ['energy','Energy, work and momentum',`
last-pulse Momentum magnitude after the last impulse
pulse-record Signed momentum through both intervals
energy Energy
energy-balance Energy balance
energy-limit Available energy
energy-force Force and energy
energy-momentum Energy and momentum
momentum-energy Momentum and energy
momentum Momentum
mass-ratio Relative masses
force-impulse Force and impulse
work Mechanical work
net-work Net work
work-power Work and power
power-speed Power and shaft speed
efficiency Efficiency
conservation Conservation law
mass-energy Mass and energy balances`],
  ['materials','Stress, stiffness and connections',`
old-lag Change in elastic lag under a new operating load
shaft-change Torsional stiffness of a replacement shaft
twist-power Diameter dependence of twist and shear stress
section-stress Stress change from a new section modulus
section-sag Deflection change from a new flexural rigidity
section-pair Distinct section properties for stress and sag
strength Material strength
stiffness Stiffness
equilibrium-stiffness Equilibrium and stiffness
strength-stiffness Strength and stiffness
force-stress Force and stress
stress Stress
stress-sag Stress and deflection
stress-twist Shear stress and twist
strain-extension Strain and extension
strain-limit Strain limit
strain-stress Strain and stress
thermal-strain Thermal strain
thermal Thermal expansion
plasticity Plastic deformation
recovery Elastic recovery
yield First yield
yield-ultimate Yield and ultimate strengths
load-share Load sharing
preload Initial tension
mean Mean value
mean-stress Mean stress
range Full range
range-amplitude Range and amplitude
amplitude Amplitude
imperfection Geometric imperfection`],
  ['motion','Rotation, gearing and vibration',`
step-phase Time to the first opposite phase
step-decay Unequal step sizes after amplitude decay
step-order Which step loses amplitude before cancellation
step-interval Amplitude retained over a half cycle
inertia Inertia
angular-linear Rotation and linear motion
radial Radial component
wrap Rotation across a full turn
tooth-count Gear tooth count
compound Coupled gear stages
idler Idler gear
loss-speed Losses and speed ratio
cycle-count Number of cycles
half-cycle Half cycle
half-period Half period
angular-frequency Angular frequency
frequency-period Frequency and period
frequency-decay Frequency and decay
forcing External forcing
resonance Resonance
coefficient Model coefficient
critical Critical condition
critical-damping Critical damping
overdamped Overdamped motion`],
  ['flow','Pressure and flow',`
curve-gap Different head losses from shutoff to the same flow
duty-head Operating head versus shutoff head
intercept-change Change in the intercept between fan curves
fall-order Which fan loses more head as flow rises
pressure Pressure
force-pressure Force and pressure
weight-pressure Weight and pressure
head Pressure head
velocity-head Velocity head
pressure-speed Pressure and speed
density Density
mass-volume Mass and volume
flow-speed Flow rate and speed
continuity Continuity
elevation Elevation
loss Losses
branch Branch flow
pump-curve Pump curve
intersection Operating point
shutoff Pump shutoff`],
  ['heat','Thermodynamics and heat transfer',`
fin-credit Effective area of the fin surfaces
film-limit Whole coefficient and the base temperature limit
film-minimum Lowest whole setting for a finned cooler
heat Heat transfer
heat-temperature Heat and temperature
temperature Temperature
temperature-difference Temperature difference
temperature-power Power of temperature
absolute-temperature Absolute temperature
ambient Ambient temperature
surface Surface condition
state Thermodynamic state
state-path State and path
cycle Return to the initial state
storage Stored energy
extensive Extensive property
intensive Intensive property
amount Amount of substance
volume-weight Volume weighting
adiabatic Adiabatic boundary
entropy Entropy
heat-entropy Heat and entropy
reservoir Reservoir
reversibility Reversibility
irreversible Irreversible process
resistance Resistance
conductivity Thermal conductivity
flux Heat flux
gradient Temperature gradient
fin-area Fin area
area-weight Area weighting
emission-net Emission and net exchange
absorption Absorption
emissivity Emissivity
radiation Radiation exchange
transient Transient response`],
  ['limits','Limits, fit and manufacture',`
bound Bound on a quantity
inequality Direction of an inequality
constraint Design constraint
objective Design objective
optimization Choice of optimum
selection Selection rule
endpoint Endpoint of the allowed range
limit Limiting condition
threshold Threshold
budget Remaining allowance
first-limit First limit reached
ranking Ranking alternatives
extremes Extreme values
worst-case Worst case
nominal Nominal size
base Reference for a percentage
reach Reach
tool-access Tool access
tool-radius Tool radius
access Access for manufacture`],
  ['model','Model boundaries and assumptions',`
model Choice of model
model-scope Model assumptions
boundary System boundary
isolation Isolated system
process Process assumptions
steady Steady conditions
uniform Uniformity
linearization Linear approximation
nonlinearity Nonlinear response
independent Independent conditions`],
  ['evidence','Measurement and evidence',`
calibration Calibration
verification Verification
validation Validation
observable Observable quantity
convergence Convergence
extrapolation Extrapolation
uncertainty Uncertainty
correlation Correlation
measurement Measurement
confounding Confounding factors
repeatability Repeatability
resolution Measurement resolution
spread Spread of measurements
noise Measurement noise
bias Measurement bias
leakage Independence of test data
evidence Scope of the evidence
certainty Strength of the conclusion
censoring Incomplete test history
causality Availability of a reading`],
  ['unknown','No specific step identified','']
] as const

export type Cause = typeof groups[number][0]
export const causes = groups.map(([id,label])=>({id,label}))
const terms = new Map<string,{cause:Cause,step:string}>()
for(const [cause,,text] of groups) {
  for(const line of text.trim().split('\n')) {
    if (!line) continue
    const [signal,...words]=line.split(' ')
    if (terms.has(signal)) throw Error('Duplicate retrieval signal '+signal)
    terms.set(signal,{cause,step:words.join(' ')})
  }
}
/** A tag has a fixed meaning within one skill. The same compact tag can
 * describe very different decisions in different chapters. A “coefficient”
 * in a fan test and a “coefficient” in ring-down belong in different filters. */
type Detail=Partial<Record<string,[Cause,string]>>
const local:Record<string,Detail>={
  '01-01':{inversion:['units','Number of units in a fixed quantity']},
  '01-02':{path:['geometry','Path length and endpoint offset'],reference:['direction','Motion relative to the platform'],inversion:['direction','Component and full vector']},
  '01-03':{path:['change','Distance and signed travel'],reference:['direction','Starting and ending positions']},
  '01-04':{inertia:['change','Motion at release']},
  '02-01':{inversion:['change','Order of rise and run'],boundary:['model','Which object gains material']},
  '02-02':{continuity:['change','Slope through a turning point']},
  '02-03':{path:['change','Distance and signed area'],boundary:['model','Amount remaining in the tank']},
  '03-01':{boundary:['balance','Forces on the chosen body'],inertia:['balance','Forces during coasting']},
  '03-02':{inversion:['change','Speed change and elapsed time'],boundary:['balance','Which body feels the force'],'velocity-force':['balance','Direction of the net force during braking']},
  '03-03':{inversion:['energy','Input and useful output'],rate:['energy','Power and delivered energy'],'net-work':['energy','Work of the supporting force during descent']},
  '03-04':{boundary:['energy','Impulse on each body'],inversion:['energy','Mass and shared velocity']},
  '04-01':{sign:['direction','Sense of rotation'],projection:['balance','Force component and lever arm'],inversion:['balance','Arm length and balancing force']},
  '04-02':{boundary:['balance','Permitted support reactions'],reverse:['balance','Which end carries more load'],inversion:['balance','Moment arms of the applied loads']},
  '04-03':{boundary:['balance','Forces at the isolated joint']},
  '04-04':{inversion:['limits','Friction coefficient and sliding limit']},
  '05-01':{inversion:['materials','Force per unit area'],boundary:['materials','Specimen and grip movement'],reference:['materials','Starting gauge length'], 'area-scale':['geometry','Area of the loaded section']},
  '05-02':{inversion:['materials','Modulus and slope'],reference:['materials','Unloaded gauge length'],offset:['materials','Offset for proof stress']},
  '05-03':{inversion:['materials','Stiffness and extension'],boundary:['materials','Flexibility of the test frame'],reference:['materials','Original stiffness'],'strength-stiffness':['materials','Length and stiffness of an elastic tie']},
  '05-04':{inversion:['materials','Twist and torsional stiffness']},
  '06-01':{sign:['direction','Signed shear at a beam cut'],couple:['balance','Shear and moment jumps at a point couple']},
  '06-02':{reference:['geometry','Distances within the section'],axis:['geometry','Offset from a section’s reference axis']},
  '06-03':{inversion:['materials','Flexural rigidity and sag'],load:['balance','Change in the applied force']},
  '06-04':{inversion:['materials','Length and buckling load']},
  '07-01':{path:['motion','Total angular travel'],inversion:['motion','Path speed at different radii'],'derivative-order':['motion','Tangential acceleration at steady speed'],radial:['motion','Inward acceleration at startup']},
  '07-02':{resistance:['motion','Resisting torque'],inversion:['motion','Torque and angular acceleration'],'net-force':['motion','Resultant torque']},
  '07-03':{angle:['motion','Angular frequency and hertz'],inversion:['motion','Mass, stiffness and natural frequency']},
  '07-04':{reference:['motion','Fraction of motion remaining'],inversion:['motion','Frequency and damping'],coefficient:['motion','Damping factor'],decay:['motion','Peak heights with and without damping']},
  '08-01':{inversion:['motion','Input and output ratio'],reference:['energy','Fraction of output delivered'],event:['motion','Turns and tooth engagements'],boundary:['energy','Location in the gear train']},
  '08-02':{inversion:['materials','Preload and bolt flexibility'],reference:['materials','Change from installed preload'],boundary:['materials','Torque calibration conditions']},
  '08-03':{inversion:['materials','Applied pull and preload'],reference:['materials','Load increment above preload'],boundary:['balance','Which part carries the load']},
  '08-04':{reference:['materials','Midline of the stress cycle'],inversion:['materials','Load ratio and load multiplier'],range:['materials','Stress range and amplitude'],mean:['materials','Mean stress']},
  '09-01':{inversion:['heat','Specific volume and density'],reference:['heat','Initial and swept volume'],rate:['heat','Mass transfer rate'],sign:['direction','Sign in a mass balance']},
  '09-02':{inversion:['heat','Pressure and volume ratios'],reference:['heat','Starting gas state'],boundary:['heat','Gas accessible to each vessel'],shape:['heat','Shape of a gas path'],absolute:['heat','Absolute temperature in the gas law']},
  '09-03':{path:['energy','Work along a path'],reference:['energy','Pressure baseline'],sign:['direction','Direction of heat and work']},
  '09-04':{reference:['heat','Heat rejected and useful work'],inversion:['heat','Cooling and required work'],shape:['heat','Reversible comparison path'],boundary:['heat','Entropy change of both reservoirs']},
  '10-01':{depth:['flow','Vertical depth'],inversion:['flow','Column height and density'],reference:['flow','Pressure at the surface']},
  '10-02':{inversion:['flow','Flow area and mean speed'],reference:['flow','Flow through a branch'],independent:['flow','Independent branch information'],'area-scale':['flow','Flow area and bore diameter']},
  '10-03':{reference:['flow','Pressure difference and pressure level'],inversion:['energy','Hydraulic and input powers']},
  '10-04':{reference:['flow','Reading the operating point'],inversion:['flow','Flow and loss coefficient'],shape:['flow','Shape of a loss curve']},
  '11-01':{contact:['heat','Thermal contact'],inversion:['heat','Resistance and temperature drop'],reference:['heat','Temperatures on each face']},
  '11-02':{coefficient:['heat','Convection coefficient'],reference:['heat','Surface and air temperatures'],'area-scale':['heat','Exposed surface area'],sign:['direction','Direction of heat across a surface']},
  '11-03':{reference:['heat','Coated fraction'],inversion:['heat','Emissivity and radiation'],'area-scale':['heat','Area exchanging radiation']},
  '11-04':{reference:['heat','Temperature above ambient'],inversion:['heat','Time constant and decay rate'],'area-scale':['heat','Exposed cooling area']},
  '12-01':{reference:['limits','Tight and loose limits'],inversion:['limits','Clearance lost per degree']},
  '12-02':{reference:['limits','Nominal gap and its limits'],boundary:['limits','Contributions to a tolerance stack'],shape:['evidence','Variance and standard uncertainty'],range:['limits','Width of the allowed interval'],cancellation:['limits','Opposing deviations and the worst-case stack']},
  '12-03':{surface:['limits','Finish at a supported face'],reference:['limits','Nominal and worn tool size'],inversion:['limits','Size before and after shrinkage'],support:['limits','Manufacturing support'],range:['limits','Dimensional range']},
  '12-04':{reference:['evidence','Reference measurement'],rate:['evidence','Sensitivity to one input'],range:['evidence','Range of available evidence']}
}
export function stepFor(signal?:string,skill?:string):{cause:Cause,step:string}{
  const table=skill&&Object.hasOwn(local,skill)?local[skill]:undefined
  const special=signal&&table&&Object.hasOwn(table,signal)?table[signal]:undefined
  if(special)return {cause:special[0],step:special[1]}
  return terms.get(signal??'')??{cause:'unknown',step:'No specific step identified'}
}

/** Older item records use the same short tag for several distinct decisions
 * inside one lesson. For instance, a gas-volume datum has no bearing on the
 * zero of a pressure gauge. Split those uses before comparing responses.
 * A star denotes the second authored setup, independent of form and seed. */
const distinctions:Record<string,Partial<Record<string,[Cause,string,shared?:string]>>>={
  '01-01/dimension':{diagnostic:['units','Dimensions of a speed']},
  '01-01/inversion':{
    transfer:['units','Converting pixel counts to distance'],
    'transfer*':['units','Delivery rate and bead width']
  },
  '01-03/origin':{diagnostic:['change','Travel time for a round trip']},
  '01-03/reference':{test2:['direction','Relative approach of two carts']},
  '02-01/sign':{
    'concept*':['change','Time order of two observations'],
    'exit*':['change','Speed magnitude on opposite slopes'],
    test2:['evidence','Direction and scale of the encoder readings']
  },
  '02-02/initial-condition':{
    test1:['change','Starting position for a tangent estimate'],
    test2:['change','Velocity at the start of the move'],
    transfer:['change','Initial and current pressure rates']
  },
  '02-04/constraint':{
    diagnostic:['limits','Distinguishing a limit from an objective'],
    apply:['limits','Speed cap on a triangular move'],
    debug:['limits','A stationary point outside the permitted interval'],
    test2:['limits','Testing each trial against both limits'],
    'mixed*':['limits','Ranking feasible settings with a second objective']
  },
  '03-02/boundary':{'transfer*':['balance','Forces in steady and accelerating runs']},
  '03-02/inversion':{'transfer*':['balance','Mass from two force readings']},
  '03-04/boundary':{
    debug:['energy','Impulse on the cart and on the wall'],
    transfer:['energy','Horizontal momentum of the pair','pair'],
    exam:['energy','Horizontal momentum of the pair','pair'],
    'exam*':['energy','Horizontal momentum of the pair','pair']
  },
  '04-03/boundary':{'mixed*':['balance','External loads on a link']},
  '04-03/model-scope':{
    concept:['model','Loads for which a truss member carries no force'],
    debug:['model','Whether a member can carry compression'],
    mixed:['model','Conditions for a two-force member'],
    exam:['balance','Determining bar forces from equilibrium']
  },
  '04-04/inversion':{debug:['balance','Push height and tipping force']},
  '05-01/inversion':{'concept*':['materials','Extension per unit gauge length']},
  '05-01/sign':{'transfer*':['materials','Subtracting grip travel']},
  '05-01/reference':{debug:['materials','Area before loading','area'],mixed:['materials','Area before loading','area']},
  '05-01/boundary':{
    test2:['balance','Load carried by one section','section'],mixed:['materials','Required specimen readings'],
    exam:['balance','Load carried by one section','section']
  },
  '05-02/inversion':{exit:['materials','Yield force and section area'],'transfer*':['materials','Length for an allowed strain']},
  '05-03/sign':{'transfer*':['materials','Subtracting test frame compliance']},
  '06-01/sign':{
    exit:['direction','Sign of the bending moment','moment'],
    transfer:['direction','Sign of the bending moment','moment'],
    exam:['change','Direction of change in the moment diagram']
  },
  '06-02/axis':{
    'diagnostic*':['geometry','Bending axis and section depth','depth'],
    apply:['geometry','Bending axis and section depth','depth'],
    test2:['geometry','Centroid after removing material']
  },
  '07-01/sign':{debug:['direction','Direction of radial acceleration']},
  '07-01/path':{
    diagnostic:['motion','Signed sweep through a full turn'],
    concept:['motion','Travel per turn at different radii']
  },
  '07-01/radius':{
    concept:['motion','Rim speed and acceleration at different radii'],
    debug:['motion','Angular acceleration on a steadily spinning roller'],
    transfer:['motion','Pulley diameter and distance per turn'],
    exam:['motion','Speed command at a changing roll radius'],
    'exam*':['motion','Film speed at the current outer radius']
  },
  '07-02/sign':{test1:['motion','Inertia of masses on opposite sides of an axis']},
  '07-03/inversion':{apply:['motion','Period and frequency']},
  '07-04/inversion':{
    transfer:['motion','Period and frequency'],'transfer*':['motion','Gain and damping'],
    exam:['motion','Decay rate and time to settle']
  },
  '08-01/reference':{exam:['motion','Gear turns and tooth engagements']},
  '08-02/inversion':{
    concept:['materials','Torque factor and preload','torque'],debug:['materials','Torque factor and preload','torque'],
    'mixed*':['materials','Torque factor and preload','torque'],exam:['materials','Torque factor and preload','torque']
  },
  '08-03/boundary':{exam:['model','Modeling contact loss','contact'],'exam*':['model','Modeling contact loss','contact']},
  '08-03/preload':{
    diagnostic:['materials','Initial compression before a separating load','closed'],
    apply:['materials','Increment and total bolt tension'],
    debug:['materials','Bolt tension after the joint opens'],
    mixed:['materials','Starting tension on a bolt load curve']
  },
  '08-03/constraint':{
    transfer:['limits','Required remaining compression'],test2:['limits','Bolt tension limit'],
    exam:['model','Motion allowed by a restraint']
  },
  '08-04/reference':{
    test1:['materials','Available alternating stress'],exam:['materials','Stress at a point on a rotating axle']
  },
  '09-01/reference':{debug:['flow','Gauge and absolute pressure'],test2:['heat','Temperature of a system in equilibrium']},
  '09-01/sign':{debug:['direction','Sign of a pressure below ambient']},
  '09-01/boundary':{
    test2:['heat','Temperature at a boundary and inside a system'],
    exam:['energy','Energy transfers inside a system','internal'],
    'exam*':['energy','Energy transfers inside a system','internal']
  },
  '09-02/absolute':{debug:['flow','Absolute pressure in the gas law']},
  '09-02/reference':{
    debug:['flow','Gauge and absolute pressure'],transfer:['heat','Fraction of the gas lost'],
    exam:['heat','Reference for the gas pressure']
  },
  '09-03/reference':{mixed:['energy','Energy change between two states']},
  '09-04/inversion':{test1:['heat','Reservoir temperature ratio']},
  '09-04/boundary':{transfer:['heat','Cooling load and rejected heat']},
  '09-04/cycle-count':{'transfer*':['energy','Meter totals and energy per cycle']},
  '09-04/energy-balance':{'transfer*':['energy','Heat input from both recorded outputs']},
  '09-04/energy-limit':{'transfer*':['heat','Heat that must still reach the sink']},
  '09-04/heat':{'transfer*':['heat','Minimum rejection and additional work']},
  '09-04/reference':{
    'transfer*':['energy','Extra work available at the reversible limit','gain'],
    test2:['energy','Extra work available at the reversible limit','gain']
  },
  '10-01/inversion':{'transfer*':['flow','Piston force and area']},
  '10-01/reference':{mixed:['flow','Level difference across a U-tube']},
  '10-02/inversion':{mixed:['flow','Density and gas volume rate']},
  '10-03/factor':{debug:['flow','Darcy and Fanning factors'],transfer:['flow','Coefficient of dynamic pressure']},
  '10-03/work':{
    debug:['flow','Kinetic energy per unit weight'],exam:['energy','Shaft work in a pump balance']
  },
  '10-04/reference':{debug:['flow','Flow in the requested branch'],transfer:['flow','Change in pump curve intercept']},
  '10-04/boundary':{
    diagnostic:['flow','Head supplied at a given flow'],concept:['flow','What determines branch resistance'],
    mixed:['model','Permitted flow direction'],exam:['flow','Fixed pressure across parallel branches'],
    'exam*':['flow','Fixed total flow through parallel branches']
  },
  '10-04/constraint':{
    transfer:['flow','Required flow through a filter'],test2:['limits','Meeting flow and head requirements'],
    exam:['flow','Controlled pressure and adjustable flow']
  },
  '11-04/steady':{
    diagnostic:['heat','Temperature after a long unpowered rest'],
    apply:['heat','Remaining temperature gap after one time constant','finite'],
    test2:['heat','Remaining temperature gap after one time constant','finite']
  },
  '12-01/sign':{mixed:['limits','Near and far gaps of an offset shaft']},
  '12-01/reference':{
    debug:['limits','Limits of a one-sided tolerance'],test1:['limits','Basic size and deviations'],
    test2:['heat','Temperature change and final temperature'],mixed:['limits','Gap after eccentricity'],
    transfer:['heat','Rise from the drawing temperature']
  },
  '12-02/boundary':{mixed:['evidence','Measurement system and functional tolerance'],'exam*':['limits','Limits of the acceptance interval']},
  '12-02/sign':{test2:['evidence','Signs when combining independent variances']},
  '12-02/uncertainty':{
    apply:['limits','A hard bound on a stack','bound'],transfer:['limits','A hard bound on a stack','bound'],
    test2:['evidence','Independent standard uncertainties']
  },
  '12-03/boundary':{
    concept:['limits','Location of a support scar'],apply:['limits','Space for the pocket opening'],
    transfer:['limits','Width removed by a cut'],'transfer*':['limits','Inside and outside tool paths']
  },
  '12-03/range':{apply:['limits','Full width of printed paths'],test2:['limits','Variation in blank width']},
  '12-03/tool-access':{exam:['limits','Access for removing temporary supports']},
  '12-04/uncertainty':{
    diagnostic:['evidence','Gauge accuracy'],exit:['evidence','Hard bounds on the discrepancy'],
    test1:['evidence','Independent standard uncertainties']
  },
  '12-04/reference':{transfer:['evidence','Size of the input change'],test1:['evidence','Normalization of the discrepancy']}
}
function distinction(item:Item,signal?:string){
  const group=item.skill+'/'+signal
  const branches=Object.hasOwn(distinctions,group)?distinctions[group]:undefined
  // A dedicated practice check can revisit a retired transfer error.
  const slot=checkCard(item)?.[1]==='transfer'?'transfer':item.slot+(setupId(item).endsWith(':alternate')?'*':'')
  const branch=branches&&Object.hasOwn(branches,slot)?branches[slot]:undefined
  if(branch)return {key:branch[2]??slot,cause:branch[0],step:branch[1]}
  return {key:'',...stepFor(signal,item.skill)}
}
export function assessedStep(item:Item,signal?:string){
  const {cause,step}=distinction(item,signal)
  return {cause,step}
}
export function sameStep(a:Item,b:Item,signal:string){
  if(a.skill!==b.skill)return false
  const source=distinction(a,signal),target=distinction(b,signal)
  return source.cause!=='unknown'&&source.key===target.key
}

/** These titles name the work in the six available families without disclosing
 * a method, a measured value, a correct option or the wording of a test.
 * Column order is concept, apply, debug, exit and mixed. */
type Titles=[string,string,string,string,string]
const tasks:Record<string,Titles>={
  '01-01':['Change the display unit','Read a parcel crossing','Review a size conversion','Find the travel before a brake engages','Recover missing recorder labels'],
  '01-02':['Turn a vector or its axes','Resolve an angled move','Check a robot’s reported offset','Command a move between two points','Change the direction of a move'],
  '01-03':['Read a position trace','Track a parcel that turns back','Audit a cart’s average speed','Read velocity across a reversal','Choose a use for a velocity log'],
  '01-04':['Compare two falling objects','Follow a parcel off a belt','Check acceleration through a reversal','Locate a launched marker','Sequence a ball’s flight'],
  '02-01':['Change a motion recording','Read two carriage observations','Review a motion report','Compare three speeds','Match traces to motion'],
  '02-02':['Examine a turning point','Find a focus stage’s live velocity','Question a velocity estimate','Read nearby position samples','Choose a sampling interval'],
  '02-03':['Read a motion trace','Track a full camera move','Audit the distance logger','Find the final camera coordinate','Plan the steps for a motion log'],
  '02-04':['Choose within a permitted interval','Time a triangular move','Review a solver’s proposed duration','Choose a low-cost duration','Compare feasible controller settings'],
  '03-01':['Choose an isolated body','Build a sliding block’s force diagram','Inspect a force sketch','Draw forces on a moving parcel','Match contacts and forces'],
  '03-02':['Compare two carts','Predict a driven cart’s acceleration','Check a lift’s support force','Size a sled brake','Interpret a cart slowing down'],
  '03-03':['Compare stopping tests','Find the work of a sloped pull','Check a pusher’s power entry','Find the braking force','Read work and motion records'],
  '03-04':['Compare bumper tests','Calculate a bumper force','Check a rebound record','Predict motion after a pulse','Decide what a latch log can tell you'],
  '04-01':['Read a pair of forces','Find the moment of an angled pull','Check the permitted pull angles','Find the moment at a gripper pivot','Change the turning effect of a force'],
  '04-02':['Examine a three-support rail','Find the support forces on a truss','Review a plank under several loads','Resolve a support reaction','Build a beam’s force diagram'],
  '04-03':['Inspect a truss joint','Calculate tie tension','Read a solver’s signed member force','Find the force in a diagonal brace','Test a two-force model'],
  '04-04':['Watch a case begin to tip','Find the onset of sliding','Check a cabinet’s tipping load','Compare the limits on a stand','Revise a base or its contact'],
  '05-01':['Compare two gauge readings','Reduce a tensile test','Check a stress report','Read a compression test','Interpret a specimen record'],
  '05-02':['Compare two alloys','Find an elastic modulus','Check the strain after unloading','Find a latch’s yield load','Read a material test result'],
  '05-03':['Compare linked bars','Find how much a tie stretches','Check two parallel bars','Analyze a pair of ties in series','Match changes in an elastic tie'],
  '05-04':['Lengthen a shaft','Find the largest shear stress','Check the reported twist angle','Choose a stock shaft diameter','Modify a loaded shaft'],
  '06-01':['Read an unloaded beam interval','Calculate forces at a cut','Check a draft beam diagram','Sketch a moment diagram','Interpret features in a beam diagram'],
  '06-02':['Reflect an area across an axis','Calculate a rectangle’s second moment','Check the reference axis for a rib','Locate a section centroid','Order a composite section calculation'],
  '06-03':['Change a guide section','Predict an inspection sled’s drop','Review a rotated rail calculation','Check a scanning head’s guide','Compare rail design changes'],
  '06-04':['Lengthen a post','Find a strut’s critical load','Check the restraint on a mast','Choose a bending plane','Test a column model'],
  '07-01':['Compare marks on a disk','Convert a spindle reading','Check a rotor marker’s acceleration','Find the angle of a pulley ramp','Match readings on a roller'],
  '07-02':['Follow torque on a spinning rotor','Predict a servo’s acceleration','Audit a disk inertia entry','Size a drive for a speed ramp','Change the drive response'],
  '07-03':['Change mass or stiffness','Predict a print head’s frequency','Check a log of successive peaks','Choose a toolhead mount','Compare two carriage designs'],
  '07-04':['Compare vibration frequencies','Find the response after a tap','Review a sequence of crests','Calculate a driven response','Classify vibration records'],
  '08-01':['Change a gear train','Calculate a gear pair’s output','Check an idler calculation','Find a compound train’s output','Trace energy through two stages'],
  '08-02':['Compare two bolt installations','Estimate installed tension','Check a preload interval','Use a tie bolt’s measured stretch','Review a torque calibration'],
  '08-03':['Track the load on a closed joint','Find bolt and clamp forces','Check the joint after opening','Find the onset of separation','Sketch the bolt tension curve'],
  '08-04':['Classify hinge pin histories','Screen a link for fatigue','Recover a signed stress cycle','Find the alternating stress in a bolt','Assess a coupon test log'],
  '09-01':['Read a piston record','Calculate the gas volume after a stroke','Check a pressure reference','Complete a state table','Choose a system boundary'],
  '09-02':['Change a gas sample’s state','Find absolute cylinder pressure','Audit a heated bottle calculation','Follow a gas through a piston stroke','Compare three gas records'],
  '09-03':['Trace energy at a boundary','Balance a compression stroke','Review a pressure–volume log','Calculate heat during expansion','Compare paths between two states'],
  '09-04':['Inspect a thermodynamic cycle','Track entropy in a reservoir','Review an efficiency estimate','Check the entropy of a full cycle','Assess an expansion into vacuum'],
  '10-01':['Compare liquid columns','Find the pressure at a tank tap','Check a sloping pipe calculation','Calculate pressure below two layers','Read a U-tube'],
  '10-02':['Compare two branches','Calculate mean coolant speed','Reconcile a return meter','Set the split between two hoses','Follow gas through a compressor'],
  '10-03':['Compare pressure taps','Calculate the outlet pressure','Audit a friction worksheet','Check a pressure drop on a rising line','Predict an outlet jet'],
  '10-04':['Connect two restrictions','Find pump flow and head','Correct a parallel hose calculation','Check a loop with two restrictions','Predict how a pump responds to its circuit'],
  '11-01':['Inspect temperatures across layers','Find the drop through a thermal pad','Review a chip’s heat path','Infer an interface resistance','Compare paths through an enclosure'],
  '11-02':['Change the airflow over a plate','Find the heat rate from a lid','Check a finned sink calculation','Size the cooling of a housing','Evaluate a change to a fan'],
  '11-03':['Compare a surface with its surroundings','Find a panel’s net radiation','Audit a radiation worksheet','Estimate emissivity from a vacuum test','Change conditions in a chamber'],
  '11-04':['Read a temperature change','Read a module’s cooldown','Check a single-temperature model','Estimate a block’s response time','Match thermal response records'],
  '12-01':['Classify three fits','Find both ends of a clearance interval','Read a one-sided tolerance','Choose a nominal tongue size','Assess an offset shaft'],
  '12-02':['Compare spacer stacks','Find the smallest endplay','Check a gap indicator','Divide a remaining tolerance','Interpret repeated readings'],
  '12-03':['Inspect a proposed manufacturing process','Allow for printed perimeter paths','Correct for print shrinkage','Choose a cutter for a pocket','Order a shop inspection plan'],
  '12-04':['Evaluate evidence for a simulation','Find a signed prediction error','Inspect a pattern in model errors','Compare a discrepancy with its uncertainty','Review a new use for a model']
}
const column={concept:0,apply:1,debug:2,exit:3,mixed:4} as const
export function taskTitle(item:Item):string {
  if(setupId(item).endsWith(':workshop'))return setupLabel(item)
  if (item.slot==='transfer'||practiceRetakeTitle(item.skill,item.slot)&&setupId(item).endsWith(':alternate'))return setupLabel(item)
  if (isPracticeSlot(item.slot))return tasks[item.skill]?.[column[item.slot]]??titleFor(item.skill)
  return titleFor(item.skill)
}
