import {reported} from '../discrete'
import figures from '../figures/fluids/14'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'14', title:'Size a cooling loop',
  question:'A cooling loop meets its total flow requirement. Can one branch still be starved while the other carries more water than it needs?',
  goals:['Translate thermal demand into branch flow requirements.','Reduce a parallel network and solve the coupled pump duty.','Check a degraded condition and specify measurements that could reject the design.'],
  needs:['Hydraulic loss coefficients and operating points.','Steady heat balances and an acceptance rule for uncertain measurements.'],workshop:'10-04',
  sections:[
    s('Define useful delivery at the load',
      t('A camera electronics pack and a servo drive share a cooling circuit. Each load has its own heat rate and maximum coolant temperature rise. In steady single-phase operation with negligible heat leakage and constant specific heat, a branch heat balance gives the minimum flow.',String.raw`\dot Q_{\rm heat}=\rho Q c_p(T_{\rm out}-T_{\rm in}),\qquad Q_{\min}=\frac{\dot Q_{\rm heat}}{\rho c_p\Delta T_{\max}}`),
      t('This limits the bulk coolant rise. The hottest component also depends on contact resistance, internal conduction and convection. Check the surface-temperature requirement separately.'),
      t('Mark the supply and return nodes, all branches and the common line. The common pipe carries the sum of the branch flows. Across a complete filled closed loop the net elevation change is zero. Local pressure still depends on height, and high points can affect filling and gas collection.')),
    s('Solve the coupled network',
      t('Suppose each branch consumes h = Ki qi² metres with qi expressed numerically in L/s. Between the same two nodes all parallel branches see the same available head h. Summing their flows and solving for h gives the equivalent resistance.',String.raw`q=\sqrt h\sum_i\frac{1}{\sqrt{K_i}},\qquad h=K_{\rm eq}q^2,\qquad K_{\rm eq}=\left(\sum_i K_i^{-1/2}\right)^{-2}`),
      t('Add the common loss Kc q² once. Every branch path includes that line, yet the common pipe already carries the full total q. Summing the branch head losses as well would count the same node-to-node drop more than once. For a pump curve H₀ − aq² the crossing can be written explicitly. Split the result back into branch flows and compare each with its own limit.',String.raw`q=\sqrt{\frac{H_0}{a+K_c+K_{\rm eq}}},\qquad q_i=q\frac{K_i^{-1/2}}{\sum_j K_j^{-1/2}}`),
      t('If coefficients change with flow, iterate. Guess a total flow, solve the branch split, update each Reynolds number and loss factor, then check the pump residual. Require both mass and head closure independently.')),
    {title:'Could restricting one branch improve cooling in the other?',steps:[
      {text:'Two parallel cold plates each add 15.6 kW to water. Allow a bulk rise of 5 K with density 1 kg/L and specific heat 4 kJ/(kg·K). In meters and L/s the pump supplies 10.88 − q², common piping costs q² and each branch loses its coefficient times its own squared flow. Use coefficients 4 for A and 9 for B. Assume steady flow, constant coefficients and negligible heat leakage.'},
      {text:'Each plate needs 0.78 L/s. Call the common branch head h. Express both branch flows through h and substitute their sum into the pump balance.',
        math:'q=\\sqrt h(1/2+1/3),\\qquad h=10.88-2q^2'},
      {text:'The solution gives A about 1.067 L/s and B only 0.711 L/s. The combined rate exceeds the combined requirement, yet B warms by 5.48 K.'},
      {text:'Add a valve on A that raises its total coefficient to 9. Equal branches now carry equal flow u. The new rate clears the minimum for each plate even though total flow falls.',
        math:'9u^2=10.88-2(2u)^2,\\qquad u=0.80\\ \\mathrm{L/s}'}
    ]},
    s('Challenge the most fragile assumption',
      t('A clogged strainer can increase one branch coefficient. The network responds by reducing overall flow and redistributing what remains. A pump gauge may show a higher head during the failure. A single total-flow meter can hide which component is overheating.'),
      t('Test the clean, degraded and high-temperature cases. Check pump input with the efficiency at each duty and compare suction head with the required value and margin. Record when the supplied maps do not cover a needed check.'),
      t('An acceptance test needs a flow measurement or equivalent heat balance at each load, calibrated differential pressures, coolant temperature and a stated rule for uncertainty. For a minimum-flow requirement, one conservative rule uses the measured value less a specified allowance as the lower bound.'))
  ],
  worked:[
    ex('Set the thermal minimum','A drive gives 12 kW to water with ρ = 1000 kg/m³ and cp = 4000 J/(kg·K). Limit the bulk rise to 5 K. Find minimum volume flow.',[
      t('The mass rate must be at least 12,000/(4000 × 5) = 0.60 kg/s.'),
      t('Dividing by density gives 0.00060 m³/s, or 0.60 L/s.')],
      'Lower flow would increase the predicted rise at the same heat load.'),
    ex('Test identical paths','Two parallel paths each need 8qᵢ² m with qᵢ in L/s. The common line costs q² m at total flow q. A pump delivers 16 − q² m. Find the operating point.',[
      t('Equal branches divide the flow equally. The branch drop is 8(q/2)² = 2q². Including common losses gives 3q².'),
      t('The crossing satisfies 16 − q² = 3q², giving 2 L/s at 12 m. Each branch receives 1 L/s.')],
      'Common loss is 4 m and the parallel section costs 8 m. Their sum matches the pump head.'),
    ex('Apply a lower-bound rule','A branch must deliver at least 0.55 L/s. A recorded 0.57 L/s reading carries a specified symmetric allowance of 0.03 L/s. Accept only if the entire interval meets the requirement.',[
      t('The interval extends from 0.54 to 0.60 L/s. The nominal reading exceeds the limit but the lower end does not.'),
      t('The record fails to demonstrate compliance under the stated rule. Better measurement or additional flow margin could resolve it.')],
      'An inconclusive acceptance test does not establish that the true flow is below the limit.')
  ],
  practice:[
    {...reported(num('A loop removes 16 kW with at most a 5 K bulk water rise. Use density 1000 kg/m³, cp = 4000 J/(kg·K) and steady operation. Find minimum flow.','Required flow','L/s',.8,0,'Divide heat rate by specific heat and allowable rise, then use density.',[
      t('Required mass flow is 16,000/(4000 × 5) = 0.8 kg/s, equivalent to 0.8 L/s for this density.')],
      'At 0.8 L/s the bulk rise is exactly 5 K. A smaller flow would exceed the limit at the same load. This balance places no separate bound on a local hot spot.'),'specified limit'),
      limitFeedback:{
        below:"The flow cannot carry 16 kW within a 5 K rise. Convert to mass flow, then multiply by the specific heat and the allowed rise. Compare that capacity with the load.",
        above:"That flow would keep the temperature rise below 5 K. To find the minimum, use the entire allowed rise and solve the energy balance again."
      }},
    num('Two parallel paths have equal drop given by 4q₁² = 16q₂², with positive flows in L/s. Their total is 1.80 L/s. Find flow in path 2.','Path 2 flow','L/s',.6,.001,'Take the positive square root before imposing mass balance.',[
      t('The first path carries twice the flow of the second. Therefore 3q₂ = 1.80 and q₂ = 0.60 L/s.')],
      'The more restrictive branch carries less.',[[.9,'The paths have equal head drop but different resistance.'],[.36,'Take the square root of the resistance ratio to obtain the flow ratio.']]),
    num('A pump supplies 1.00 L/s at 6.00 m of head. Its efficiency at this point is 75%. Use ρ = 1000 kg/m³ and g = 10 m/s². Find input at the shaft.','Input power','W',80,.01,'Calculate the hydraulic power before allowing for pump efficiency.',[
      t('The fluid receives 1000 × 10 × 0.001 × 6 = 60 W. Shaft input is 60/0.75 = 80 W.')],
      'Pump losses account for 20 W in this model.',[[60,'This is the useful power transferred to the fluid.']]),
    decide('A total-flow meter remains above its required minimum after one branch warms up unexpectedly. Which measurement best checks for maldistribution?',[
      ['Repeat the total-flow reading at the operating point.','A total alone cannot separate the branches.'],['Record each branch flow at a measured common head.','The split and available head can identify a change in one path’s resistance.'],['Record the pump shutoff head at zero delivery.','A shutoff measurement does not reveal the split at the operating point.']],1,'Count the independent branch unknowns before interpreting a single total.',[
      t('Measure each branch flow at the same observed head difference and compare with the clean baseline. Branch flows should add to the total. If losses follow a quadratic law, a rise in h/qᵢ² indicates increased resistance in branch i.')],
      'Also check load and inlet temperature if the symptom is a temperature rise.')
  ],
  assignment:assignment('Recover a starved branch','A closed water circuit has a pump curve Hp = 8 − 2q² m and common loss 1.5q² m, with total q in L/s. Parallel loads A and B initially lose 4qA² and 9qB² m. Required flows are at least 0.75 and 0.50 L/s respectively. A fouled filter raises the B coefficient to 16. The models apply over 0 to 1.6 L/s total. Ignore temperature dependence.',
    ['Solve the clean duty, check both branches and report their nominal margins.','Repeat after fouling. Identify which branch fails and what happens to pump head.','Calculate the head required to just meet B’s target in the fouled network with A unrestricted. Compare it with the available head and propose a test.'],
    [t('Clean equivalent K is (1/2 + 1/3)⁻² = 1.44. The crossing gives q = √(8/4.94) ≈ 1.273 L/s at 4.761 m. A receives 0.764 and B 0.509 L/s, leaving about 0.014 and 0.009 L/s above their limits.'),
     t('Fouled equivalent K is (1/2 + 1/4)⁻² = 16/9. Total flow falls to 1.231 L/s and head rises to 4.968 m. A now gets 0.821 and B only 0.410 L/s. Their signed margins are about +0.071 and −0.090 L/s. Relative to its own 0.50 L/s requirement, B is short by about 18%. The total-flow reduction understates the shortfall at B.'),
     t('At qB = 0.50 L/s the parallel paths must each drop 16 × 0.50² = 4 m. Since A is unrestricted, 4qA² = 4 gives qA = 1.00 L/s. Using the sum of the minimum flows would underestimate the total required at this head. At 1.50 L/s total the system needs 4 + 1.5 × 1.50² = 7.375 m. The pump offers just 3.50 m. Compare clean and fouled filter pressure drops at measured branch rates and verify both minimum flows with an uncertainty allowance after restoring the path.')]),
  readings:[reading("Purdue ME 309 · Pipe Flows · Type I, II, and III Pipe Systems","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/PipeFlows_PipeSystems_Reading.pdf",'Trace series and parallel head constraints through the circuit.'),reading("Purdue ME 309 · Fluid Machinery · Operating Point","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/Pumps_OperatingPoint_Reading.pdf",'Obtain flow and head at the crossing before checking each branch.'),reading("Purdue ME 309 · Fluid Machinery · Head Curves, Best Efficiency Point","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/Pumps_HeadCurvesAndBEP_Reading.pdf",'Look up efficiency and the useful operating region at the actual duty.')]
} satisfies Week
