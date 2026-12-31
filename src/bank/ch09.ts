import {withChecks} from './checks/attach'
import variations from './checks/variations09'
import reviews from './checks/reviews09'
import checks from './checks/ch09'

import { ideal, gasConstant } from '../rigs/physics'
import { carnot, entropyGain, linearWork, stored } from './relations'
import { book, twoApplications, examRetake, diagnosticPair, laterRecord, practiceRetake, calc, fmt, many, match, one, plot, sketch, table, vector } from './author'
import type { Chapter } from './author'

const base='https://openstax.org/books/university-physics-volume-2/pages/'
const mech='https://openstax.org/books/university-physics-volume-1/pages/'
const workRef=base+'3-2-work-heat-and-internal-energy'
const gasRef=base+'2-1-molecular-model-of-an-ideal-gas'
const processes=base+'3-4-thermodynamic-processes'
const states=book(base+'3-1-thermodynamic-systems','Identify what is inside the chosen boundary. Assume no leaks unless a flow path is specified. A stated equilibrium reading represents the whole sample.',{
  diagnostic:twoApplications(({b})=>one(
    `A sealed ${b?'bellows':'syringe'} warms in a bath and its moving end slides outward. Classify the enclosed gas while it expands.`,
    'Closed system with a moving boundary',
    [['Open system because the volume grows','Track molecules crossing the wall. The gas can occupy more space without gaining any matter.','boundary'],
     ['Isolated system because the seals hold','A seal can stop mass flow while thermal energy still crosses the wall.','heat'],
     ['Fixed-volume system because the mass stays constant','The moving end changes the enclosed space. Mass and volume can behave differently.','state']],
    'Follow the original gas molecules as the end moves.',
    'A closed system keeps its matter. An isolated system would also exclude all energy transfer.',
    'The same gas stays inside. Heat crosses the wall, and the moving boundary allows the gas to push on the mechanism.'), ()=>one(
    'A compressed-air receiver fills through an open inlet. Use a fixed boundary just inside the shell that cuts across the inlet. Which description applies while the tank fills?',
    'An open system accumulating mass.',
    [['A closed system at changing pressure.','The receiver volume is fixed, but gas crosses the selected inlet plane. That crossing determines the system type.','boundary'],
     ['An open system at steady mass.','Gas is entering with no outlet flow. Mass inside this boundary changes with time.','storage'],
     ['An isolated system because the shell is rigid.','Rigidity constrains volume change. It places no barrier across the open inlet.','isolation']],
    'Trace what an incoming parcel crosses.',
    'A fixed volume can store changing mass. Compare the flow into this volume with the flow out.',
    'Air crosses the inlet, making the system open. No air leaves, so the mass inside the receiver increases.')),
  concept:twoApplications(({b})=>many(
    `A ${b?'compressor test cell':'cylinder controller'} stores an equilibrium snapshot and a separate record of transfers during the stroke. Which quantities belong to the gas at the instant of the snapshot?`,
    ['Pressure','Temperature','Internal energy'],
    [['Heat received during the stroke','Heat describes energy crossing the boundary during a process. Different paths can deliver different amounts.','path'],
     ['Work done on the piston','Work depends on how the boundary moved and what resisted it along the way.','path']],
    'Imagine reaching the same final state through two different operating sequences.',
    'A state property has a value at the endpoint regardless of the path.',
    'Pressure, temperature and internal energy describe the present state. To recover the heat and work separately, the controller needs the process record.',
    {source:workRef}), ()=>many(
    'A piston returns to exactly the same equilibrium state after a complete cycle. Which quantities must have zero net change for the same sealed gas?',
    ['Internal energy','Gas volume','Gas temperature'],
    [['Net heat received during the cycle','A cycle can take in net heat while sending out the same amount as work.','state-path'],
     ['Net work delivered during the cycle','A closed loop in the pressure–volume plane can enclose nonzero area.','state-path']],
    'Separate properties that belong to one state from quantities accumulated along a path.',
    'Compare a complete set of gas readings at the start and end.',
    'State properties return to their original values. A cycle can still transfer energy from one place to another through heat and work.',
    {source:'https://openstax.org/books/university-physics-volume-2/pages/3-2-work-heat-and-internal-energy'})),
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
  debug:practiceRetake(({pick})=>{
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
  },({b,pick})=>{
    const instrument='An acoustic test chamber contains still, uniform air. The analysis software changes the volume it samples without disturbing the air.'
    const totals=['Air mass in the sample','Sample volume','Mean molecule count in the sample']
    const readings=['Air temperature','Absolute pressure','Air mass per unit volume']
    const tracer=pick(false,false,false,false,true)
    if(tracer){
      const setup='The air in a test room contains a trace of neon. Temperature, pressure and composition are uniform. A laser samples a box drawn in software without disturbing the air.'
      if(b)return many(
        `${setup} The operator doubles all three edge lengths. The box still fits in the room. Which entries grow eightfold?`,
        ['Amount of gas in moles','Neon mass inside the box','Volume enclosed by the box'],[
          [readings[0],'The instrument sees a larger region of the same room. The thermometer reading is uniform throughout.','intensive'],
          [readings[1],'The operator changed a software boundary. No piston moved and the room pressure stayed fixed.','intensive'],
          [readings[2],'The gas mass grows with the volume. Divide the two totals to check the reported density.','intensive']],
        'Fit copies of the original box inside the new one. How many fit along each edge?',
        'Use a single small box to decide what each copy adds to the gas and tracer inventories.',
        'Two copies along each of three edges give 2 × 2 × 2 = 8 boxes. Volume, moles of gas and neon mass add across them. Temperature, pressure and density describe the same local gas state in each box.',
        {purpose:'interpretation'})
      return many(
        `${setup} The operator halves all three edge lengths. Which entries keep their previous values?`,
        ['Neon mole fraction','Volume per kilogram of air','Absolute pressure'],[
          [totals[0],'The smaller box still contains the same mixture, but it includes less of it. Compare the two enclosed volumes.','extensive'],
          [totals[1],'Halving each edge changes the volume in three directions. Multiply the three length ratios.','extensive'],
          [totals[2],'The molecular concentration stays fixed. The mean number in the entire box also depends on how many liters it encloses.','extensive']],
        'Distinguish the number of gas molecules in the box from the fraction of them that are neon.',
        'Halving three edges reduces the volume to one eighth. Track both parts of each ratio as the sample shrinks.',
        'The smaller box contains one eighth of the original volume, mass and mean molecule count. Dividing moles of neon by total moles gives the same fraction in either box. Volume per kilogram also stays fixed, and pressure is uniform.',
        {purpose:'interpretation'})
    }
    if(b)return many(
      `${instrument} The sample shrinks from 8 L to 2 L. Which entries fall to one quarter of their previous values?`,
      totals,[
        [readings[0],'The smaller region is at the same temperature as the rest of the chamber. Redrawing its boundary removes no heat.','intensive'],
        [readings[1],'The air has neither expanded nor been compressed. A pressure tap would still give the same reading.','intensive'],
        [readings[2],'Both mass and volume have fallen to a quarter. Divide the new mass by the new volume.','intensive']],
      'Picture four equal regions side by side. The software now includes just one.',
      'Ask whether the reported number adds across four regions or describes conditions inside each region.',
      'One of the four regions holds one quarter of the volume, air mass and average molecule count. Temperature and pressure are uniform. Dividing the smaller mass by the smaller volume gives the original density.',
      {purpose:'interpretation'})
    return many(
      `${instrument} The sample grows from 0.5 L to 1.5 L. Which entries keep their original values?`,
      readings,[
        [totals[0],'At uniform density, the extra space brings more air into the sample. The total mass in the chamber stays fixed.','extensive'],
        [totals[1],'The chamber walls stay put. The sample boundary now encloses three times its former volume.','extensive'],
        [totals[2],'Each equal volume contains the same average number of molecules. The larger sample counts three such volumes.','extensive']],
      'Compare the air inside the first half liter with the air in each additional half liter.',
      'Which entries describe a local state and which sum over the entire sample?',
      'Air temperature and absolute pressure are uniform. The sample now contains three times the air mass in three times the volume, so mass per unit volume also stays fixed. Its mean molecule count triples.',
      {purpose:'interpretation'})
  }),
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
  transfer:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const initial=pick(32,45,28), remaining=pick(24,30,19), released=pick(2,4,3)
    const uptake=initial-remaining-released
    return calc(
      `A sealed test jar starts with ${initial} g of vapor. After cooling, ${remaining} g remains airborne and ${released} g has condensed on the wall. A dry insert is the only other place this material can go. How much mass did the insert gain?`,
      'g',uptake,[
        [initial-remaining,'The loss from the gas includes the liquid visible on the wall. Account for that material before sizing the insert uptake.','boundary'],
        [initial-remaining+released,'Liquid on the wall belongs to the final inventory. More liquid leaves less material for the insert.','sign'],
        [0,'The sealed jar keeps its total mass. A smaller system inside the jar can still take up material.','boundary']],
      'Draw one boundary around the whole jar and another around the insert.',
      'The starting vapor must appear in the final gas, on the wall or in the insert. Sum the three final locations.',
      `The airborne mass falls by ${initial-remaining} g. After assigning ${released} g to the wall, ${uptake} g remains for the insert. The total inside the jar still equals ${initial} g of the tracked material.`,
      {label:'Insert mass gain',min:0,assumptions:'No leaks or reactions. Initially the wall and insert hold none of the tracked vapor. All final liquid outside the insert is on the wall.'})
  }),
  test1:({b,pick})=>{
    if(pick(false,true)) {
      const cells=pick(2,3,4)
      if(b)return many(
        'A partition divides a uniform gas into equal portions without changing the local state. Select the properties whose sample values agree with the original whole-tank values.',
        ['Mass per unit volume','Volume per unit mass','Temperature'],
        [['Number of molecules','Each smaller region contains only its share of the original gas molecules.','extensive'],
         ['Total occupied volume','One region occupies a fraction of the original space. A per-mass ratio can remain fixed while that total changes.','extensive']],
        'Compare one of the new samples with the original gas as a whole.',
        'Mass and occupied volume fall by the same factor. Divide one by the other in both orders.',
        `One portion has ${fmt(100/cells)}% of the original mass and the same percentage of the original volume. Both ratios are unchanged, and each region retains the initial temperature.`,
        {purpose:'interpretation',figure:table(['Original mass','Original volume','Equal regions','Temperature'],[[cells*4+' kg',cells*2+' m³',cells,'295 K']],'Uniform gas divided into equal volumes without disturbance.')})
      return many(
        `A uniform gas fills a tank. Thin partitions isolate ${cells} equally sized samples without disturbing the gas. Which quantities for one sample fall to 1/${cells} of the original whole-tank values?`,
        ['Sample mass','Occupied volume','Number of molecules'],
        [['Pressure','Each region has the same number of molecules per unit volume and the same local state as before.','intensive'],
         ['Density','The regional mass and volume shrink in the same proportion. Divide the two to check density.','intensive']],
        'Look for quantities that can be counted or added over the separate regions.',
        'The original amount is shared equally among the regions. Local pressure and mass per unit volume remain uniform.',
        `The ${cells} portions contain equal shares of the molecules. Each has 1/${cells} of the mass and occupies 1/${cells} of the volume. Both pressure and density retain their original values.`,
        {purpose:'interpretation'})
    }
    const n=pick(2,3,4)
    if(b) return many(
      `A manifold connects the identical chambers in the record. Which quantities for the combined gas equal ${n} times the corresponding value in one chamber?`,
      ['Gas mass','Gas volume'],[
        ['Temperature','Connecting chambers in thermal equilibrium introduces no temperature difference or heat input.','intensive'],
        ['Pressure','Each chamber contributes both gas and space. The amount of gas per unit volume stays fixed.','intensive'],
        ['Density','The additional volume grows by the same factor as the mass. Divide the totals.','intensive']],
      'Distinguish what each compartment adds to the inventory from the readings at a single point.',
      'Compare the total occupied space and number of gas molecules before and after connecting the manifold.',
      `The ${n} gas samples together have ${n} times the mass and occupy ${n} times the volume. The density remains 1.35 kg/m³. All chambers already share the same pressure and temperature.`,
      {purpose:'interpretation',figure:table(['Chambers','Contents','Temperature','Pressure','Density'],[[n,'Same gas, equal volume','310 K','120 kPa','1.35 kg/m³']],'Negligible manifold volume. The chambers start in mutual equilibrium.')})
    return many(
      `A tank has ${n} equal compartments of the same gas, each at the same temperature, pressure and density. Remove the partitions without a disturbance. Which properties keep their single-compartment values?`,
      ['Temperature','Density','Pressure'],[
        ['Gas mass','Every compartment contributes its own molecules to the combined system.','extensive'],
        ['Gas volume','Count the spaces occupied by all the original samples.','extensive']],
      'Compare one compartment with a collection of identical copies.',
      'A sum such as mass scales with the number of copies. A ratio such as mass per volume can stay fixed.',
      `The combined mass and volume are each ${n} times the original. Their ratio is unchanged. The identical pressures and temperatures also remain unchanged.`,
      {purpose:'interpretation'})
  },
  test2:({b,pick})=>{
    if(pick(false,true)) {
      const T=pick(295,310,320)
      if(b)return one(
        'Two calibrated probes monitor opposite ends of a gas cell. A technician proposes a single equilibrium temperature because neither channel changed between samples. What should the reviewer conclude?',
        'The temperature difference between positions persists at both recorded times.',
        [['Both times support a single uniform temperature.','Compare the two ends of the cell within each row. Repeating a pair does not establish that the pair agrees.','equilibrium'],
         ['The gas warms by 20 K during the interval.','The two columns mark locations. Follow the same column to measure a change over time.','axis'],
         ['Use the cooler probe as the temperature of the entire cell.','The hotter side has a calibrated reading too. A single endpoint cannot describe both locations.','reference']],
        'Read across one time stamp and then down each channel.',
        'Equal successive readings at one location can coexist with unequal temperatures across the cell.',
        `The west end reads ${T} K twice and the east end reads ${T+20} K twice. The 20 K difference is spatial. These records contradict a single equilibrium temperature.`,
        {purpose:'model',figure:table(['Time (s)','West (K)','East (K)'],[[0,T,T+20],[8,T,T+20]],'Simultaneous end measurements repeated eight seconds apart.')})
      return one(
        `Two calibrated probes in a closed gas cell each read ${T} K at startup and again after 8 s. Which statement stays within the evidence?`,
        'Both probes agree at the two sample times. Other places and times are untested.',
        [['The entire gas remained in thermal equilibrium throughout the interval.','A gradient between the probes or a transient between samples would escape these four observations.','equilibrium'],
         ['The observations rule out heat exchange with the walls.','Temperature readings alone do not measure heat transfer. Several transfers could produce zero net change.','boundary'],
         ['The readings determine the absolute gas pressure at startup.','A pressure estimate needs more information, such as the amount of gas, the volume and an applicable equation of state.','reference']],
        'Identify the places and times sampled before judging the whole cell.',
        'A shared reading at two positions is consistent with uniformity. Ask what is known between those positions and samples.',
        `Both probes report ${T} K at 0 and 8 s. The record supports agreement at those points. A claim covering the whole chamber would need wider spatial or temporal evidence.`,
        {purpose:'model'})
    }
    const high=pick(330,320,345)
    if(b) return one(
      'Two calibrated gas probes report the temperatures in opposite ends of a sealed chamber. A technician wants one steady temperature for this entire interval. Which entry is supported?',
      'Keep both time stamps. The probes agree at each sample. Both readings rise.',
      [['Use the average of all four readings as the steady temperature.','A time average can describe a changing record without matching either endpoint.','equilibrium'],
       ['Use the last reading throughout because both probes agree at the end.','A shared final value does not describe the earlier, colder state.','reference'],
       ['Record a persistent difference between the two ends of the chamber.','Compare the two probes within each row before comparing different times.','axis']],
      'Read across each time stamp before following a single probe through time.',
      'A uniform value at one instant and a constant value over an entire run are different claims.',
      `The probes agree at both ends of the chamber at each recorded time. Both rise from ${high-30} to ${high} K. A single unchanging temperature would erase that 30 K rise.`,
      {purpose:'model',figure:table(['Time (s)','West probe (K)','East probe (K)'],[[0,high-30,high-30],[8,high,high]],'Readings from opposite ends of the same vessel.')})
    return one(
      `A trapped gas reads ${high} K near the heater and ${high-40} K near the piston at the same instant. Both probes are calibrated. What belongs in the equilibrium state record?`,
      'Keep both local readings and defer the equilibrium entry.',
      [['Use the arithmetic mean as the equilibrium temperature.','Two local values do not establish a uniform state or a mass-weighted mean.','equilibrium'],
       ['Use the warmer value because energy goes from hot to cold.','The direction of heat transfer does not make the warm probe representative of the whole volume.','reference'],
       ['Use the temperature nearest the piston throughout the chamber.','The temperature at a boundary can differ from the temperature of the interior gas.','boundary']],
      'Compare measurements taken at different positions at one instant.',
      'One equilibrium temperature requires the gas to have no internal temperature differences.',
      'The simultaneous readings reveal a temperature difference. Record both positions and times. Before assigning one equilibrium temperature, check that the readings stabilize and that other parts of the chamber agree within uncertainty.',
      {purpose:'model'})
  },
  mixed:twoApplications(({b})=>match(
    `For a ${b?'pneumatic line':'gas compressor'}, match each chosen system to what crosses its boundary.`,
    [['Gas in a sealed rigid tank warmed by a bath','Heat only'],['Gas in an insulated sealed bellows pushed inward','Work only'],['Fixed region cut by a steady gas stream','Matter carried through the ports']],
    'A rigid wall can conduct heat while preventing any surface motion.',
    'Check first for a mass port, then for a moving boundary and a thermal path.',
     'The fixed region sees gas stream through it. For the other two cases, the moving wall distinguishes the work transfer.', 'The warmed tank admits heat. Compressing the insulated bellows transfers energy mechanically. The fixed flow region exchanges matter even if its stored mass stays constant.',
    {assumptions:'No shaft, electrical input or radiation in these three setups. The through-flow region is insulated and has fixed walls.'}), ()=>match(
    'A valve connects two rigid receivers. During a short test 30 g of gas leaves A. Receiver B gains 24 g and the remainder stays in the connecting line. Match each fixed boundary to its signed mass change.',
    [['Receiver A alone','−30 g'],['Receiver B and the line together','+30 g'],['Both receivers, excluding the line','−6 g']],
    'A boundary around both receivers can still exclude gas stored in the line. Trace every crossing.',
    'First account for all the gas leaving receiver A.',
    'The line stores 30 − 24 = 6 g. Include that amount only if the line lies inside the chosen boundary.',
    'The line and B together gain everything A loses. The two receivers alone lose 6 g between them. The mass of the complete sealed rig remains constant.',
    {assumptions:'No external leakage. Gas can accumulate in the line. An increase of mass inside a chosen boundary is positive.'})),
  exam:examRetake(({b})=>one(
    `A battery outside an insulated, rigid ${b?'test vessel':'calibration bomb'} supplies a heater wire in the gas inside. The system includes both gas and wire. Which interaction brings energy across its boundary?`,
    'Electrical work through the power leads',
    [['Heat from the wire into the gas','That interaction occurs between two parts already inside the chosen system.','boundary'],
     ['Boundary work at the vessel wall','The wall is fixed. Its force acts through zero displacement.','work'],
     ['No interaction because the vessel is insulated','Insulation restricts heat transfer. An electrical connection still crosses the wall.','heat']],
    'Draw a single loop around the gas and wire together.',
    'The only identified connection to the outside is the powered pair of leads.',
    'Electrical energy crosses through the leads as work. The wire then transfers energy to the gas inside the boundary. For the gas alone, heat from the wire would cross the chosen boundary.'), ()=>one(
    'An insulated rigid vessel contains a battery, resistor and gas. A switch entirely inside the vessel closes. For the boundary enclosing all three components, which energy transfer crosses the vessel wall during discharge?',
    'None under the stated conditions.',
    [['Electrical work from the battery to the resistor.','The electrical connection lies inside the selected boundary. This energy stays inside the vessel.','boundary'],
     ['Heat from the resistor to the gas.','Both receiver and source of that heat are in the chosen system. The wall itself is insulated.','heat'],
     ['Expansion work as the gas pressure rises.','A rising pressure cannot move this rigid outer wall. The boundary displacement is zero.','work']],
    'Trace the outer wall and look for a crossing by a wire, shaft, moving face or heat path.',
    'The battery can lose stored energy while the rest of the system gains it. The total includes all three components.',
    'The insulated rigid wall and internal circuit admit no energy transfer across the outer boundary. Energy is redistributed inside as the battery discharges.',
    {assumptions:'The vessel is sealed and stationary with insulated rigid walls. There are no wired connections through the wall, shafts or other external energy paths.'})),
})


const gasRule='Ideal gas at uniform equilibrium in each recorded state. Use absolute pressure and temperature. Use R = 8.31446 J/(mol·K). Amount is fixed unless gas enters or leaves.'
const gas=book(gasRef,gasRule,{
  diagnostic:({pick})=>{
    const T=pick(20,35,40,60,90)
    if(T>40){
      const final=T===60?15:30
      const startK=T+273.15,endK=final+273.15
      return one(
        `A rigid gas bulb cools from ${T} °C to ${final} °C. Which expression gives final absolute pressure divided by initial absolute pressure?`,
        `${fmt(endK)} / ${fmt(startK)}`,[
          [`${final} / ${T}`,'The Celsius readings measure offsets from a chosen zero. The gas pressure ratio uses temperatures measured from absolute zero.','absolute'],
          [`${fmt(startK)} / ${fmt(endK)}`,'Cooling at fixed volume lowers the pressure. Check which pressure belongs in the numerator.','inversion'],
          [`${T-final} / ${fmt(startK)}`,'This gives the fraction of the initial pressure lost. The question asks for the fraction remaining.','reference']],
        'Distinguish the final reading from the size of the drop.',
        'Convert both readings to kelvins. The volume and the amount of gas cancel in the ratio.',
        `The temperature falls from ${fmt(startK)} K to ${fmt(endK)} K. The pressure ratio is ${fmt(endK)}/${fmt(startK)} ≈ ${fmt(endK/startK)}.`)
    }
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
  concept:twoApplications(({b})=>one(
    `A sealed piston slowly compresses gas in a constant-temperature bath until its volume is ${b?'one third':'one half'} of the original. What happens to pV after the gas returns to bath temperature?`,
    'It returns to its starting value.',
    [[`It falls to ${b?'one third':'one half'} of its starting value.`,'That would require constant pressure. The same amount of gas now occupies less space at the original temperature.','process'],
     [`It rises to ${b?'three':'two'} times its starting value.`,'Pressure rises by this factor while volume shrinks by its reciprocal.','inverse'],
     ['Its final value depends on how much work was done.','For fixed amount and final temperature the ideal gas relation already sets pV.','path']],
    'Write pV as a product involving amount and temperature.',
    'Compare nRT before compression and after thermal equilibrium returns.',
    `Pressure rises by a factor of ${b?3:2}. Volume falls by that same factor. The final product is again nRT.`,
    {source:processes}), ()=>one(
    'A small leak removes half the molecules in a rigid vessel. The remaining ideal gas reaches twice its original absolute temperature. How does final absolute pressure compare with the initial pressure?',
    'It is unchanged.',
    [['It doubles.','The temperature increase raises pressure at a given amount. The vessel has also lost half its molecules.','amount'],
     ['It halves.','The gas remaining inside is hotter. Include its higher absolute temperature.','temperature'],
     ['It falls to one quarter.','Temperature enters the numerator of pressure at fixed volume.','inversion']],
    'Write the amount of gas and the temperature as ratios to the starting values.',
    'At fixed volume, pressure scales with the product nT.',
    'The amount ratio 1/2 and the temperature ratio 2 multiply to one. Identical pressure readings can conceal a leak when temperature changes.',
    {assumptions:'Uniform ideal gas before and after the leak. Volume stays fixed. Temperatures and pressures are absolute.'})),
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
  debug:practiceRetake(({pick})=>{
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
  },({b})=>{
    const volume=b?180:120,p=b?96:120
    const marks=[volume,3*volume/4,volume/2,volume/3]
    const readings=marks.map(v=>p*volume/v)
    return sketch(
      `A sealed calibration bellows holds air at room temperature. The initial pressure is ${p} kPa absolute at ${volume} mL. A technician compresses the bellows and waits for the air to return to room temperature at each mark. Complete the absolute pressure record in order of compression.`,
      'Volume (mL)',marks,'Absolute pressure','kPa',readings,[
        [marks.map(()=>p),'A constant pressure would require the gas to cool as its volume falls. Check the temperature at the time of each reading.','process'],
        [[p,1.75*p,2.5*p,3*p],'A straight line on a pressure–volume plot joins the endpoints but misses the intermediate readings. Test the pressure at half the original volume.','shape']],
      'Compare the gas charge and the temperature at the four reading times.',
      'At each mark the same amount of gas has returned to the same temperature. Check the product of pressure and volume.',
      `The product pV stays at ${p} × ${volume} = ${p*volume} kPa·mL at the reading times. Divide by ${marks.slice(1).join(', ')} mL in turn. Including the starting point, the record reads ${readings.join(', ')} kPa absolute. Halving the volume doubles the pressure.`,
      {source:processes,min:0})
  }),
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
  transfer:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const large=pick(6,8,10), small=pick(2,4,5), hi=pick(300,450,360), low=pick(100,90,120)
    const final=(hi*small+low*large)/(small+large)
    return calc(
      `A gas sample of ${small} L at ${hi} kPa is connected to a second sample of ${large} L at ${low} kPa. Both rigid vessels contain the same gas at room temperature. What pressure remains after the valve opens and both vessels return to room temperature?`,
      'kPa',final,[
        [(hi+low)/2,'An arithmetic mean gives equal weight to both vessels. Their volumes differ.','volume-weight'],
        [hi*small/(small+large),'The second vessel already contains gas. Include its original amount before distributing the total.','initial-condition'],
        [hi+low,'Opening the valve changes the volume available to both samples. Their original pressures cannot simply be added.','boundary']],
      'At the same temperature, the amount in each vessel is proportional to its pressure times its volume.',
      'Add the initial pV products and divide by the total connected volume. The common RT cancels.',
      `The initial products add to ${hi*small+low*large} kPa·L. Sharing that amount over ${small+large} L gives ${fmt(final)} kPa. The larger vessel started at lower pressure, so the result lies below the simple average.`,
      {label:'Final absolute pressure',min:0,assumptions:gasRule+' The two vessels together are sealed. Ignore valve and line volume.'})
  }),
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
  mixed:twoApplications(({b})=>match(
    `The log shows three separate ${b?'bellows tests':'piston runs'} on a fixed amount of ideal gas. Match each path to the property held fixed.`,
    [['V doubles and p halves throughout a pV = constant run','Temperature'],['p and T rise together at constant p/T','Volume'],['V and T rise together at constant V/T','Pressure']],
    'When pV stays fixed, consider what can still change on the nRT side.',
    'Leave out the constant nR and inspect the ratios in pV/T.',
    'The products pV, p/T and V/T are proportional to T, 1/V and 1/p, respectively.',
    'Holding pV fixes temperature. Holding p/T fixes volume. Holding V/T fixes pressure. All three inferences rely on a sealed amount of ideal gas.',
    {source:processes}), ()=>match(
    'Three sealed samples of ideal gas start at the same pressure. Match each change to its final pressure relative to its own starting pressure.',
    [['Double absolute temperature at fixed volume','Twice the starting pressure'],['Double volume at fixed temperature','Half the starting pressure'],['Double both temperature and volume','Original pressure']],
    'Temperature and volume enter the pressure ratio on opposite sides of the fraction.',
    'Hold nR fixed in p = nRT/V.',
    'Use p₂/p₁ = (T₂/T₁)/(V₂/V₁).',
    'Heating alone doubles pressure. Expansion alone halves it. Doubling both gives a factor of 2/2, leaving pressure unchanged.')),
  exam:examRetake(({b})=>one(
    `A partition inside a rigid ${b?'chamber':'tank'} ruptures. Gas rushes into a vacuum and then settles. Which model can relate the two uniform endpoint states without inventing a pressure for the moving front?`,
    'Apply pV = nRT at each equilibrium endpoint and use a separate energy balance.',
    [['Assume the gas pressure stays uniform at every instant and integrate a reversible expansion curve.','Rapid flow into vacuum does not pass through a sequence of uniform equilibrium states.','equilibrium'],
     ['Keep p constant because the walls are rigid.','Fixed outer walls constrain total space. They do not prescribe the gas pressure.','boundary'],
     ['Set the final gas pressure equal to the initial vacuum pressure.','The gas fills a finite space with a nonzero amount of matter at positive temperature.','reference']],
    'Distinguish the initial and final equilibria from the rapid flow between them.',
    'Use the gas law where one temperature and one pressure represent the sample. Use energy conservation to connect states.',
    'The ideal gas law applies at the two uniform endpoints. An energy balance accounts for transfers during the expansion. A reversible pressure path would supply unsupported intermediate states.',
    {purpose:'model',source:processes}), ()=>one(
    'A sealed gas cylinder is heated under a freely moving piston of fixed weight. The outside pressure stays constant and the piston moves slowly without friction. Which model describes the equilibrium states during the stroke?',
    'A constant gas pressure fixed by force balance on the piston.',
    [['A fixed gas volume because no molecules leave.','Sealing fixes the amount. The moving piston changes the enclosed volume.','mass-volume'],
     ['A gas pressure fixed at the outside pressure alone.','The gas must also support the piston weight. Divide that extra force by the piston area.','force'],
     ['A fixed temperature because the stroke is slow.','Slow motion supports mechanical equilibrium. It supplies no thermal condition that fixes the temperature.','rate']],
    'Isolate the piston before choosing the relation between pressure, volume and temperature.',
    'The upward force from the gas balances atmospheric force plus weight. Both opposing forces and piston area are fixed.',
    'Gas pressure equals outside pressure plus W/A at each equilibrium position. The ideal gas relation then gives volume proportional to absolute temperature for this fixed amount.',
    {purpose:'model'})),
})


const convention='Closed system. Heat Q into the system and work W done by the system are positive. Neglect changes in bulk kinetic and potential energy. Use absolute pressure for boundary work.'
const balance=book(base+'3-3-first-law-of-thermodynamics',convention,{
  diagnostic:diagnosticPair(({b})=>one(
    `A piston ${b?'moves inward while the gas absorbs heat':'moves outward while the gas loses heat'}. Which signs belong to the gas record?`,
    b?'Q positive, W negative':'Q negative, W positive',[
      [b?'Q negative, W positive':'Q positive, W negative','Follow each transfer from the gas side of the boundary. The surroundings see both signs reversed.','boundary'],
      ['Q positive, W positive',b?'The gas is being compressed. The surroundings do work on it.':'Heat leaves the gas and enters the cooling surface.','sign'],
      ['Q negative, W negative',b?'Energy enters thermally during this stroke.':'Expansion means the gas pushes the piston through an outward displacement.','sign']],
    'Draw separate arrows for thermal and mechanical energy transfer.',
    'Heat entering the gas is positive. Pushing the piston outward gives positive work by the gas.',
    b?'Heat enters, so Q is positive. Compression transfers mechanical energy to the gas, so W is negative.':'Heat leaves, so Q is negative. Expansion transfers mechanical energy to the piston, so W is positive.'),({b})=>one(
    `A piston moves ${b?'inward as heat leaves the gas':'outward as heat enters the gas'}. Which signs belong to the gas record?`,
    b?'Q negative, W negative':'Q positive, W positive',[
      [b?'Q positive, W positive':'Q negative, W negative','Those are the signs seen by the surroundings. Track heat and work at the gas boundary.','boundary'],
      ['Q negative, W positive',b?'The piston moves into the gas. The surroundings supply the compression work.':'The gas receives heat during this stroke. Which sign marks thermal energy entering?','sign'],
      ['Q positive, W negative',b?'Heat leaves the gas. Check which body receives that energy.':'During expansion the gas pushes the piston through an outward displacement.','sign']],
    'Follow the heat flow first. Then look at the change in gas volume.',
    'Count heat received by the gas as positive. Positive work by the gas instead transfers energy out.',
    b?'Heat leaves, giving Q < 0. The gas receives work as the volume falls, giving W < 0.':'Heat enters, giving Q > 0. The gas delivers work as the volume rises, giving W > 0.')),
  concept:twoApplications(({b})=>one(
    `A ${b?'compressed-air actuator':'piston demonstrator'} expands against a positive load with insulated walls. There is no shaft or electrical connection. What happens to the internal energy?`,
    'It decreases as the gas does work.',
    [['It stays fixed because heat cannot cross the insulation.','The piston is moving. Insulation leaves the mechanical transfer available.','adiabatic'],
     ['It increases because expansion creates more volume.','A larger volume alone supplies no energy. Trace what the moving gas pushes.','state'],
     ['Its change cannot be signed without the gas temperature.','The heat transfer is zero and the gas delivers positive work. Those signs fix the direction of change.','balance']],
    'Identify the route through which energy leaves.',
    'Set Q = 0 in ΔU = Q − W and keep the sign of the expansion work.',
    'The gas moves the load. With no heat coming in, internal energy falls by exactly the work delivered.'), ()=>one(
    'A sealed rigid cylinder gives heat to a cooling jacket. A shaft simultaneously supplies the same amount of work to the contents. What is the net internal-energy change?',
    'Zero.',
    [['Positive because work enters.','Cooling removes the same amount of energy during the interval.','heat'],
     ['Negative because heat leaves.','The shaft crosses the boundary and supplies energy even though the outer walls are fixed.','work'],
     ['It equals twice the heat lost.','Both signs are negative under the course convention. The balance subtracts work by the system.','sign']],
    'Trace which way energy crosses through the wall and through the shaft.',
    'Heat into the system and work by the system have equal negative values here.',
    'Heat loss gives Q < 0 and shaft input gives W < 0. With equal magnitudes, ΔU = Q − W vanishes even though energy crosses the boundary twice.')),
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
  exit:practiceRetake(({pick})=>{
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
  },({b})=>{
    const power=b?45:88,time=b?8:5,loss=b?210:120,pulse=b?-320:230
    const shaft=power*time,first=stored(-loss,-shaft),total=first+pulse
    const change=-total,reversed=-stored(-loss,shaft)-pulse
    const second=pulse>0?`adds ${pulse} J of heat`:`removes another ${-pulse} J of heat`
    return vector(
      `A motor delivers ${power} W through a shaft to water in a rigid, sealed mixer for ${time} s. The jacket removes ${loss} J during that run. After the shaft stops, the jacket ${second}. A final jacket step restores the original state with the shaft locked. For that last step only, give the signed change in the water’s internal energy and the signed heat transfer into the water.`,
      [['Final change in internal energy','J',change],['Final heat into contents','J',change]],[
        [[total,total],'That pair carries the accumulated change forward. The last step has to restore the original energy.','cycle'],
        [[change,0],'Locking the shaft stops mechanical work. The jacket can still transfer heat across the fixed wall.','work'],
        [[reversed,reversed],'The motor supplies energy to the contents. Check the sign assigned to work by the contents in the first step.','sign']],
      'Draw the boundary around the contents. Which way does the shaft carry energy across it?',
      'Use ΔU = Q − W. Add the first two changes, then close the cycle. The rigid wall and locked shaft do no work on the last step.',
      `The motor puts in ${power} × ${time} = ${shaft} J. The first change is ${shaft} − ${loss} = ${first} J. The next is ${pulse} J, so the contents are ${Math.abs(total)} J ${total>0?'above':'below'} their starting energy. Restoring that state requires ΔU = ${change} J. The final work is zero, so Q = ${change} J. The jacket ${change>0?'heats':'cools'} the contents.`)
  }),
  transfer:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const watt=pick(25,30,42), time=pick(20,35,15), p=pick(120,150,100), liters=pick(2,3,1)
    const electrical=watt*time, boundary=p*liters
    return calc(
      `An insulated piston cylinder contains a gas and an electric element. Leads supply ${watt} W for ${time} s. The piston expands by ${liters} L against a constant external pressure of ${p} kPa. Find the combined change in internal energy of the gas and element.`,
      'J',stored(0,boundary-electrical),[
        [electrical,'Electrical work enters through the leads. The piston also sends some energy out through the moving boundary.','boundary'],
        [electrical+boundary,'Expansion delivers work to the surroundings. Use the opposite signs of the two work transfers.','sign'],
        [-boundary,'Insulation prevents heat exchange. Electrical power can still cross the boundary through the leads.','heat']],
      'Include the element inside the gas system. Follow the electrical input and the mechanical output separately.',
      'The electrical supply gives power times duration. Boundary work uses external pressure times volume increase. One kPa·L is one joule.',
      `Electrical input is ${electrical} J and expansion delivers ${boundary} J. With Q = 0, net work by the combined system is ${boundary-electrical} J. The internal energy therefore rises by ${electrical-boundary} J.`,
      {label:'Internal-energy change'})
  }),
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
    const Q=pick(3.6,4.5,5.4), U=pick(2.4,3.45,3.6), A=pick(.02,.025,.03), s=pick(300,200,250)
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
  diagnostic:twoApplications(({b})=>one(
    `Two large reservoirs at ${b?320:350} K and 290 K exchange a small amount of heat through a copper strip. No machine drives the transfer. What happens to the total entropy of the reservoirs?`,
    'It rises.',
    [['It stays fixed because the energy lost by one equals the energy gained by the other.','Equal heat amounts at different temperatures give unequal entropy changes.','entropy'],
     ['It falls because the hotter reservoir loses heat.','Include the entropy gained on the cooler side. That change occurs at the lower absolute temperature.','boundary'],
     ['Its sign depends on the strip’s conductivity.','Conductivity changes how much energy moves in a given time. The temperature difference sets the direction here.','rate']],
    'The hot side loses each joule the cold side gains.',
    'Divide the heat gained by each reservoir by its own temperature. The cooler side gains more entropy per joule.',
    'The hot reservoir loses Q/Thot. The cooler reservoir gains Q/Tcold. Since Tcold is smaller, the gain exceeds the loss.'), ()=>one(
    'A heater transfers 600 J to a large reservoir maintained at 300 K. What is the entropy change of the reservoir alone?',
    '+2 J/K',
    [['−2 J/K','The heater gives up energy. Follow the heat from the receiving reservoir’s point of view.','sign'],
     ['0 J/K','A reservoir can absorb heat with negligible temperature change. Entropy still enters with the heat.','temperature'],
     ['+300 J/K','The reservoir temperature sets the divisor in the heat-to-entropy conversion. It does not measure entropy by itself.','dimension']],
    'Choose the receiving reservoir as the system.',
    'Use the heat entering that reservoir and its constant absolute temperature.',
    'The reservoir gains 600 J at 300 K. Its change in entropy is 600/300 = +2 J/K. Assessing the complete process would also require the heater’s entropy change.')),
  concept:twoApplications(({b})=>many(
    `An irreversible ${b?'closed-cycle engine':'refrigeration machine'} returns its working fluid to exactly the initial state. Which statements hold over the complete cycle?`,
    ['The working fluid has zero net entropy change.','The combined entropy of the fluid and surroundings increases.'],
    [['No entropy was generated anywhere.','Generated entropy can leave a cyclic device with heat. The working fluid can return to its starting state.','cycle'],
     ['The fluid has gained internal energy.','Internal energy also returns to its initial value at the same state.','state'],
     ['Net heat must be zero.','A cycle can transfer net heat and an equal amount of net work.','balance']],
    'Distinguish the fluid’s state at the endpoints from the effect of operating the device.',
    'The fluid returns to its initial entropy. Irreversibility still generates entropy in the total system.',
    'Entropy and internal energy are state properties. Their cycle changes vanish for the working fluid. The surroundings retain a net entropy gain from irreversible operation.'), ()=>many(
    'A reversible heat engine cycles between two reservoirs. Which statements describe entropy over one complete cycle?',
    ['The working fluid returns to its original entropy.','The cold reservoir gains the entropy the hot reservoir loses.'],
    [['The hot reservoir loses no entropy because its temperature stays fixed.','A reservoir can give up heat at constant temperature. Its change is the signed heat divided by its temperature.','reservoir'],
     ['The two reservoirs exchange equal heat magnitudes.','At different temperatures, equal entropy-transfer magnitudes correspond to different heat quantities.','heat-entropy']],
    'Start with the working fluid’s end state. Then apply reversibility to the combined system.',
    'The two reservoir entropy changes have opposite signs and sum to zero.',
    'The fluid completes a cycle. Reversibility also requires zero total entropy generation. Thus Qhot/Thot = Qcold/Tcold, even though the engine delivers net work.')),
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
  transfer:twoApplications(({pick})=>{
    const cold=pick(270,260,250), hot=pick(300,310,300), Q=pick(900,1040,850)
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
  }, ({pick})=>{
    // Do not reissue the chapter calculation with different numbers.
    // Recover the unmetered input from a run, then test the possible gain.
    const hot=pick(500,625,450), cold=300, Q=pick(1200,1750,1950), W=pick(288,590,390)
    const cycles=pick(5,4,6),out=Q-W
    const best=Q*carnot(hot,cold)
    return vector(
      `The heat input meter on a waste-heat engine failed. The engine runs between a ${hot} K source and a ${cold} K sink. How much heat does it draw per cycle? With the same input and reservoirs, how much extra work could a reversible engine deliver per cycle?`,
      [['Heat drawn per cycle','J',Q,{min:0}],['Extra work per cycle','J',best-W,{min:0}]],[
        [[cycles*Q,cycles*(best-W)],'These totals cover the entire run. Report both transfers for one complete cycle.','cycle-count'],
        [[out,out*carnot(hot,cold)-W],'The sink meter omits energy that left as shaft work. Trace both outputs back to the heat source.','energy-balance'],
        [[Q,best],'That is the total reversible work. The existing engine already delivers part of it.','reference'],
        [[Q,out],'Even a reversible engine rejects heat. The full rejected amount cannot become extra work.','energy-limit'],
        [[Q,Q*cold/hot],'That is the minimum rejected heat. How much less is it than the measured rejection?','heat']],
      'Both meters count energy leaving the engine. What must enter to restore the initial state at the end of each cycle?',
      'Add the two meter totals and divide by the cycle count. A reversible engine rejects the fraction Tcold/Thot of that input. Compare its rejection with the recorded value per cycle.',
      `Each cycle sends ${out} J to the sink and ${W} J to the shaft. The missing reading is ${out} + ${W} = ${Q} J per cycle. At the reversible limit the sink still receives ${Q} × ${cold}/${hot} = ${fmt(Q-best)} J. Reducing rejection from ${out} J to ${fmt(Q-best)} J frees ${fmt(best-W)} J of extra work. The new output would be ${fmt(best)} J per cycle.`,
      {source:carnotRef,figure:table(['Complete cycles','Heat to sink (J)','Net shaft work (J)'],[[cycles,cycles*out,cycles*W]],
        'Meter totals for one run of identical cycles. The engine exchanges heat only with the two reservoirs and delivers work only to the shaft.')})
  },4),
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
  exam:examRetake(({pick})=>{
    const i=laterRecord(pick,'every')
    if(i>=3){
      const [hot,cold,supply,work,rejected]=i===3?[900,300,1350,810,540]:[800,280,1000,600,400]
      const limit=supply*(1-cold/hot)
      return one(
        'An engine supplier reports the transfers for a complete cycle. Which conclusion follows from the readings?',
        `Energy balances. The work is ${fmt(limit-work)} J below the reversible limit.`,[
          ['The cycle conserves energy, so it reaches the reversible work limit.','The energy balance is necessary for any cycle. Compare the efficiency with the upper limit set by the two temperatures.','entropy'],
          [`The cycle creates ${work-rejected} J because work exceeds heat rejection.`,'Compare the heat supplied with the sum of the energy leaving as work and as heat. The two outputs need not agree.','balance'],
          ['Returning the working fluid to its starting state requires zero net work.','A complete cycle restores the working fluid’s energy. A net heat input can still drive net work out.','cycle']],
        'Check that the heat supplied accounts for both outputs. Then find the most work this heat input could provide.',
        'Multiply the supplied heat by 1 − Tcold/Thot. Compare the resulting upper bound with the delivered work.',
        `The outputs sum to ${work} + ${rejected} = ${supply} J. The work is 60% of the input. The reversible ceiling is ${supply}(1 − ${cold}/${hot}) = ${fmt(limit)} J, leaving a margin of ${fmt(limit-work)} J. The reservoirs gain ${fmt(rejected/cold-supply/hot)} J/K in total. Both laws are consistent with an irreversible cycle. These checks alone cannot establish that a particular machine can deliver ${work} J.`,
        {purpose:'interpretation',assumptions:'Heat exchange is limited to the two fixed-temperature reservoirs shown. Read the transfers as positive magnitudes per cycle. Work is net output.',
          figure:table([`Source (${hot} K)`,'Work out',`Sink (${cold} K)`],[[supply+' J supplied',work+' J',rejected+' J rejected']],'Reported transfers in a complete engine cycle.')})
    }
    const Qin=[1000,1200,1500][i],W=.6*Qin,exhaust=.4*Qin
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
  }, ({pick})=>{
    const i=laterRecord(pick,'every')
    if(i>=3){
      const [hot,cold,supply,work,rejected]=i===3?[450,300,600,240,360]:[480,312,1200,480,720]
      const limit=supply*(1-cold/hot),excess=fmt(work-limit)
      return one(
        'An engine test record lists a complete cycle. Which assessment of the net work agrees with the two reservoir temperatures and recorded transfers?',
        `Energy balances. The work exceeds the reversible limit by ${excess} J.`,
        [[`The listed outputs leave ${excess} J missing from the energy balance.`,'Sum the work and the rejected heat. A discrepancy from the reversible bound can remain even when all the energy is accounted for.','energy'],
         ['The recorded transfers balance, so the cycle must be reversible.','Energy conservation cannot establish reversibility. At the reversible limit the two reservoir entropy changes also cancel.','reversibility'],
         [`Energy balances. The work is ${excess} J below the reversible limit.`,'Check which quantity is larger. The temperature ratio fixes the ceiling, and the work meter reports the claimed output.','limit']],
        'Make two comparisons. Account for the energy leaving the engine. Then compare its work output with the reversible ceiling.',
        'For a heat input Q, the upper bound on work is Q(1 − Tcold/Thot). Check the sign of the difference between reported work and that bound.',
        `The transfers balance because ${work} + ${rejected} = ${supply} J. The reported work is 40% of the heat input. The reversible ceiling is ${supply}(1 − ${cold}/${hot}) = ${fmt(limit)} J. Exceeding it by ${excess} J would reduce total reservoir entropy by ${fmt(supply/hot-rejected/cold)} J/K. No cyclic engine confined to those two reservoirs can supply the reported work from that heat input.`,
        {purpose:'interpretation',assumptions:'Only the two listed reservoirs exchange heat with the engine. Their temperatures stay fixed. Read the transfers as positive magnitudes per cycle.',
          figure:table(['Record','Value'],[['Hot reservoir',hot+' K'],['Cold reservoir',cold+' K'],['Heat supplied',supply+' J'],['Heat rejected',rejected+' J'],['Work out',work+' J']],'Reservoir temperatures and cycle energy readings.')})
    }
    const scale=[1,2,3][i]
    return one(
      'The table records one cycle of a two-reservoir heat engine. Which conclusion follows from the reported transfers?',
      'The readings fit an irreversible cycle.',
      [['Energy disappears during the reported cycle.','Add the useful work and rejected heat. Their sum matches the heat supplied.','energy'],
       ['It is reversible because the energy balance closes.','Energy balance also holds for an irreversible cycle. Compare the reservoir entropy changes.','reversibility'],
       ['The claimed efficiency exceeds the reversible limit.','The reservoirs permit up to 50% conversion in a reversible engine. Compare this with work divided by heat input.','limit']],
      'Check the first law with all three energy readings, then examine the two temperatures.',
      'The working fluid returns to its initial entropy. Sum the heat gained by each reservoir divided by that reservoir’s temperature.',
      `The energy balance gives ${600*scale} = ${240*scale} + ${360*scale} J. The reservoirs change by −${scale} and +${fmt(1.2*scale)} J/K. Their positive sum agrees with an irreversible cycle. The measured 40% efficiency is below the reversible upper limit of 50%. These two law checks cannot establish the performance of a particular machine.`,
      {purpose:'interpretation',figure:table(['Record','Value'],[['Hot reservoir','600 K'],['Cold reservoir','300 K'],['Heat supplied',600*scale+' J'],['Heat rejected',360*scale+' J'],['Work out',240*scale+' J']],'Reservoir temperatures and cycle energy readings.')})
  }),
})

export default withChecks({'09-01':states,'09-02':gas,'09-03':balance,'09-04':engine} satisfies Chapter,checks,variations,reviews)
