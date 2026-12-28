
import { convection, cooling, radiation, stefanBoltzmann } from '../rigs/physics'
import { filmR, parallelR, slabR, timeToFraction } from './relations'
import { book, calc, design, fmt, many, match, one, order, plot, slider, table, vector } from './author'
import type { Chapter } from './author'

const circuits='https://web.mit.edu/16.unified/www/SPRING/thermodynamics/notes/node118.html'
const surfaces='https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer'
const fins='https://web.mit.edu/16.unified/www/SPRING/thermodynamics/notes/node128.html'
const conduction=book(circuits,'Steady heat flow, constant properties, one-dimensional paths, no side losses or internal generation in the layers. Contact values are total resistance in K/W unless noted.',{
  diagnostic:({b})=>one(
    `A ${b?'plastic':'metal'} sheet connects two fixed-temperature plates. Its thickness doubles at fixed area and conductivity. What happens to the heat rate?`,
    'It halves.',
    [['It doubles.','The same temperature drop is spread over twice the distance. The temperature change per meter is smaller.','gradient'],
     ['It stays fixed.','The plate temperatures fix the total difference. The gradient also depends on the distance between them.','gradient'],
     ['It falls to one quarter.','Only the length of the heat path changed. Both dimensions of the conducting area stayed fixed.','dimension']],
    'Hold both temperatures fixed and compare slopes through the thickness.',
    'A slab has R = L/(kA) and carries Q̇ = ΔT/R.',
    'Doubling the thickness doubles the thermal resistance. The same temperature difference therefore drives half the heat rate.'),
  concept:({b})=>one(
    `Two ${b?'ceramic tiles':'heat spreaders'} press together with finite contact resistance. Their temperature profile steps downward at the interface. Which statement describes steady energy transfer across that interface?`,
    'The total heat rate stays continuous.',
    [['Some heat disappears at the joint.','Unequal rates would require the joint to store or release energy over time. Its temperature is steady.','energy'],
     ['The total heat rate reverses direction.','A reversal would send heat into the joint from both sides or out through both faces. No source or sink is present.','energy'],
     ['The temperature must be continuous in this contact model.','A nonzero heat rate across a finite contact resistance needs a temperature difference between the faces.','contact']],
    'Draw a control surface around the contact layer alone.',
    'A temperature step can equal Q̇Rcontact while the incoming and outgoing rates agree.',
    'Energy balance through an interface with no storage or generation requires equal rates. Contact resistance accounts for the temperature step that accompanies this flow.'),
  apply:({pick})=>{
    const mm=pick(2,3,1.5,4), k=pick(2,3,5,4), cm2=pick(10,5,20,25), Q=pick(12,10,30,20)
    const R=slabR(mm/1000,k,cm2/1e4)
    return calc(
      `A ${mm} mm thermal pad conducts ${Q} W across ${cm2} cm². Its conductivity is ${k} W/(m·K). What temperature difference appears across the pad?`,
      'ΔK',R*Q,[
        [R,'The geometry and conductivity give resistance in K/W. Multiply by the heat rate in watts to obtain the temperature drop.','dimension'],
        [R*Q/100,'Each side of a square meter spans 100 cm. Its area contains 10 000 cm².','area-scale']],
      'First find resistance with all lengths expressed in meters.',
      'Multiply the total heat rate by L/(kA).',
      `Convert L = ${mm/1000} m and A = ${cm2/1e4} m². R = ${fmt(R)} K/W. The drop is ${Q} W × ${fmt(R)} K/W = ${fmt(Q*R)} K.`,
      {min:0,label:'Temperature drop'})
  },
  debug:({pick})=>{
    const r1=pick(.2,.5,.3), rc=pick(.6,.2,.4), r2=pick(.1,.15,.2), Q=pick(10,20,15)
    return calc(
      `A chip delivers ${Q} W through a spreader (${r1} K/W), a joint (${rc} K/W) and a sink (${r2} K/W), in that order. A calculation omits the joint. By how much does it underpredict the chip temperature for fixed sink outlet temperature?`,
      'ΔK',rc*Q,[
        [(r1+rc+r2)*Q,'That is the entire stack’s drop. Compare the complete and incomplete models.','difference'],
        [rc,'That is the missing resistance in K/W. All the chip power also passes through that joint.','dimension']],
      'Compare two series circuits differing in one resistance.',
      'Both predictions include the same spreader and sink drops. Subtract them.',
      `The missing rise is Q̇Rcontact = ${Q} × ${rc} = ${fmt(rc*Q)} K. Adding a resistance in series always increases the required hot-end temperature at fixed heat rate.`,
      {label:'Missing rise',min:0,purpose:'interpretation'})
  },
  exit:({pick})=>{
    const Q=pick(18,12,8,25), cold=pick(32,35,38,33), r=pick(.5,1,.25,.4)
    const hot=cold+Q*r
    return calc(
      `A heater sends its entire ${Q} W output across one interface. Corrected readings immediately on the two sides are ${hot} °C and ${cold} °C. Infer the interface resistance.`,
      'K/W',r,[
        [1/r===r?r*Q:1/r,1/r===r?'A temperature difference becomes a resistance only after division by heat rate.':'That ratio gives conductance in W/K. The resistance in K/W is its reciprocal.','inversion'],
        [hot/Q,'Using the hot reading alone assumes a 0 °C cold face. Subtract the measured cold reading first.','reference']],
      'Isolate the temperature drop at this contact.',
      'Divide the difference in kelvins by watts through the interface.',
      `The drop is ${hot} − ${cold} = ${fmt(hot-cold)} K. Divide by ${Q} W to obtain ${r} K/W.`,
      {min:0,label:'Contact resistance'})
  },
  transfer:({pick})=>{
    const R=pick(2,3,4,6), d=pick(12,15,20,18)
    const total=parallelR(R,2*R)
    return calc(
      `A cold box leaks heat through a latch and a wall connecting the same two temperatures ${d} K apart. The latch path has ${R} K/W and the wall path ${2*R} K/W. What total heating rate must a cooler remove?`,
      'W',d/total,[
        [d/(3*R),'Adding these resistances puts the paths in series. Heat entering through the latch bypasses the wall.','series-parallel'],
        [d/R,'The lower-resistance path leaks more, but the wall still carries heat.','parallel-branch']],
      'Look at both routes between the same warm and cold boundaries.',
      'Each path sees the entire temperature difference. Add their powers.',
      `Heat enters at ${d}/${R} + ${d}/${2*R} = ${fmt(d/total)} W. The equivalent resistance ${fmt(total)} K/W is lower than either path alone.`,
      {min:0,label:'Heating rate'})
  },
  test1:({b,pick})=>{
    const Q=pick(8,9,12), T=b?28:30, r=b?[.3,.1,.6]:[.2,.4,.9]
    const R=r.reduce((a,c)=>a+c,0)
    return calc(
      b?`Follow the stack from the cold plate at ${T} °C toward the emitter. Find the emitter temperature when it dissipates ${Q} W.`:
        `An emitter dissipates ${Q} W through three layers in series to a cold plate at 30 °C. The resistances are 0.20, 0.40 and 0.90 K/W. Find the emitter temperature.`,
      '°C',T+R*Q,[
        [R*Q,'That is the temperature rise across the stack. Start from the given cold plate reading to get the emitter temperature.','reference'],
        [T-R*Q,'A cooler emitter would absorb heat from the plate. This emitter sends heat toward the plate.','sign']],
      'The same rate passes through each layer.',
      'Add all series resistances, multiply by power and add the boundary temperature.',
      `The sum is ${fmt(R)} K/W. The rise is ${fmt(Q*R)} K, putting the emitter at ${fmt(T+R*Q)} °C.`,
      {label:'Emitter temperature',min:-273.15,...(b?{figure:table(['Series path','Resistance (K/W)'],[['Plate',r[0]],['Contact',r[1]],['Substrate',r[2]]],'Three layers on one heat path.')}:{})})
  },
  test2:({b,pick})=>{
    const Q=pick(12,16,20), d=b?24:30, R=b?.6:.8
    return calc(
      b?`An electronics stack must remove ${Q} W. Use the temperature budget to find the largest permissible pad resistance.`:
        `A camera must stay within 30 K of a cooling plate at ${Q} W. Everything in series except the pad contributes 0.80 K/W. Find the maximum permissible pad resistance.`,
      'K/W',d/Q-R,[
        [d/Q,'That is the total allowed resistance. The other layers consume part of that budget.','budget'],
        [d/Q+R,'Adding a fixed resistance leaves less budget for the pad.','sign']],
      'Translate the temperature budget into total resistance first.',
      'Subtract the known series resistance from ΔTmax/Q̇.',
      `The maximum total is ${fmt(d/Q)} K/W. Subtract ${R} K/W to leave ${fmt(d/Q-R)} K/W for the pad. Any higher value exceeds the temperature budget.`,
      {min:0,label:'Pad resistance',...(b?{figure:table(['Temperature rise limit','Other series resistance'],[['24 K','0.60 K/W']],'Source to sink budget.')}:{})})
  },
  mixed:({b})=>one(
    `A ${b?'ceramic substrate':'processor lid'} has a small bulk resistance and a contact resistance nine times larger. Which change lowers their combined resistance most?`,
    'Halve the contact resistance.',
    [['Double the bulk conductivity.','That halves only the smaller resistance. The contact still accounts for nine of the original ten resistance units.','budget'],
     ['Halve thickness without changing the contact.','That halves the smaller part. Compare the absolute savings.','budget'],
     ['Double the dissipated power.','Higher power increases the temperature drop across this stack. It changes neither geometry nor conductivity.','model-scope']],
    'Call the initial bulk resistance one unit.',
    'The stack starts at 10 units. Compare removing half of one unit with half of nine units.',
    'Reducing the contact term from 9 to 4.5 units leaves 5.5 total. Halving the bulk contribution leaves 9.5. The large thermal bottleneck offers the larger improvement.',
    {purpose:'model'}),
  exam:({b})=>one(
    `A heated plate sends energy through a ${b?'joint and then a coating':'pad and then a spreader'}. A metal fastener links the same hot and cold surfaces directly. Which resistance model fits?`,
    'Two layer resistances in series, in parallel with the fastener.',
    [['All three in series.','A series model sends all heat through the fastener after crossing both layers. Trace the fastener’s direct connection to the hot surface.','series-parallel'],
     ['All three in parallel.','Only the first layer touches the hot plate. The second receives that heat before it reaches the cold surface.','series-parallel'],
     ['The highest resistance alone determines all heat flow.','A low-resistance bypass can carry substantial energy even when another route is resistive.','parallel-branch']],
    'Mark where the heat can split and where it must pass sequentially.',
    'The two layers share one path. The fastener makes another path between the same boundaries.',
    'Heat rates add across routes that share a temperature difference. Combine the layers in series, then add the fastener conductance to the layer branch conductance.',
    {purpose:'model'})
})


const air=book(fins,'Steady heat exchange between a surface and a well-mixed stream. Use the stated average coefficient h. Ignore radiation and alternate heat paths. Heat leaving the surface is positive.',{
  diagnostic:({b})=>one(
    `Air at ${b?45:25} °C passes over a panel at 35 °C. Which way does heat cross the panel surface?`,
    b?'From air into the panel':'From the panel into the air',
    [[b?'From panel into the air':'From the air into the panel','Locate the higher thermometer reading. Passive heat transfer carries energy away from that region.','sign'],
     ['Neither way, since the flow is steady.','A steady heater can continuously replace heat lost to the stream.','steady'],
     ['The direction depends on the air speed.','Changing h changes the magnitude. Keep the two thermometer readings fixed and compare their signs.','coefficient']],
    'Compare the surface temperature with the temperature of the incoming air.',
    'The sign of outward heat rate follows Tₛ − Tair when h is positive.',
    b?'The air is 10 K hotter than the panel, so it heats the panel. Outward heat rate is negative.':'The panel is 10 K hotter than the air. Energy leaves the panel, so outward heat rate is positive.'),
  concept:({b})=>one(
    `A fan raises the average convection coefficient on a heated plate by a factor of ${b?3:2}. The plate must still reject the same power into air at the same temperature. What happens at steady state?`,
    `The surface temperature rise above the air falls to ${b?'one third':'one half'}.`,
    [[`The absolute surface temperature falls to ${b?'one third':'one half'}.`,'The surface approaches air temperature from above. Track their difference in kelvins.','reference'],
     ['Rejected power rises by the same factor.','The heater still supplies the same watts. Heat storage has stopped at steady state.','energy'],
     ['The surface temperature stays fixed.','If h rises at fixed temperature difference, the heat flowing out would exceed the heater input.','steady']],
    'Write the two power balances with the same left side.',
    'At fixed power and area, Tₛ − Tair scales as 1/h.',
    `Heat input fixes hA(Tₛ − Tair). Multiplying h by ${b?3:2} divides the temperature rise by ${b?3:2}. The air temperature sets the baseline.`),
  apply:({pick})=>{
    const h=pick(30,15,40,25), area=pick(.04,.08,.06,.12), Ta=pick(24,32,25,20), Ts=pick(64,52,55,60)
    const Q=convection(h,area,Ts,Ta)
    return calc(
      `A ${area} m² lid runs at ${Ts} °C in air at ${Ta} °C. With h = ${h} W/(m²·K), find the outward heat rate.`,
      'W',Q,[
        [h*(Ts-Ta),'That describes one square meter. Scale the flux to this lid.','area-scale'],
        [h*area*Ts,'A lid at air temperature would reject zero watts. Subtract the air reading.','reference']],
      'Find the temperature difference across the air layer next to the lid.',
      'Multiply h by the exposed area to get watts per kelvin, then multiply by the temperature difference.',
      `The temperature difference is ${Ts-Ta} K. The lid rejects ${h} × ${area} × ${Ts-Ta} = ${fmt(Q)} W. The result is positive because the lid is hotter.`,
      {label:'Outward heat rate'})
  },
  debug:({pick})=>{
    const eta=pick(.7,.6,.8,.5), A=pick(.2,.15,.3,.24), base=.04
    const Q=convection(20,base+eta*A,60,30)
    return calc(
      `A sink has ${A} m² of fins and ${base} m² of exposed base. A worksheet treats the whole sink as 60 °C. Correct its heat rate for fin efficiency ${eta}, air at 30 °C and h = 20 W/(m²·K).`,
      'W',Q,[
        [600*(base+A),'This includes each fin tip at the base temperature. Apply the fin efficiency to the fin area.','fin-area'],
        [600*(base+A)*eta,'Only the fins have a temperature drop along their length. Keep the exposed base at full value.','fin-area'],
        [600*A*eta,'The exposed base also rejects heat directly. Include that strip between the fins.','parallel-branch']],
      'Split the surface into bare base and fins. Efficiency is the actual fin heat rate divided by its isothermal limit.',
      'Use the effective area Aᵦ + ηA𝒻 with the base-to-air temperature difference.',
      `The effective area is ${base} + ${eta} × ${A} = ${fmt(base+eta*A)} m². Multiply by 20 × 30 for ${fmt(Q)} W. Cooler tips account for the lost area.`,
      {purpose:'interpretation',label:'Corrected heat rate'})
  },
  exit:({pick})=>{
    const Ta=pick(30,25,35), A=pick(.03,.08,.06), P=pick(12,24,30), max=pick(60,45,65)
    const h=P/(A*(max-Ta))
    return calc(
      `A sealed controller sends ${P} W through ${A} m² of housing. In a ${Ta} °C room the housing must stay at or below ${max} °C. What minimum h meets the limit?`,
      'W/(m²·K)',h,[
        [P/(max-Ta),'This is hA, the conductance of the whole housing. Express it per square meter.','area-scale'],
        [P/(A*max),'The room already occupies part of the temperature budget.','reference']],
      'Use the largest allowed temperature rise to find the weakest acceptable cooling.',
      'At the boundary, h = P/[A(Tlimit − Tair)].',
      `The housing has ${max-Ta} K available. It needs h ≥ ${P}/(${A} × ${max-Ta}) ≈ ${fmt(h)} W/(m²·K). Reducing h raises the equilibrium temperature.`,
      {min:0,label:'Minimum coefficient'})
  },
  transfer:({b,pick})=>{
    const q=pick(80,120,150,100), T=b?15:20, A=b?.8:.5, h=b?10:8
    return calc(
      `A printing platen should warm an air stream by delivering ${q} W from its exposed ${A} m² face. The air stays near ${T} °C along the platen and the measured coefficient is ${h} W/(m²·K). What face temperature provides that rate?`,
      '°C',T+q*filmR(h,A),[
        [q*filmR(h,A),'That is the difference between platen and air. Add the air reading to obtain the setpoint.','reference'],
        [T+q/h,'This result assumes a square meter of exposed face. Use the actual platen area.','area-scale']],
      'The measured coefficient tells you how many watts each square meter delivers for each kelvin of excess temperature.',
      'The required rise is Q̇/(hA).',
      `The air-side conductance is ${h*A} W/K. The required surface rise is ${fmt(q/(h*A))} K, putting the face at ${fmt(T+q/(h*A))} °C.`,
      {label:'Platen setpoint',min:-273.15})
  },
  test1:({b,pick})=>{
    const A=pick(.2,.1,.25), h=b?25:30
    const q1=convection(h,A,35,25), q2=convection(h,A,45,25)
    return calc(
      b?`Use the air-test table to recover h for ${A} m² of exposed surface.`:
        `Use the slope of this power test to recover h for a ${A} m² plate.`,
      'W/(m²·K)',h,[
        [q1/10,'The slope is conductance hA. Divide out the exposed area.','area-scale'],
        [q1/(35*A),'Use a temperature difference along the horizontal axis. The zero-power point sets the air reference.','reference']],
      'Check how many additional watts cross the surface for a 10 K increase.',
      'Divide the change in power by the change in surface temperature, then by area.',
      `A 10 K increase raises the rate by ${fmt(q1)} W, giving ${fmt(q1/10)} W/K for the whole plate. Dividing by ${A} m² gives ${h} W/(m²·K).`,
      {label:'Coefficient',min:0,purpose:'interpretation',figure:b?table(['Rise above air (K)','Heat rate (W)'],[[0,0],[10,fmt(q1)],[20,fmt(q2)]],'Constant air temperature and fixed area.'):plot('Surface temperature (°C)','Heat rate (W)',[[25,0],[35,q1],[45,q2]],'Heater power required at three surface temperatures.')})
  },
  test2:({b,pick})=>{
    const P=pick(12,16,20), T=b?35:30, limit=b?60:55, A=b?.15:.10
    const h=Math.ceil(P/(A*(limit-T)))
    return design(
      b?`Set the lowest whole-number air coefficient that keeps the display face at or below the listed limit while rejecting ${P} W.`:
        `Set the lowest whole-number air coefficient that lets a 0.10 m² radiator reject ${P} W in 30 °C air while staying at or below 55 °C.`,
      'film',[P,T,limit,A],[slider('Coefficient','W/(m²·K)',1,20,1,2)],[h],
      [[[2],'At this setting the air layer has too much resistance. Increase h and inspect the face temperature.','coefficient'],
       [[20],'That meets the thermal limit. Reduce h until the next lower setting would overheat.','optimization']],
      'Increase h until the face temperature first reaches the limit or lower.',
      'Round P/[A(Tlimit − Tair)] upward to the next allowed setting.',
      `At h = ${h} W/(m²·K), the equilibrium temperature is ${fmt(T+P/(h*A))} °C. At ${h-1} it reaches ${fmt(T+P/((h-1)*A))} °C, so the lower setting fails.`,
      b?{figure:table(['Air','Face limit','Area'],[['35 °C','60 °C','0.15 m²']],'Display cooling requirement.')}:{})
  },
  mixed:({b})=>many(
    `A ${b?'blower duct':'fan shroud'} changes shape. Which observations help determine the new average h under steady conditions? Select all inputs needed.`,
    ['Total power actually entering the air','Exposed area','Surface-to-air temperature difference'],
    [['Fan nameplate electric power alone','Fan input power includes losses and does not establish heat leaving the test surface.','boundary'],
     ['Housing mass','Mass affects warm-up. Once the temperature is steady, the energy storage term vanishes.','steady']],
    'Write an energy balance around just the surface exposed to air.',
    'Isolate h in Q̇ = hAΔT.',
    'Measure heat flow into the stream and divide by the product of exposed area and surface-to-air temperature difference. Fan power and thermal mass do not supply those three quantities.',
    {purpose:'model'}),
  exam:({b})=>one(
    `Two equal-area plates share the same free-stream air temperature. Plate B’s convection coefficient is ${b?'three times':'twice'} that of A. Its surface temperature rise above the air is only ${b?'one third':'half'} as large. How do their heat rates compare?`,
    'They are equal.',
    [['B rejects more.','Trace both the coefficient and the temperature difference. One rises while the other falls.','coefficient'],
     ['A rejects more.','Its larger driving temperature difference comes with a smaller h. Compare products.','reference'],
     ['The areas must be known numerically.','The same area multiplies each expression. Cancel it in the ratio.','inversion']],
    'Compare the conductance times the temperature rise of each plate.',
    'Divide hᵦAΔTᵦ by hₐAΔTₐ.',
    `The ratio is ${b?'3 × ⅓':'2 × ½'} = 1. Better airflow lets B reject the same power at a smaller rise above ambient.`)
})


const enclosing='A small opaque diffuse gray surface faces a much larger isothermal black enclosure. Use σ = 5.6704 × 10⁻⁸ W/(m²·K⁴). Neglect gas absorption. Positive heat rate leaves the surface.'
const glow=book(surfaces,enclosing,{
  diagnostic:({b})=>one(
    `A pyrometer reads ${b?40:20} °C on a plate. Which value goes into the fourth power in a radiation calculation?`,
    b?'313.15 K':'293.15 K',
    [[b?'40':'20','A surface at 0 °C still emits radiation. Use a scale that begins at absolute zero.','absolute-temperature'],
     [b?'233.15 K':'253.15 K','The Celsius reading is above freezing. Its kelvin value must exceed 273.15 K.','offset'],
     ['The difference between the plate and air readings in °C','Both the plate and the surroundings emit radiation. Use an absolute reading for each.','temperature-power']],
    'Use the thermodynamic temperature scale for emitted power.',
    'Convert the surface reading using T(K) = T(°C) + 273.15.',
    `The plate is at ${b?40:20} + 273.15 = ${b?313.15:293.15} K. Taking a fourth power before conversion distorts the result.`),
  concept:({b})=>one(
    `A ${b?'dark coating':'polished shield'} has nonzero emissivity and sits at the same temperature as the surrounding walls, well above absolute zero. What does a net heat-flow meter read for radiation?`,
    'Zero, because the incoming absorbed power equals the emitted power.',
    [['Zero, because the surface emits nothing.','A warm surface with nonzero emissivity still radiates into a room at its own temperature.','emission-net'],
     ['A positive rate proportional to its absolute temperature to the fourth power.','That accounts for emission alone. The warm walls also illuminate the part.','emission-net'],
     ['A negative rate because the walls are larger.','The part intercepts only a fraction of the walls’ total output. Compare temperatures.','area-scale']],
    'Separate two-way exchange from the net energy transfer.',
    'For this enclosure, the two terms are εσATₛ⁴ and εσATwall⁴.',
    'Equal absolute temperatures make the fourth powers equal. Each side emits energy, but the two contributions to the part’s energy balance cancel.'),
  apply:({pick})=>{
    const eps=pick(.8,.6,.9,.5), A=pick(.1,.05,.08,.12), Ts=pick(350,400,360,380), Tw=300
    const Q=radiation(eps,A,Ts,Tw)
    return calc(
      `An enclosure panel at ${Ts} K faces walls at 300 K. Its area is ${A} m² and ε = ${eps}. Find the net outward radiation rate.`,
      'W',Q,[
        [radiation(eps,A,Ts,0),'This is the plate’s emission alone. Subtract the absorbed wall radiation.','emission-net'],
        [radiation(eps,A,Ts-Tw,0),'Raise each absolute temperature to the fourth power before subtracting.','temperature-power'],
        [Q/eps,'A black surface would give that rate. Apply the panel’s emissivity.','emissivity']],
      'The warmer panel emits more than it absorbs. Expect a positive result.',
      'Multiply εσA by the difference between the fourth powers.',
      `Q̇ = ${eps} × σ × ${A} × (${Ts}⁴ − 300⁴) ≈ ${fmt(Q)} W. The net rate falls to zero as the temperatures meet.`,
      {label:'Net radiation'})
  },
  debug:({b})=>one(
    `A cooling spreadsheet uses εσA(Tₛ − Tw)⁴. It predicts outward radiation when walls at ${b?340:320} K surround a part at 300 K. Which correction fixes both direction and magnitude?`,
    'Use εσA(Tₛ⁴ − Tw⁴).',
    [['Negate the fourth power of the temperature difference.','That fixes the sign in this run. The warmer surface radiates according to its own absolute temperature.','temperature-power'],
     ['Exchange Tₛ and Tw inside the fourth power.','Raising either signed difference to an even power gives the same result.','sign'],
     ['Convert both readings to Celsius before subtraction.','Their difference is unchanged by a common offset. The fourth powers require absolute readings.','absolute-temperature']],
    'Check whether swapping surface and wall temperatures reverses the predicted rate.',
    'Write emission and absorption as separate powers before combining them.',
    'The exchange is emission minus absorption. Taking the difference of fourth powers produces a negative outward rate here, meaning the walls heat the part.',
    {purpose:'model'}),
  exit:({pick})=>{
    const Ts=pick(360,420,400), Tw=300, A=pick(.1,.08,.15), eps=pick(.65,.44,.85)
    const Q=Number(fmt(radiation(eps,A,Ts,Tw),6))
    const result=Q/radiation(1,A,Ts,Tw)
    return calc(
      `A vacuum test isolates ${Q} W of net outward radiation from a ${A} m² plate at ${Ts} K in a 300 K chamber. Infer the plate emissivity.`,
      '',result,[
        [Q/radiation(1,A,Ts,0),'The chamber is warm. Compare the meter with a black plate’s net rate rather than emission alone.','emission-net'],
        [result*A,'Compare rates for the same area. The measurement covers only the test plate.','area-scale']],
      'Calculate the largest permitted net radiation rate at these temperatures.',
      'Divide the observed net power by the ε = 1 prediction.',
      `An ideal black plate here would reject ${fmt(radiation(1,A,Ts,Tw))} W. The measured fraction is ${fmt(result)}. It lies between zero and one, as emissivity must.`,
      {label:'Emissivity',min:0,max:1})
  },
  transfer:({b,pick})=>{
    const eps=b?.75:.85,A=pick(.12,.08,.15), Tw=b?270:250,Q=pick(50,40,65)
    const T=(Tw**4+Q/(eps*stefanBoltzmann*A))**.25
    return calc(
      `An instrument in a vacuum chamber releases ${Q} W continuously. Its ${A} m² exterior has emissivity ${eps} and faces a shroud at ${Tw} K. The supports are thermally isolated. Find its steady temperature.`,
      'K',T,[
        [(Q/(eps*stefanBoltzmann*A))**.25,'This solution treats the shroud as if it were at absolute zero. It also sends energy toward the instrument.','emission-net'],
        [Tw+(Q/(eps*stefanBoltzmann*A))**.25,'The powers add before the fourth root. Temperatures cannot be added directly here.','temperature-power']],
      'Remove the gas and the support path from the energy balance. The instrument still needs to reject its internal power.',
      'Solve T⁴ = Tshroud⁴ + Q̇/(εσA), taking the positive fourth root.',
      `At steady state the exterior rejects ${Q} W. The fourth root of ${Tw}⁴ + ${Q}/(${eps} × σ × ${A}) gives ${fmt(T)} K, above the shroud temperature.`,
      {min:0,label:'Instrument temperature'})
  },
  test1:({b,pick})=>{
    const P=pick(24,32,40), ratio=b?1.5:2
    return calc(
      b?`The finish on the small test panel is replaced. Use the coating log to predict the new net heat rate when the old one was ${P} W.`:
        `At fixed area and fixed wall and panel temperatures, a change from ε = 0.35 to 0.70 replaces a finish that radiated ${P} W net. Find the new rate.`,
      'W',P*ratio,[
        [P/ratio,'Increasing emissivity lets each identical square centimeter exchange more radiation.','inversion'],
        [P,'The finish changes the factor multiplying the same temperature term.','emissivity']],
      'Take a ratio of rates with the same area and temperatures.',
      'Net radiation rate scales linearly with emissivity for this enclosure.',
      `Only ε changes. Multiply ${P} W by ${b?'0.90/0.60':'0.70/0.35'} = ${ratio} to get ${P*ratio} W.`,
      b?{figure:table(['Quantity','Before','After'],[['Emissivity','0.60','0.90'],['Temperatures','Fixed','Fixed'],['Area','Same','Same']],'Coating change under matched conditions.')}:{})
  },
  test2:({b,pick})=>{
    const T=b?320:300, A=b?pick(.06,.12,.05):pick(.04,.1,.08), Tw=T+40
    const q=radiation(.8,1,T,Tw), P=Number(fmt(q*A,7))
    return calc(
      b?`Use the chamber log to infer the exposed area from the signed radiation measurement of ${P} W.`:
        `A flat component at 300 K has ε = 0.80 in a 340 K chamber. The net outward rate is ${P} W. Find its exposed area.`,
      'm²',P/q,[
        [P/(.8*stefanBoltzmann*(T-Tw)**4)*-1,'The temperature difference to the fourth power dramatically understates the actual radiant flux. Use separate fourth powers.','temperature-power'],
        [P/radiation(1,1,T,Tw),'This result assumes a perfect black surface. A lower emissivity requires more area.','emissivity']],
      'The walls heat the smaller part. Its net outward heat flux is negative, just like the signed meter reading.',
      'Divide the signed power by εσ(Tₛ⁴ − Tw⁴). An area must come out positive.',
      `The net heat flux is 0.80σ(${T}⁴ − ${Tw}⁴) ≈ ${fmt(q)} W/m². Dividing ${P} W by this signed flux gives ${fmt(P/q)} m².`,
      {label:'Exposed area',min:0,...(b?{figure:table(['Part','Walls','Emissivity'],[['320 K','360 K','0.80']],'Thermal chamber readings.')}:{})})
  },
  mixed:({b})=>one(
    `A ${b?'blackened':'matte'} hot surface exchanges heat with cooler walls. The chamber is evacuated without changing either surface temperature. Which heat path remains across the empty gap?`,
    'Radiation through the gap',
    [['Air convection at the same rate','A fan cannot carry the original heat away once its working fluid has been removed.','model-scope'],
     ['Bulk gas conduction at the same rate','There is no continuous gas path in this ideal vacuum.','model-scope'],
     ['None','A hot surface can send electromagnetic energy through empty space.','radiation']],
    'Trace each proposed path from the hot surface to the wall.',
    'Convection and gas conduction require a material medium. Thermal radiation does not.',
    'The hot surface still emits and the walls still return radiation. At the specified temperatures their net exchange persists after evacuation.',
    {purpose:'model'}),
  exam:({b,pick})=>{
    const T=pick(310,320,340), d=b?20:10
    return one(
      'Two identical plates face separate enclosures. Use the thermometer records to compare their net outward radiation.',
      'Plate B rejects more.',
      [['They reject equal rates.','The temperature differences agree. Compare the slopes of the fourth-power curve at the two operating temperatures.','temperature-power'],
       ['Plate A rejects more.','Plot equal intervals on the fourth-power curve. The interval at the higher absolute temperature spans a larger vertical rise.','temperature-power'],
       ['The sign is uncertain.','Both plates are warmer than their own surroundings.','sign']],
      'The same positive factor εσA multiplies both answers.',
      'Compare (T + ΔT)⁴ − T⁴ for the two wall temperatures.',
      `Both gaps are ${d} K. The fourth-power curve is steeper at ${T+50} K than at ${T} K, so plate B rejects more at the same temperature difference.`,
      {purpose:'interpretation',figure:table(['Plate','Surface (K)','Walls (K)'],[['A',T+d,T],['B',T+d+50,T+50]],'Identical nonzero emissivity and area.')})
  },
})


const transient=book('https://pages.mtu.edu/~fmorriso/cm3120/lectures/2021_CM3120_module2_6blectureV.pdf','Use one uniform temperature, constant heat capacity and conductance, fixed ambient and no power after cutoff, except where the model itself is being tested.',{
  diagnostic:({b})=>one(
    `A camera cools from 80 °C in a ${b?35:20} °C studio. After a long unpowered rest, where does its temperature settle?`,
    `${b?35:20} °C`,
    [['0 °C','Zero Celsius is a reference mark. Cooling stops when the camera and the surrounding air have equal temperatures.','reference'],
     ['80 °C','Stored energy initially leaves the camera. Trace the sign of the difference from room temperature.','steady'],
     ['Halfway between the two initial temperatures','The room is a reservoir kept at fixed temperature. This is different from mixing two isolated bodies.','boundary']],
    'Look for the temperature at which cooling stops.',
    'The heat rate is proportional to T − Troom.',
    `At ${b?35:20} °C the difference vanishes. The camera approaches the studio temperature asymptotically.`),
  concept:({b})=>one(
    `A cooldown trace at constant ambient has a steep initial drop and a shallow tail. The ${b?'fan speed':'cooling conductance'} stays fixed. Why does the slope change?`,
    'The remaining temperature difference gets smaller.',
    [['The time constant doubles during each minute.','Constant heat capacity and conductance give one fixed ratio C/G.','time-constant'],
     ['The module loses the same number of kelvins every second.','Equal temperature changes in equal times would draw a straight line.','slope'],
     ['The air gets warmer as the module cools.','The measured ambient is held fixed. Inspect the changing side of the temperature difference.','boundary']],
    'Compare the remaining excess temperature at the start and near the end.',
    'The instantaneous slope is −(T − Tair)/τ.',
    'A fixed conductance carries fewer watts as the temperature difference shrinks. With constant heat capacity, the temperature then changes more slowly.'),
  apply:({pick})=>{
    const initial=pick(80,90,65,70), room=pick(20,30,25,15), tau=pick(60,120,90,30)
    const T=cooling(initial,room,tau,tau)
    return calc(
      `At cutoff the module is ${initial} °C. Room air is ${room} °C and the measured time constant is ${tau} s. Find the temperature ${tau} s after cutoff.`,
      '°C',T,[
        [initial/Math.E,'The decaying quantity is temperature above the room. Shift the zero of your trace to ambient.','reference'],
        [(initial-room)/Math.E,'This is the remaining rise above ambient. The thermometer also includes the room temperature.','reference'],
        [room+(initial-room)*(1-1/Math.E),'That fraction has already been lost. The question asks what remains.','fraction']],
      'Mark ambient on the thermometer and measure the initial gap above it.',
      'One time constant leaves e⁻¹, about 36.8% of the initial gap.',
      `T = ${room} + (${initial} − ${room})e⁻¹ ≈ ${T.toFixed(2)} °C. Another time constant shrinks the remaining excess by the same fraction.`,
      {label:'Temperature',min:-273.15,rel:0,abs:.051})
  },
  debug:({pick})=>{
    const h=pick(100,150,80,120), L=pick(.01,.02,.025,.0125), k=pick(2,3,5,3), Bi=h*L/k
    return one(
      `A modeler fits one temperature to a thick block. Use Bi = h(V/Aₛ)/k with h = ${h} W/(m²·K), V/Aₛ = ${fmt(L*1000)} mm and k = ${k} W/(m·K). The project screens for Bi < 0.10. Which review note is justified?`,
      `Bi ≈ ${fmt(Bi)}. Check internal gradients before accepting the fit.`,
      [[`Bi ≈ ${fmt(Bi/1000)}. The fit passes.`,'Length appears once. Convert the millimeter value to meters once.','scale'],
       ['The cooling curve looks smooth, so the core and surface must agree.','A smooth surface trace cannot rule out a hotter core.','model-scope'],
       ['A failed screen proves the part overheats.','The screen tests spatial uniformity. It contains no allowable temperature.','first-limit']],
      'Put V/Aₛ in meters and inspect the units in hL/k.',
      'A large ratio means internal gradients can matter compared with the surface-to-air drop.',
      `Bi = ${h} × ${L}/${k} = ${fmt(Bi)}. This fails the stated screen. Compare a core sensor with a surface sensor or use spatial conduction before relying on one temperature.`,
      {purpose:'model',assumptions:'The Biot number compares internal conduction resistance with external convection resistance. Use the stated screening threshold for this exercise.'})
  },
  exit:({pick})=>{
    const C=pick(240,500,180,720), h=pick(20,25,12,30), A=pick(.08,.1,.05,.12)
    const tau=C*filmR(h,A)
    return calc(
      `A test block stores ${C} J for every kelvin of rise. Its only heat path is ${A} m² of surface with h = ${h} W/(m²·K). Find the cooldown time constant.`,
      's',tau,[
        [C/h,'This omits the exposed area. Convert the coefficient to a conductance for the entire block.','area-scale'],
        [1/tau,'The reciprocal gives a decay rate in inverse seconds. The display asks for a duration.','inversion']],
      'The block needs more time when it stores more energy per kelvin.',
      'Divide heat capacity in J/K by conductance hA in W/K.',
      `G = ${h} × ${A} = ${fmt(h*A)} W/K. The time constant is C/G = ${fmt(tau)} s. Doubling the exposed area would halve this duration.`,
      {label:'Time constant',min:0})
  },
  transfer:({pick})=>{
    const air=pick(20,25,30), hot=air+60, limit=air+15, tau=pick(80,45,120,150)
    const t=timeToFraction(tau,.25)
    return calc(
      `An optical reference at ${hot} °C is moved into a ${air} °C instrument bay. Its supplier measured a response time constant of ${tau} s. A calibration may start once the reference reaches ${limit} °C or cooler. When can it start?`,
      's',t,[
        [tau,'One time constant leaves about 37% of the gap. Compare that with the specified limit.','fraction'],
        [tau*Math.log(hot/limit),'The bay temperature sets the long-time reference. Subtract it from both readings before taking their ratio.','reference'],
        [2*tau,'Two time constants would get there. Find the earliest crossing by solving for the exact fraction left.','time-constant']],
      'Translate the calibration condition into the fraction of the initial excess temperature still present.',
      'Solve exp(−t/τ) = (Tlimit − Tair)/(Tinitial − Tair).',
      `The permitted excess is 15 K out of 60 K. The first crossing occurs at t = ${tau} ln 4 ≈ ${fmt(t)} s. Round upward when scheduling in whole seconds.`,
      {min:0,label:'Earliest time'})
  },
  test1:({b,pick})=>{
    const t=b?pick(40,75,50,80):pick(30,60,45,90), room=b?20:30, start=room+40, end=room+20
    return calc(
      b?'Recover the time constant from the measured drop in temperature above the room.':
        `A sample cools in ${room} °C air from ${start} °C to ${end} °C in ${t} s. Infer its time constant.`,
      's',t/Math.log(2),[
        [t,'The excess has halved. One time constant would leave about 37% of it.','time-constant'],
        [t*Math.log(2),'A half-life is shorter than the time constant. Check which side of the equation contains τ.','inversion']],
      'Compute the fraction left after the measured interval.',
      'A half-life equals τ ln 2.',
      `Half the excess remains after ${t} s. Solve exp(−${t}/τ) = 0.5 to obtain τ = ${t}/ln 2 ≈ ${fmt(t/Math.log(2))} s.`,
      {min:0,label:'Time constant',...(b?{figure:table(['Time (s)','Excess above room (K)'],[[0,40],[t,20]],'Two observations after cutoff.')}:{})})
  },
  test2:({b,pick})=>{
    const P=pick(20,30,15), G=b?2:1.5, air=b?20:25, C=pick(120,180,150), t=C/G
    const T=cooling(air,air+P/G,t,t)
    return calc(
      b?`A heater switches on from room temperature. Use the data to find the sensor temperature after ${t} s of continuous power.`:
        `A sensor starts at ${air} °C in room air at the same temperature. A heater then supplies ${P} W continuously. With C = ${C} J/K and G = ${G} W/K, find the sensor temperature after ${t} s.`,
      '°C',T,[
        [air+P/G,'This is the final equilibrium. After one time constant the sensor still has a gap to close.','steady'],
        [air+P/G/Math.E,'The decay fraction measures the gap remaining to the new equilibrium. The sensor warms from ambient.','fraction']],
      'Locate the temperature where heater power would exactly balance heat loss.',
      'The new equilibrium is Tair + P/G. The gap to it decays with τ = C/G.',
      `The sensor tends toward ${fmt(air+P/G)} °C with τ = ${t} s. After one τ the rise is (${P}/${G})(1 − e⁻¹) K, so T ≈ ${T.toFixed(2)} °C.`,
      {label:'Sensor temperature',min:-273.15,abs:.051,rel:0,assumptions:'Uniform sensor, constant power after switch-on, fixed ambient, constant heat capacity C and conductance G.',...(b?{figure:table(['Quantity','Value'],[['Room and initial sensor','20 °C'],['Power',P+' W'],['C',C+' J/K'],['G','2 W/K']],'Heater trial.')}: {})})
  },
  mixed:({b})=>match(
    `A ${b?'recorder':'lamp'} runs at fixed power and later cools with the power off. Pair each single modification with its effect on the powered steady rise and unpowered time constant.`,
    [['Double heat capacity','Same rise, double τ'],['Double conductance','Half rise, half τ'],['Double operating power','Double rise, same τ']],
    'Capacity sets how much energy is stored. Conductance sets how quickly energy leaves for each kelvin of excess temperature.',
    'For steady operation, balance heater input and heat loss.',
    'Compare the two ratios P/G and C/G.',
    'Only P and G set the final rise. Only C and G set the time constant. Increasing G reduces both quantities, while P and C affect separate readings.',
    {assumptions:'Uniform body, steady power before cutoff and fixed air temperature. Properties stay constant in each run.'}),
  exam:({pick})=>{
    const T0=pick(70,80,65), Ta=pick(20,25,35), G=pick(2,3,1.5), C=pick(400,330,300)
    const rate=-G*(T0-Ta)/C
    return calc(
      `At shutdown, a ${C} J/K instrument reads ${T0} °C in ${Ta} °C air. Its conductance to air is ${G} W/K. Find the signed temperature slope immediately after cutoff.`,
      'K/s',rate,[
        [-rate,'The display is cooling. Give the signed derivative of its reading.','sign'],
        [-G/C,'That slope applies to a unit excess of one kelvin. The displayed excess is larger.','reference']],
      'Calculate the initial rate of energy leaving the instrument in joules per second.',
      'Use C dT/dt = −G(T − Tair) at the instant of cutoff.',
      `The initial heat loss is ${fmt(G*(T0-Ta))} W. Each kelvin costs ${C} J, so dT/dt = ${fmt(rate)} K/s. The magnitude shrinks as the instrument approaches the room temperature.`,
      {label:'Initial slope'})
  },
})

export default {'11-01':conduction,'11-02':air,'11-03':glow,'11-04':transient} satisfies Chapter
