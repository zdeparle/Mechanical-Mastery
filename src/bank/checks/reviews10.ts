import {calc,fmt,one} from '../author'
import type {Checks} from './attach'

export default {
  '10-01-concept':({b})=>one(
    'A narrow leg of a tank joins a wide settling chamber below the waterline. A sensor in the leg is 0.30 m below the open surface. A second sensor in the chamber is '+(b?'1.80':'1.50')+' m below it. How large is the second gauge reading relative to the first?',
    b?'Six times as large.':'Five times as large.',
    [[b?'Five times as large.':'Four times as large.','That compares the depth increase with the initial depth. Include the pressure already present at the first sensor.','change'],
     [b?'One sixth as large.':'One fifth as large.','The second sensor is deeper. Divide its depth by that of the first sensor.','ratio'],
     ['They are equal because the water is connected.','Resting water has equal pressure at equal heights within this connected liquid. These sensors lie at different heights.','depth'],
     ['The connection diameter is needed to find the friction loss.','The water is at rest, so no through-flow causes a loss along the connection.','loss']],
    'Set the gauge reading at the free surface before tracing either sensor depth.',
    'Both readings have the form ρgh. Use the full depth of each sensor in the ratio.',
    b?'The ratio is 1.80/0.30 = 6. The increase alone is five times the first reading.':'The ratio is 1.50/0.30 = 5. The increase alone is four times the first reading.'),
  '10-01-exit':({b})=>{
    const liquid=b?'brine':'oil',rho=b?1100:850,p=b?37.7685:36.6894,depth=p*1000/(rho*9.81)
    return calc(
      'A probe is zeroed at the surface of a still tank of '+liquid+'. At the lower stop it reads '+p+' kPa. The liquid density is '+rho+' kg/m³. How far below the surface is the stop?',
      'm',depth,[
        [depth*9.81,'Pressure divided by density is energy per mass. Divide by gravity to express that energy as head.','head'],
        [depth/1000,'The pressure scale reads kilopascals. Use the corresponding number of pascals with kilograms and meters.','scale']],
      'The zero at the surface removes any common gas pressure above the liquid.',
      'Find how many pascals the pressure gains with each meter of depth. Divide the measured change by that gradient.',
      'The gradient is '+fmt(rho*9.81,7)+' Pa/m. The pressure rise is '+fmt(p*1000,7)+' Pa, so the stop lies '+fmt(depth)+' m below the surface.',
      {label:'Depth',min:0,assumptions:'Use g = 9.81 m/s² and a constant density. Ignore motion of the surface and changes in gas pressure.'})
  },
  '10-02-apply':({b})=>{
    const d=b?27:28,u=b?2:4,v=b?18:16,ratio=u/v
    return calc(
      'A water nozzle has a circular inlet of diameter '+d+' mm. The stream must accelerate from '+u+' m/s at the inlet to '+v+' m/s at the circular outlet. What exit diameter belongs on the drawing?',
      'mm',d*Math.sqrt(ratio),[
        [d/Math.sqrt(ratio),'For the same volume per second, the faster cross section is smaller. Check which speed belongs in the numerator.','inversion'],
        [d*ratio,'This speed ratio relates the two areas. Diameter takes the square root of that ratio.','area-scale']],
      'Set inlet and outlet volume rates equal before substituting numbers.',
      'For circular passages the common π/4 cancels. Write dᵢ²vᵢ = dₒ²vₒ.',
      'The exit area is 1/'+fmt(v/u)+' of the inlet area. Its diameter is 1/'+fmt(Math.sqrt(v/u))+' of '+d+' mm, or '+fmt(d*Math.sqrt(ratio))+' mm.',
      {label:'Exit diameter',min:0,assumptions:'Steady incompressible water fills the nozzle. Speeds are cross-sectional averages. There is no leakage.'})
  },
  '10-02-exit':({b})=>{
    const a=b?7:11,c=b?11:16,out=b?31:17,area=b?.5:.4,net=a+c-out,rate=net/area/60
    return calc(
      'Two rinse lines deliver '+a+' and '+c+' L/min into a tank. A drain removes '+out+' L/min. The tank has a constant horizontal area of '+area+' m². What signed vertical speed should a surface tracker report in mm/s, with upward positive?',
      'mm/s',rate,[
        [-rate,'Compare the combined inflow with the drain. A positive net inflow raises the surface.','sign'],
        [rate*60,'The flow readings cover one minute. Divide the level change in that minute by the number of seconds.','time']],
      'Mark the two incoming streams positive and the outgoing stream negative.',
      'One liter spread over one square meter gives a depth of one millimeter.',
      'The net inflow is '+net+' L/min. Over '+area+' m², this changes the level by '+fmt(net/area)+' mm per minute, or '+fmt(rate)+' mm/s. The surface '+(rate>0?'rises.':'falls.'),
      {label:'Surface speed',assumptions:'All streams carry incompressible water. The tank stays partly full. The listed streams are the only flows across its boundary.'})
  },
  '10-03-concept':({b})=>one(
    'Two water-pressure taps on a pipe of constant bore are 2.0 m apart vertically. The downstream tap is '+(b?'above':'below')+' the upstream tap. What is downstream pressure minus upstream pressure if loss and shaft work are negligible?',
    b?'−19.62 kPa':'+19.62 kPa',
    [[b?'+19.62 kPa':'−19.62 kPa','At fixed speed a gain of elevation head costs pressure head. A descent reverses that exchange.','direction'],
     ['The mean speed must be measured first.','Steady incompressible flow through the same bore gives equal velocity heads. They cancel in the difference.','speed'],
     ['Zero because both taps see the same speed.','The speed terms cancel but the elevation terms still differ.','elevation']],
    'Apply continuity before comparing total mechanical head.',
    'Use p₂ − p₁ = −ρg(z₂ − z₁) when velocity head is unchanged.',
    'A height of 2.0 m represents 1000 × 9.81 × 2 = 19,620 Pa. The downstream tap is '+(b?'higher, so the pressure difference is −19.62 kPa.':'lower, so the pressure difference is +19.62 kPa.')),
  '10-03-debug':({b})=>one(
    'Two water machines each lose 1 m of head internally. Between its taps the pump raises total head by '+(b?'9':'6')+' m. The turbine lowers total head by '+(b?'6':'9')+' m. Which pair gives the shaft head supplied to the pump and extracted by the turbine?',
    b?'Pump 10 m, turbine 5 m.':'Pump 7 m, turbine 8 m.',
    [['Both shaft heads are zero by lossless Bernoulli.','The rotating shafts exchange energy with the water. Omitting those terms cannot reproduce the measured head changes.','work'],
     ['Both must be determined from flow changes alone.','Steady flow can pass through both machines with no change in mass rate while work crosses the shaft.','balance'],
     ['Use the changes of pressure head alone.','Velocity and elevation heads can also change. The given total head accounts for all three terms.','pressure'],
     [b?'Pump 9 m, turbine 6 m.':'Pump 6 m, turbine 9 m.','The measured hydraulic changes leave out energy dissipated inside each machine. Include the measured loss in each balance.','loss']],
    'For each machine write the entering and leaving mechanical energy per unit weight.',
    'A pump must cover its loss in addition to the useful rise. Only part of the total head drop can reach a turbine shaft.',
    b?'The pump needs 9 + 1 = 10 m of input. The turbine has 6 − 1 = 5 m available as shaft output.':'The pump needs 6 + 1 = 7 m of input. The turbine has 9 − 1 = 8 m available as shaft output.',
    {assumptions:'Separate steady incompressible streams. Total head includes pressure, velocity and elevation. The stated losses account for all internal dissipation. Use shaft work magnitudes per unit weight.'}),
  '10-04-concept':({b})=>one(
    'At 14 L/min a pump curve reads '+(b?'13':'7')+' m while the existing circuit requires 10 m. Which statement describes the proposed rate?',
    b?'There is 3 m of excess head.':'The available head is 3 m short.',
    [[b?'There is a 3 m shortfall.':'There is a 3 m surplus.','Compare supply minus requirement. Its sign identifies which height is larger.','sign'],
     [b?'The operating head is 23 m.':'The operating head is 17 m.','The pump and circuit describe available and required head. Do not add them as two sources.','balance'],
     ['The circuit sets the flow independently of the pump curve.','For steady operation the pump must supply the head demanded by that same circuit at the same flow.','boundary'],
     ['Only the two slopes matter at this flow.','The two curves must meet in value. Their slopes may differ at a valid intersection.','slope']],
    'Read both vertical coordinates at the stated horizontal coordinate.',
    'Subtract the head requirement from the pump reading.',
    b?'The residual is 13 − 10 = +3 m. A positive surplus rules out this point as the current steady equilibrium.':'The residual is 7 − 10 = −3 m. A deficit rules out this point as the current steady equilibrium.'),
  '10-04-exit':({b})=>{
    const lift=b?2.5:1.5,Q=b?5:7,H=b?7.5:13.75,loss=H-lift,k=loss/Q**2
    return calc(
      'A delivery line needs '+lift+' m of head at zero flow. At '+Q+' L/min a test shows it needs '+H+' m in total. The extra head is kQ². Find k using meters of head and liters per minute.',
      'm/(L/min)²',k,[
        [loss/Q,'That result is head loss per unit flow. Divide by the square of the flow for the specified model.','shape'],
        [H/Q**2,'Some head is required even at rest. Remove the static lift before fitting the flow loss.','elevation']],
      'Which part of the total requirement vanishes when flow stops?',
      'Subtract the no-flow head, then isolate k from the term kQ².',
      'The flow adds '+fmt(loss)+' m. At '+Q+' L/min the squared flow is '+Q**2+' (L/min)². Dividing the added head by this quantity gives '+fmt(k)+' m/(L/min)².',
      {label:'Line coefficient',min:0,assumptions:'Use the stated quadratic model for this water line. The endpoint levels stay fixed.'})
  },
  '10-04-mixed':({b})=>one(
    'Two circuits each start with '+(b?'three':'two')+' identical branches and finish with four. Circuit H holds header head difference fixed. Circuit Q holds total rate fixed. Which pair gives H’s new total rate and Q’s new head difference as fractions of their old values?',
    b?'H rate 4/3, Q head 9/16.':'H rate 2, Q head 1/4.',
    [['The original branches in H each lose flow to the added paths.','At constant header head each original path still sees its old driving head and unchanged resistance.','boundary'],
     ['H’s total rate stays fixed.','H regulates head. Each added branch draws its own flow at the same head difference.','constraint'],
     ['Q’s head stays fixed because its total flow stays fixed.','The same total now divides among more paths. A smaller branch flow needs a smaller head difference.','boundary'],
     [b?'H rate 4/3, Q head 3/4.':'H rate 2, Q head 1/2.','This uses the branch flow ratio directly. Each branch loss scales with the square of that ratio.','exponent']],
    'For H determine one branch rate first. For Q divide the fixed total between all open branches.',
    'If n branches become four, H’s total scales by 4/n. In Q each branch rate scales by n/4.',
    b?'At fixed head each branch keeps its old rate, so H’s total multiplies by 4/3. At fixed total rate each path carries 3/4 as much. Squaring gives 9/16 of the original head.':'At fixed head the total doubles because each of four branches takes the original single-path rate. At fixed total flow each branch rate halves, so the head falls to one quarter.',
    {assumptions:'Steady incompressible flow. Each branch has the same positive quadratic resistance H = Kq². The headers act as single nodes. Both regulators remain within capacity.'}),
} satisfies Checks
