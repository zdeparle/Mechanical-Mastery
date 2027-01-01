import {withChecks} from './checks/attach'
import variations from './checks/variations11'
import reviews from './checks/reviews11'
import checks,{followups} from './checks/ch11'

import { convection, cooling, radiation, stefanBoltzmann } from '../rigs/physics'
import { filmR, parallelR, slabR, timeToFraction } from './relations'
import { book, twoApplications, examRetake, diagnosticPair, laterRecord, practiceRetake, apparatus, calc, design, fmt, many, match, one, order, plot, slider, table, vector } from './author'
import type { Chapter } from './author'

const circuits='https://web.mit.edu/16.unified/www/SPRING/thermodynamics/notes/node118.html'
const surfaces='https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer'
const fins='https://web.mit.edu/16.unified/www/SPRING/thermodynamics/notes/node128.html'
const conduction=book(circuits,'Steady heat flow, constant properties, one-dimensional paths, no side losses or internal generation in the layers. Contact values are total resistance in K/W unless noted.',{
  diagnostic:twoApplications(({b})=>one(
    `A ${b?'plastic':'metal'} sheet connects two fixed-temperature plates. Its thickness doubles at fixed area and conductivity. What happens to the heat rate?`,
    'It halves.',
    [['It doubles.','The same temperature drop is spread over twice the distance. The temperature change per meter is smaller.','gradient'],
     ['It stays fixed.','The plate temperatures fix the total difference. The gradient also depends on the distance between them.','gradient'],
     ['It falls to one quarter.','Only the length of the heat path changed. Both dimensions of the conducting area stayed fixed.','dimension']],
    'Hold both temperatures fixed and compare slopes through the thickness.',
    'A slab has R = L/(kA) and carries Q̇ = ΔT/R.',
    'Doubling the thickness doubles the thermal resistance. The same temperature difference therefore drives half the heat rate.'), ()=>one(
    'A test panel conducts heat between two plates at fixed, unequal temperatures. Its area doubles with the same material and thickness. How does its total steady heat rate change?',
    'It doubles.',
    [['It halves.','The thermal resistance halves. A fixed temperature difference then drives more heat per second.','resistance'],
     ['It stays unchanged.','Heat flow per unit area stays fixed. The enlarged panel contains more area carrying that flux.','flux'],
     ['It quadruples.','The stated factor already applies to area. Squaring it would treat it as a change to each edge length.','area']],
    'Picture two identical panels side by side between the same plates.',
    'Each half conducts kAΔT/L watts when its own area is A.',
    'The two paths act in parallel. Each carries the original heat rate, so the new total is twice as large.',
    {assumptions:'Steady one-dimensional conduction with constant conductivity. Perfect contact at both faces, no heat generation and insulated edges.'})),
  concept:twoApplications(({b})=>one(
    `Two ${b?'ceramic tiles':'heat spreaders'} press together with finite contact resistance. Their temperature profile steps downward at the interface. Which statement describes steady energy transfer across that interface?`,
    'The total heat rate stays continuous.',
    [['Some heat disappears at the joint.','Unequal rates would require the joint to store or release energy over time. Its temperature is steady.','energy'],
     ['The total heat rate reverses direction.','A reversal would send heat into the joint from both sides or out through both faces. No source or sink is present.','energy'],
     ['The temperature must be continuous in this contact model.','A nonzero heat rate across a finite contact resistance needs a temperature difference between the faces.','contact']],
    'Draw a control surface around the contact layer alone.',
    'A temperature step can equal Q̇Rcontact while the incoming and outgoing rates agree.',
    'Energy balance through an interface with no storage or generation requires equal rates. Contact resistance accounts for the temperature step that accompanies this flow.'), ()=>one(
    'Two solid layers in series carry the same steady heat rate. Layer B has three times the thermal resistance of A. What temperature drop appears across B?',
    'Three times the drop across A.',
    [['One third of the drop across A.','Greater resistance requires a larger temperature difference to pass the same rate.','inversion'],
     ['The drops match.','The energy per second is shared along a series path. The resistance of each layer sets its own temperature drop.','heat-temperature'],
     ['There is no drop in B.','A finite positive resistance carrying nonzero heat needs a nonzero temperature difference.','equilibrium']],
    'Imagine maintaining one watt through both layers.',
    'The drop across each layer is its resistance times the shared heat rate.',
    'For a nonzero shared heat rate, the temperature-drop ratio equals the resistance ratio. Three times the resistance produces three times the drop.',
    {assumptions:'One-dimensional steady conduction through passive layers. Nonzero heat rate, no internal generation or lateral losses.'})),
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
    const r1=pick(.2,.5,.3), rc=pick(.6,.2,.4), r2=pick(.1,.15,.2), Q=pick(10,20,18)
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
  transfer:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const power=pick(15,20,24), total=pick(2,1.5,1.25), rest=pick(.5,.8,.65), k=pick(2,3,1.5)
    const area=pick(8,12,15), thickness=(total-rest)*k*area/10
    return calc(
      `A chip rejects ${power} W through a pad of area ${area} cm² and conductivity ${k} W/(m·K). The other layers in series contribute ${rest} K/W. The total temperature drop must stay within ${power*total} K. Find the greatest pad thickness.`,
      'mm',thickness,[
        [total*k*area/10,'This uses the entire permitted drop across the pad. Other layers use some of the available resistance.','series'],
        [thickness/1000,'That thickness is expressed in meters. The drawing asks for millimeters.','prefix'],
        [thickness*100,'A square centimeter has two factors of length. Convert area to square meters before solving for thickness.','area-scale']],
      'The same watts pass through every layer. Start with the largest allowed total resistance.',
      'Subtract the other resistances. For the pad alone, thickness is its remaining resistance times conductivity and area.',
      `The full path may have ${total} K/W. That leaves ${fmt(total-rest)} K/W for the pad. Multiplying by ${k} W/(m·K) and ${fmt(area/1e4)} m² gives ${fmt(thickness)} mm. A thicker pad would raise the drop.`,
      {label:'Maximum thickness',min:0})
  }),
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
  mixed:twoApplications(({b})=>one(
    `A ${b?'ceramic substrate':'processor lid'} has a small bulk resistance and a contact resistance nine times larger. Which change lowers their combined resistance most?`,
    'Halve the contact resistance.',
    [['Double the bulk conductivity.','That halves only the smaller resistance. The contact still accounts for nine of the original ten resistance units.','budget'],
     ['Halve thickness without changing the contact.','That halves the smaller part. Compare the absolute savings.','budget'],
     ['Double the dissipated power.','Higher power increases the temperature drop across this stack. It changes neither geometry nor conductivity.','model-scope']],
    'Call the initial bulk resistance one unit.',
    'The stack starts at 10 units. Compare removing half of one unit with half of nine units.',
    'Reducing the contact term from 9 to 4.5 units leaves 5.5 total. Halving the bulk contribution leaves 9.5. The large thermal bottleneck offers the larger improvement.',
    {purpose:'model'}), ()=>one(
    'A wall and a metal fastener form parallel heat paths. At equal temperature difference the fastener passes four times the heat rate of the wall. Which modification cuts the total heat leak most?',
    'Double the fastener’s thermal resistance.',
    [['Double the wall’s thermal resistance.','That halves only the smaller branch rate. Compare the watts saved in each branch.','parallel'],
     ['Increase the fastener’s conductivity.','That lowers the resistance of the larger leak.','conductivity'],
     ['Leave both paths unchanged and add thermal mass.','Thermal mass can delay a change in temperature. The steady leak still follows the path resistances.','transient']],
    'Take the original wall rate as one unit. The fastener then carries four.',
    'Doubling one path resistance halves that path rate when both endpoint temperatures are held.',
    'With the same endpoint temperatures the original leak totals five units. Doubling fastener resistance reduces it to three. Doubling wall resistance leaves four and a half.',
    {purpose:'model',assumptions:'Fixed hot and cold endpoint temperatures. Two independent steady paths. Change only the named property in each choice.'})),
  exam:examRetake(({b})=>one(
    `A heated plate sends energy through a ${b?'joint and then a coating':'pad and then a spreader'}. A metal fastener links the same hot and cold surfaces directly. Which resistance model fits?`,
    'Two layer resistances in series, in parallel with the fastener.',
    [['All three in series.','A series model sends all heat through the fastener after crossing both layers. Trace the fastener’s direct connection to the hot surface.','series-parallel'],
     ['All three in parallel.','Only the first layer touches the hot plate. The second receives that heat before it reaches the cold surface.','series-parallel'],
     ['The highest resistance alone determines all heat flow.','A low-resistance bypass can carry substantial energy even when another route is resistive.','parallel-branch']],
    'Mark where the heat can split and where it must pass sequentially.',
    'The two layers share one path. The fastener makes another path between the same boundaries.',
    'Heat rates add across routes that share a temperature difference. Combine the layers in series, then add the fastener conductance to the layer branch conductance.',
    {purpose:'model'}), ()=>one(
    'Heat enters one solid base plate, then divides through two separate pads to a common cold plate. The base has a uniform temperature on each face and a measurable through-thickness drop. Which resistance network fits these assumptions?',
    'A shared base resistance in series with the two parallel pads.',
    [['A separate full base resistance in each pad path.','The measured base drop carries the combined heat flow. Repeating the full base in both paths changes that drop.','shared-path'],
     ['Three resistances in one chain.','Heat crossing the first pad does not have to cross the second pad. Their end temperatures are shared.','series'],
     ['All three resistances on the same pair of temperature nodes.','The base and pads meet at an intermediate temperature. The hot face lies upstream of that junction.','parallel']],
    'Follow the heat rate from the hot face to the place where it splits.',
    'The two pads share both end temperatures. The base carries the sum of the pad rates.',
    'The base sees the full heat rate and contributes a series drop. The pads share the next temperature drop, so their conductances add in parallel.',
    {purpose:'model'}))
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
        [h*area*Ts,'A lid at air temperature would reject zero watts. Subtract the air reading.','reference'],
        [-Q,'A negative outward rate means heat enters the lid. Compare the two temperatures to decide which surface loses energy.','sign']],
      'Find the temperature difference across the air layer next to the lid.',
      'Multiply h by the exposed area to get watts per kelvin, then multiply by the temperature difference.',
      `The temperature difference is ${Ts-Ta} K. The lid rejects ${h} × ${area} × ${Ts-Ta} = ${fmt(Q)} W. The result is positive because the lid is hotter.`,
      {label:'Outward heat rate'})
  },
  debug:({pick})=>{
    const eta=pick(.7,.6,.8,.5), A=pick(.2,.15,.3,.24), base=.04
    const Q=convection(20,base+eta*A,60,30)
    return calc(
      `A sink has ${A} m² of fins and ${base} m² of exposed base. The base stays at 60 °C. A worksheet assumes the fins stay at that temperature too. Correct its heat rate for fin efficiency ${eta}, air at 30 °C and h = 20 W/(m²·K).`,
      'W',Q,[
        [600*(base+A),'This includes each fin tip at the base temperature. Apply the fin efficiency to the fin area.','fin-area'],
        [600*(base+A)*eta,'Only the fins have a temperature drop along their length. Keep the exposed base at full value.','fin-area'],
        [600*A*eta,'The exposed base also rejects heat directly. Include that strip between the fins.','parallel-branch']],
      'Split the surface into bare base and fins. Efficiency is the actual fin heat rate divided by its isothermal limit.',
      'Use the effective area Aᵦ + ηA𝒻 with the base-to-air temperature difference.',
      `The effective area is ${base} + ${eta} × ${A} = ${fmt(base+eta*A)} m². Multiply by 20 × 30 for ${fmt(Q)} W. Cooler tips account for the lost area.`,
      {purpose:'interpretation',label:'Corrected heat rate'})
  },
  exit:practiceRetake(({pick})=>{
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
  },({b})=>{
    const load=b?31.5:18,area=b?.07:.075,air=b?32:26,max=b?64:52
    const limit=load/(area*(max-air)),h=Math.ceil(limit)
    const wall=(setting:number)=>air+load*filmR(setting,area)
    return design(
      `A sensor panel rejects ${load} W through a single exposed face of area ${area} m². Fan settings provide whole values of the average air coefficient h in W/(m²·K). For inlet air at ${air} °C, choose the lowest h that holds the face at or below ${max} °C.`,
      'film',[load,air,max,area],[slider('Air coefficient','W/(m²·K)',1,20,1,5)],[h],[
        [[h-1],`The surface would reach ${fmt(wall(h-1))} °C here. The available temperature rise starts at the air temperature.`,'coefficient'],
        [[h+1],'The face stays cool enough. Can the next lower setting still remove the full heat load?','optimization']],
      'Find the largest allowed temperature difference between the panel and the air.',
      'At the limit, hA times the allowed temperature rise must carry the full heat rate. Check both whole settings around that threshold.',
      `The allowed rise is ${max-air} K. Dividing ${load} W by ${area} m² and ${max-air} K gives h ≥ ${fmt(limit)} W/(m²·K). At ${h-1} the face reaches ${fmt(wall(h-1))} °C. At ${h} it reaches ${fmt(wall(h))} °C, so ${h} W/(m²·K) is the lowest passing setting.`,
      {purpose:'calculation',assumptions:'Steady state. Uniform face temperature. The air stays at its inlet temperature along the face. Ignore radiation and all other heat paths.'})
  }),
  transfer:twoApplications(({b,pick})=>{
    const q=pick(80,128,150,100), T=b?15:20, A=b?.8:.5, h=b?10:8
    return calc(
      `A printing platen should warm an air stream by delivering ${q} W from its exposed ${A} m² face. The air stays near ${T} °C along the platen and the measured coefficient is ${h} W/(m²·K). What face temperature provides that rate?`,
      '°C',T+q*filmR(h,A),[
        [q*filmR(h,A),'That is the difference between platen and air. Add the air reading to obtain the setpoint.','reference'],
        [T+q/h,'This result assumes a square meter of exposed face. Use the actual platen area.','area-scale']],
      'The measured coefficient tells you how many watts each square meter delivers for each kelvin of excess temperature.',
      'The required rise is Q̇/(hA).',
      `The air-side conductance is ${h*A} W/K. The required surface rise is ${fmt(q/(h*A))} K, putting the face at ${fmt(T+q/(h*A))} °C.`,
      {label:'Platen setpoint',min:-273.15})
  }, ({pick})=>{
    const A=pick(.1,.08,.12), first=pick(10,15,12), second=pick(30,45,26), rise=pick(20,25,30)
    const power=A*(first+second)*rise
    return calc(
      `An isothermal heater rejects ${fmt(power)} W from two faces of ${A} m² each into air at 20 °C. Both faces measure ${20+rise} °C. One face has h = ${first} W/(m²·K). Infer h on the other face.`,
      'W/(m²·K)',second,[
        [first+second,'This assigns all heater power to one face. The first face already carries some of it.','boundary'],
        [(first+second)/2,'Dividing by both areas gives the surface average. The known face has its own coefficient.','average-local'],
        [first,'Equal temperatures alone do not guarantee equal heat rates. Check that both rates add to the heater input.','symmetry']],
      'Both faces have the same temperature difference. How many watts does the known face release?',
      'Subtract h₁AΔT from the total power. Divide the remaining watts by the second face area and the common temperature difference.',
      `The known face releases ${fmt(A*first*rise)} W. The other releases ${fmt(A*second*rise)} W across ${A} m² and ${rise} K, so its coefficient is ${second} W/(m²·K). The two rates add to ${fmt(power)} W.`,
      {label:'Second coefficient',min:0})
  }),
  test1:({b,pick})=>{
    const A=pick(.2,.1,.25), h=b?pick(25,40,45):pick(30,20,35)
    const q1=convection(h,A,35,25), q2=convection(h,A,45,25)
    return calc(
      b?`A heater with ${A} m² of exposed surface supplies ${fmt(q1)} W at 35 °C and ${fmt(q2)} W at 45 °C. The air temperature and h stay fixed. Infer h from the two steady readings.`:
        `Use the slope of this power test to recover h for a ${A} m² plate.`,
      'W/(m²·K)',h,[
        [q1/10,'The slope is conductance hA. Divide out the exposed area.','area-scale'],
        [q1/(35*A),'A surface reading in Celsius includes an offset. Compare two temperatures at the same air temperature to cancel that offset.','reference']],
      'Check how many additional watts cross the surface for a 10 K increase.',
      'Divide the change in power by the change in surface temperature, then by area.',
      `A 10 K increase raises the rate by ${fmt(q1)} W, giving ${fmt(q1/10)} W/K for the whole plate. Dividing by ${A} m² gives ${h} W/(m²·K).`,
      {label:'Coefficient',min:0,purpose:'interpretation',figure:b?undefined:plot('Surface temperature (°C)','Heat rate (W)',[[25,0],[35,q1],[45,q2]],'Heater power required at three surface temperatures.')})
  },
  test2:({b,pick})=>{
    const P=b?pick(46.5,65.25,76.5):pick(28.5,40.5,46)
    const T=b?pick(35,32,27):pick(30,28,24), limit=T+pick(25,25,b?30:20)
    const base=b?pick(.03,.045,.025):pick(.04,.04,.045), fin=b?.20:.10
    const clean=b?pick(60,75,50):pick(60,80,80), loss=pick(0,b?30:25,0)
    const eta=clean*(1-loss/100)/100
    const service=loss?` Fouling reduces fin output by ${loss}% relative to clean operation at the same h and temperatures. The exposed base is unaffected.`:''
    const efficiency=loss?`The fins retain ${100-loss}% of their clean output. Use ${clean/100} × ${1-loss/100} = ${eta} for the fin factor. `:''
    const A=base+eta*fin, threshold=P/(A*(limit-T)), h=Math.ceil(threshold)
    const uncorrected=Math.ceil(P/((base+fin*(loss?clean/100:1))*(limit-T)))
    const wall=(setting:number)=>T+P*filmR(setting,A)
    return design(
      b?`A finned display housing must reject ${P} W.${service} Select the lowest whole convection coefficient h that meets the base temperature limit.`:
        `A finned radiator rejects ${P} W to ${T} °C air. It has ${base} m² of exposed base and ${fin.toFixed(2)} m² of fin surface. ${loss?'Clean fin':'Fin'} efficiency is ${clean}%.${service} Set the lowest whole convection coefficient h that holds the base at or below ${limit} °C.`,
      'film',[P,T,limit,A,base,fin],[slider('Air coefficient','W/(m²·K)',1,24,1,2)],[h],[
        [[uncorrected],loss?`That would work with clean fins. After fouling, the base reaches ${fmt(wall(uncorrected))} °C at this setting. Reduce only the fin contribution.`:
          `Treating every fin as hot as the base overstates heat removal. At this setting the base reaches ${fmt(wall(uncorrected))} °C. Account for fin efficiency.`,'fin-credit'],
        [[h-1],`The base would reach ${fmt(wall(h-1))} °C. Compare that with the limit before rounding the required h to a whole setting.`,'film-limit'],
        [[24],'This setting passes the temperature check. Test weaker cooling to find the first value that meets the limit.','film-minimum']],
      'Separate the exposed base area from the area of the fins. Which part runs cooler than the base?',
      loss?'Multiply the clean efficiency by the fraction of output left. Apply this factor to the fin area before adding the exposed base.':
        'Use A = Abase + η Afin. At the limiting temperature, hA times the allowed temperature rise must carry the full load.',
      `${efficiency}Effective area = ${base} + ${eta} × ${fin} = ${fmt(A)} m². The allowed rise is ${limit-T} K, so h must reach ${fmt(threshold)} W/(m²·K). At ${h-1} the base reaches ${fmt(wall(h-1))} °C. At ${h} it reaches ${fmt(wall(h))} °C. Select ${h} W/(m²·K).`,
      {revision:2,assumptions:'Steady convection only. The exposed base is isothermal. Use one average h for the fins and base. Assume the measured fin performance holds across the settings. Both meters use the base temperature limit. The ideal fin meter assumes the entire fin stays at base temperature.',
        ...(b?{figure:apparatus('radiator',[['Air temperature (°C)',T],['Base limit (°C)',limit],['Exposed base (m²)',base],['Fin surface (m²)',fin],[loss?'Clean fin efficiency (%)':'Fin efficiency (%)',clean]],'The areas exclude the joints between fins and base.')}:{})})
  },
  mixed:twoApplications(({b})=>many(
    `A ${b?'blower duct':'fan shroud'} changes shape. Which observations help determine the new average h under steady conditions? Select all inputs needed.`,
    ['Total power actually entering the air','Exposed area','Surface-to-air temperature difference'],
    [['Fan nameplate electric power alone','Fan input power includes losses and does not establish heat leaving the test surface.','boundary'],
     ['Housing mass','Mass affects warm-up. Once the temperature is steady, the energy storage term vanishes.','steady']],
    'Write an energy balance around just the surface exposed to air.',
    'Isolate h in Q̇ = hAΔT.',
    'Measure heat flow into the stream and divide by the product of exposed area and surface-to-air temperature difference. Fan power and thermal mass do not supply those three quantities.',
    {purpose:'model'}), ()=>many(
    'A replacement fan delivers less flow and the measured h declines. Which changes could independently restore the original convective heat rate at this lower h for a surface hotter than the air?',
    ['Increase the exposed area while keeping the same temperature difference.','Lower the inlet air temperature while holding the surface temperature fixed.'],
    [['Reduce the exposed area at the same temperatures.','A smaller area at lower h reduces the rate further.','area'],
     ['Increase air and surface temperatures by the same amount.','The temperature difference is unchanged. Both readings rise together.','temperature-difference']],
    'Keep the new value of h fixed and inspect the other factors.',
    'The rate is hA(Tₛ − Tair). The product of area and temperature difference must rise enough to compensate.',
    'More exposed area or a larger temperature difference can restore the old heat rate. Shifting both temperatures together leaves the driving difference unchanged.',
    {purpose:'model',assumptions:'Steady convection only. Treat h as fixed at the lower value for this comparison. Assume the proposed area and temperature adjustments are available.'})),
  exam:examRetake(({b})=>one(
    `Two equal-area plates share the same free-stream air temperature. Plate B’s convection coefficient is ${b?'three times':'twice'} that of A. Its surface temperature rise above the air is only ${b?'one third':'half'} as large. How do their heat rates compare?`,
    'They are equal.',
    [['B rejects more.','Trace both the coefficient and the temperature difference. One rises while the other falls.','coefficient'],
     ['A rejects more.','Its larger driving temperature difference comes with a smaller h. Compare products.','reference'],
     ['The areas must be known numerically.','The same area multiplies each expression. Cancel it in the ratio.','inversion']],
    'Compare the conductance times the temperature rise of each plate.',
    'Divide hᵦAΔTᵦ by hₐAΔTₐ.',
    `The ratio is ${b?'3 × ⅓':'2 × ½'} = 1. Better airflow lets B reject the same power at a smaller rise above ambient.`), ()=>one(
    'Two equal-area plates reject heat into the same air stream. Plate A runs 30 K above the air. Plate B has three times the convection coefficient and runs 15 K above the air. Compare their heat rates.',
    'B rejects 1.5 times as much heat as A.',
    [['B rejects three times as much.','The coefficient triples. The temperature difference also changes and halves its effect.','difference'],
     ['B rejects half as much.','That would follow from the temperature differences alone if the coefficients matched.','coefficient'],
     ['They reject heat at equal rates.','To compensate exactly for three times the coefficient, B would need one third of A’s temperature excess.','ratio']],
    'Separate the common area from the two quantities that differ.',
    'The ratio of the rates equals the coefficient ratio times the temperature-excess ratio.',
    'With equal areas, qB/qA = 3 × 15/30 = 1.5. The lower surface temperature on B still leaves enough temperature excess to reject more heat.'))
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
  concept:twoApplications(({b})=>one(
    `A ${b?'dark coating':'polished shield'} has nonzero emissivity and sits at the same temperature as the surrounding walls, well above absolute zero. What does a net heat-flow meter read for radiation?`,
    'Zero, because the incoming absorbed power equals the emitted power.',
    [['Zero, because the surface emits nothing.','A warm surface with nonzero emissivity still radiates into a room at its own temperature.','emission-net'],
     ['A positive rate proportional to its absolute temperature to the fourth power.','That accounts for emission alone. The warm walls also illuminate the part.','emission-net'],
     ['A negative rate because the walls are larger.','The part intercepts only a fraction of the walls’ total output. Compare temperatures.','area-scale']],
    'Separate two-way exchange from the net energy transfer.',
    'For this enclosure, the two terms are εσATₛ⁴ and εσATwall⁴.',
    'Equal absolute temperatures make the fourth powers equal. Each side emits energy, but the two contributions to the part’s energy balance cancel.'), ()=>one(
    'A small plate sits below the temperature of the chamber walls. If its emissivity doubles with both temperatures fixed, what happens to the magnitude of net radiation into the plate?',
    'It doubles.',
    [['It halves.','At fixed temperatures the fourth-power difference stays the same. Check how emissivity multiplies it.','inversion'],
     ['It remains fixed because the walls are unchanged.','The plate’s absorptivity also changes under the gray-surface model.','absorption'],
     ['The net direction turns outward.','Both temperatures are fixed. Their ordering sets the direction of net heat transfer.','sign']],
    'Write the signed radiative power leaving the plate first.',
    'The fourth-power difference is negative. Multiplying by a larger positive emissivity increases its magnitude.',
    'The colder plate absorbs more than it emits. Changing ε from 0.30 to 0.60 doubles the net inward transfer when all other terms are fixed.',
    {assumptions:'Diffuse gray opaque plate, initially ε = 0.30, facing a large isothermal black enclosure. No change of area or temperature.'})),
  apply:({pick})=>{
    const eps=pick(.8,.6,.9,.5), A=pick(.1,.05,.08,.12), Ts=pick(350,400,360,380), Tw=300
    const Q=radiation(eps,A,Ts,Tw)
    return calc(
      `An enclosure panel at ${Ts} K faces walls at 300 K. Its area is ${A} m² and ε = ${eps}. Find the net outward radiation rate.`,
      'W',Q,[
        [radiation(eps,A,Ts,0),'This is the plate’s emission alone. Subtract the absorbed wall radiation.','emission-net'],
        [radiation(eps,A,Ts-Tw,0),'Raise each absolute temperature to the fourth power before subtracting.','temperature-power'],
        [Q/eps,'A black surface would give that rate. Apply the panel’s emissivity.','emissivity'],
        [Q/(eps*eps),'Dividing the black-surface rate by emissivity gives more radiation than a black surface would deliver here. Check which factor limits the rate.','inversion']],
      'The warmer panel emits more than it absorbs. Expect a positive result.',
      'Multiply εσA by the difference between the fourth powers.',
      `Q̇ = ${eps} × σ × ${A} × (${Ts}⁴ − 300⁴) ≈ ${fmt(Q)} W. The net rate falls to zero as the temperatures meet.`,
      {label:'Net radiation'})
  },
  debug:twoApplications(({b})=>one(
    `A cooling spreadsheet uses εσA(Tₛ − Tw)⁴. It predicts outward radiation when walls at ${b?340:320} K surround a part at 300 K. Which correction fixes both direction and magnitude?`,
    'Use εσA(Tₛ⁴ − Tw⁴).',
    [['Negate the fourth power of the temperature difference.','That fixes the sign in this run. The warmer surface radiates according to its own absolute temperature.','temperature-power'],
     ['Exchange Tₛ and Tw inside the fourth power.','Raising either signed difference to an even power gives the same result.','sign'],
     ['Convert both readings to Celsius before subtraction.','Their difference is unchanged by a common offset. The fourth powers require absolute readings.','absolute-temperature']],
    'Check whether swapping surface and wall temperatures reverses the predicted rate.',
    'Write emission and absorption as separate powers before combining them.',
    'The exchange is emission minus absorption. Taking the difference of fourth powers produces a negative outward rate here, meaning the walls heat the part.',
    {purpose:'model'}), ()=>one(
    'A worksheet uses 70⁴ − 20⁴ for the radiation temperature term because the thermocouples display 70 °C and 20 °C. Which replacement is physically consistent?',
    '343.15⁴ − 293.15⁴',
    [['(70 − 20)⁴','A fourth power of the difference would give the same sign if the hot and cold surfaces were exchanged.','temperature-power'],
     ['70⁴ − 20⁴ + 273.15','Convert each temperature before evaluating a nonlinear power.','absolute-temperature'],
     ['343.15⁴ + 293.15⁴','Radiation from the walls offsets part of the emission. Subtract the absorbed term.','emission-net']],
    'Test the expression on a wall at 0 °C. The wall is still emitting.',
    'The fourth powers require temperatures measured from absolute zero.',
    'Add 273.15 to each Celsius reading before raising it to the fourth power. The signed difference of the two absolute-temperature powers sets net outward exchange.',
    {purpose:'model'})),
  exit:({pick})=>{
    const Ts=pick(360,420,400), Tw=300, A=pick(.1,.08,.15), eps=pick(.65,.44,.85)
    const Q=Number(fmt(radiation(eps,A,Ts,Tw),6))
    const result=Q/radiation(1,A,Ts,Tw)
    return calc(
      `A vacuum test isolates ${Q} W of net outward radiation from a ${A} m² plate at ${Ts} K in a 300 K chamber. Infer the plate emissivity.`,
      '',result,[
        [Q/radiation(1,A,Ts,0),'The chamber walls also emit radiation. Compare the meter with a black plate’s net rate after absorption.','emission-net'],
        [result*A,'Compare rates for the same area. The measurement covers only the test plate.','area-scale']],
      'Calculate the largest permitted net radiation rate at these temperatures.',
      'Divide the observed net power by the ε = 1 prediction.',
      `An ideal black plate here would reject ${fmt(radiation(1,A,Ts,Tw))} W. The measured fraction is ${fmt(result)}. It lies between zero and one, as emissivity must.`,
      {label:'Emissivity',min:0,max:1})
  },
  transfer:twoApplications(({b,pick})=>{
    const eps=b?.75:.85,A=pick(.12,.08,.15), Tw=b?270:250,Q=pick(50,40,65)
    const T=(Tw**4+Q/(eps*stefanBoltzmann*A))**.25
    return calc(
      `An instrument in a vacuum chamber releases ${Q} W continuously. Its ${A} m² exterior has emissivity ${eps} and faces a shroud at ${Tw} K. The supports are thermally isolated. Find its steady temperature.`,
      'K',T,[
        [(Q/(eps*stefanBoltzmann*A))**.25,'This result fits a shroud at absolute zero. The specified shroud emits radiation back toward the instrument.','emission-net'],
        [Tw+(Q/(eps*stefanBoltzmann*A))**.25,'The powers add before the fourth root. Temperatures cannot be added directly here.','temperature-power']],
      'Remove the gas and the support path from the energy balance. The instrument still needs to reject its internal power.',
      'Solve T⁴ = Tshroud⁴ + Q̇/(εσA), taking the positive fourth root.',
      `At steady state the exterior rejects ${Q} W. The fourth root of ${Tw}⁴ + ${Q}/(${eps} × σ × ${A}) gives ${fmt(T)} K, above the shroud temperature.`,
      {min:0,label:'Instrument temperature'})
  }, ({pick})=>{
    const original=.8, film=pick(.2,.3,.1), fraction=pick(.4,.64,.8), old=pick(100,150,200)
    const target=old*(1-fraction*(1-film/original))
    return calc(
      `A heated panel radiates ${old} W net with ε = 0.80. A film changes ε to ${film} wherever it covers the panel. At unchanged panel and wall temperatures, what percentage of the area must be covered to reduce the net rate to ${fmt(target)} W?`,
      '%',fraction*100,[
        [(1-target/old)*100,'The fractional power reduction would equal coverage for a perfectly reflecting film. This film still emits and absorbs.','emissivity'],
        [(1-fraction)*100,'This is the area left bare. The question asks for the coated fraction.','reference'],
        [target/old*100,'A ratio of total powers measures the effective emissivity change. Coated and bare patches still contribute at different rates.','area-weight']],
      'Estimate the power if the entire panel were covered. The required reduction falls between the two extremes.',
      'The full coating would change the rate in proportion to emissivity. Divide the required reduction by the full possible reduction.',
      `A full coating leaves ${fmt(old*film/original)} W. The target reduction is ${fmt(old-target)} W out of ${fmt(old*(1-film/original))} W possible. Cover ${fmt(100*fraction)}% of the area.`,
      {label:'Coated fraction',min:0,max:100})
  }),
  test1:({b,pick})=>{
    const P=pick(24,34,40), ratio=b?1.5:2
    return calc(
      b?`The finish on the small test panel is replaced. Use the coating log to predict the new net heat rate when the old one was ${P} W.`:
        `At fixed area and fixed wall and panel temperatures, a change from ε = 0.35 to 0.70 replaces a finish that radiated ${P} W net. Find the new rate.`,
      'W',P*ratio,[
        [P/ratio,'Increasing emissivity lets each identical square centimeter exchange more radiation.','inversion'],
        [P,'The finish changes the factor multiplying the same temperature term.','emissivity']],
      'Take a ratio of rates with the same area and temperatures.',
      'Net radiation rate scales linearly with emissivity for this enclosure.',
      `Only ε changes. Multiply ${P} W by ${b?'0.90/0.60':'0.70/0.35'} = ${ratio} to get ${P*ratio} W.`,
      {label:'New net heat rate',figure:b?table(['Quantity','Before','After'],[['Emissivity','0.60','0.90'],['Temperatures','Fixed','Fixed'],['Area','Same','Same']],'Coating change under matched conditions.'):undefined})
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
  mixed:twoApplications(({b})=>one(
    `A ${b?'blackened':'matte'} hot surface exchanges heat with cooler walls. The chamber is evacuated without changing either surface temperature. Which heat path remains across the empty gap?`,
    'Radiation through the gap',
    [['Air convection at the same rate','A fan cannot carry the original heat away once its working fluid has been removed.','model-scope'],
     ['Bulk gas conduction at the same rate','There is no continuous gas path in this ideal vacuum.','model-scope'],
     ['None','A hot surface can send electromagnetic energy through empty space.','radiation']],
    'Trace each proposed path from the hot surface to the wall.',
    'Convection and gas conduction require a material medium. Thermal radiation does not.',
    'The hot surface still emits and the walls still return radiation. At the specified temperatures their net exchange persists after evacuation.',
    {purpose:'model'}), ()=>one(
    'A chamber holds a hot plate above wall temperature. If plate and wall temperatures both double in kelvins, how does the net radiation rate change with unchanged area and emissivity?',
    'It becomes sixteen times as large.',
    [['It doubles.','A linear temperature difference would have this scaling. Apply the radiation power law to both temperatures.','temperature-power'],
     ['It becomes eight times as large.','Cubing a temperature factor is one power short for the net rate.','temperature-power'],
     ['It stays unchanged because the temperature ratio is fixed.','The absolute magnitudes also enter each of the two emission terms.','absolute-temperature']],
    'Factor the same multiplier out of both fourth powers.',
    'Compare (2Tₛ)⁴ − (2Tw)⁴ with Tₛ⁴ − Tw⁴.',
    'Each fourth power grows by 2⁴. Their difference grows by the same factor of sixteen. With fixed area and emissivity the net radiation rate does too.',
    {purpose:'model'})),
  exam:examRetake(({b,pick})=>{
    const i=laterRecord(pick,'paired')
    if(i>=3){
      const rows:[string,number,number][]=i===3
        ? b?[['A',430,410],['B',330,300]]:[['A',400,390],['B',300,280]]
        : b?[['A',355,310],['B',490,480]]:[['A',330,300],['B',425,410]]
      const [qa,qb]=rows.map(([,plate,wall])=>plate**4-wall**4)
      const [gapA,gapB]=rows.map(([,plate,wall])=>plate-wall)
      const winner=qa>qb?'A':'B',other=qa>qb?'B':'A'
      const largerGap=qa>qb?gapB>gapA:gapA>gapB
      return one(
        'Two identical plates face separate enclosures. Use the thermometer records to compare their net outward radiation.',
        `Plate ${winner} rejects more.`,
        [['They reject equal rates.','Both the surface and wall temperatures differ. Check whether the two differences of fourth powers are equal.','temperature-power'],
         [`Plate ${other} rejects more.`,largerGap?'That plate has the larger temperature gap. Evaluate each fourth power before subtracting.':'That plate has the hotter surface. Its enclosure is also hotter. Account for incoming radiation.','temperature-power'],
         ['The sign is uncertain.','Both plates are warmer than their own surroundings. Compare each surface with the walls that face it.','sign']],
        'First check the direction of each exchange. Then compare the net rates, allowing for radiation from each enclosure.',
        'The factor εσA is the same. Compute the surface temperature to the fourth power minus the wall temperature to the fourth power in each row.',
        `In units of 10⁹ K⁴, the two fourth-power differences are ${fmt(qa/1e9,4)} for A and ${fmt(qb/1e9,4)} for B. Both are positive. Plate ${winner} rejects ${fmt(Math.max(qa,qb)/Math.min(qa,qb),4)} times as much heat per second.`,
        {purpose:'interpretation',figure:table(['Plate','Surface (K)','Walls (K)'],rows,'Identical nonzero emissivity and area.')})
    }
    const T=[310,320,340][i],d=b?20:10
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
  }, ({pick})=>{
    const i=laterRecord(pick,'paired')
    if(i>=3){
      const [a,c,d]=i===3?[310,455,25]:[260,395,65]
      return one(
        'Two plates have equal area and emissivity but face separate black enclosures. Use the readings to compare the magnitudes of net radiation entering the plates.',
        'Plate B gains more heat.',
        [['Plate A gains more heat.','The cooler plate faces cooler walls. Compare the two incoming rates after subtracting each plate’s own emission.','magnitude'],
         ['The heat gains are equal.','Each wall is the same number of kelvins above its plate. Compare the two intervals on a fourth-power curve.','linearization'],
         ['Both plates lose heat to their walls.','Each wall is hotter than the surface it faces. Which side supplies the larger radiative flux?','sign']],
        'Find the warmer side in each enclosure. The problem asks about energy entering the plate.',
        'Compare the wall temperature to the fourth power minus the plate temperature to the fourth power.',
        `Both walls are ${d} K above their plates. The fourth-power curve rises more between ${c} K and ${c+d} K than between ${a} K and ${a+d} K. Plate B receives the larger net rate.`,
        {purpose:'interpretation',figure:table(['Test','Plate (K)','Wall (K)'],[['A',a,a+d],['B',c,c+d]],'Absolute plate and enclosure temperatures in two tests.')})
    }
    const d=[20,30,40][i]
    return one(
      'Two plates have equal area and emissivity but face separate black enclosures. Use the readings to compare the magnitudes of net radiation entering the plates.',
      'Plate A gains more heat.',
      [['Plate B gains more heat.','Each surface is cooler than its enclosure. Compare the fourth-power gaps at the two temperature levels.','magnitude'],
       ['The heat gains are equal.','Equal temperature differences alone do not give equal fourth-power differences.','linearization'],
       ['Both plates lose heat to their walls.','The walls are hotter in both tests. Energy enters the cooler plates.','sign']],
      'Compare the wall and surface temperatures within each test first.',
      'The fourth-power curve becomes steeper at larger absolute temperatures. The two tests have the same wall-to-plate difference.',
      `Both plates receive radiation from hotter walls. An increase of ${d} K from 450 K gives a larger fourth-power difference than the same increase from 300 K, so A gains more.`,
      {purpose:'interpretation',figure:table(['Test','Plate (K)','Wall (K)'],[['A',450,450+d],['B',300,300+d]],'Absolute plate and enclosure temperatures in two tests.')})
  }),
})


const transient=book('https://pages.mtu.edu/~fmorriso/cm3120/lectures/2021_CM3120_module2_6blectureV.pdf','Use one uniform temperature, constant heat capacity and conductance, fixed ambient and no power after cutoff, except where the model itself is being tested.',{
  diagnostic:diagnosticPair(({b})=>one(
    `A camera cools from 80 °C in a ${b?35:20} °C studio. After a long unpowered rest, where does its temperature settle?`,
    `${b?35:20} °C`,
    [['0 °C','Zero Celsius is a reference mark. Cooling stops when the camera and the surrounding air have equal temperatures.','reference'],
     ['80 °C','Stored energy initially leaves the camera. Trace the sign of the difference from room temperature.','steady'],
     ['Halfway between the two initial temperatures','The room is a reservoir kept at fixed temperature. This is different from mixing two isolated bodies.','boundary']],
    'Look for the temperature at which cooling stops.',
    'The heat rate is proportional to T − Troom.',
    `At ${b?35:20} °C the difference vanishes. The camera approaches the studio temperature asymptotically.`),({b})=>one(
    `An unpowered camera at ${b?8:10} °C enters a dry studio held at ${b?26:22} °C. After a long rest, where does its temperature settle?`,
    `${b?26:22} °C`,
    [['0 °C','The camera can reach thermal equilibrium at a temperature above the freezing point of water. Compare it with the air.','reference'],
     [`${b?8:10} °C`,'The camera starts cooler than the studio. With a path for heat transfer, the initial temperature cannot persist.','steady'],
     [b?'17 °C':'16 °C','That is the midpoint of the initial temperatures. The studio keeps its temperature throughout the exchange.','boundary']],
    'At the initial temperature, which way does the heat flow?',
    'Look for the camera temperature at which the difference from room air vanishes.',
    `The warmer studio supplies heat while the camera is cooler than ${b?26:22} °C. The rate tends to zero as the camera approaches the studio temperature.`)),
  concept:twoApplications(({b})=>one(
    `A cooldown trace at constant ambient has a steep initial drop and a shallow tail. The ${b?'fan speed':'cooling conductance'} stays fixed. Why does the slope change?`,
    'The remaining temperature difference gets smaller.',
    [['The time constant doubles during each minute.','Constant heat capacity and conductance give one fixed ratio C/G.','time-constant'],
     ['The module loses the same number of kelvins every second.','Equal temperature changes in equal times would draw a straight line.','slope'],
     ['The air gets warmer as the module cools.','The measured ambient is held fixed. Inspect the changing side of the temperature difference.','boundary']],
    'Compare the remaining excess temperature at the start and near the end.',
    'The instantaneous slope is −(T − Tair)/τ.',
    'A fixed conductance carries fewer watts as the temperature difference shrinks. With constant heat capacity, the temperature then changes more slowly.'), ()=>one(
    'Two unpowered probes start at different temperatures above the same bath. Their heat capacities and conductances are identical. Which takes longer to halve its own temperature excess?',
    'They take equal time.',
    [['The hotter one takes longer because it has more energy to lose.','It also loses energy faster. Compare fractional changes over equal times.','rate-state'],
     ['The cooler one takes longer because its initial heat rate is smaller.','Its excess to be removed is smaller in the same proportion.','rate-state']],
    'Normalize each temperature history by its own initial difference from the bath.',
    'Both normalized excesses follow exp(−t/τ) with the same τ.',
    'The larger temperature difference increases both stored excess energy and heat loss in proportion. Each probe reaches half its starting excess after τ ln 2.')),
  apply:({pick})=>{
    const initial=pick(80,90,65,70), room=pick(20,30,25,15), tau=pick(60,120,90,30)
    const T=cooling(initial,room,tau,tau)
    return calc(
      `At cutoff the module is ${initial} °C. Room air is ${room} °C and the measured time constant is ${tau} s. Find the temperature ${tau} s after cutoff.`,
      '°C',T,[
        [initial/Math.E,'The decaying quantity is temperature above the room. Shift the zero of your trace to ambient.','reference'],
        [(initial-room)/Math.E,'This is the remaining rise above ambient. The thermometer also includes the room temperature.','reference'],
        [room+(initial-room)*(1-1/Math.E),'That fraction has already been lost. The question asks what remains.','fraction'],
        [room,'Room temperature is the long-time limit. After one time constant a fraction of the initial temperature gap remains.','steady']],
      'Mark ambient on the thermometer and measure the initial gap above it.',
      'One time constant leaves e⁻¹, about 36.8% of the initial gap.',
      `T = ${room} + (${initial} − ${room})e⁻¹ ≈ ${T.toFixed(2)} °C. Another time constant shrinks the remaining excess by the same fraction.`,
      {label:'Temperature',min:-273.15,rel:0,abs:.051})
  },
  debug:({pick})=>{
    const h=pick(100,150,80,120), L=pick(.01,.02,.025,.0125), k=pick(2,60,5,25), Bi=h*L/k
    const pass=Bi<.10
    return one(
      `A modeler fits one temperature to a thick block. Use Bi = h(V/Aₛ)/k with h = ${h} W/(m²·K), V/Aₛ = ${fmt(L*1000)} mm and k = ${k} W/(m·K). The project screens for Bi < 0.10. Which review note is justified?`,
      pass?`Bi ≈ ${fmt(Bi)}. A one-temperature trial passes this screen.`:`Bi ≈ ${fmt(Bi)}. Check internal gradients before accepting the fit.`,
      [[pass?`Bi ≈ ${fmt(Bi*1000)}. The fit fails.`:`Bi ≈ ${fmt(Bi/1000)}. The fit passes.`,'Length appears once. Convert the millimeter value to meters once.','scale'],
       ['The cooling curve looks smooth, so the core and surface must agree.','A smooth surface trace cannot rule out a hotter core.','model-scope'],
       [pass?'Passing the screen guarantees the block stays cool.':'A failed screen proves the part overheats.','The screen tests spatial uniformity. It contains no allowable temperature.','first-limit']],
      'Put V/Aₛ in meters and inspect the units in hL/k.',
      'A large ratio means internal gradients can matter compared with the surface-to-air drop.',
      `Bi = ${h} × ${L}/${k} = ${fmt(Bi)}. `+(pass
        ?'The small ratio favors an approximately uniform block temperature. The stated screen allows that model for a first calculation. It sets no temperature limit.'
        :'This fails the stated screen. Compare a core sensor with a surface sensor or use spatial conduction before relying on one temperature.'),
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
  transfer:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const initial=pick(90,75,80), first=pick(30,15,20), next=pick(10,5,35), tau=pick(60,45,40), duration=pick(60,90,20)
    const mid=first+(initial-first)*Math.exp(-duration/tau)
    const result=next+(mid-next)*Math.exp(-duration/tau)
    return calc(
      `A probe starts at ${initial} °C. It spends ${duration} s in a ${first} °C bath, then ${duration} s in a ${next} °C bath. Its time constant is ${tau} s in both. What temperature does the probe indicate at the end?`,
      '°C',result,[
        [next+(initial-next)*Math.exp(-2*duration/tau),'This places the probe in the second bath for both intervals. Find the temperature at the switch first.','boundary'],
        [next+(initial-next)*Math.exp(-duration/tau),'The second interval starts with the probe already partway toward the first bath temperature.','initial-condition'],
        [first+(initial-first)*Math.exp(-2*duration/tau),'This retains the first bath throughout. The asymptote changes at the transfer.','ambient']],
      'A change in the surrounding bath can change the cooling rate immediately. The probe temperature itself is continuous.',
      'Use Tfinal = Tbath + (Tstart − Tbath) exp(−t/τ) twice. The first result becomes the next starting temperature.',
      `The first bath brings the probe to ${fmt(mid)} °C. Its excess above the second bath is now ${fmt(mid-next)} K. Multiplying by exp(−${duration}/${tau}) and adding ${next} °C gives ${fmt(result)} °C.`,
      {label:'Final reading',min:-273.15,assumptions:'Uniform probe temperature. Both baths are well mixed and stay at their stated temperatures. Negligible time out of the liquid and no internal heating.'})
  }),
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
  mixed:twoApplications(({b})=>match(
    `A ${b?'recorder':'lamp'} runs at fixed power and later cools with the power off. Pair each single modification with its effect on the powered steady rise and unpowered time constant.`,
    [['Double heat capacity','Same rise, double τ'],['Double conductance','Half rise, half τ'],['Double operating power','Double rise, same τ']],
    'Capacity sets how much energy is stored. Conductance sets how quickly energy leaves for each kelvin of excess temperature.',
    'For steady operation, balance heater input and heat loss.',
    'Compare the two ratios P/G and C/G.',
    'Only P and G set the final rise. Only C and G set the time constant. Increasing G reduces both quantities, while P and C affect separate readings.',
    {assumptions:'Uniform body, steady power before cutoff and fixed air temperature. Properties stay constant in each run.'}), ()=>match(
    'A sensor starts at 60 °C in a 20 °C bath. Match the remaining fraction of its initial temperature excess to the display reading in °C.',
    [['All of the original excess','60 °C'],['Half of the original excess','40 °C'],['One quarter of the original excess','30 °C']],
    'Apply the fraction to the initial temperature difference. Then restore the bath temperature.',
    'The initial excess is 40 K.',
    'A remaining fraction f gives a reading of 20 + 40f in degrees Celsius.',
    'The excess falls from 40 K to 20 K to 10 K. Adding the bath temperature gives 60, 40 and 30 °C. As the excess vanishes the reading tends to 20 °C.')),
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

export default withChecks({'11-01':conduction,'11-02':air,'11-03':glow,'11-04':transient} satisfies Chapter,checks,variations,reviews,followups)
