
import { axial, shaft } from '../rigs/physics'
import { book, calc, design, fmt, many, match, one, order, plot, slider, table, vector } from './author'
import type { Chapter } from './author'

const base='https://openstax.org/books/university-physics-volume-1/pages/'
const tension='Uniform specimen under centered axial loading. Tension and extension are positive. Unless stated, use engineering stress and strain based on the original cross section and gauge length.'
const stress=book(base+'12-3-stress-strain-and-elastic-modulus',tension,{
  diagnostic:({b})=>one(
    `Two straight tie strips share the same tensile force. Strip B has ${b?'three':'two'} times the original cross-sectional area of A. Which carries greater average stress?`,
    `A, by a factor of ${b?3:2}`,
    [[`B, by a factor of ${b?3:2}`,'A wider load path spreads the same force across more material.','inversion'],
     ['Both have equal stress.','Equal force can give different force per square millimeter. Inspect the two cut faces.','force-stress'],
     ['The longer strip always has greater stress.','A longer gauge accumulates more extension. Length alone does not enter force divided by area.','length']],
    'Imagine dividing each face into one-square-millimeter patches.',
    'Average axial stress is F/A. Compare areas in the denominator.',
    `Strip A has ${b?'one third':'half'} the area and the same force, so its stress is ${b?'three':'two'} times as high.`),
  concept:({b})=>one(
    `Two gauge marks on a uniformly stretched wire move apart by ${b?'0.20':'0.15'} mm. A second pair spans twice the original length. Which reading should match between pairs?`,
    'Engineering strain',
    [['Absolute extension','Twice as much wire at the same local stretch adds twice the total extension.','length'],
     ['Final length','The second pair began twice as far apart. Its final spacing also remains twice as large.','reference'],
     ['Distance from either mark to the test frame','Motion of the whole frame would change those distances without stretching the wire.','origin']],
    'Divide each extension by its own initial gauge length.',
    'Both the numerator and denominator double for the longer gauge.',
    'Uniform deformation gives the same extension per original length. Each pair reports the same strain even though the displacement readings differ.'),
  apply:({pick})=>{
    const F=pick(6,8,4.5), A=pick(50,80,30), L=pick(100,200,150), d=pick(.12,.24,.09)
    return vector(
      `A tensile strip of original area ${A} mm² carries ${F} kN. Marks ${L} mm apart spread by ${d} mm. Find the engineering stress in MPa and strain in percent.`,
      [['Stress','MPa',F*1000/A],['Strain','%',100*d/L]],[
        [[F/A,100*d/L],'The geometry is in square millimeters. Convert kilonewtons to newtons to get N/mm².','scale'],
        [[F*1000/A,d/L],'That strain is a fraction. Multiply by 100 for the requested percentage.','percent']],
      'Use the original cross section for the force reading and the initial spacing for the extension reading.',
      'One newton per square millimeter equals one megapascal. Percent strain is 100ΔL/L₀.',
      `Stress = ${F*1000}/${A} = ${fmt(F*1000/A)} MPa. Strain = ${d}/${L} = ${fmt(100*d/L)}%. Neither value alone determines a breaking load.`)
  },
  debug:({pick})=>{
    const F=pick(5,8,6), A=pick(40,60,50), current=A*.8
    return calc(
      `A stretched coupon started at ${A} mm² and now measures ${current} mm². The test sheet divides ${F} kN by the current area in a column marked “engineering stress.” What belongs in that column?`,
      'MPa',F*1000/A,[
        [F*1000/current,'The instantaneous area gives true average stress. The requested column uses the original coupon size.','reference'],
        [F/A,'The load cell reads kilonewtons. Convert to newtons before dividing by mm².','scale']],
      'Read the heading before choosing the cross section.',
      'Engineering stress references the area measured before loading.',
      `Use ${F*1000} N / ${A} mm² ≈ ${fmt(F*1000/A)} MPa. The smaller current area instead gives ${fmt(F*1000/current)} MPa for the true average stress.`,
      {purpose:'interpretation',label:'Engineering stress'})
  },
  exit:({pick})=>{
    const L=pick(80,100,120), d=pick(.04,.08,.06)
    return calc(
      `A compression specimen shortens from ${L} to ${fmt(L-d)} mm. Find its signed strain in microstrain.`,
      'με',-d/L*1e6,[
        [d/L*1e6,'The specimen shortened. Give the axial strain a negative sign.','sign'],
        [-d/L,'This fraction is strain in mm/mm. One microstrain is one millionth.','prefix']],
      'Keep the sign of final length minus original length.',
      'Compute (Lfinal − L₀)/L₀ and multiply by 10⁶.',
      `The length change is −${d} mm, so the strain is −${d}/${L} = ${fmt(-d/L*1e6)} με.`,
      {label:'Axial strain'})
  },
  transfer:({pick})=>{
    const eps=pick(450,300,500,250), L=pick(2,3,1.5,4)
    return calc(
      `A foil gauge on a uniformly stretched conveyor belt reports +${eps} με. Two printed alignment marks were ${L} m apart before loading. How much farther apart are they now?`,
      'mm',eps*L/1000,[
        [eps*L/1e6,'That extension is in meters. The alignment scale reads millimeters.','scale'],
        [eps/1000,'This is the extension of a one-meter gauge. Use the actual mark spacing.','length']],
      'Microstrain gives micrometers of extra length per original meter.',
      'Multiply the gauge reading by the span in meters, then convert micrometers to millimeters.',
      `The extra length is ${eps} × ${L} = ${eps*L} μm, or ${fmt(eps*L/1000)} mm. This extrapolation relies on uniform stretch over the marks.`,
      {min:0,label:'Extra spacing'})
  },
  test1:({b,pick})=>{
    const w=pick(12,16,20), t=b?4:3, F=pick(3.6,4.8,6)
    return calc(
      b?'Read the press record. Find the signed engineering stress on the original rectangular face.':
        `A ${w} mm wide, 3 mm thick strip carries ${F} kN of tension along its length. Find the signed average axial stress.`,
      'MPa',(b?-1:1)*F*1000/(w*t),[
        [(b?1:-1)*F*1000/(w*t),'The loading direction sets the stress sign. Tension pulls the two ends apart.','sign'],
        [(b?-1:1)*F*1000/w,'Width alone leaves N/mm. Include the other side of the rectangular cross section.','area-scale']],
      'Multiply the two dimensions of the face perpendicular to the force.',
      'Divide signed force in newtons by area in mm².',
      `The face has ${w*t} mm². A signed force of ${b?'−':'+'}${F*1000} N gives ${fmt((b?-1:1)*F*1000/(w*t))} MPa.`,
      {label:'Axial stress',...(b?{figure:table(['Width','Thickness','Loading'],[[w+' mm','4 mm',F+' kN compression']],'Short coupon held against lateral instability.')}:{})})
  },
  test2:({b,pick})=>{
    const stress=b?75:100, F=pick(3,6,9), A=F*1000/stress
    return calc(
      b?'A shop uses the listed average axial stress limit for a demonstration link. Find its minimum original area.':
        `A tension link carries ${F} kN. This exercise limits average axial stress to 100 MPa. What is the minimum original area?`,
      'mm²',A,[
        [A/1000,'A megapascal is one newton per square millimeter. Convert the load cell reading before dividing.','scale'],
        [A/2,'There is one section carrying the full load. Do not split the force between the two cut faces.','boundary']],
      'The smallest acceptable area places mean stress exactly at the cap.',
      'Rearrange σ = F/A to isolate A.',
      `A ≥ ${F*1000}/${stress} = ${A} mm². A larger area reduces nominal stress. This screen says nothing about holes or local notches.`,
      {label:'Minimum area',min:0,...(b?{figure:table(['Axial force','Average axial stress limit'],[[F+' kN','75 MPa']],'Single link in tension.')}:{})})
  },
  mixed:({b})=>many(
    `A lab measures the ${b?'extension':'compression'} of an unmarked coupon. Which additional records are needed for an engineering stress–strain plot if load and gauge-length change are already known?`,
    ['Original area normal to the load','Original gauge length'],
    [['Current area at every point','A changing area would support a true-stress calculation. Check the requested convention.','reference'],
     ['Crosshead speed','Speed can matter to the test conditions. The recorded force and length changes still need specimen dimensions.','boundary']],
    'Name the denominator for each plotted axis.',
    'Use F/A₀ and ΔL/L₀ for the engineering definitions.',
    'Initial area converts measured force to engineering stress. Initial gauge length converts the recorded change to engineering strain.',
    {purpose:'model'}),
  exam:({pick})=>{
    const n=pick(10,12,8), d=pick(20,16,25), F=pick(24,18,30)
    return calc(
      `A tie is made of ${n} identical solid circular wires of diameter ${d} mm carrying ${F} kN total tension equally. Find the average axial stress in any one wire.`,
      'MPa',4*F*1000/(n*Math.PI*d*d),[
        [4*F*1000/(Math.PI*d*d),'That uses the whole load on one wire. Share it across all wires first.','boundary'],
        [F*1000/(n*Math.PI*d*d),'The listed size is diameter. Convert it to radius before squaring.','radius']],
      'Calculate the force supported by one wire and the area of its circular end.',
      'Use Fwire = Ftotal/n and Awire = πd²/4.',
      `Each wire carries ${fmt(F*1000/n)} N across ${fmt(Math.PI*d*d/4)} mm². Its nominal stress is ${fmt(4*F*1000/(n*Math.PI*d*d))} MPa.`,
      {label:'Wire stress'})
  },
})


const yieldPoint=book(base+'12-4-elasticity-and-plasticity',tension+' Assume a linear initial elastic region and unloading at the initial modulus. Ignore time-dependent strain.',{
  diagnostic:({b})=>one(
    `After a ${b?'wire':'metal coupon'} is unloaded, the marks remain farther apart than they started. Which observation most directly supports plastic deformation?`,
    'A permanent extension at zero load',
    [['A steep initial stress–strain slope','The initial slope measures stiffness. Inspect the spacing after the load is removed.','strength-stiffness'],
     ['A high force reading at peak load','Peak force by itself does not establish whether the extension recovers.','force-stress'],
     ['A nonzero extension while loaded','An elastic part also extends under load. Follow the unloading branch to zero stress.','recovery']],
    'Compare the same gauge at zero force before and after the cycle.',
    'An elastic length change vanishes on unloading. Permanent set remains.',
    'The remaining extension is the permanent part of the deformation. The recovered part of the peak extension was elastic.',
    {purpose:'interpretation'}),
  concept:({b})=>one(
    `Two alloys have the same initial elastic modulus. Alloy B begins to yield at ${b?'three':'two'} times the stress of A. Under the same uniaxial stress well below either yield point, which one strains more?`,
    'Neither. Their elastic strains match.',
    [['A strains more because it yields sooner.','Yield stress sets a boundary. Use the slope of the part of the curve being sampled.','strength-stiffness'],
     ['B strains more because it can carry a larger stress.','Both tests stop at the same stress. Compare their initial slopes.','strength-stiffness'],
     ['The comparison requires their gauge lengths.','Strain already normalizes extension by length. The material relation uses stress and modulus.','length']],
    'Draw the same horizontal stress line across the common straight part of both curves.',
    'Below yield the strain is σ/E.',
    'With the same elastic slope and applied stress, both curves reach the same strain. The higher yield stress matters if the loading continues.'),
  apply:({pick})=>{
    const E=pick(200,70,100), e=pick(.0006,.001,.0012), s=E*1000*e
    return calc(
      `An elastic test reaches ${fmt(s)} MPa at ${fmt(e*100)}% strain along a straight line through the origin. Determine Young’s modulus.`,
      'GPa',E,[
        [E/100,'A percentage must be divided by 100 before it is used as a strain ratio.','percent'],
        [E*1000,'The stress was in MPa. A slope in those units still needs conversion to GPa.','scale']],
      'The modulus is the stress change per unit strain along the elastic line.',
      `Convert ${fmt(e*100)}% to the fraction ${e}. Divide stress by this value.`,
      `E = ${fmt(s)}/${e} = ${E*1000} MPa = ${E} GPa. Strain is dimensionless, so the slope carries stress units.`,
      {label:'Modulus',min:0})
  },
  debug:({pick})=>{
    const E=pick(200,100,80), s=pick(300,250,160), e=pick(.006,.008,.005)
    const residual=e-s/(E*1000)
    return calc(
      `A coupon reaches ${fmt(e*100)}% total strain at ${s} MPa. An engineer calls all of that permanent. Unloading is linear at ${E} GPa. Find the permanent strain, in percent.`,
      '%',residual*100,[
        [e*100,'The coupon gives back elastic stretch during unloading. Follow the line down to zero force.','recovery'],
        [s/(E*10),'That is the recoverable part. Subtract it from the full strain to get permanent set.','difference']],
      'Separate the recovered elastic stretch from the measured peak.',
      'At this stress, the elastic fraction is σ/E. Convert both stresses to MPa.',
      `Elastic recovery is ${s}/${E*1000} = ${fmt(s/(E*10))}%. The permanent part is ${fmt(e*100)}% − ${fmt(s/(E*10))}% = ${fmt(residual*100)}%.`,
      {label:'Permanent strain',min:0,purpose:'interpretation'})
  },
  exit:({pick})=>{
    const sigmaY=pick(260,300,240), A=pick(40,50,75)
    return calc(
      `A tensile latch has a ${A} mm² uniform section with first yield at ${sigmaY} MPa. At what axial force does the ideal uniform section first reach yield?`,
      'kN',sigmaY*A/1000,[
        [sigmaY*A,'The product of N/mm² and mm² is in newtons. Attach N to this number or convert to kN.','scale'],
        [sigmaY/A,'Wider stock carries more force at the same stress. Multiply by the loaded area.','inversion']],
      'The specified yield stress is the force per area at the threshold.',
      'Set F/A equal to the given yield stress and solve for F.',
      `F = ${sigmaY} × ${A} = ${sigmaY*A} N, or ${fmt(sigmaY*A/1000)} kN. The onset of permanent strain is different from rupture.`,
      {min:0,label:'First-yield load'})
  },
  transfer:({b})=>one(
    `A spring contact must return to its original position after a ${b?'0.40':'0.30'}% imposed uniaxial strain. Which strip remains below first yield?`,
    'Strip B',
    [['Strip A','Its higher yield stress comes with a much steeper elastic slope. Check the stress generated by the imposed motion.','strength-stiffness'],
     ['Both','Compare each ratio σᵧ/E with the imposed fractional extension.','strain-limit'],
     ['Neither','Strip B builds stress more slowly. Evaluate the stress along its initial loading line.','strain-limit']],
    'The fixture prescribes a movement. Equal strain can generate different stresses in the two materials.',
    'Use the yield strain σᵧ/E with both quantities in MPa.',
    `A reaches yield at 400/200000 = 0.20%. B reaches yield at 250/50000 = 0.50%. Only B stays elastic at the requested ${b?'0.40':'0.30'}%.`,
    {purpose:'model',figure:table(['Strip','Modulus (GPa)','Yield (MPa)'],[['A',200,400],['B',50,250]],'Fictional material cards for two straight strips.')}),
  test1:({b,pick})=>{
    const stress=pick(100,150,80), E=b?100:200
    return calc(
      b?'Use the material card to calculate elastic strain in microstrain at the stated test stress.':
        `A specimen with E = 200 GPa carries a tensile stress of ${stress} MPa and remains elastic. What strain should its bonded gauge read in microstrain?`,
      'με',1000*stress/E,[
        [stress/E,'The ratio still mixes MPa and GPa. Convert stress and modulus to identical units, then scale by a million.','scale'],
        [stress/(1000*E),'The gauge displays millionths of a unit of strain. Convert this fraction to microstrain.','prefix']],
      'Keep the modulus and the stress in the same units when taking their ratio.',
      'Multiply σ/E by 10⁶ for a microstrain reading.',
      `The strain is ${stress}/${E*1000}. Multiplying by one million gives ${1000*stress/E} με.`,
      {label:'Gauge reading',...(b?{figure:table(['Elastic modulus','Applied stress','First yield'],[['100 GPa',stress+' MPa','240 MPa']],'Elastic test card.')}:{})})
  },
  test2:({b,pick})=>{
    const y=b?pick(280,300,220):pick(240,320,180), e=b?.15:.2
    return one(
      b?'Which stress marks the first departure from the initial elastic line as the coupon begins its yield plateau?':
        'The trace has a distinct plateau. Read the stress where yielding starts.',
      `${y} MPa`,
      [[`${y/2} MPa`,'At this reading the slope still agrees with the initial straight segment.','slope'],
       [`${y+30} MPa`,'This is a later stress after the plateau. Find the first change in slope.','yield-ultimate']],
      'Follow the initial line up from zero and mark where it first levels off.',
      'At yield onset the strain starts to grow with almost no additional stress on this specimen.',
      `The plateau begins at ${e}% strain and ${y} MPa. The later rise to ${y+30} MPa occurs after yielding.`,
      {purpose:'interpretation',figure:b?table(['Strain (%)','Stress (MPa)'],[[0,0],[e/2,y/2],[e,y],[.8,y],[1,y+30]],'Straight segments between listed readings.'):plot('Strain (%)','Stress (MPa)',[[0,0],[e/2,y/2],[e,y],[.8,y],[1,y+30]],'Tensile test with a horizontal yield segment.')})
  },
  mixed:({b})=>one(
    `A ${b?'leaf clip':'test strip'} has a smooth transition into plastic flow. A report specifies a 0.2% offset proof stress. How should it be located?`,
    'Intersect the curve with a line parallel to the initial elastic slope through 0.2% strain at zero stress.',
    [['Read the stress directly above 0.2% total strain.','Part of the extension is elastic. The offset refers to the intercept of the reference line.','offset'],
     ['Take 0.2% of the highest stress recorded.','The percentage is a strain offset on the horizontal axis.','dimension'],
     ['Read the point where the stress is largest.','Peak engineering stress and offset yield stress mark different parts of a tensile test.','yield-ultimate']],
    'Mark 0.002 on the fractional strain axis at zero stress.',
    'Slide the initial elastic line right by that strain without changing its slope.',
    'Read stress where the shifted elastic line crosses the measured loading curve. This defines a repeatable proof stress when there is no sharp yield point.',
    {purpose:'model',source:'https://www.ae.msstate.edu/vlsm/materials/strength_chars/yield.htm'}),
  exam:({b,pick})=>{
    const actual=pick(30,45,70), initial=100
    return one(
      `A coupon starts at ${initial} mm. Read the load cycle and identify its permanent elongation after full unloading.`,
      `${fmt(actual/100)} mm`,
      [[`${fmt((actual+20)/100)} mm`,'That is the extension at peak load. Follow the final row back to zero force.','recovery'],
       ['0.20 mm','This is the change during unloading. Compare the two zero-force lengths instead.','difference'],
       ['0 mm','The last gauge reading remains above its original value even after the force returns to zero.','reference']],
      'Compare the first and last measurements under the same zero load.',
      'Permanent elongation is the final unloaded length minus the original length.',
      `The last reading is ${fmt(initial+actual/100)} mm. Subtracting the initial ${initial} mm gives ${fmt(actual/100)} mm permanent extension.`,
      {purpose:'interpretation',figure:table(['Stage','Load (kN)','Length (mm)'],[['Start',0,initial],['Peak',b?8:6,fmt(initial+(actual+20)/100)],['Unload',0,fmt(initial+actual/100)]],'Three readings over one cycle.')})
  }
})


const bars=book('https://mechref.engr.illinois.edu/sol/axial.html','Small-strain linear elastic bars with uniform sections and centered axial loads. Ignore self-weight, joint compliance and thermal changes unless stated. Positive force extends a bar.',{
  diagnostic:({b})=>one(
    `A tension tie is shortened to ${b?'a third':'half'} its original length while area and material stay fixed. What happens to its axial stiffness?`,
    b?'It triples.':'It doubles.',
    [['It stays the same because the alloy is unchanged.','The alloy sets E. The length determines how much extension accumulates under a fixed force.','strength-stiffness'],
     [b?'It falls to a third.':'It halves.','A shorter gauge extends less under the same load. Compare force per unit extension.','inversion'],
     ['The force must be known first.','The straight-line force-to-extension ratio stays constant in the stated elastic range.','model-scope']],
    'Imagine the original tie divided into equal pieces, each carrying the same tensile load.',
    'Use k = EA/L. Only the denominator changes.',
    `The shorter member stretches ${b?'one third':'half'} as much per newton. Its stiffness is therefore ${b?'three':'two'} times as large.`),
  concept:({b})=>one(
    `Bars A and B connect the same two rigid plates. Their stiffnesses differ. The plates move apart by ${b?0.3:0.2} mm without rotating. What must the two bars share?`,
    'Equal extension',
    [['Equal force','The same movement requires more force from the stiffer member.','compatibility'],
     ['Equal normal stress regardless of material','The stress also depends on modulus and initial gauge length.','force-stress'],
     ['Equal increase in stiffness','Linear elastic stiffness remains fixed during this motion. The plates impose a displacement.','stiffness']],
    'Mark the ends of each bar on the two plates.',
    'Each moving end advances with the same rigid plate. Neither end slides in its mount.',
    `Both bars lengthen by ${b?0.3:0.2} mm. That geometric requirement is compatibility. Each force then follows from that bar’s own stiffness.`),
  apply:({pick})=>{
    const L=pick(.5,.8,1.2), A=pick(50,80,100), E=pick(200,70,100), F=pick(5,4,6)
    const d=F*1e6/axial(E*1e9,A*1e-6,L)
    return calc(
      `A tie is ${L} m long, with ${A} mm² area and E = ${E} GPa. How many millimeters will a ${F} kN tensile load extend it?`,
      'mm',d,[
        [d/1000,'That extension is expressed in meters. The dial reads millimeters.','scale'],
        [d/L,'This is the stretch of a one-meter gauge under the same stress. Use the actual tie length.','length']],
      'Find the stiffness of this complete length in N/m.',
      'Calculate extension as FL/(EA), converting the area from square millimeters.',
      `The tie stiffness is ${fmt(axial(E*1e9,A*1e-6,L)/1000)} N/mm. The extension is ${F*1000} N divided by that stiffness, or ${fmt(d)} mm.`,
      {label:'Extension',min:0})
  },
  debug:({pick})=>{
    const k=pick(8,12,20), F=pick(6,9,12)
    return vector(
      `Bars of stiffness ${k} and ${2*k} kN/mm support a guided translating plate in parallel. A note splits the total ${F} kN tensile load equally. Find the force in each bar.`,
      [['Softer bar','kN',F/3],['Stiffer bar','kN',2*F/3]],[
        [[F/2,F/2],'Those forces balance the total but stretch the two bars by different amounts. The guide forbids that motion.','compatibility'],
        [[2*F/3,F/3],'At equal travel, the stiffer bar develops more force. Check the order of the readings.','inversion']],
      'Both bars stretch by the same amount because the plate cannot tilt.',
      'The force ratio must match the stiffness ratio. The two forces add to the applied load.',
      `A common travel of ${fmt(F/(3*k))} mm gives ${F/3} kN in the softer bar and ${2*F/3} kN in the stiffer bar. The guide prevents rotation.`,
      {purpose:'interpretation'})
  },
  exit:({pick})=>{
    const k=pick(12,18,24), F=pick(4,6,8)
    return calc(
      `Two straight tie segments join end to end. Their stiffnesses are ${k} and ${k/2} kN/mm. Under ${F} kN axial tension, find the total extension.`,
      'mm',3*F/k,[
        [F/(1.5*k),'Adding stiffnesses assumes parallel paths. Here the load passes through both segments in turn.','series-parallel'],
        [2*F/k,'The softer segment supplies most of the stretch, but the stiffer segment also extends.','sum']],
      'Cut the tie at the junction. Both pieces carry the same force.',
      'Add the two contributions F/k₁ and F/k₂.',
      `The segments extend ${fmt(F/k)} and ${fmt(2*F/k)} mm. Their sum is ${fmt(3*F/k)} mm, greater than either alone.`,
      {label:'Total extension',min:0})
  },
  transfer:({pick})=>{
    const a=pick(12,10,16), d=pick(30,50,25), E=pick(200,70,100)
    const s=-E*1e3*a*1e-6*d
    return calc(
      `A metrology rod warms by ${d} K between immovable end plates. Free thermal strain would be ${a} microstrain per kelvin. E = ${E} GPa. Find the signed stress if the rod starts stress-free and stays straight.`,
      'MPa',s,[
        [-s,'A warm rod wants to grow. The plates must push inward to prevent that extension.','sign'],
        [0,'Zero total length change allows elastic shortening to offset thermal expansion.','compatibility']],
      'Imagine removing one end plate and marking the free expansion. Now push that end back.',
      'Total strain is zero, so mechanical strain equals the negative of the free thermal strain.',
      `The free strain would be ${a*d} με. Restoring the original length requires −${a*d} με mechanically, so the stress is ${fmt(s)} MPa in compression.`,
      {label:'Rod stress',assumptions:'Uniform heating, fixed separation, constant modulus and thermal expansion coefficient. Ignore buckling, yielding and fixture compliance.'})
  },
  test1:({b,pick})=>{
    const F=pick(4,8,12), d=b?.4:.2
    return calc(
      b?'Inspect the tensile readings and recover the axial stiffness from the change between them.':
        `A tension tester reports ${F} kN at 0.30 mm and ${2*F} kN at 0.50 mm on the same linear branch. Find the specimen’s axial stiffness.`,
      'kN/mm',F/d,[
        [F/(d+.1),'The first recorded point is not the extension zero. Use differences across the two samples.','origin'],
        [d/F,'That is extension per force, or compliance. The answer field asks for force per extension.','inversion']],
      'The displacement dial includes an unknown constant offset.',
      'Use the slope ΔF/Δδ. Both measurements share the same offset.',
      `The force change is ${F} kN over ${d} mm. The stiffness is ${fmt(F/d)} kN/mm. The offset disappears in the subtraction.`,
      {label:'Axial stiffness',min:0,...(b?{figure:table(['Display (mm)','Force (kN)'],[[.5,F],[.9,2*F]],'Linear loading with a constant display offset.')}:{})})
  },
  test2:({b,pick})=>{
    const k=pick(10,15,20), gap=b?.4:.2, d=gap+.3
    const F=k*d+2*k*(d-gap)
    return calc(
      b?`Use the stop record to determine the total force at ${fmt(d)} mm travel. Each spring begins resisting only after its own gap closes.`:
        `A guided platen compresses a ${k} kN/mm spring from first contact. A second ${2*k} kN/mm spring engages after 0.20 mm travel. What total force is needed at 0.50 mm travel?`,
      'kN',F,[
        [3*k*d,'The second spring stays unloaded during the initial gap. Subtract that free travel from its compression.','gap'],
        [k*d,'The final travel exceeds the second gap. Include the second spring’s compression.','gap']],
      'Mark how far each spring has actually shortened at the final platen position.',
      `The first spring moves ${fmt(d)} mm. The second moves only ${fmt(d-gap)} mm.`,
      `Total force = ${k} × ${fmt(d)} + ${2*k} × ${fmt(d-gap)} = ${fmt(F)} kN. The stiffness changes once the gap closes.`,
      {label:'Total force',min:0,assumptions:'A rigid guided platen travels without rotation. Springs are linear and carry compression only. Neglect friction.',...(b?{figure:table(['Spring','Gap (mm)','Stiffness (kN/mm)'],[['A',0,k],['B',gap,2*k]],'Springs beneath one platen.')}:{})})
  },
  mixed:({b})=>match(
    `A ${b?'fixture':'test head'} uses three distinct load paths. Match each arrangement to its geometric or force constraint.`,
    [['Bars end to end without an intermediate load','Equal axial force'],['Parallel ties between translating plates','Equal extension'],['Heated bar between fixed stops','Zero net extension']],
    'The junction between series bars is free to move. Two parallel ties share the end motion.',
    'Follow the force through a series chain. Follow the displacement across a pair of plates.',
    'The fixed stops prevent a total length change even when free thermal strain is nonzero.',
    'Series force follows equilibrium at the joint. Parallel extension follows the plate motion. Fixed stops constrain the sum of elastic and thermal length changes.'),
  exam:({b})=>one(
    `Two identical tension links connect rigid guided plates. A third identical link is installed alongside them without slack. The same total force is applied again. What happens to the plate movement?`,
    'It falls to two thirds of its old value.',
    [['It rises by half.','More parallel load paths resist the same movement more strongly.','inversion'],
     ['It falls to one third of its old value.','Compare three links with the two already installed. The original stiffness was 2k.','reference'],
     ['It stays fixed because the material is unchanged.','The material modulus is unchanged. Count how many links now carry the force.','stiffness']],
    'The guided plate gives every link the same extension.',
    'The combined stiffness increases from 2k to 3k.',
    'For fixed force F the motion changes from F/(2k) to F/(3k). The new-to-old ratio is 2/3.',
    {figure:table(['Test','Link count','Pull (kN)'],[['Before',2,b?12:9],['After',3,b?12:9]],'Total force held fixed.')}),
})


const twist=book('https://mechref.engr.illinois.edu/sol/torsion.html','Uniform solid circular shaft under pure elastic torque. Saint-Venant torsion away from load introduction. Ignore keyways, shoulders and warping restraint. Use magnitudes unless a direction is specified.',{
  diagnostic:({b})=>one(
    `A ${b?'brass':'steel'} drive shaft carries torque. Where is the torsional shear stress largest on a cross section?`,
    'At the outside radius',
    [['At the centerline','Material at the center has zero radius. Follow the circumferential displacement as radius grows.','radius'],
     ['At half radius','For circular elastic torsion the shear stress rises linearly from zero to the rim.','radius'],
     ['Uniform over the whole section','The material near the axis and the outer surface travel different arcs for the same twist.','distribution']],
    'Mark two points on one radius and turn the next section by a small angle.',
    'Local shear stress is proportional to radius at a given torque and polar moment.',
    'A longer radius sweeps a longer arc. In elastic circular torsion τ = Tr/J, so the outer surface has the largest stress.'),
  concept:({b})=>one(
    `A shaft is lengthened by a factor of ${b?3:2} with the same diameter, material and transmitted torque. What changes?`,
    `Its end twist grows by ${b?3:2}× while peak shear stress stays fixed.`,
    [['Stress and twist both grow with length.','The same torque crosses each cut. More length adds rotation between cuts without changing their local stress.','stress-twist'],
     ['Stress rises and twist stays fixed.','Compare the angle accumulated by each extra centimeter of shaft.','stress-twist'],
     ['Both readings stay fixed.','Check whether the angle is reported per meter or across the full shaft.','length']],
    'Separate the local shear field at a cut from the angle between the two ends.',
    'Peak shear is Tc/J. Twist is TL/(GJ). Only one expression contains L.',
    `Every section has the same stress field as before. Twist accumulates along ${b?3:2} times as much length and reaches ${b?3:2} times the original angle.`),
  apply:({pick})=>{
    const T=pick(40,60,35), d=pick(20,24,18), tau=shaft(T,1,80e9,d/1000).stress/1e6
    return calc(
      `A shaft of ${d} mm diameter transmits ${T} N·m. Calculate the largest torsional shear stress.`,
      'MPa',tau,[
        [tau*2,'The rim lies half a diameter from the center. Also check whether the denominator is the polar or the planar second moment.','radius'],
        [tau/1000,'The diameter is in mm. Convert torque to N·mm before using these dimensions.','scale']],
      'Start from the outer radius and the circular polar moment J.',
      'With J = πd⁴/32 and c = d/2, the rim stress becomes 16T/(πd³).',
      `Use ${T*1000} N·mm and d = ${d} mm. The outer shear stress is 16 × ${T*1000}/(π × ${d}³) ≈ ${fmt(tau)} MPa. At the center it falls to zero.`,
      {label:'Rim shear stress',min:0})
  },
  debug:({pick})=>{
    const d=pick(20,25,16), L=pick(.8,1.2,.6), T=pick(24,30,12), G=80
    const phi=shaft(T,L,G*1e9,d/1000).twist
    return calc(
      `A twist report uses TL/(GJ) and labels its raw value “degrees.” With T = ${T} N·m, L = ${L} m, G = 80 GPa and d = ${d} mm, what should the degree display read?`,
      '°',phi*180/Math.PI,[
        [phi,'The raw ratio gives radians. Multiply it by 180/π for the degree display, or attach rad to your answer.','angle'],
        [phi*360/Math.PI,'Check the section property. In circular torsion J is twice the planar centroidal I.','section-property']],
      'Use SI values in the twist expression. Its numerical angle comes out in radians.',
      `Use J = π(${d/1000} m)⁴/32 and convert the resulting twist using 180° per π radians.`,
      `TL/(GJ) ≈ ${fmt(phi)} rad. Multiplying by 180/π gives ${fmt(phi*180/Math.PI)}°. Confusing the two units would hide most of the rotation.`,
      {label:'End twist',min:0,purpose:'interpretation'})
  },
  exit:({pick})=>{
    const T=pick(20,25,30,35), L=1, G=80, limit=1
    const d=Array.from({length:25},(_,i)=>i+12).find(d=>{
      const result=shaft(T,L,G*1e9,d/1000)
      return result.twist<=limit*Math.PI/180 && result.stress<=60e6
    })!
    const m=shaft(T,L,G*1e9,d/1000), prev=shaft(T,L,G*1e9,(d-1)/1000)
    return design(
      `Select the smallest whole-millimeter diameter for a 1 m shaft transmitting ${T} N·m at G = 80 GPa. Limit twist to 1.00° and shear stress to 60 MPa.`,
      'shaft',[T,L,G,limit,60],[slider('Diameter','mm',12,36,1,15)],[d],
      [[[15],'The rim stress clears the limit. Read the angular error at the driven end before accepting the shaft.','stress-twist'],
       [[36],'This shaft clears the limits but uses more stock than needed. Check the adjacent smaller sizes.','optimization']],
      'Raise the diameter until the twist reading and the shear reading both fit.',
      'A larger diameter lowers shear with d³ and twist with d⁴ in the denominator. Inspect the next smaller stock size.',
      `At ${d} mm, twist is ${fmt(m.twist*180/Math.PI)}° and shear is ${fmt(m.stress/1e6)} MPa. A ${d-1} mm shaft twists ${fmt(prev.twist*180/Math.PI)}°, above the limit. Diameter ${d} mm is the first pass.`,
      {purpose:'model',difficulty:3})
  },
  transfer:({pick})=>{
    const phi=pick(.45,.6,.35), r=pick(100,80,150)
    const error=phi*Math.PI/180*r
    return calc(
      `A label applicator’s output drum lags its drive by ${phi}° under load. Its working radius is ${r} mm. With no slip, how much label travel is lost along the drum circumference?`,
      'mm',error,[
        [r*phi,'A radius multiplied by an angle gives arc length only when the angle is in radians.','angle'],
        [2*error,'The drum dimension already runs from the center to the label. Multiplying by diameter doubles the arc.','radius']],
      'Mark the two angular positions on the drum rim.',
      'The arc spans the fraction φ/360° of a circumference 2πr.',
      `The lost travel is 2π × ${r} × ${phi}/360 ≈ ${fmt(error)} mm. A modest phase error can move a printed registration mark visibly.`,
      {label:'Lost travel',min:0,assumptions:'The drum is rigid and the angular lag is due to elastic shaft twist. The label follows the circular working surface without slip.'})
  },
  test1:({b,pick})=>{
    const d=pick(20,16,24), tau=b?45:60, T=tau*Math.PI*d**3/16000
    return calc(
      b?'Use the material test card to find the largest torque permitted by its rim shear limit alone.':
        `A shaft measures ${d} mm in diameter. Limit its maximum torsional shear to 60 MPa. Find the corresponding torque limit.`,
      'N·m',T,[
        [T/2,'The circular polar moment for torsion is πd⁴/32. Check whether a bending-axis moment was used.','section-property'],
        [T*1000,'The calculation in N and mm gives N·mm. Use the requested torque unit.','scale']],
      'Calculate the polar section modulus J/c for the outside radius.',
      'Solve T = τlimit πd³/16 with τ in N/mm² and d in mm.',
      `The shear screen permits ${tau} × π × ${d}³/16 N·mm ≈ ${fmt(T)} N·m. The load must still clear a separate twist check.`,
      {min:0,label:'Torque limit',...(b?{figure:table(['Diameter','Shear limit'],[[d+' mm','45 MPa']],'Shaft and exercise criterion.')}:{})})
  },
  test2:({b,pick})=>{
    const a=pick(12,16,20), r=b?1.5:2
    return calc(
      b?'By what factor does torsional stiffness increase between these two uniform shafts of equal material and length?':
        `Replace a ${a} mm shaft with a ${a*r} mm shaft of identical material and length. Calculate the ratio of new to old torsional stiffness.`,
      '',r**4,[
        [r**3,'That cubic power describes torque capacity for a fixed shear limit. Stiffness depends on J.','stress-twist'],
        [r**2,'This is the change in circular area. J weights each patch by squared radius as well.','mass-geometry'],
        [r**-4,'That would be the twist ratio under the same torque. The requested stiffness is torque per radian.','inversion']],
      'Compare GJ/L for the two shafts.',
      'With equal G and L, only the fourth power of diameter survives in the ratio.',
      `The diameter ratio is ${r}. Torsional stiffness grows by ${r}⁴ = ${fmt(r**4)}. At fixed torque the twist falls by that factor.`,
      {label:'Stiffness ratio',min:0,...(b?{figure:table(['Shaft','Diameter (mm)'],[['Original',a],['Replacement',r*a]],'No change of alloy or span.')}:{})})
  },
  mixed:({b})=>many(
    `A ${b?'servo':'drum'} shaft passes its shear limit but twists too far. Which changes alone reduce twist at the same torque without increasing shear stress?`,
    ['Shorten the unsupported torque path.','Use a higher shear modulus with the same geometry.','Increase the solid diameter.'],
    [['Use a higher yield strength with unchanged shear modulus and dimensions.','Strength changes the stress margin. Inspect the properties in TL/(GJ).','strength-stiffness'],
     ['Reduce the diameter to lower mass.','A smaller shaft reduces J and raises both twist and rim stress.','stress-twist']],
    'Check torque, length, shear modulus and polar moment one at a time.',
    'Shear follows Tc/J. Twist follows TL/(GJ). Check which quantities appear in both.',
    'Shortening the torque path or increasing G reduces twist without affecting stress. Increasing diameter lowers both readings.',
    {purpose:'model'}),
  exam:({b})=>one(
    `A ${b?'hexagonal':'rectangular'} drive extension replaces a round shaft. A worksheet uses the new polar second moment in the circular formula τ = Tr/J. What should the analyst do?`,
    'Use a torsion solution for the actual noncircular shape, including its warping behavior.',
    [['Use the distance to the farthest corner as r.','The linear radial stress law depends on the circular section. A corner is not generally the peak shear location.','model-scope'],
     ['Keep the round-shaft result whenever the areas match.','Equal area alone does not preserve torsional rigidity or the shear distribution.','mass-geometry'],
     ['Replace J by the weak-axis bending moment of area.','One bending axis cannot represent torsion of a general section.','section-property']],
    'Examine the shape of the end face after a small twist. A noncircular cross section can warp.',
    'For general sections the torsion constant and the stress field depend on shape and restraint.',
    'The circular law relies on the symmetry of a round shaft. Use a section-specific torsion constant for the stiffness and the appropriate stress solution for that shape.',
    {purpose:'model',assumptions:'Uniform, linear elastic material under pure torque. The section has no holes. Consider a region away from the ends.'})
})

export default {'05-01':stress,'05-02':yieldPoint,'05-03':bars,'05-04':twist} satisfies Chapter
