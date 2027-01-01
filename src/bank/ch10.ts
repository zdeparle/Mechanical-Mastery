import {withChecks} from './checks/attach'
import variations from './checks/variations10'
import reviews from './checks/reviews10'
import checks,{followups} from './checks/ch10'

import { gravity as g, pressure, pumpIntersection } from '../rigs/physics'
import { boreArea, darcyLoss, head, shutoffAt } from './relations'
import { book, twoApplications, examRetake, diagnosticPair, practiceRetake, calc, design, fmt, many, one, plot, slider, table, vector } from './author'
import type { Chapter } from './author'

const base='https://openstax.org/books/university-physics-volume-1/pages/'
const pressureRef=base+'14-2-measuring-pressure'
const pipeRef='https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/PipeFlows_PipeSystems_LectureNotes.pdf'
const pumpRef='https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1012-92_VOL3.pdf#page=74'
const still='Liquids at rest. Water density is 1000 kg/m³ and g = 9.81 m/s². Gauge pressure is relative to the surrounding air. Ignore surface tension and gas density.'
const reservoir=book(base+'14-1-fluids-density-and-pressure',still,{
  diagnostic:twoApplications(({b})=>one(
    `A narrow tube and a wide vessel share an open connection near the bottom. The same liquid rests at a common free surface. Compare the pressures at two taps ${b?30:20} cm below that surface.`,
    'The pressures agree.',
    [['The wider vessel has greater pressure because it holds more liquid.','A larger area also spreads the weight. Compare the vertical columns over equal patches.','area'],
     ['The narrower tube has greater pressure because it concentrates the whole weight.','The two walls and bases share forces. The narrow tube does not carry the entire vessel weight.','boundary'],
     ['The pressure difference depends on the connecting tube length.','A long passage can lose pressure during flow. The liquid is at rest.','loss']],
    'Follow a horizontal path through one connected liquid at rest.',
    'Both taps have the same surface pressure and the same vertical depth.',
    'The hydrostatic increment ρgh depends on density and depth. The free surface and both depths agree, so the pressures agree.'), ()=>one(
    'Two taps in an open water tank sit 0.5 m and 1.5 m below the free surface. Compare the gauge pressure at the deeper tap with the shallower reading.',
    'Three times as large.',
    [['Twice as large.','The pressure increase equals twice the shallower reading. The final reading includes the original pressure too.','change'],
     ['One third as large.','More liquid above the lower tap raises the gauge pressure there. Check the order of the ratio.','ratio'],
     ['Equal at both taps.','Pressure matches along a horizontal level in this water. The taps lie at different depths.','depth']],
    'Imagine a vertical water column above each tap.',
    'Gauge pressure starts at zero at the free surface. A uniform liquid adds the same pressure per meter.',
    'The same density and gravity apply at both taps. Their gauge pressures scale with depth, giving 1.5/0.5 = 3.')),
  concept:twoApplications(({pick})=>{
    const rho=pick(800,850,900)
    return one(
      `A column of oil at ${rho} kg/m³ and a column of water produce the same gauge pressure at their bases. Both are open to air. Which liquid stands higher?`,
      'The oil, because each meter weighs less per unit area',[
        ['The water, because it is denser','A meter of denser liquid produces a larger pressure rise. A shorter column can supply the same pressure.','inversion'],
        ['They stand equally high because the base pressures match.','The conversion from pressure to length uses the liquid density.','density'],
        ['The wider column, regardless of liquid','The width cancels in the force per area of a vertical column.','area']],
      'Compare the pressure each liquid gains over one meter of depth.',
      'For a specified gauge pressure, h = p/(ρg).',
      `Oil needs ${fmt(1000/rho)} times the water height for the same pressure. A height quoted as pressure head depends on the reference liquid.`)
  }, ()=>one(
    'Two open tanks have the same depth and bottom area. One widens toward the top and holds more water. How do the gauge pressures at the bottoms compare?',
    'They are equal.',
    [['The wider tank has higher pressure.','The sloping walls support a vertical component of the water load. The entire water weight need not act on the bottom.','weight-pressure'],
     ['The narrower tank has higher pressure.','Narrowing the tank does not change the vertical depth of liquid above a bottom point.','area'],
     ['The pressures depend on the bottom material.','The surface pressure and the liquid column determine the static reading.','boundary']],
    'Imagine a thin vertical water column ending at each pressure tap.',
    'Compare the two surface pressures and the two values of ρgh.',
    'Both columns start at room pressure, contain water and descend the same distance. The gauge pressures agree even though the total stored water masses differ.')),
  apply:({pick})=>{
    const h=pick(2.5,1.2,3), cover=pick(16,12,20)
    const column=pressure(1000,g,h)/1000
    return calc(
      `The air above a water tank is at ${cover} kPa gauge. Find the gauge pressure at a tap ${h} m below the water surface.`,
      'kPa',cover+column,[
        [column,'That is the water contribution alone. The gas already supplies a pressure offset at the surface.','reference'],
        [cover-column,'Pressure increases on the way downward in a resting fluid.','sign'],
        [cover+column*1000,'The column calculation in SI gives pascals. The air reading is in kilopascals.','scale']],
      'Start at the liquid surface with the pressure supplied by the gas.',
      'Add ρgh in kilopascals to the surface gauge pressure.',
      `Water adds ${fmt(column)} kPa. Including the air cover, the tap reads ${cover} + ${fmt(column)} = ${fmt(cover+column)} kPa gauge.`,
      {label:'Tap pressure'})
  },
  debug:({pick})=>{
    const length=pick(4,6,8), angle=pick(30,45,60), drop=length*Math.sin(angle*Math.PI/180)
    return calc(
      `A pipe full of still water is ${length} m long. It runs ${angle}° below horizontal. A worksheet uses pipe length as pressure head. Find the actual pressure rise.`,
      'kPa',pressure(1000,g,drop)/1000,[
        [g*length,'The sloped pipe length exceeds the vertical drop. Project onto the gravity direction.','projection'],
        [length*Math.sin(angle*Math.PI/180),'This is vertical head in meters. Multiply by weight per volume to get pressure.','unit']],
      'Imagine moving the lower tap sideways at fixed elevation. The hydrostatic pressure stays the same.',
      `The vertical drop is ${length} sin(${angle}°) m.`,
      `The elevation falls by ${fmt(drop)} m. The hydrostatic rise is ${fmt(g*drop)} kPa. The horizontal run contributes nothing.`,
      {label:'Pressure rise',min:0,purpose:'interpretation'})
  },
  exit:({pick})=>{
    const h=pick(.4,.55,.45), oil=pick(.2,.3,.35), rho=pick(800,750,850)
    const p1=pressure(rho,g,oil)/1000, p2=pressure(1000,g,h)/1000
    return calc(
      `An open tank has ${oil} m of oil at ${rho} kg/m³ floating on ${h} m of water. Find the bottom gauge pressure.`,
      'kPa',p1+p2,[
        [g*(oil+h),'This treats the oil as water. Use the density belonging to each layer.','density'],
        [p2,'The oil transfers its weight to the water surface. Begin the lower layer at the interface pressure.','boundary'],
        [p2-p1,'Both moves are downward. The contributions have the same sign.','sign']],
      'Use the pressure just under the oil as the starting pressure for the water.',
      'Compute ρoil g hoil + ρwater g hwater and convert to kPa.',
      `The oil contributes ${fmt(p1)} kPa and the water adds ${fmt(p2)} kPa. Together they give ${fmt(p1+p2)} kPa.`,
      {label:'Bottom pressure',min:0})
  },
  transfer:twoApplications(({pick})=>{
    const A=pick(12,16,20), h=pick(1.5,2,2.5)
    const N=pressure(1000,g,h)*A/1e4
    return calc(
      `A horizontal diaphragm of area ${A} cm² lies ${h} m below an open water surface. Its dry side is vented to room air. Find the net pressure force magnitude on it.`,
      'N',N,[
        [N*100,'One square centimeter is 10⁻⁴ m². The length conversion enters twice.','area-scale'],
        [N+101325*A/1e4,'Air acts on the dry side too. Its pressure cancels the atmosphere acting on the water surface.','reference'],
        [N/A,'This is the force on one square centimeter. Include the entire active face.','area']],
      'Pressure on a level diaphragm is uniform at this depth.',
      'Take the pressure difference across the diaphragm and multiply by area in square meters.',
      `The pressure difference is ${fmt(g*h)} kPa. Acting over ${A/1e4} m² it gives ${fmt(N)} N toward the dry side.`,
      {label:'Net force',min:0})
  }, ({pick})=>{
    const small=pick(20,25,16), large=pick(60,50,64), load=pick(720,600,960)
    const push=load*(small/large)**2
    return calc(
      `Two vertical pistons share a liquid at rest. Their lower faces are level. The large piston of diameter ${large} mm supports ${load} N. What downward input force holds the piston of diameter ${small} mm in balance?`,
      'N',push,[
        [load*small/large,'Pressure acts over the full disk. Compare the areas of the pistons, including both powers of diameter.','area-scale'],
        [load,'The pressure agrees at a common depth. The resultant forces differ because the loaded areas differ.','force-pressure'],
        [load*(large/small)**2,'At equal pressure the smaller piston carries less force. Check the area ratio.','inversion']],
      'Compare the liquid pressure just below each piston. The room pressure acts on both top faces.',
      'The gauge pressure beneath a piston is the applied force divided by its face area. Equal pressures give a force ratio equal to the squared diameter ratio.',
      `The small face has ${fmt((small/large)**2)} times the large area. Multiplying ${load} N by that ratio gives ${fmt(push)} N. A lower face at a different elevation would require a pressure correction.`,
      {label:'Input force',min:0,source:base+'14-3-pascals-principle-and-hydraulics',assumptions:'Connected static liquid. Pistons have negligible weight and friction. Their tops see the same room pressure. Both applied forces act centrally.'})
  }),
  test1:({b,pick})=>{
    const h=b?pick(2,1.8,2.4):pick(1.5,2.5,3), rho=b?800:1000, basePressure=b?20:0
    const p=basePressure+pressure(rho,g,h)/1000
    return calc(
      b?'Find the vertical spacing between the two pressure taps in this resting oil column.':
        `Two taps on a water column differ by ${fmt(p,7)} kPa. What is their vertical separation?`,
      'm',h,[
        [h*1000,'The readings use kilopascals. Make a single conversion to pascals before dividing by ρg.','scale'],
        [h*g,'Pressure divided by density has units of energy per mass. Divide again by g to get length.','head']],
      'Subtract the two pressures so any common offset cancels.',
      `The column has density ${rho} kg/m³. Use Δz = Δp/(ρg).`,
      `The pressure change is ${fmt(p-basePressure,7)} kPa. Dividing ${fmt((p-basePressure)*1000,7)} Pa by ${fmt(rho*g)} N/m³ gives ${h} m.`,
      {label:'Tap spacing',min:0,...(b?{figure:table(['Tap','Reading (kPa)','Density (kg/m³)'],[['High',basePressure,rho],['Low',fmt(p,7),rho]],'Pressure taps on a stationary column with a common gauge reference.')}:{})})
  },
  test2:({b,pick})=>{
    const rho=b?pick(820,870,920):pick(780,900,850), d=b?.8:.5, p=pressure(rho,g,d)/1000
    return calc(
      b?'A tall sight glass holds an unknown liquid. Infer density from the pressure measurements.':
        `An unknown liquid raises the pressure by ${fmt(p,7)} kPa over 500 mm of downward travel. Estimate its density.`,
      'kg/m³',rho,[
        [rho*g,'The pressure gradient gives weight per volume. Divide by gravity for mass per volume.','weight'],
        [rho/1000,'Keep the pressure increment in pascals and distance in meters.','scale']],
      'The pressure change per unit depth is the weight of one unit volume.',
      'Divide Δp/Δh by 9.81 m/s².',
      `The pressure increases by ${fmt(1000*p,7)} Pa over ${d} m. Density is ${fmt(1000*p,7)}/(${d} × 9.81) = ${rho} kg/m³.`,
      {min:0,label:'Density',...(b?{figure:plot('Depth (m)','Gauge pressure (kPa)',[[0,10],[d,Number(fmt(10+p,7))]],'Uniform liquid beneath a gas cap.')}:{})})
  },
  mixed:({pick})=>{
    const h=pick(60,85,120)
    return calc(
      `A U-tube water manometer connects a chamber to room air. The liquid surface in the chamber arm is ${h} mm higher than in the open arm. Find chamber gauge pressure with its sign.`,
      'Pa',-pressure(1000,g,h/1000),[
        [g*h,'The chamber side stands higher, so the room air pushes harder on its own surface.','sign'],
        [-g*h/2,'The stated height is the full difference between surfaces. It already includes both arm motions.','reference']],
      'Begin on the open side at zero gauge pressure and move up to the chamber side.',
      'Pressure falls by ρgΔh when moving upward in the water.',
      `The chamber pressure is lower by 1000 × 9.81 × ${h/1000} Pa. Its gauge reading is ${fmt(-g*h)} Pa.`,
      {source:pressureRef,label:'Chamber gauge pressure'})
  },
  exam:({pick})=>{
    const off=pick(8,12,15,-5,-24)
    if(off<0){
      const start=off===-5?1:2
      const rows=[start,start+1,start+2].map((depth):[number,number]=>[depth,Number(fmt(off+depth*g,6))])
      return one(
        'A probe records gauge pressure below the surface in a sealed water tank. Its reference is room air. Which conclusion about the gas over the water agrees with the readings?',
        `The gas over the water is ${-off} kPa below room pressure.`,[
          [`The gas over the water is ${-off} kPa above room pressure.`,'A gauge reads zero at room pressure. Keep the sign when moving back up the water column to the surface.','reference'],
          ['Water density increases steadily with depth.','Equal increases in depth give equal pressure increments. A density increase would make the slope steeper.','slope'],
          [`The gas pressure is ${rows[2][1]} kPa above room pressure.`,'The deepest reading includes the weight of water above the probe. Account for the column before inferring the gas pressure.','boundary']],
        'The shallowest reading is already under water. Locate zero depth before reading surface pressure.',
        'Moving upward by one meter reduces pressure by ρg × 1 m. Work back from any gauge reading.',
        `The pressure increases by 9.81 kPa per meter. At the surface the gauge would read ${rows[0][1]} − ${start} × 9.81 = ${off} kPa. The gas pressure is ${-off} kPa below room pressure.`,
        {purpose:'interpretation',figure:plot('Depth below surface (m)','Gauge pressure (kPa)',rows,'Probe readings at three depths in still water.')})
    }
    return one(
      'A pressure probe descends into a tank of water. The gauge is calibrated against room air and depth starts at the water surface. What does the trace imply about the tank?',
      `The gas over the water is ${off} kPa above room pressure.`,[
        ['The tank is open to room air, with a liquid denser than water.','Changing density changes the slope. An open surface would still start at zero gauge pressure.','reference'],
        ['Water density increases steadily with depth.','Each additional meter gives the same increment. Density growth would increase the slope.','slope'],
        ['The air pressure above the tank is the pressure at the deepest reading.','The deepest reading includes the whole liquid column. Read the surface intercept.','boundary']],
      'Read the gauge where the water column above the carriage has zero height.',
      'Separate the constant term from the slope of about 9.81 kPa/m.',
      `The y-intercept is ${off} kPa gauge. The slope matches water. The vertical offset comes from the pressure already acting on the free surface.`,
      {purpose:'interpretation',figure:plot('Depth (m)','Gauge pressure (kPa)',[[0,off],[1,Number(fmt(off+g))],[2,Number(fmt(off+2*g))]],'Probe readings at three depths in still water.')})
  },
})


const steady='Steady incompressible flow with no unlisted ports or storage. Speeds are cross-sectional means. Water density is 1000 kg/m³. Bore means inside diameter.'
const passage=book(base+'14-5-fluid-dynamics',steady,{
  diagnostic:diagnosticPair(({b})=>one(
    `A hose narrows to ${b?'one third':'half'} its original cross-sectional area. The hose stays full. How does the mean speed change?`,
    `It becomes ${b?'three':'two'} times as large.`,[
      [`It falls to ${b?'one third':'half'} of the original.`,'Less cross section leaves less area available to pass the same volume each second.','inversion'],
      ['It stays the same because flow is steady.','Steady means each location holds its own reading over time. Readings at two locations can differ.','steady'],
      [`It becomes ${b?'nine':'four'} times as large.`,'The prompt gives an area ratio. Squaring would be appropriate for a ratio of circular diameters.','area-scale']],
    'Compare the volume entering and leaving a short length of full hose each second.',
    'The two products of area and mean speed must agree.',
    `The smaller passage carries the same flow through ${b?'a third':'half'} the area, so mean speed increases by a factor of ${b?3:2}.`),({b})=>one(
    `A full hose widens from 30 mm² to ${b?90:60} mm² of clear area. How does the mean speed change?`,
    b?'It falls to one third of the original.':'It falls to half of the original.',[
      [b?'It triples.':'It doubles.','The wider section carries the same volume each second. How far must the liquid advance there?','inversion'],
      ['It stays the same because flow is steady.','At one location the speed is steady. The flow passes through a different area downstream.','steady'],
      [b?'It falls to one ninth.':'It falls to one quarter.','The two readings are areas. Squaring their ratio would treat them as diameters.','area-scale']],
    'Compare the volumes that pass the narrow section and the wide section in one second.',
    'At each section the area times the mean speed gives the same volume rate.',
    `The downstream speed divided by the upstream speed is 30/${b?90:60} = ${b?'1/3':'1/2'}. A wider passage carries the same volume with less forward travel per second.`)),
  concept:twoApplications(({b})=>one(
    `A ${b?'Y-fitting':'header'} sends water through two parallel outlets with different diameters. The inlet rate is known. What further information would settle the split?`,
    'A measured flow in either outlet',
    [['The inlet pressure alone','The two outlet pressures and resistance laws would still be unknown.','boundary'],
     ['Only the ratio of outlet diameters','Geometry sets the area. Different losses can make the mean velocities different.','constraint'],
     ['A second measurement of inlet velocity at the same known area','That reproduces the inlet flow. It adds no independent branch information.','independent']],
    'Name the two unknown rates and count the independent balance equations.',
    'The inlet sets the sum. One branch reading determines the other by subtraction.',
    'Conservation supplies one equation for two unknown rates. An independent outlet measurement closes it. Predicting both from pressure instead requires branch conditions and loss laws.',
    {purpose:'model'}), ()=>one(
    'A supply line divides into two full hoses. Both outlet volume rates are equal, but B has twice the bore of A. Which relation holds for mean speed?',
    'B runs at one quarter of A’s speed.',
    [['B runs at half the speed.','The bore is a diameter. Compare the two circular areas.','area-scale'],
     ['The speeds agree.','Equal volume rates mean that equal volumes pass each second. They can pass through different areas at different speeds.','flow-speed'],
     ['B runs four times faster.','For a fixed flow, spreading it across more area lowers the mean speed.','inversion']],
    'Imagine the length of hose filled by one second of flow.',
    'For equal rates the speed ratio is the reciprocal area ratio.',
    'B has four times the flow area. Each second the same volume travels one quarter as far down B as it travels down A.',
    {purpose:'model'})),
  apply:({pick})=>{
    const q=pick(12,18,9), d=pick(10,12,8), v=q/60000/boreArea(d/1000)
    return calc(
      `Coolant fills a straight circular tube of ${d} mm bore at ${q} L/min. Find mean speed.`,
      'm/s',v,[
        [v*60,'The meter reports liters per minute. Convert minutes to seconds.','time'],
        [v/4,'This treats the bore as a radius. Use πD²/4 for the area.','radius'],
        [v/1e6,'Convert the bore from millimeters to meters before squaring.','area-scale']],
      'A second of flow fills a length of tube equal to the speed times one second.',
      'Convert L/min to m³/s by dividing by 60,000. Divide that result by πD²/4.',
      `Q = ${fmt(q/60000)} m³/s and A ≈ ${fmt(boreArea(d/1000))} m². The mean speed is ${fmt(v)} m/s.`,
      {label:'Mean speed',min:0})
  },
  debug:({pick})=>{
    const q=pick(15,12,18), leak=pick(2,1.5,3), A=pick(6,4,7), B=q-leak-A
    return calc(
      `The return meter reports ${q} L/min. A worksheet lists only the coolers, A at ${A} and B at ${B} L/min. A bypass also rejoins upstream of the meter. Find its rate.`,
      'L/min',leak,[
        [q-A,'This remainder includes B. Remove both measured cooler returns.','boundary'],
        [A+B,'That is the known return from the two coolers. The bypass explains the remaining part.','reference']],
      'Draw the outlet just after the three lines join.',
      'All three positive branch rates add to the measured return.',
      `The coolers account for ${A+B} L/min. The bypass supplies ${q} − ${A+B} = ${leak} L/min.`,
      {label:'Bypass rate',min:0,purpose:'interpretation'})
  },
  exit:({pick})=>{
    const d=pick(8,10,12), ratio=pick(2,1.5,3), share=100/(1+ratio**2)
    return calc(
      `Flow controllers feed two hoses of bore ${d} and ${d*ratio} mm. What percent of total flow should go to the smaller hose to give equal mean velocities?`,
      '%',share,[
        [50,'Equal flow through unequal areas gives unequal velocities. Compare areas first.','flow-speed'],
        [100/(1+ratio),'The bore ratio is linear. The area ratio uses its square.','area-scale'],
        [100-share,'This is the large hose’s share. The smaller hose needs less volume at equal speed.','reference']],
      'At equal speed each rate is proportional to its own area.',
      `Take the smaller area as one unit. The larger is ${ratio**2} units. Divide one by the total area in those units.`,
      `The smaller tube takes 1/(1 + ${ratio**2}) of the supply, or ${fmt(share)}%. The two controllers impose that split.`,
      {label:'Smaller hose share',min:0,max:100})
  },
  transfer:twoApplications(({pick})=>{
    const rho=pick(850,900,800), rate=pick(12,15,18), a=pick(40,50,60)
    const mass=rho*rate/60000, seconds=a/mass
    return calc(
      `A filler must deliver ${a} kg of oil at ${rho} kg/m³. Its volume meter stays at ${rate} L/min. How long should one fill take?`,
      's',seconds,[
        [seconds/60,'The result is in minutes. The fill timer counts seconds.','time'],
        [a*60/rate,'That assumes each liter weighs one kilogram. Use the density of this oil.','density'],
        [seconds/1000,'The density is per cubic meter. Convert liters before multiplying by density.','scale']],
      'Translate the flowmeter reading to kilograms delivered per second.',
      'Multiply density by the volume rate in m³/s. Divide the target mass by this mass rate.',
      `Each second supplies ${fmt(mass)} kg. Reaching ${a} kg takes ${fmt(seconds)} s, ignoring valve transients.`,
      {min:0,label:'Fill duration'})
  }, ({pick})=>{
    const strokes=pick(30,45,60), A=pick(400,500,360), travel=pick(100,80,120), fraction=pick(.1,.2,.25)
    const pumped=strokes*A*travel/1e6
    return calc(
      `A dosing pump makes ${strokes} delivery strokes per minute. Piston area is ${A} mm² and travel is ${travel} mm per stroke. A return line diverts ${100*fraction}% of the displaced liquid to the tank. Find the net rate reaching the process.`,
      'L/min',pumped*(1-fraction),[
        [pumped,'This is total swept volume per minute. Follow the return line to see what bypasses the process.','boundary'],
        [pumped*fraction,'That is the flow back to the tank. The process receives the remaining fraction.','reference'],
        [pumped*(1-fraction)*1000,'This value is in milliliters per minute. A liter contains one million cubic millimeters.','volume-scale']],
      'Picture the swept cylinder on a single delivery stroke.',
      'Multiply piston area by travel and delivery strokes per minute. Take out the fraction returned to the tank.',
      `One delivery stroke displaces ${fmt(A*travel/1000)} mL. The pump displaces ${fmt(pumped)} L/min in total, of which ${fmt(pumped*(1-fraction))} L/min reaches the process.`,
      {label:'Net delivery',min:0,assumptions:'Incompressible liquid. The chamber fills completely each cycle. Neglect leakage and storage. Use the mean over many cycles.'})
  }),
  test1:({b,pick})=>{
    const A=pick(120,200,150), v=b?1.5:2,rho=b?850:1000
    const Q=A*1e-6*v
    return vector(
      b?'Convert the flow-station readings into volumetric and mass flow rates.':
        `A water duct has ${A} mm² clear area and 2 m/s mean speed. Find volume flow in L/min and mass flow in kg/s.`,
      [['Volume rate','L/min',Q*60000,{min:0}],['Mass rate','kg/s',rho*Q,{min:0}]],[
        [[Q*1000,rho*Q],'The first value is liters per second. One minute carries sixty times that amount.','time'],
        [[Q*60000,rho*Q*60],'The mass rate must use seconds even though the volume field uses minutes.','time']],
      'Use the same volume per second as the starting point for both readings.',
      'With area in m², multiply Av by 60,000 for L/min and by density for kg/s.',
      `The duct passes ${fmt(Q)} m³/s, or ${fmt(Q*60000)} L/min. With density ${rho} kg/m³ that is ${fmt(Q*rho)} kg/s.`,
      {...(b?{figure:table(['Oil density','Area','Mean speed'],[['850 kg/m³',A+' mm²','1.5 m/s']],'Filled duct with uniform liquid density.')}:{})})
  },
  test2:({b,pick})=>{
    const D=pick(16,20,24), v=b?3:2, factor=b?2.25:4, result=D/Math.sqrt(factor)
    return calc(
      b?'Find the missing bore in this log of two circular stations on one unbranched line.':
        `Water accelerates from 2 to 8 m/s through a reducer with a ${D} mm inlet bore. Find the outlet bore.`,
      'mm',result,[
        [D/factor,'This uses the area ratio as a diameter ratio. Diameter varies with the square root of area.','area-scale'],
        [D*Math.sqrt(factor),'The faster station must have less area if the same flow passes both sections.','inversion']],
      'Speed increases as cross-sectional area decreases.',
      'For circular sections, D₂ = D₁√(v₁/v₂).',
      `Speed rises by a factor of ${factor}. Area falls by the same factor. The required bore is ${D}/√${factor} ≈ ${fmt(result)} mm.`,
      {min:0,label:'Outlet bore',...(b?{figure:table(['Station','Bore (mm)','Speed (m/s)'],[['Inlet',D,v],['Outlet','Unknown',v*factor]],'One full circular line with no branches.')}:{})})
  },
  mixed:practiceRetake(({pick})=>{
    const q=pick(4,3,5), density=pick(1.2,1.3,1.25), factor=pick(2,3,1.5)
    return calc(
      `A gas enters a steady compressor at ${q} L/s and ${density} kg/m³. At the outlet its density is ${fmt(density*factor)} kg/m³. Find outlet volume flow assuming no leak.`,
      'L/s',q/factor,[
        [q,'Mass flow stays fixed. Equal volume flow would require equal density.','density'],
        [q*factor,'Each liter leaving carries more mass. Fewer liters per second are needed.','inversion']],
      'The compressor changes how much mass fits into each liter.',
      'Balance ρ₁Q₁ = ρ₂Q₂.',
      `Outlet density is ${factor} times the inlet value, so ${q}/${factor} ≈ ${fmt(q/factor)} L/s carries the same mass as the inlet stream.`,
      {label:'Outlet volume rate',min:0,assumptions:'Steady gas flow with one inlet and one outlet. Density is uniform across each port but can change between them.'})
  },({b})=>{
    const area=b?160:95,speed=b?1.25:1.6,density=b?920:850
    const flow=area*1e-6*speed,Lmin=flow*60000,mass=flow*density
    return vector(
      `Oil crosses a slot of clear area ${area} mm² at a mean normal speed of ${speed} m/s. Its measured density is ${density} kg/m³. The filling log uses liters per minute and the inventory log uses kilograms per second. Supply the rate for each log.`,
      [['Volume rate','L/min',Lmin,{min:0}],['Mass rate','kg/s',mass,{min:0}]],[
        [[flow*1000,mass],'The mass log agrees. The volume reading describes one second of filling. Check the time interval on the first log.','time'],
        [[Lmin,mass*60],'The filling log agrees. The second value is a mass per minute. Check the time base of the inventory log.','time']],
      'Find the volume that crosses the slot in one second before choosing units for either log.',
      'Multiply square meters by meters per second. Use density on the result in m³/s and convert a separate copy to L/min.',
      `The volume rate is ${area} × 10⁻⁶ × ${speed} = ${fmt(flow)} m³/s. Multiplying by 1,000 L/m³ and 60 s/min gives ${fmt(Lmin)} L/min. Using ${density} kg/m³ with the original flow gives ${fmt(mass)} kg/s.`,
      {assumptions:'Steady, incompressible oil. The slot is full and the given speed is the area average of the velocity perpendicular to the opening.'})
  }),
  exam:({pick})=>{
    const inflow=pick(12,18,24), outflow=pick(9,21,15), area=pick(.2,.4,.5)
    const rate=(inflow-outflow)/(60*area)
    return calc(
      `A rectangular sump receives ${inflow} L/min while a pump removes ${outflow} L/min. Its horizontal area is ${area} m². Find the signed rate of water-level change in mm/s, upward positive.`,
      'mm/s',rate,[
        [inflow/(60*area),'The outlet is running too. Use only the water that accumulates.','boundary'],
        [rate*60,'That gives millimeters per minute. The level sensor reports each second.','time'],
        [-rate,rate<0?'The outlet removes water faster than it enters. With up positive, a falling level requires a negative rate.':'More water arrives than leaves. The free surface rises.','sign']],
      'Only the difference between the two volume rates goes into storage.',
      'One liter spread over one square meter adds one millimeter of depth. Divide by area and by 60.',
      `The sump ${rate<0?'loses':'gains'} ${Math.abs(inflow-outflow)} L/min across ${area} m². The signed rate is ${fmt(rate*60)} mm/min, or ${rate<0?'':'+'}${fmt(rate)} mm/s.`,
      {label:'Level change rate',assumptions:'Storage is allowed. Two constant rates, a level free surface and straight vertical sides. No other flow or evaporation.'})
  },
})


const liquid='Steady incompressible water flow. Use ρ = 1000 kg/m³, g = 9.81 m/s² and a kinetic energy correction factor of one. Compare pressure readings on the same gauge reference. Include only the stated pumps and losses.'
const mechanical=book(base+'14-6-bernoullis-equation',liquid,{
  diagnostic:twoApplications(({pick})=>one(
    `A level nozzle raises water speed from 1 to ${pick(2,3,4)} m/s. With negligible loss and no shaft work, how does the static pressure change?`,
    'It falls.',
    [['It rises because more momentum passes the outlet.','The fluid needs a forward pressure force to accelerate. Compare the pressure head consumed by the speed increase.','pressure-speed'],
     ['It stays the same because the elevation is constant.','Holding elevation fixed leaves a trade between pressure and speed.','elevation'],
     ['It falls to zero in every nozzle.','Energy balance fixes a pressure difference. The downstream boundary fixes the actual pressure level.','reference']],
    'The flow gains kinetic energy along a horizontal path.',
    'With fixed elevation and no loss, p + ρv²/2 stays constant along a streamline.',
    'Part of the upstream pressure head becomes velocity head. Static pressure therefore falls as speed increases.'), ()=>one(
    'Water descends a vertical pipe of constant bore. No pump, turbine or losses intervene. How does the pressure at the bottom compare with the pressure at the top?',
    'It is higher at the bottom.',
    [['It is lower at the bottom.','A lossless section can recover pressure as water descends. A pressure drop along the flow is not automatic.','direction'],
     ['It is unchanged because the speed is fixed.','The kinetic term cancels, but the elevation term changes. Check the remaining two heads.','elevation'],
     ['The outlet speed must be known first.','The two speeds are equal by continuity. Their head difference vanishes at any steady rate.','speed']],
    'Trace where the gravitational energy goes during the descent.',
    'Continuity fixes the same speed at each end. The pressure and elevation heads must sum to the same value.',
    'The lower elevation leaves more head in the pressure term. The pressure rise is ρg times the vertical drop.')),
  concept:twoApplications(({b})=>many(
    `Two taps straddle a partly closed valve in a level, constant-bore water line. There is no pump between them and ${b?'the rate is held steady':'the same steady rate passes both taps'}. Which statements fit the readings?`,
    ['Mean speeds at the taps agree.','Total mechanical head is lower downstream.','Downstream static pressure is lower.'],
    [['The valve consumes some of the mass flow.','Steady water flow has no sink at a closed pipe wall. The loss removes mechanical energy from the flow.','mass'],
     ['The pressure loss must reappear as a permanent increase in mean speed.','The two taps have the same area and rate. Internal dissipation can lower mechanical energy without raising downstream speed.','loss']],
    'Check the mass balance before the mechanical energy balance.',
    'At equal elevation and mean speed, a positive head loss comes entirely from the pressure difference.',
    'Continuity fixes equal mean speeds at the taps. The valve dissipates mechanical energy, so pressure head and total head fall together.',
    {source:pipeRef}), ()=>many(
    'A smooth level diffuser gradually widens. Steady water slows through it. In the lossless model with no shaft work, what changes between inlet and outlet?',
    ['Static pressure rises.','Kinetic head decreases.'],
    [['Total mechanical head increases.','There is no mechanical input to raise total head. The diffuser trades one head term for another.','conservation'],
     ['Outlet volume flow falls.','Every unit of water entering must leave in steady flow. The wider area accommodates it at lower speed.','continuity']],
    'Separate the speed, pressure and elevation terms.',
    'The elevation is fixed and the speed head drops. Total head is conserved in this model.',
    'The growing area lowers the mean speed. The lost kinetic head appears as a rise in pressure head. Real losses would reduce that recovery.')),
  apply:({pick})=>{
    const upstream=pick(180,200,140), v=pick(2,3,1), u=pick(6,5,4), dz=pick(3,4,2)
    const p=upstream+(v*v-u*u)/2-g*dz
    return calc(
      `At the inlet water travels at ${v} m/s with ${upstream} kPa gauge pressure. The outlet is ${dz} m higher and speed there is ${u} m/s. Ignore loss. Find outlet gauge pressure.`,
      'kPa',p,[
        [upstream-g*dz,'This covers the climb. The faster outlet also needs additional kinetic energy.','velocity-head'],
        [upstream+(v*v-u*u)/2,'The outlet is higher. Include the potential energy gained.','elevation'],
        [upstream+(v*v-u*u)/2+g*dz,'Climbing consumes pressure head just as speeding up does.','sign'],
        [upstream+(u*u-v*v)/2-g*dz,'The outlet has more kinetic energy per unit mass. With no pump, both the climb and the speed increase reduce the pressure available at the outlet.','pressure-speed']],
      'The water both climbs and speeds up. Both changes draw on pressure energy.',
      'Use p₂ = p₁ + ρ(v₁² − v₂²)/2 − ρgΔz.',
      `The speed increase costs ${(u*u-v*v)/2} kPa and the climb costs ${fmt(g*dz)} kPa. Subtract both from ${upstream} kPa for ${fmt(p)} kPa gauge.`,
      {label:'Outlet pressure'})
  },
  debug:({pick})=>{
    const f=pick(.025,.02,.03), L=pick(10,12,8), d=pick(25,30,40), v=pick(2,3,1.5)
    const h=darcyLoss(f,L,d/1000,v,g)
    return calc(
      `A friction worksheet uses f(L/D)v²/(2g) with L = ${L} m and D entered as ${d} for a ${d} mm pipe. Correct the head loss at ${v} m/s. The Darcy friction factor is ${f}.`,
      'm',h,[
        [h/1000,'The length ratio is dimensionless only when both pipe dimensions use the same units.','scale'],
        [4*h,'The supplied factor is already the Darcy factor. The factor of four converts a Fanning value.','factor'],
        [2*h,'Velocity head is kinetic energy per weight, including the factor of one half.','work']],
      'Imagine tiling the pipe length with segments one bore long.',
      `The pipe is ${fmt(L*1000/d)} bores long. Multiply this count by f and by velocity head.`,
      `L/D = ${L}/${d/1000} = ${fmt(L*1000/d)}. The loss is ${f} × ${fmt(L*1000/d)} × ${fmt(v*v/(2*g))} ≈ ${fmt(h)} m.`,
      {label:'Friction head',min:0,source:pipeRef,purpose:'interpretation'})
  },
  exit:({pick})=>{
    const dz=pick(2,1,3), dp=pick(49.05,29.43,68.67), loss=head(dp*1e3,1000,g)-dz
    return calc(
      `Water rises ${dz} m through a constant-bore pipe. A pressure drop of ${dp} kPa occurs between the taps. With no pump, find the dissipated head.`,
      'm',loss,[
        [dp/g,'The whole pressure drop includes water lifted to a higher elevation. Only the remainder is dissipated.','elevation'],
        [dp/g+dz,'The rise uses part of the measured pressure head. Deduct that part before assigning a loss.','sign']],
      'The mean velocities match because the pipe area is unchanged.',
      'Pressure head drop equals elevation gain plus the positive loss.',
      `The pressure falls by ${fmt(dp/g)} m of water head. Subtract the ${dz} m rise to recover ${fmt(loss)} m lost to dissipation.`,
      {label:'Head lost',min:0,source:pipeRef})
  },
  transfer:twoApplications(({pick})=>{
    const dp=pick(1.8,3.2,7.2), air=pick(1.2,1.25,1.2)
    const v=Math.sqrt(2*dp/air)
    return calc(
      `In a wind tunnel a forward-facing tube stops the local stream. It reads ${dp} Pa above a nearby static tap at the same height. Estimate air speed at density ${air} kg/m³.`,
      'm/s',v,[
        [dp/air,'The pressure difference scales with speed squared. Restore the factor of two and take the square root.','velocity-head'],
        [v/Math.sqrt(2),'Kinetic energy per volume includes one half. Solve Δp = ρv²/2.','factor'],
        [v*Math.sqrt(1000),'The differential reading is already in pascals. No kilo prefix appears here.','prefix']],
      'Compare moving air with the air brought to rest at the tube opening.',
      'With negligible height change and loss, the extra pressure equals ρv²/2.',
      `The stopped air has converted its local kinetic energy to pressure. The incoming speed is √(2 × ${dp}/${air}) ≈ ${fmt(v)} m/s.`,
      {label:'Air speed',min:0,assumptions:'Steady low-speed air with effectively constant density. The taps sample the same undisturbed stream and the forward tube brings it to rest without loss.'})
  }, ({pick})=>{
    const fast=pick(4,6,5), slow=pick(2,3,1), loss=pick(2,3,1.5)
    const drop=pressure(1000,g,loss)/1e3+(fast**2-slow**2)/2
    return calc(
      `A level water line passes through a reducer. The speed rises from ${slow} to ${fast} m/s and static pressure drops ${fmt(drop)} kPa. How much mechanical head is dissipated between the taps?`,
      'm',loss,[
        [drop/g,'Part of the pressure drop increases kinetic energy. Take out that increase before assigning the rest to loss.','velocity-head'],
        [(drop+(fast**2-slow**2)/2)/g,'The outlet has more kinetic head than the inlet. Subtract the increase from the available pressure head.','sign'],
        [(fast**2-slow**2)/(2*g),'This is the increase in kinetic head. Compare it with the total pressure head spent.','loss']],
      'Imagine a frictionless reducer first. Some pressure drop is needed even in that limit.',
      'Use pressure drop divided by ρg, then subtract the change in speed squared divided by 2g.',
      `The pressure drop supplies ${fmt(drop/g)} m of head. Faster flow takes ${fmt((fast**2-slow**2)/(2*g))} m. The remaining ${loss} m is dissipated. Both taps are level.`,
      {label:'Dissipated head',min:0})
  }),
  test1:({b,pick})=>{
    const rise=pick(5,7,9), loss=b?3:2
    return calc(
      b?'A pump moves water between the two open tanks in this record. Find the head it must add.':
        `A pump moves water between large open tanks. The receiving surface is ${rise} m higher. Friction and fittings consume 2 m of head. What head must the pump supply?`,
      'm',rise+loss,[
        [rise,'That is the elevation change. A working pump must also overcome the losses at this flow.','loss'],
        [rise-loss,'Dissipation increases the required input. It cannot help lift the water.','sign']],
      'Compare the two free surfaces, where speed is negligible and pressure is atmospheric.',
      'The pump covers both the surface elevation difference and all stated losses.',
      `The lift takes ${rise} m of head and the losses take ${loss} m. Total pump head is ${rise+loss} m.`,
      {label:'Pump head',min:0,source:pipeRef,assumptions:liquid+' Both tanks are large enough to neglect free-surface speeds.',...(b?{figure:table(['Supply surface','Receiving surface','Pipe loss','Fittings'],[['2 m',2+rise+' m','2 m','1 m']],'Surface elevations share a datum. Losses are in meters of water.')}:{})})
  },
  test2:({b,pick})=>{
    const q=pick(120,180,240), H=b?18:12, eta=b?.75:.6, power=pressure(1000,g,H)*q/60000/eta
    return calc(
      b?'Find the required electrical power at the pump operating point in the log.':
        `A pump adds 12 m of water head at ${q} L/min. Overall efficiency from electrical input to liquid power is 60%. What input power does it draw?`,
      'W',power,[
        [power*eta,'That power reaches the water. The electrical input must also supply the pump losses.','efficiency'],
        [power*eta*eta,'Work backward through efficiency to infer input from output. Divide hydraulic power by efficiency.','inversion'],
        [b?power*1000:power*60,b?'The meter reports liters per second. One cubic meter holds a thousand liters.':'Flow is per minute. Express it in cubic meters per second to obtain watts.',b?'volume':'time']],
      'Head gives mechanical energy added per unit weight of water.',
      'Multiply ρgQH for hydraulic power and divide by the overall efficiency.',
      `The flow is ${q/60000} m³/s. Water receives ${fmt(power*eta)} W. Electrical input is ${fmt(power*eta)}/${eta} ≈ ${fmt(power)} W.`,
      {label:'Input power',min:0,source:'https://engineering.purdue.edu/~wassgren/teaching/ME30800/NotesAndReading/Pumps_OperatingPoint_Reading.pdf#page=22',...(b?{figure:table(['Flow (L/s)','Head (m)','Overall efficiency'],[[q/60,H,'75%']],'Electrical input to hydraulic output at steady flow.')}:{})})
  },
  mixed:({pick})=>{
    const height=pick(2.5,3,4), h=pick(.5,.75,.8), v=Math.sqrt(2*g*(height-h))
    return calc(
      `A jet issues into room air from a large open tank. The water surface is ${height} m above the outlet. The measured loss at this flow is ${h} m. Estimate jet speed.`,
      'm/s',v,[
        [Math.sqrt(2*g*height),'The full elevation change would become velocity head in a lossless stream. Deduct the measured loss first.','loss'],
        [height-h,'This remaining head is a length. Convert it from v²/(2g) to speed.','velocity-head']],
      'The free surface and the jet have the same pressure. Neglect the speed at the large surface.',
      'The available elevation head goes into outlet velocity head and the stated loss.',
      `The jet receives ${fmt(height-h)} m of velocity head. Taking √(2 × 9.81 × ${fmt(height-h)}) gives ${fmt(v)} m/s.`,
      {min:0,label:'Jet speed',assumptions:liquid+' The tank surface falls slowly enough to treat the flow as steady with negligible speed at the surface.'})
  },
  exam:examRetake(({b})=>one(
    `Across a running ${b?'booster pump':'circulation pump'} the downstream tap reads higher pressure. Both taps have equal bore and elevation. Which balance can determine the head transferred by the shaft to the water when internal losses are known?`,
    'Mechanical energy with separate shaft input and internal loss terms',
    [['Lossless Bernoulli with no shaft term','At equal velocity and elevation that equation predicts equal pressure. The pump adds mechanical energy.','work'],
     ['Mass continuity alone','The same rate passes both taps. Mass conservation supplies no amount of shaft work.','balance'],
     ['Pressure difference alone, ignoring internal loss','The pressure rise records useful head. Shaft input must also cover the dissipated head inside the pump.','loss']],
    'The shaft intersects the control volume between the two taps.',
    'The added shaft head equals the pressure rise in head units plus the stated internal loss.',
    'The shaft supplies mechanical energy. Some is dissipated inside the pump. Equal speed and elevation leave a pressure rise equal to shaft head minus loss.',
    {source:pipeRef,purpose:'model'}), ()=>one(
    'Two taps bracket an energy-recovery turbine in a descending water line. The diameters differ. Measurements give steady flow, both pressures and the energy lost inside the section. Which model recovers the head extracted by the rotor?',
    'Compare total heads and deduct the measured loss.',
    [['Use the full upstream-to-downstream pressure drop.','Pressure alone omits elevation and speed changes. Some mechanical energy also dissipates inside the section.','pressure'],
     ['Add the loss to the total head decrease.','Both turbine output and dissipation draw from the available decrease. Count each part once.','sign'],
     ['Find the flow change from continuity and divide it by weight flow.','The same steady flow passes both taps. A turbine can extract energy without removing water.','mass-energy']],
    'Identify the mechanical energy per unit weight arriving and leaving at the two taps.',
    'The decrease in pressure, elevation and kinetic heads combined supplies both shaft output and dissipation.',
    'Use H = p/(ρg) + z + v²/(2g) at each tap. The available decrease H₁ − H₂ equals rotor head plus loss, so the rotor receives H₁ − H₂ − hL.',
    {purpose:'model'})),
})


const curveRule='Steady forward flow. Each stated curve uses head H in meters and Q in L/min. Coefficients apply only to this exercise. Ignore cavitation, pump speed drift and pressure-dependent valve motion.'
const network=book(pumpRef,curveRule,{
  diagnostic:twoApplications(({b})=>one(
    `A pump and a ${b?'cooling loop':'filter circuit'} have head curves drawn against the same flow axis. Which condition identifies steady operation?`,
    'The pump supplies exactly the head the circuit needs at one common flow.',
    [['The pump operates at its greatest head.','The maximum head can occur at zero flow. The load still determines the actual operating point.','shutoff'],
     ['The circuit operates at its smallest resistance regardless of pump speed.','The actual pump must generate the head required at that flow. Resistance alone does not set a rate.','boundary'],
     ['The pump curve has the same slope as the circuit curve.','Compare vertical coordinates at one rate. A falling curve and a rising curve can intersect with opposite slopes.','slope']],
    'At steady flow the pump cannot keep supplying a surplus of mechanical head.',
    'Read the height of both curves at the same horizontal position.',
    'The operating point is their intersection. Pump head and required head agree there, and both curves describe the same flow.'), ()=>one(
    'A test pump supplies 9 m of head at a chosen flow. The pipe circuit requires 12 m at that same flow. Which statement follows about this proposed steady operating point?',
    'The available head falls short by 3 m.',
    [['There are 3 m of head to spare.','Compare pump supply minus circuit demand. Here the demand is larger.','sign'],
     ['The common flow makes the point feasible.','The two curves also need matching head at that flow.','intersection'],
     ['The pump supplies 21 m after adding both readings.','The circuit reading measures the head this flow needs. Subtract it from the head supplied.','balance']],
    'Compare the two curve heights at the stated horizontal coordinate.',
    'An operating point requires zero residual when demand is subtracted from supply.',
    'The pump supplies 9 − 12 = −3 m relative to demand. This flow cannot persist as a steady operating point in this circuit.')),
  concept:twoApplications(({b})=>many(
    `Two unequal ${b?'radiators':'cooling plates'} connect in parallel between the same two header nodes. Which relations must hold at steady flow?`,
    ['The branch flow rates add to the common supply.','The head difference between branch endpoints is the same for both.'],
    [['Both branches carry the same flow.','The branches can need different flow rates to lose the same head.','parallel'],
     ['The supply head loss equals the sum of both parallel branch losses.','A fluid parcel follows one branch at a time. Adding branch head losses would describe successive elements in series.','series'],
     ['Doubling one branch diameter fixes its share without a loss relation.','Fittings, length and losses can differ even at the same bore.','boundary']],
    'Draw a control surface around the inlet junction. Then compare the start and end nodes of each branch.',
    'Conserve volume at the split and compare the head of the shared nodes.',
    'Flow divides and then recombines. Both paths start at one head and end at the same lower head. Each branch’s resistance determines the rate compatible with that drop.',
    {source:pipeRef}), ()=>many(
    'An oil cooler and a filter sit in series on an unbranched supply line. Both dissipate mechanical energy. Which relations hold at steady incompressible flow?',
    ['The same volume rate passes both devices.','Their head losses add along the flow path.'],
    [['They each lose the same amount of head.','Their resistance laws can differ at the same volume rate.','series-parallel'],
     ['Each device carries half the inlet flow.','There is no junction where the stream can divide.','continuity']],
    'Follow a small parcel through the two devices.',
    'The outlet of the first becomes the inlet of the second. Add the decreases in mechanical head.',
    'The whole stream crosses each device. The losses accumulate in sequence. Equal flow can coexist with very different head drops.',
    {source:pipeRef})),
  apply:practiceRetake(({pick})=>{
    const H=pick(12,17,18), rise=pick(2,3,5), k=pick(.06,.11,.04), a=pick(.04,.04,.06)
    const {flow,head:Hout}=pumpIntersection(H,a,rise,k)
    return vector(
      `A pump supplies H = ${H} − ${a}Q². The circuit requires H = ${rise} + ${k}Q². Determine operating flow and head.`,
      [['Flow','L/min',flow,{min:0}],['Head','m',Hout,{min:0}]],[
        [[Math.sqrt(H/(a+k)),k*H/(a+k)],'The system already needs head at zero flow. Keep the static lift when finding the intersection.','elevation'],
        [[Math.sqrt((H-rise)/k),H],'The pump head falls with flow. Do not hold it at its zero-flow rating.','shutoff'],
        [[flow,H],'The flow is right. Put it back into either curve for the operating head.','reference']],
      'Both curves describe one common hydraulic state.',
      `Set the curves equal and collect their Q² terms. Use Q² = (${H} − ${rise})/(${a} + ${k}).`,
      `The positive root gives ${fmt(flow)} L/min. Substituting in either curve gives ${fmt(Hout)} m. Each curve uses the same flow units.`)
  },({b})=>{
    const lift=b?2.3:1,min=b?8:6,max=b?7.1:3.4
    const H=b?20:12,a=b?.05:.03,k=b?.07:.05
    const lower=100*Math.sqrt((lift+(a+k)*min**2)/H)
    const upper=100*Math.sqrt((lift+(a+k)*(max-lift)/k)/H)
    const first=Math.ceil(lower),last=Math.floor(upper)
    const setting=pumpIntersection(H*(first/100)**2,a,lift,k)
    return design(
      `A wash station needs at least ${min} L/min through its spray bar. Limit pump head to ${max} m. At speed fraction n the pump delivers H = ${H}n² − ${a}Q². The installed line needs H = ${lift} + ${k}Q². Set the drive to a whole percent that meets both requirements.`,
      'pump',[lift,min,max,H,a,k],[slider('Drive speed','%',50,100,1,50)],[first],[
        [[50],'The pressure rise at this speed is modest. Check the rate actually reaching the spray bar.','constraint'],
        [[100],'The wash rate is sufficient at full speed. Check how much pump head the installed line needs there.','constraint']],
      'Run the pump at each end of the speed range. Which requirement fails at each end?',
      'Find Q² at the intersection of the curves. The minimum flow sets a lower speed. Use the line curve to translate the head ceiling into an upper flow.',
      `Equating heads gives Q² = (${H}n² − ${lift}) / ${fmt(a+k)}. The flow requirement sets a lower speed of ${fmt(lower)}%. The head limit gives Q² ≤ ${fmt((max-lift)/k)}, or speed ≤ ${fmt(upper)}%. Whole settings from ${first} through ${last}% work. At ${first}% the spray bar receives ${fmt(setting.flow)} L/min at ${fmt(setting.head)} m of head.`,
      {purpose:'calculation'})
  }),
  debug:({pick})=>{
    const k=pick(.04,.09,.16), H=pick(4,6,10), q=Math.sqrt(H/k)
    return calc(
      `Two parallel hoses share ${H} m of head. Their losses are ${k}Q₁² and ${fmt(4*k)}Q₂². A sheet assigns equal rates. Correct the flow through the higher-resistance hose.`,
      'L/min',q/2,[
        [q,'This rate gives the required head in the less restrictive hose. Check which coefficient multiplies Q².','reference'],
        [q/4,'A fourfold increase in the quadratic coefficient requires only a twofold reduction in rate at fixed head.','inversion'],
        [q*.75,'Half the combined flow would fit identical branches. These loss curves differ.','parallel']],
      'Use the common head drop directly in the more restrictive branch law.',
      `Solve ${H} = ${fmt(4*k)}Q₂² for its positive root.`,
      `The restrictive branch carries ${fmt(q/2)} L/min. The other carries ${fmt(q)} L/min at the same head, so equal division would miss both readings.`,
      {label:'Restrictive branch flow',min:0,purpose:'interpretation',source:pipeRef})
  },
  exit:({pick})=>{
    const a=pick(.04,.02,.06), q=pick(8,10,12), H=pick(14,12,20), req=H-a*q*q
    return calc(
      `At ${q} L/min a pump follows H = ${H} − ${a}Q². The loop has no static lift and two restrictions in series. The first loses 3 m at this flow. What head does the second lose?`,
      'm',req-3,[
        [req,'This is the head available to both restrictions together. Subtract the first loss.','series'],
        [H-3,'The zero-flow head falls before the pump reaches the stated rate.','shutoff'],
        [req/2,'The two losses would be equal only for matching resistance at this flow. One loss is already specified.','parallel']],
      'Trace a water parcel around the loop through both restrictions.',
      'At the measured flow the pump head equals the sum of the two losses.',
      `The pump adds ${fmt(req)} m. The first restriction uses 3 m, leaving ${fmt(req-3)} m for the second.`,
      {min:0,label:'Second loss',source:pipeRef})
  },
  transfer:twoApplications(({pick})=>{
    const old=pick(12,15,18), added=pick(2,3,4), rate=pick(12,15,10)
    const a=pick(.02,.025,.035), b=pick(.03,.02,.05)
    const original=shutoffAt(old,rate,a), replacement=shutoffAt(old+added,rate,b)
    const rise=replacement-original
    return calc(
      `A fume hood must still draw ${rate} L/s after a filter and fan replacement. At that flow the new filter needs ${added} m more air head. Each fan follows H = S − aQ². By how much must the replacement fan’s shutoff head S exceed the old one?`,
      'm',rise,[
        [added,'That is the extra head at the target flow. The curves have different coefficients, so their separation changes with flow.','curve-gap'],
        [old+added,'That is the new operating head. Work back to zero flow on each fan curve.','duty-head'],
        [replacement,'That is the replacement shutoff head. Compare it with the original intercept.','intercept-change'],
        [added+(a-b)*rate**2,'Check which curve drops farther from shutoff to the operating point. A larger a requires adding back a larger drop.','fall-order']],
      'Mark the two operating heads at the same flow. Which fan loses more head between shutoff and that flow?',
      'For each fan, S = H + aQ². Use the appropriate coefficient before subtracting the original intercept.',
      `At ${rate} L/s the head rises from ${old} to ${old+added} m. The old intercept is ${old} + ${a} × ${rate}² = ${fmt(original)} m. The new one is ${old+added} + ${b} × ${rate}² = ${fmt(replacement)} m. Their difference is ${fmt(rise)} m. The ${b>a?'steeper':'flatter'} replacement curve makes this ${b>a?'more':'less'} than the filter penalty alone.`,
      {revision:2,min:0,label:'Rise in S',seconds:120,
        assumptions:'Steady, low-speed air at constant density. H and S are meters of air head and Q is in L/s. The rest of the flow path is unchanged.',
        figure:table(['Fan','a in m/(L/s)²','Head at target flow'],[['Original',a,old+' m'],['Replacement',b,'To be determined']],'Fan curves and original operating point.')})
  }, ({pick})=>{
    const S=pick(10,18,16), lift=pick(2,3,4), a=pick(.04,.05,.03), branch=pick(.16,.2,.12)
    const all=pumpIntersection(S,a,lift,branch/4).flow
    return calc(
      `A pump with H = ${S} − ${a}Q² feeds two identical radiator branches in parallel. The common static lift is ${lift} m. Each branch loses ${branch}q² m at its own flow q. Find the total pump flow Q.`,
      'L/min',all,[
        [all/2,'This is the rate through one radiator. Both return streams meet at the pump.','branch'],
        [Math.sqrt((S-lift)/(a+branch)),'Each branch sees only half the total flow. Substitute that half before squaring the branch rate.','parallel'],
        [Math.sqrt((S-lift)/(a+2*branch)),'Adding both head losses would describe successive restrictions. The radiators connect across the same pair of headers.','series-parallel']],
      'With identical parallel paths, the branch flows match. Both also have the same head difference.',
      `Use q = Q/2 in one branch law. Equate the pump head to ${lift} + ${branch}(Q/2)².`,
      `The effective quadratic coefficient is ${fmt(branch/4)} for the two radiators together. The crossing gives ${fmt(all)} L/min at the pump and ${fmt(all/2)} L/min per branch. Each branch has the same head drop.`,
      {label:'Pump flow',min:0,assumptions:curveRule+' Identical open branches, negligible header losses and one common static lift. Lowercase q also uses L/min.'})
  }),
  test1:({b,pick})=>{
    const q=pick(8,10,12), H=b?10:8, off=b?3:2
    return calc(
      b?'Use the marked pump operating point to infer the circuit’s quadratic coefficient K in H = z + KQ². The static lift z is 3 m. Enter the value for H in m and Q in L/min.':
        `A circuit operates at ${q} L/min against 8 m of head with 2 m static lift. Find K in H = 2 + KQ² for H in m and Q in L/min.`,
      'm/(L/min)²',(H-off)/q**2,[
        [H/q**2,'Remove the static lift before assigning the rest to losses.','elevation'],
        [(H-off)/q,'The coefficient multiplies flow squared. Divide the loss by Q².','shape']],
      'Separate head at rest from head spent moving fluid.',
      'Use K = (H − z)/Q² at the measured operating point.',
      `${H-off} m is flow-dependent loss. Dividing by ${q}² gives ${fmt((H-off)/q**2)} m/(L/min)².`,
      {label:'Loss coefficient',min:0,...(b?{figure:table(['Operating flow','Pump head'],[[q+' L/min',H+' m']],'Observed pump operating point above a 3 m static lift.')}:{})})
  },
  test2:({b,pick})=>{
    const lift=b?pick(3,3.5):pick(2,1.5), Q=b?pick(9,10):pick(8,7), max=b?pick(9,10.5):pick(7,5.2), choice=b?pick(87,95):pick(77,67)
    const {flow,head:h}=pumpIntersection(16*(choice/100)**2,.04,lift,.06)
    return design(
      b?'Select a whole-percent pump speed that satisfies both discharge requirements in the test record.':
        `Choose a whole-percent speed. Keep flow at or above ${Q} L/min and pump head at or below ${max} m. The curves are H = 16n² − 0.04Q² and H = ${lift} + 0.06Q², with n the speed fraction.`,
      'pump',[lift,Q,max],[slider('Pump speed','%',50,100,1,55)],[choice],[
        [[55],'The low speed clears the head ceiling but leaves too little flow.','constraint'],
        [[100],'Full speed delivers the flow but exceeds the allowed head.','constraint']],
      'The crossing moves to larger flow and larger required head as speed rises.',
      `Check the head from H = ${lift} + 0.06Q² at the minimum flow of ${Q} L/min. Then increase speed only while H stays at or below ${max} m.`,
      `At ${choice}% the operating point is about ${fmt(flow)} L/min and ${fmt(h)} m. All whole settings from ${Math.ceil(25*Math.sqrt(lift+.1*Q**2))} through ${Math.floor(25*Math.sqrt(lift+.1*(max-lift)/.06))}% meet both requirements.`,
      {...(b?{figure:table(['Quantity','Requirement or curve'],[['Flow','≥ '+Q+' L/min'],['Head','≤ '+max+' m'],['Pump','16n² − 0.04Q²'],['System',lift+' + 0.06Q²'],['n','Speed as a fraction']],'Pump curve and circuit head demand in meters.')}:{})})
  },
  mixed:twoApplications(({pick})=>{
    const lift=pick(12,14,10), H=pick(10,11,8)
    return one(
      `A pump’s highest forward-flow head is ${H} m. The receiving reservoir stands ${lift} m above the source. Both are open and a check valve prevents reverse flow. Which outcome follows?`,
      'No steady forward delivery is possible.',[
        ['A small positive rate settles where friction supplies the missing head.','Positive friction loss adds to the required head. It cannot supply the missing lift.','loss'],
        ['Delivery starts once the valve is fully open, even with no change to the pump.','Removing the valve loss cannot eliminate a fixed elevation requirement.','elevation'],
        ['The actual rate must be negative.','Reverse flow is excluded by the check valve. A negative mathematical root would also need a reverse-flow pump model.','boundary']],
      'Compare what the system needs at zero flow with the pump’s highest available head.',
      `The static lift exceeds available head by ${lift-H} m before any friction loss appears.`,
      `The pump cannot supply the ${lift} m lift even at its ${H} m maximum. Opening a valve reduces loss but cannot make up that elevation difference.`,
      {purpose:'model'})
  }, ()=>one(
    'A filter slowly clogs in a loop with a fixed-speed pump. The pump head decreases with increasing flow. At each positive rate the system now requires more head. What happens at the new positive-flow intersection?',
    'Flow falls and pump head rises.',
    [['Flow and pump head both rise.','The stated pump supplies less head at higher flow. Check the slope of its curve.','pump-curve'],
     ['Flow and pump head both fall.','Lower flow moves the operating point up the falling pump curve.','pump-curve'],
     ['Flow stays fixed and only pressure changes.','The pump supplies one head at the old flow. Extra resistance prevents a balance at that rate.','intersection']],
    'At the former flow, compare the available head with the new required head.',
    'To close the shortage, move toward lower rates on the decreasing pump curve and increasing system curve.',
    'At the old rate the clogged system demands too much head. The intersection moves toward lower flow, where the pump can supply higher head.',
    {purpose:'model',assumptions:'Continuous falling pump curve and strictly increasing system curves. Both intersections are unique and at positive rates. The pump speed is fixed.'})),
  exam:examRetake(({b})=>one(
    `An ideal pressure regulator holds a fixed head difference across two ${b?'heat exchangers':'cooling branches'} in parallel. A bypass opens between the same nodes. The regulator remains within capacity. What changes?`,
    'Total supply rises while the original branch rates stay fixed.',
    [['Both original branches lose flow to the bypass.','That can happen with a falling pump curve. This regulator holds the original head difference.','boundary'],
     ['Total flow stays fixed and divides into three smaller shares.','A pressure-regulated source adjusts its delivered rate. The boundary condition fixes head.','constraint'],
     ['The original branches both gain flow because the equivalent resistance falls.','The head on each original branch is unchanged, and neither branch loss law changed.','parallel']],
    'Focus on the two endpoints of one unchanged cooling branch.',
    'At fixed head and resistance, each original flow is fixed. Add the new bypass rate at the junction.',
    'The regulator supplies the new bypass flow in addition to the unchanged cooler flows. A pump whose head falls with total flow would give a different result.',
    {source:pipeRef,assumptions:'Fixed positive head across all three branches. Each branch has a fixed monotonic loss law. The regulator can supply the required total flow.'}), ()=>one(
    'An ideal flow controller holds the total supply to two identical cooling branches constant. A third identical branch opens between the same headers. Each branch has head loss proportional to flow squared. What happens to the header head difference?',
    'It drops to four ninths of its original value.',
    [['It stays fixed because the supply rate stays fixed.','The fixed rate applies to the whole bank. Each branch now carries a smaller share of that rate.','boundary'],
     ['It falls to two thirds of its original value.','This is the ratio of the new branch flow to the old branch flow. Use the quadratic head law.','exponent'],
     ['It rises to nine fourths of its original value.','Each branch now carries less flow. A positive quadratic loss law requires less head at lower flow.','inversion']],
    'Symmetry divides the total flow into equal branch shares.',
    'Compare Q/3 after opening with Q/2 before. Square that ratio to compare the head losses.',
    'One branch carries two thirds of its former rate. Its head loss drops to (2/3)² = 4/9 of the old value. All branches share this same header head difference.')),
})

export default withChecks({'10-01':reservoir,'10-02':passage,'10-03':mechanical,'10-04':network} satisfies Chapter,checks,variations,reviews,followups)
