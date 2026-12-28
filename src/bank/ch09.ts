
import { ideal, gasConstant } from '../rigs/physics'
import { carnot, entropyGain, linearWork, stored } from './relations'
import { book, calc, fmt, many, match, one, plot, sketch, table, vector } from './author'
import type { Chapter } from './author'

const base='https://openstax.org/books/university-physics-volume-2/pages/'
const mech='https://openstax.org/books/university-physics-volume-1/pages/'
const workRef=base+'3-2-work-heat-and-internal-energy'
const gasRef=base+'2-1-molecular-model-of-an-ideal-gas'
const processes=base+'3-4-thermodynamic-processes'
const states=book(base+'3-1-thermodynamic-systems','Identify what is inside the chosen boundary. Assume no leaks unless a flow path is specified. A stated equilibrium reading represents the whole sample.',{
  diagnostic:({b})=>one(
    `A sealed ${b?'bellows':'syringe'} warms in a bath and its moving end slides outward. Classify the enclosed gas while it expands.`,
    'Closed system with a moving boundary',
    [['Open system because the volume grows','Track molecules crossing the wall. The gas can occupy more space without gaining any matter.','boundary'],
     ['Isolated system because the seals hold','A seal can stop mass flow while thermal energy still crosses the wall.','heat'],
     ['Fixed-volume system because the mass stays constant','The moving end changes the enclosed space. Mass and volume can behave differently.','state']],
    'Follow the original gas molecules as the end moves.',
    'A closed system keeps its matter. An isolated system would also exclude all energy transfer.',
    'The same gas stays inside. Heat crosses the wall, and the moving boundary allows the gas to push on the mechanism.'),
  concept:({b})=>many(
    `A ${b?'compressor test cell':'cylinder controller'} stores an equilibrium snapshot and a separate record of transfers during the stroke. Which quantities belong to the gas at the instant of the snapshot?`,
    ['Pressure','Temperature','Internal energy'],
    [['Heat received during the stroke','Heat describes energy crossing the boundary during a process. Different paths can deliver different amounts.','path'],
     ['Work done on the piston','Work depends on how the boundary moved and what resisted it along the way.','path']],
    'Imagine reaching the same final state through two different operating sequences.',
    'A state property has a value at the endpoint regardless of the path.',
    'Pressure, temperature and internal energy describe the present state. To recover the heat and work separately, the controller needs the process record.',
    {source:workRef}),
  apply:({pick})=>{
    const area=pick(40,30,50), stroke=pick(60,80,50), dead=pick(35,25,40)
    const added=area*stroke/10
    return calc(
      `A piston starts with ${dead} cm³ of gas above it. It retracts ${stroke} mm in a straight cylinder of area ${area} cm². Find the gas volume at the new stop.`,
      'cm³',dead+added,[
        [added,'That is the swept volume. The initial pocket remains part of the system.','reference'],
        [dead+area*stroke,'The area uses centimeters. Convert the travel to centimeters before multiplying.','scale']],
      'Sketch the gas pocket at the first stop and the extra space opened by the stroke.',
      `Use V₂ = V₁ + AΔx with Δx = ${stroke/10} cm.`,
      `The stroke opens ${area} × ${stroke/10} = ${added} cm³ of extra space. Including the pocket, V₂ = ${dead+added} cm³.`,
      {label:'Final volume',min:0,source:workRef})
  },
  debug:({pick})=>{
    const p=pick(98,100,95), reading=pick(-20,-35,-12)
    return calc(
      `An evacuated test cell reads ${reading} kPa on a gauge vented to the room. Room pressure is ${p} kPa absolute. Correct the entry for the cell’s absolute pressure.`,
      'kPa',p+reading,[
        [p-reading,'The cell is below room pressure. Adding the size of the vacuum reading moves in the opposite direction.','sign'],
        [-reading,'This is the pressure deficit relative to the room. The absolute zero lies farther down the scale.','reference']],
      'The gauge reads zero when connected to room air.',
      'Absolute pressure equals the local reference plus the signed gauge reading.',
      `The cell pressure is ${-reading} kPa below ${p} kPa. Its absolute pressure is ${p+reading} kPa.`,
      {source:mech+'14-2-measuring-pressure',label:'Absolute pressure',min:0,purpose:'interpretation'})
  },
  exit:({pick})=>{
    const m=pick(8,6,12), V=pick(5,9,15)
    return calc(
      `A sealed sample contains ${m} g of gas in ${V} L. The state table calls for specific volume in m³/kg. Fill that entry.`,
      'm³/kg',V/m,[
        [m/V,'Mass divided by volume is density. The requested quantity uses volume per unit mass.','inversion'],
        [V/(m*1000),'Convert grams and liters together. Both carry a factor of one thousandth into SI units.','prefix']],
      'Specific volume tells how much space one kilogram would occupy in this state.',
      'Use v = V/m. One liter per gram equals one cubic meter per kilogram.',
      `v = ${V/1000} m³ / ${m/1000} kg ≈ ${fmt(V/m)} m³/kg. Its reciprocal gives density.`,
      {min:0,label:'Specific volume',source:mech+'14-1-fluids-density-and-pressure'})
  },
  transfer:({pick})=>{
    const a=pick(200,250,300), z=pick(150,190,250), duration=pick(12,10,8)
    return calc(
      `An air receiver feeds a tool while a compressor refills it. For ${duration} s the inlet carries ${a} g/s and the outlet carries ${z} g/s. Find the signed change of mass inside the receiver.`,
      'kg',(a-z)*duration/1000,[
        [(a-z)/1000,'This is the net rate in kilograms per second. Integrate over the recorded interval.','rate'],
        [a*duration/1000,'The outlet remains open during the fill. Include what leaves for the tool.','boundary'],
        [(z-a)*duration/1000,'The inlet carries more mass per second than the outlet. The receiver gains mass.','sign']],
      'Draw the boundary around the tank, cutting the two ports.',
      'For steady rates, multiply inlet minus outlet by the duration.',
      `The net inflow is ${a-z} g/s. Over ${duration} s, mass inside grows by ${(a-z)*duration} g = ${fmt((a-z)*duration/1000)} kg.`,
      {label:'Mass change',assumptions:'The tank and its two ports form the control volume. Rates remain constant, with no other leak or stream.'})
  },
  test1:({b,pick})=>{
    const n=pick(2,3,4)
    return many(
      b?'A manifold connects identical chambers in the states shown. Which properties of the combined sample equal those of one chamber?':
        `A partition separates ${n} equal compartments of the same gas, each at the same temperature, pressure and density. Remove the partitions without a disturbance. Which properties keep their single-compartment values?`,
      ['Temperature','Density','Pressure'],[
        ['Gas mass','Every compartment contributes its own molecules to the combined system.','extensive'],
        ['Gas volume','Count the spaces occupied by all the original samples.','extensive']],
      'Compare one compartment with a collection of identical copies.',
      'A sum such as mass scales with the number of copies. A ratio such as mass per volume can stay fixed.',
      `The combined mass and volume are each ${n} times the original. Their ratio is unchanged. The identical pressures and temperatures also remain unchanged.`,
      {purpose:'interpretation',...(b?{figure:table(['Chambers','Gas in each','Temperature','Pressure','Density'],[[n,'Same gas, equal volume','310 K','120 kPa','1.35 kg/m³']],'The manifold adds negligible volume. The chambers are already in mutual equilibrium.')}:{})})
  },
  test2:({b})=>one(
    b?'A sealed chamber stirs hot and cool gas. The technician wants one temperature for the whole gas. Which action fits the probe record?':
      'A trapped gas reads 330 K near the heater and 290 K near the piston at the same instant. Both probes are calibrated. What belongs in the equilibrium state record?',
    'Keep the local temperatures and wait for spatial agreement before assigning one equilibrium temperature.',
    [['Use the arithmetic mean as the equilibrium temperature.','Two local values do not establish a uniform state or a mass-weighted mean.','equilibrium'],
     ['Use the warmer value because energy goes from hot to cold.','The direction of heat transfer does not make the warm probe representative of the whole volume.','reference'],
     ['Use the temperature nearest the moving surface throughout the chamber.','The boundary temperature can differ from the temperature of the interior gas.','boundary']],
    'Compare measurements taken at different positions at one instant.',
    'One equilibrium temperature requires the gas to have no internal temperature differences.',
    'The simultaneous readings reveal a gradient. Record both positions and times. A single equilibrium temperature becomes meaningful once the readings stabilize and agree within uncertainty.',
    {purpose:'model',...(b?{figure:table(['Position','Time (s)','Temperature (K)'],[['Upper',6,318],['Lower',6,282]],'Two calibrated gas probes at the same instant.')}:{})}),
  mixed:({b})=>match(
    `For a ${b?'pneumatic line':'gas compressor'}, match each chosen system to what crosses its boundary.`,
    [['Gas in a sealed rigid tank warmed by a bath','Heat only'],['Gas in an insulated sealed bellows pushed inward','Work only'],['Fixed region cut by a steady gas stream','Matter carried through the ports']],
    'A rigid wall can conduct heat while preventing any surface motion.',
    'Check first for a mass port, then for a moving boundary and a thermal path.',
     'The fixed region sees gas stream through it. For the other two cases, the moving wall distinguishes the work transfer.', 'The warmed tank admits heat. Compressing the insulated bellows transfers energy mechanically. The fixed flow region exchanges matter even if its stored mass stays constant.',
    {assumptions:'No shaft, electrical input or radiation in these three setups. The through-flow region is insulated and has fixed walls.'}),
  exam:({b})=>one(
    `A heater wire sits inside an insulated, rigid ${b?'test vessel':'calibration bomb'} and warms a gas. The system includes both gas and wire. Which interaction brings energy across its boundary?`,
    'Electrical work through the power leads',
    [['Heat from the wire into the gas','That interaction occurs between two parts already inside the chosen system.','boundary'],
     ['Boundary work at the vessel wall','The wall is fixed. Its force acts through zero displacement.','work'],
     ['No interaction because the vessel is insulated','Insulation restricts heat transfer. An electrical connection still crosses the wall.','heat']],
    'Draw a single loop around the gas and wire together.',
    'The only identified connection to the outside is the powered pair of leads.',
    'Electrical energy crosses through the leads as work. The wire then transfers energy to the gas inside the boundary. For the gas alone, heat from the wire would cross the chosen boundary.'),
})


const gasRule='Ideal gas at uniform equilibrium in each recorded state. Use absolute pressure and temperature. Use R = 8.31446 J/(mol·K). Amount is fixed unless gas enters or leaves.'
const gas=book(gasRef,gasRule,{
  diagnostic:({pick})=>{
    const T=pick(20,35,40)
    return one(
      `A rigid gas bulb warms from ${T} °C to ${2*T} °C. Which expression gives final pressure divided by initial pressure?`,
      `${fmt(2*T+273.15)} / ${fmt(T+273.15)}`,[
        [`${2*T} / ${T}`,'A temperature ratio is referenced to absolute zero. The zero of the Celsius scale is a water property.','absolute'],
        [`${fmt(T+273.15)} / ${fmt(2*T+273.15)}`,'Pressure in a sealed rigid volume rises as the gas warms. The final-to-initial ratio must exceed one.','inversion'],
        [`${T} / ${fmt(T+273.15)}`,'That expression gives the fractional increase. The ratio of final to initial pressure includes the original value.','reference']],
      'A ratio changes if the same constant offset is added to each temperature.',
      'At constant volume, p₂/p₁ = T₂/T₁. Convert each reading to kelvins before dividing.',
      `The gas warms from ${fmt(T+273.15)} K to ${fmt(2*T+273.15)} K. Its pressure ratio is ${fmt((2*T+273.15)/(T+273.15))}, far below two.`)
  },
  concept:({b})=>one(
    `A sealed piston slowly compresses gas in a constant-temperature bath until its volume is ${b?'one third':'one half'} of the original. What happens to pV after the gas returns to bath temperature?`,
    'It returns to its starting value.',
    [[`It falls to ${b?'one third':'one half'} of its starting value.`,'That would require constant pressure. The same amount of gas now occupies less space at the original temperature.','process'],
     [`It rises to ${b?'three':'two'} times its starting value.`,'Pressure rises by this factor while volume shrinks by its reciprocal.','inverse'],
     ['Its final value depends on how much work was done.','For fixed amount and final temperature the ideal gas relation already sets pV.','path']],
    'Write pV as a product involving amount and temperature.',
    'Compare nRT before compression and after thermal equilibrium returns.',
    `Pressure rises by a factor of ${b?3:2}. Volume falls by that same factor. The final product is again nRT.`,
    {source:processes}),
  apply:({pick})=>{
    const n=pick(.4,.25,.5), T=pick(300,320,350), V=pick(8,5,12)
    const p=ideal(n,T,V/1000)/1000
    return calc(
      `A test cylinder contains ${n} mol of gas at ${T} K in ${V} L. Calculate absolute pressure.`,
      'kPa',p,[
        [p/1000,'Using joules and liters directly already gives kPa because 1 kPa·L = 1 J.','scale'],
        [p/n,'That result treats the cylinder as holding one mole. Include the actual gas amount.','amount'],
        [p*(T-273.15)/T,'The thermometer already reads kelvins. Keep that absolute scale in the state equation.','absolute']],
      'Build a pressure by dividing energy units by volume.',
      'Evaluate nRT/V with V in cubic meters for pascals, or liters for kilopascals.',
      `p = ${n} × 8.31446 × ${T} / ${V} ≈ ${fmt(p)} kPa. This reading is referenced to vacuum.`,
      {label:'Absolute pressure',min:0})
  },
  debug:({pick})=>{
    const room=pick(100,96,98), gauge=pick(80,120,140), T=pick(360,330,375), f=T/300
    const p=(gauge+room)*f-room
    return calc(
      `A sealed rigid bottle starts at 300 K and ${gauge} kPa gauge. A spreadsheet multiplies that gauge value by ${T}/300. Correct the final gauge reading at ${T} K. Room pressure stays at ${room} kPa.`,
      'kPa',p,[
        [gauge*f,'The gas law scales absolute pressure. The gauge begins at room pressure.','absolute'],
        [p+room,'That is the final absolute pressure. Return to the instrument reference.','reference']],
      'At zero gauge pressure the bottle would still contain gas at the full room pressure.',
      'Add room pressure before applying the temperature ratio. Subtract it from the final absolute pressure.',
      `The initial absolute pressure is ${gauge+room} kPa. Heating gives ${fmt(p+room)} kPa absolute. Relative to the room that is ${fmt(p)} kPa gauge.`,
      {label:'Final gauge reading',min:-room,purpose:'interpretation'})
  },
  exit:({pick})=>{
    const p=pick(150,120,180), V=pick(4,6,3), T=pick(360,330,390), ratio=pick(1.5,2,1.4)
    const pressure=p*T/(300*ratio)
    return calc(
      `Gas starts at ${p} kPa absolute, ${V} L and 300 K. A piston moves until the gas reaches ${fmt(V*ratio)} L and ${T} K. Find final absolute pressure.`,
      'kPa',pressure,[
        [p*T/300,'This accounts for warming at fixed volume. The piston also moves.','process'],
        [p/ratio,'That result describes an isothermal expansion. The final gas is warmer.','temperature'],
        [p*ratio*T/300,'Increasing volume reduces pressure at the same temperature. Place the volume ratio the other way up.','inversion']],
      'The gas amount remains unchanged between the two equilibria.',
      'Set p₁V₁/T₁ = p₂V₂/T₂ and isolate p₂.',
      `Pressure scales by (${T}/300) × (${V}/${fmt(V*ratio)}). The volume increase wins over the warming, leaving ${fmt(pressure)} kPa.`,
      {min:0,label:'Final pressure'})
  },
  transfer:({pick})=>{
    const start=pick(400,500,300), end=pick(300,400,250), T=pick(270,280,285)
    const retained=end/start*300/T
    return calc(
      `A rigid gas cartridge reads ${start} kPa absolute at 300 K. After storage it reads ${end} kPa absolute at ${T} K. What percentage of the original gas has escaped?`,
      '%',100*(1-retained),[
        [100*(1-end/start),'Cooling reduces pressure even with all the gas present. Correct the two readings for temperature.','temperature'],
        [100*retained,'This is the fraction still in the cartridge. Report the missing share.','reference'],
        [100*(1-end/start*T/300),'At a fixed pressure the cooler sample contains more molecules per volume. Check the temperature ratio.','inversion']],
      'Compare how many moles the container holds in each state.',
      'At fixed volume, n₂/n₁ = (p₂/p₁)(T₁/T₂). The loss fraction is one minus that ratio.',
      `The cartridge retains ${fmt(100*retained)}% after correcting for temperature. It lost ${fmt(100*(1-retained))}% of its original gas.`,
      {min:0,max:100,label:'Gas lost',assumptions:gasRule+' Gas can leak out. Ignore condensation and changes in the cartridge volume.'})
  },
  test1:({b,pick})=>{
    const V=pick(5,10,8), slope=b?.6:.4, n=V*slope/gasConstant
    return calc(
      b?`A rigid cell holds ${V} L of gas during heating. Infer the amount from the slope of its pressure trace.`:
        `A rigid, sealed cell of volume ${V} L gains 20 kPa when heated through 50 K. Find the amount of gas in moles.`,
      'mol',n,[
        [n*1000,'The pressure increment in kPa times liters is already in joules. Check the paired prefixes.','scale'],
        [n/V,'The slope divided by R is amount per volume. Use the actual cell volume.','amount']],
      'Write the ideal gas relation at each end of the heating interval and subtract.',
      'At fixed volume, Δp/ΔT = nR/V.',
      `The pressure rises by ${slope} kPa/K. The amount is ${slope} × ${V}/8.31446 ≈ ${fmt(n)} mol.`,
      {min:0,label:'Gas amount',...(b?{figure:plot('Temperature (K)','Absolute pressure (kPa)',[[300,180],[325,195],[350,210]],'Sealed rigid cell under uniform heating.')}:{})})
  },
  test2:({b,pick})=>{
    const p=b?pick(270,210,360):pick(200,240,300), V=b?3:2
    return sketch(
      b?'Complete the pressure trace at the listed volumes for a reversible expansion in a bath that keeps the gas at one temperature.':
        `A sealed sample begins at 2 L and ${p} kPa absolute. Trace its pressure at each volume during slow expansion at constant temperature.`,
      'Volume (L)',[V,2*V,3*V,4*V],'Absolute pressure','kPa',[p,p/2,p/3,p/4],[
        [[p,p,p,p],'A horizontal trace requires the gas to warm as it expands. The bath keeps its temperature fixed.','process'],
        [[p,p*.75,p*.5,p*.25],'A straight line between the endpoints misses the inverse relation. Check pV at the two intermediate volumes.','shape']],
      'Check the product of the coordinates at each point.',
      `All four products must equal ${p*V} kPa·L.`,
      `Divide ${p*V} by each volume. The readings are ${p}, ${p/2}, ${fmt(p/3)} and ${p/4} kPa. The drop is steepest near the small-volume end.`,
      {source:processes,min:0,...(b?{figure:table(['Initial volume','Initial pressure','Bath'],[['3 L',p+' kPa absolute','300 K']],'Gas and bath begin in thermal equilibrium.')}:{})})
  },
  mixed:({b})=>match(
    `The log shows three separate ${b?'bellows tests':'piston runs'} on a fixed amount of ideal gas. Match each path to the property held fixed.`,
    [['V doubles and p halves throughout a pV = constant run','Temperature'],['p and T rise together at constant p/T','Volume'],['V and T rise together at constant V/T','Pressure']],
    'When pV stays fixed, consider what can still change on the nRT side.',
    'Leave out the constant nR and inspect the ratios in pV/T.',
    'The products pV, p/T and V/T are proportional to T, 1/V and 1/p, respectively.',
    'Holding pV fixes temperature. Holding p/T fixes volume. Holding V/T fixes pressure. All three inferences rely on a sealed amount of ideal gas.',
    {source:processes}),
  exam:({b})=>one(
    `A partition inside a rigid ${b?'chamber':'tank'} ruptures. Gas rushes into a vacuum and then settles. Which model can relate the two uniform endpoint states without inventing a pressure for the moving front?`,
    'Apply pV = nRT at each equilibrium endpoint and use a separate energy balance.',
    [['Assume the gas pressure stays uniform at every instant and integrate a reversible expansion curve.','Rapid flow into vacuum does not pass through a sequence of uniform equilibrium states.','equilibrium'],
     ['Keep p constant because the walls are rigid.','Fixed outer walls constrain total space. They do not prescribe the gas pressure.','boundary'],
     ['Set the final gas pressure equal to the initial vacuum pressure.','The gas fills a finite space with a nonzero amount of matter at positive temperature.','reference']],
    'Distinguish the initial and final equilibria from the rapid flow between them.',
    'Use the gas law where one temperature and one pressure represent the sample. Use energy conservation to connect states.',
    'The ideal gas law applies at the two uniform endpoints. An energy balance accounts for transfers during the expansion. A reversible pressure path would supply unsupported intermediate states.',
    {purpose:'model',source:processes}),
})


const convention='Closed system. Heat Q into the system and work W done by the system are positive. Neglect changes in bulk kinetic and potential energy. Use absolute pressure for boundary work.'
const balance=book(base+'3-3-first-law-of-thermodynamics',convention,{
  diagnostic:({b})=>one(
    `A piston ${b?'moves inward while the gas absorbs heat':'moves outward while the gas loses heat'}. Which signs belong to the gas record?`,
    b?'Q positive, W negative':'Q negative, W positive',[
      [b?'Q negative, W positive':'Q positive, W negative','Follow each transfer from the gas side of the boundary. The surroundings see both signs reversed.','boundary'],
      ['Q positive, W positive',b?'The gas is being compressed. The surroundings do work on it.':'Heat leaves the gas and enters the cooling surface.','sign'],
      ['Q negative, W negative',b?'Energy enters thermally during this stroke.':'Expansion means the gas pushes the piston through an outward displacement.','sign']],
    'Draw separate arrows for thermal and mechanical energy transfer.',
    'Heat entering the gas is positive. Pushing the piston outward gives positive work by the gas.',
    b?'Heat enters, so Q is positive. Compression transfers mechanical energy to the gas, so W is negative.':'Heat leaves, so Q is negative. Expansion transfers mechanical energy to the piston, so W is positive.'),
  concept:({b})=>one(
    `A ${b?'compressed-air actuator':'piston demonstrator'} expands against a positive load with insulated walls. There is no shaft or electrical connection. What happens to the internal energy?`,
    'It decreases as the gas does work.',
    [['It stays fixed because heat cannot cross the insulation.','The piston is moving. Insulation leaves the mechanical transfer available.','adiabatic'],
     ['It increases because expansion creates more volume.','A larger volume alone supplies no energy. Trace what the moving gas pushes.','state'],
     ['Its change cannot be signed without the gas temperature.','The heat transfer is zero and the gas delivers positive work. Those signs fix the direction of change.','balance']],
    'Identify the route through which energy leaves.',
    'Set Q = 0 in ΔU = Q − W and keep the sign of the expansion work.',
    'The gas moves the load. With no heat coming in, internal energy falls by exactly the work delivered.'),
  apply:({pick})=>{
    const work=pick(180,220,150), loss=pick(40,70,55)
    return calc(
      `A drive does ${work} J of work on trapped gas during compression. The gas gives ${loss} J of heat to the cooling jacket. Find its signed internal-energy change.`,
      'J',stored(-loss,-work),[
        [-work-loss,'The mechanical input comes into the gas. Use negative work by the gas for compression.','sign'],
        [work+loss,'The jacket gains heat at the expense of the gas. Subtract that outflow.','heat'],
        [-loss,'The moving piston also transfers energy. Include the work done on the gas.','work']],
      'Account for mechanical input and thermal output on the same boundary.',
      `With the stated convention, Q = −${loss} J and W = −${work} J.`,
      `ΔU = Q − W = −${loss} − (−${work}) = +${work-loss} J. The compression adds more energy than the jacket removes.`,
      {label:'Internal-energy change'})
  },
  debug:({pick})=>{
    const p=pick(300,250,400), q=pick(120,150,200), a=pick(2,1,3), d=pick(3,4,2)
    const W=linearWork(p*1000,q*1000,a/1000,(a+d)/1000)
    return calc(
      `The pressure logger reports work as final pressure times the volume increase. The actual p–V trace is a straight segment. Correct the expansion work.`,
      'J',W,[
        [q*d,'The pressure exceeded the final reading through most of the expansion. Include the triangular part above that rectangle.','area'],
        [(p-q)*d/2,'This is only the area above the minimum-pressure rectangle. Include the baseline work.','reference'],
        [p*d,'The pressure falls during the stroke. The initial reading overstates the average.','rate']],
      'Treat each thin slice of area under the path as a small amount of work.',
      'A straight line has average pressure (p₁ + p₂)/2 over this volume change. One kPa·L is one joule.',
      `Average pressure is ${(p+q)/2} kPa. Over ${d} L, the gas delivers ${fmt(W)} J.`,
      {label:'Work by gas',purpose:'interpretation',source:workRef,figure:plot('Volume (L)','Pressure (kPa)',[[a,p],[a+d,q]],'Slow expansion from left to right. Pressures are absolute.')})
  },
  exit:({pick})=>{
    const a=pick(2,1.5,3), factor=pick(2,3,1.5), p=pick(150,200,120)
    const W=p*a*Math.log(factor)
    return calc(
      `A sealed ideal gas expands reversibly at constant temperature from ${a} to ${fmt(a*factor)} L. Initial pressure is ${p} kPa. Find the signed heat transfer to the gas.`,
      'J',W,[
        [0,'Constant temperature keeps ideal-gas internal energy fixed. The moving boundary still delivers work.','adiabatic'],
        [-W,'The gas would cool if it lost heat while doing work. Heat must replace the energy delivered.','sign'],
        [p*a*(factor-1),'That rectangular area assumes constant pressure. Here pressure falls inversely with volume.','process']],
      'At fixed temperature an ideal gas has no change in internal energy.',
      'Heat must equal the work by the gas. Integrate p = p₁V₁/V to obtain W = p₁V₁ ln(V₂/V₁).',
      `The gas delivers ${fmt(a*p)} ln(${factor}) ≈ ${fmt(W)} J. Because ΔU = 0, the bath must supply +${fmt(W)} J to the gas.`,
      {label:'Heat into gas',source:processes})
  },
  transfer:({pick})=>{
    const P=pick(35,24,40), t=pick(90,120,60), loss=pick(300,450,250)
    return calc(
      `A shaft stirs a sealed rigid vessel, delivering ${P} W to its contents for ${t} s. The contents lose ${loss} J to the room. Find their internal-energy change once motion dies out.`,
      'kJ',stored(-loss,-P*t)/1000,[
        [-loss/1000,'The vessel has no volume change, but a rotating shaft crosses its boundary.','work'],
        [(P*t+loss)/1000,'Heat leaving for the room reduces the energy stored in the contents.','heat'],
        [P*t-loss,'Watts times seconds gives joules. The answer field requests kilojoules.','scale']],
      'The rotating shaft can transfer energy even though the outer walls never move.',
      'The input work is power times elapsed time. Subtract the heat lost from that input.',
      `The shaft supplies ${P*t} J. After ${loss} J escapes, ${P*t-loss} J remains, a rise of ${fmt((P*t-loss)/1000)} kJ.`,
      {label:'Internal-energy change'})
  },
  test1:({b,pick})=>{
    const low=pick(90,100,120), high=pick(240,300,280), a=b?2:1, d=b?3:2
    const W=(high-low)*d*(b?-1:1)
    return calc(
      b?'Follow the cycle record in row order and return from D to A. All legs are straight. Find the signed net work delivered by the gas.':
        `A rectangular cycle expands from 1 to 3 L at ${high} kPa and compresses back at ${low} kPa. The other two legs hold volume fixed. Find net work by the gas.`,
      'J',W,[
        [-W,'The higher-pressure stroke contributes the larger absolute area. Check which way that stroke moves.','sign'],
        [(high+low)*d,'The compression and expansion have opposite signs. Adding both magnitudes counts work input as delivered.','sign'],
        [0,'The volume returns to its starting value, but it changes at two different pressures.','path']],
      'Only the two strokes that change volume contribute boundary work.',
      `Multiply the pressure difference by ${d} L. Give it the direction of the high-pressure stroke.`,
      `The gas expands at ${b?low:high} kPa and compresses at ${b?high:low} kPa. Net work is (${b?low:high} − ${b?high:low}) × ${d} = ${W} J.`,
      {label:'Net work',source:workRef,...(b?{figure:table(['State','Volume (L)','Pressure (kPa)'],[['A',a,low],['B',a+d,low],['C',a+d,high],['D',a,high]],'Gas follows A to B to C to D to A at uniform pressure within the gas.')}:{})})
  },
  test2:({b,pick})=>{
    const heat=pick(600,500,750), work=pick(240,160,200), loss=b?120:90, W2=b?-80:-60
    const delta=heat-work-loss-W2
    return vector(
      b?'The gas returns to its initial state after three strokes. Find the missing internal-energy change and heat on stroke 3.':
        `On stroke 1 a gas receives ${heat} J of heat and delivers ${work} J of work. On stroke 2 it rejects ${loss} J and receives ${-W2} J of work. Stroke 3 restores the initial state at fixed volume with no other work. Find ΔU₃ and Q₃.`,
      [['ΔU₃','J',-delta],['Q₃','J',-delta]],[
        [[delta,delta],'The first two changes leave an energy surplus. The final stroke must undo their sum.','cycle'],
        [[-delta,0],'Zero work on the last stroke still permits heat to cross the wall.','work'],
        [[-delta-2*W2,-delta-2*W2],'Work done on the gas on stroke 2 adds to its stored energy.','sign']],
      'The sum of all three changes in internal energy is zero over a cycle.',
      'Calculate Q − W for each of the first two strokes. The third change cancels their sum and W₃ = 0.',
      `The first two changes are ${heat-work} J and ${-loss-W2} J. The third must be ${-delta} J. With no work on this stroke, Q₃ is also ${-delta} J.`,
      {...(b?{figure:table(['Stroke','Q into gas (J)','W by gas (J)'],[[1,heat,work],[2,-loss,W2],[3,'Unknown',0]],'Complete cycle with signed energy transfers.')}:{})})
  },
  mixed:({b})=>one(
    `Two paths connect the same equilibrium states. Path B delivers ${b?80:60} J more work than path A. How must the net heat into the gas differ?`,
    `B receives ${b?80:60} J more heat than A.`,[
      [`B receives ${b?80:60} J less heat than A.`,'The increased work already removes extra energy. A lower heat input would widen the difference.','sign'],
      ['The two heat transfers are equal.','The stored-energy change agrees. Heat and work can both vary with the path.','path'],
      ['The difference requires the absolute initial internal energy.','Subtract the balances for the two paths. Both endpoint energies cancel.','reference']],
    'The two paths begin and end with the same internal energies.',
    'Subtract Qₐ − Wₐ = Qᵦ − Wᵦ to relate the changes in each transfer.',
    `The extra ${b?80:60} J of work on B would reduce stored energy unless ${b?80:60} J of additional heat entered. Both changes cancel in Q − W.`),
  exam:({pick})=>{
    const Q=pick(3.6,4.5,5.4), U=pick(2.4,3.3,3.6), A=pick(.02,.025,.03), s=pick(300,200,250)
    const p=1000*(Q-U)/(A*s)
    return calc(
      `Gas in a closed cylinder absorbs ${Q} kJ and gains ${U} kJ of internal energy. Its only work drives a piston of area ${A} m² outward by ${s} mm against a constant total resisting pressure. Find that pressure.`,
      'kPa',p,[
        [1000*Q/(A*s),'Some heat raises internal energy. Only the remainder becomes mechanical work.','balance'],
        [(Q-U)/(A*s),'The stroke is in millimeters. Convert to meters before forming the volume change.','prefix'],
        [1000*(Q+U)/(A*s),'Stored energy rose. That portion of incoming heat cannot also leave as work.','sign']],
      'Recover the work from the energy ledger before looking at the geometry.',
      'The outgoing work Q − ΔU equals pressure times piston area times stroke. One kJ/m³ is one kPa.',
      `The gas delivers ${fmt(Q-U)} kJ over ${fmt(A*s/1000)} m³. Dividing gives ${fmt(p)} kPa total resisting pressure.`,
      {label:'Pressure',min:0})
  },
})


const carnotRef=base+'4-5-the-carnot-cycle'
const engine=book(base+'4-6-entropy','Reservoir temperatures are uniform, constant and absolute. Engines complete whole cycles. Treat heat supplied, heat rejected and useful work as positive magnitudes unless a signed quantity is requested.',{
  diagnostic:({b})=>one(
    `Two large reservoirs at ${b?320:350} K and 290 K exchange a small amount of heat through a copper strip. No machine drives the transfer. What happens to the total entropy of the reservoirs?`,
    'It rises.',
    [['It stays fixed because the energy lost by one equals the energy gained by the other.','Equal heat amounts at different temperatures give unequal entropy changes.','entropy'],
     ['It falls because the hotter reservoir loses heat.','Include the entropy gained on the cooler side. That change occurs at the lower absolute temperature.','boundary'],
     ['Its sign depends on the strip’s conductivity.','Conductivity changes how much energy moves in a given time. The temperature difference sets the direction here.','rate']],
    'The hot side loses each joule the cold side gains.',
    'Divide the heat gained by each reservoir by its own temperature. The cooler side gains more entropy per joule.',
    'The hot reservoir loses Q/Thot. The cooler reservoir gains Q/Tcold. Since Tcold is smaller, the gain exceeds the loss.'),
  concept:({b})=>many(
    `An irreversible ${b?'closed-cycle engine':'refrigeration machine'} returns its working fluid to exactly the initial state. Which statements hold over the complete cycle?`,
    ['The working fluid has zero net entropy change.','The combined entropy of the fluid and surroundings increases.'],
    [['No entropy was generated anywhere.','Generated entropy can leave a cyclic device with heat. The working fluid can return to its starting state.','cycle'],
     ['The fluid has gained internal energy.','Internal energy also returns to its initial value at the same state.','state'],
     ['Net heat must be zero.','A cycle can transfer net heat and an equal amount of net work.','balance']],
    'Distinguish the fluid’s state at the endpoints from the effect of operating the device.',
    'The fluid returns to its initial entropy. Irreversibility still generates entropy in the total system.',
    'Entropy and internal energy are state properties. Their cycle changes vanish for the working fluid. The surroundings retain a net entropy gain from irreversible operation.'),
  apply:({pick})=>{
    const Q=pick(2.4,3.6,4.5), T=pick(400,450,500)
    return calc(
      `A hot reservoir at ${T} K supplies ${Q} kJ to an engine. Find the signed entropy change of this reservoir alone.`,
      'J/K',entropyGain(-1000*Q,T),[
        [1000*Q/T,'The engine receives heat, while the reservoir loses it. Track the named system.','sign'],
        [-Q/T,'That result is in kilojoules per kelvin. The answer field requests joules per kelvin.','prefix'],
        [0,'A reservoir can exchange energy while its temperature remains fixed. Its entropy still changes.','state']],
      'Draw the boundary around the hot reservoir and write the heat it receives.',
      'Divide the signed reservoir heat in joules by its constant absolute temperature.',
      `The reservoir loses ${1000*Q} J. Its entropy change is −${1000*Q}/${T} = ${fmt(-1000*Q/T)} J/K.`,
      {label:'Reservoir entropy change'})
  },
  debug:({pick})=>{
    const cold=pick(27,20,35), hot=pick(227,320,185), H=hot+273.15, C=cold+273.15
    return calc(
      `An efficiency estimate uses 1 − ${cold}/${hot}. The two thermocouples read degrees Celsius. Correct the reversible upper bound for an engine operating between them.`,
      '%',100*carnot(H,C),[
        [100*(1-cold/hot),'The Carnot ratio measures temperatures from absolute zero. Convert each reading before dividing.','absolute'],
        [100*C/H,'This is the reversible fraction rejected to the cold reservoir. Subtract it from one for useful work.','reference']],
      'Temperature differences survive a change from Celsius to kelvins. Ratios do not.',
      `Use Tcold = ${fmt(C)} K and Thot = ${fmt(H)} K in ηmax = 1 − Tcold/Thot.`,
      `The reversible limit is 100 × (1 − ${fmt(C)}/${fmt(H)}) ≈ ${fmt(100*carnot(H,C))}%. Using Celsius directly overstates the limit.`,
      {label:'Maximum efficiency',min:0,max:100,source:carnotRef,purpose:'interpretation'})
  },
  exit:({pick})=>{
    const H=pick(600,500,750), C=300, hot=pick(1200,1500,2250), cold=pick(840,1080,1200)
    const gen=entropyGain(-hot,H)+entropyGain(cold,C)
    return calc(
      `In one cycle an engine absorbs ${hot} J at ${H} K and rejects ${cold} J at ${C} K. Find the combined entropy change of engine and reservoirs.`,
      'J/K',gen,[
        [cold/C,'That is the cold reservoir’s gain. Include what the hot reservoir loses.','boundary'],
        [hot/H+cold/C,'The hot reservoir gives up heat. Its contribution has a negative sign.','sign'],
        [0,'The working fluid returns to its initial state. The two reservoirs exchanged different amounts of heat at different temperatures.','cycle']],
      'The engine’s stored entropy returns to its initial value each cycle.',
      'Add −Qhot/Thot for the source and +Qcold/Tcold for the sink.',
      `The two reservoirs change by ${fmt(-hot/H)} and +${fmt(cold/C)} J/K. The combined increase is ${fmt(gen)} J/K per cycle.`,
      {label:'Total change',min:0})
  },
  transfer:({pick})=>{
    const cold=pick(270,260,250), hot=pick(300,310,300), Q=pick(900,1040,750)
    const idealCOP=cold/(hot-cold)
    return calc(
      `A refrigerator must remove ${Q} J from a space at ${cold} K and reject heat into a room at ${hot} K. What is the least work input allowed by the two reservoir temperatures?`,
      'J',Q/idealCOP,[
        [Q*(hot-cold)/hot,'This fraction treats the specified cooling as heat at the hot end. The requested removal occurs at the cold end.','boundary'],
        [Q*hot/cold,'The hot room receives the removed heat plus the drive work. Subtract the heat taken from the cold space.','balance'],
        [Q*idealCOP,'The cooling performance is cooling divided by work. A larger coefficient reduces the required work.','inversion']],
      'The least work occurs for a reversible cycle with zero total entropy generation.',
      'Use Qhot/Thot = Qcold/Tcold. The work input supplies the difference between those two heat amounts.',
      `The room receives ${fmt(Q*hot/cold)} J in the reversible limit. Subtract the ${Q} J removed from the cold space for a minimum input of ${fmt(Q/idealCOP)} J.`,
      {label:'Minimum work',min:0,source:carnotRef})
  },
  test1:({b,pick})=>{
    const C=pick(300,280,320), eta=b?.45:.4, hot=C/(1-eta)
    return calc(
      b?'Find the lowest hot-reservoir temperature consistent with the requested reversible engine performance.':
        `An engine rejects heat at ${C} K. Find the least possible hot-reservoir temperature for 40% thermal efficiency.`,
      'K',hot,[
        [C/eta,'The cold-to-hot temperature ratio equals one minus efficiency at the limit.','reference'],
        [C*(1+eta),'The efficiency formula divides the temperature difference by the hot temperature.','inversion']],
      'At a fixed cold temperature, the reversible upper bound rises as the hot temperature rises.',
      'At the limit solve η = 1 − Tcold/Thot for Thot.',
      `Thot = ${C}/(1 − ${eta}) ≈ ${fmt(hot)} K. A colder heat source would put the requested efficiency above the reversible limit.`,
      {label:'Minimum hot temperature',min:0,source:carnotRef,...(b?{figure:table(['Cooling reservoir','Heat in','Work out'],[[C+' K','2 kJ','0.9 kJ']],'Target heat and work per complete cycle.')}:{})})
  },
  test2:({b,pick})=>{
    const H=b?750:600,C=300,Q=pick(1000,1500,2000), W=Q*(b?.42:.35), limit=Q*carnot(H,C)
    return calc(
      b?'A bench run has the readings below. Holding both temperatures and the heat input fixed, how much additional work could a reversible engine deliver per cycle?':
        `An engine takes ${Q} J per cycle at 600 K, rejects heat at 300 K and delivers ${W} J of work. How much more work could a reversible engine produce from the same heat input?`,
      'J',limit-W,[
        [limit,'That is the entire reversible output. The actual cycle already delivers some of it.','reference'],
        [Q-W,'Even the reversible engine must reject some heat to the cold reservoir.','entropy']],
      'Place the measured work and the reversible upper bound on the same energy scale.',
      'First find Qhot(1 − Tcold/Thot). Then subtract the recorded output.',
      `The reversible output is ${fmt(limit)} J. The difference from ${W} J is ${fmt(limit-W)} J. Only that difference is available as additional work.`,
      {label:'Additional work',min:0,source:carnotRef,...(b?{figure:table(['Hot','Cold','Heat taken (J)','Work (J)'],[['750 K','300 K',Q,W]],'One cycle with fixed source and sink temperatures.')}:{})})
  },
  mixed:({pick})=>{
    const n=pick(2,1.5,.5), r=pick(2,3,4)
    return calc(
      `A partition breaks in a rigid insulated cell. ${n} mol of ideal gas fills ${r} times its initial volume by expanding into vacuum. The gas settles at its initial temperature. Find its entropy change using R = 8.31446 J/(mol·K).`,
      'J/K',n*gasConstant*Math.log(r),[
        [0,'No heat crossed during this irreversible process. To evaluate a state change, choose a reversible comparison path.','irreversible'],
        [n*gasConstant*(r-1),'The pressure on the reversible isothermal comparison path decreases as 1/V. Integrating gives a logarithm.','shape'],
        [gasConstant*Math.log(r),'This is the change per mole. Use the stated amount in the cell.','amount']],
      'The entropy change depends on the two equilibrium states. A reversible path can connect the same endpoints.',
      'For a reversible isothermal expansion, integrate nR dV/V to obtain nR ln(V₂/V₁).',
      `The gas gains ${n} × 8.31446 × ln(${r}) ≈ ${fmt(n*gasConstant*Math.log(r))} J/K. In the actual insulated expansion this increase comes from entropy generation.`,
      {label:'Gas entropy change',min:0,assumptions:'Ideal gas inside an isolated cell. The initial and final equilibrium states share one temperature. Neglect the partition’s energy.'})
  },
  exam:({pick})=>{
    const Qin=pick(1000,1200,1500), W=.6*Qin, exhaust=.4*Qin
    return one(
      'A supplier claims these cycle readings for an engine with only two reservoirs. Which verdict follows from the figures?',
      'The energy balance closes, but total entropy would decrease.',[
        ['Both laws are satisfied because the heat input equals work plus rejected heat.','The energy balance is necessary. Compare work divided by heat input with the temperature limit.','entropy'],
        ['The engine creates energy because its work exceeds the rejected heat.','Work and rejected heat share the incoming energy. Neither must exceed the other.','balance'],
        ['The machine is reversible because its working fluid returns to the initial state.','Every complete cycle returns to its initial state. Reversibility requires zero entropy generation in the whole process.','cycle']],
      'First sum the energies over the cycle. Then check the temperature ratio.',
      'The reversible efficiency between 600 K and 300 K is 50%. Compare that with the listed work divided by the heat input.',
      `${W} + ${exhaust} = ${Qin} J, so the energy entries agree. The claimed output is 60% of input, above the reversible 50%. Reservoir entropy would change by ${fmt(exhaust/300-Qin/600)} J/K.`,
      {purpose:'interpretation',figure:table(['Source (600 K)','Work out','Sink (300 K)'],[[Qin+' J supplied',W+' J',exhaust+' J rejected']],'Claimed energy transfers in a complete cycle.')})
  },
})

export default {'09-01':states,'09-02':gas,'09-03':balance,'09-04':engine} satisfies Chapter
