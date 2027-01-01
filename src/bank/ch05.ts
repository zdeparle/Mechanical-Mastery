import {withChecks} from './checks/attach'
import variations from './checks/variations05'
import reviews from './checks/reviews05'
import checks,{followups} from './checks/ch05'

import { axial, shaft } from '../rigs/physics'
import { book, twoApplications, examRetake, diagnosticPair, laterRecord, apparatus, calc, design, fmt, many, match, one, order, plot, slider, table, vector } from './author'
import type { Chapter } from './author'

const base='https://openstax.org/books/university-physics-volume-1/pages/'
const tension='Uniform specimen under centered axial loading. Tension and extension are positive. Unless stated, use engineering stress and strain based on the original cross section and gauge length.'
const stress=book(base+'12-3-stress-strain-and-elastic-modulus',tension,{
  diagnostic:diagnosticPair(({b})=>one(
    `Two straight tie strips share the same tensile force. Strip B has ${b?'three':'two'} times the original cross-sectional area of A. Which carries greater average stress?`,
    `A, by a factor of ${b?3:2}`,
    [[`B, by a factor of ${b?3:2}`,'A wider load path spreads the same force across more material.','inversion'],
     ['Both have equal stress.','Equal force can give different force per square millimeter. Inspect the two cut faces.','force-stress'],
     ['The longer strip always has greater stress.','A longer gauge accumulates more extension. Length alone does not enter force divided by area.','length']],
    'Imagine dividing each face into one-square-millimeter patches.',
    'Average axial stress is F/A. Compare areas in the denominator.',
    `Strip A has ${b?'one third':'half'} the area and the same force, so its stress is ${b?'three':'two'} times as high.`),({b})=>one(
    `Two rectangular strips of equal thickness carry the same tensile force. A is ${b?18:20} mm wide and B is ${b?12:8} mm wide. Which carries greater average stress?`,
    `B, by a factor of ${b?1.5:2.5}`,
    [[`A, by a factor of ${b?1.5:2.5}`,'A is wider. Count how many square millimeters share the force on each strip.','inversion'],
     ['Both have equal stress.','The forces agree. Does each square millimeter carry the same share on both strips?','force-stress'],
     ['The longer strip always has greater stress.','Length affects extension under load. The loaded cross section determines the average stress for a given pull.','length']],
    'Compare the two loaded faces. Thickness is common to both.',
    'Divide the force by width times thickness. When comparing stresses, the common force and thickness cancel.',
    `Strip B carries the same force over the smaller area. Its average stress is ${b?'18/12 = 1.5':'20/8 = 2.5'} times that in A.`)),
  concept:twoApplications(({b})=>one(
    `Two gauge marks on a uniformly stretched wire move apart by ${b?'0.20':'0.15'} mm. A second pair spans twice the original length. Which reading should match between pairs?`,
    'Engineering strain',
    [['Absolute extension','Twice as much wire at the same local stretch adds twice the total extension.','length'],
     ['Final length','The second pair began twice as far apart. Its final spacing also remains twice as large.','reference'],
     ['Distance from either mark to the test frame','Motion of the whole frame would change those distances without stretching the wire.','origin']],
    'Divide each extension by its own initial gauge length.',
    'Both the numerator and denominator double for the longer gauge.',
    'Uniform deformation gives the same extension per original length. Each pair reports the same strain even though the displacement readings differ.'), ()=>one(
    'Two extensometers both report 0.10 mm of extension. One spans 25 mm and the other 50 mm on different specimens. Which measured strain is larger?',
    'The 25 mm measurement gives twice the strain.',
    [['They agree because the extensions match.','The gauge lengths differ, so the same absolute extension represents different fractions.','reference'],
     ['The 50 mm measurement gives twice the strain.','The initial gauge length is the denominator. Keep extension fixed while comparing.','inversion']],
    'Imagine stretching a short and a long sample by the same amount.',
    'Divide each 0.10 mm reading by its own original length.',
    'The short span gives 0.004 and the long span gives 0.002. Equal extension produces twice the strain over half the original length.')),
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
    const L=pick(80,100,120), d=pick(.04,.08,.09)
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
  transfer:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const L=pick(80,75,100), total=pick(.21,.16,.32), grip=pick(.05,.04,.07)
    const strain=(total-grip)*1e6/L
    return calc(
      `A tensile tester reports ${total} mm total travel under load. A rigid calibration bar shows the grips alone move ${grip} mm under that same force. Find the specimen strain in microstrain for original gauge length ${L} mm.`,
      'με',strain,[
        [total*1e6/L,'The total travel includes the grip motion. Isolate the extension between the specimen marks.','boundary'],
        [(total+grip)*1e6/L,'Grip compliance adds to the measured travel. Subtract that contribution to recover the specimen reading.','sign'],
        [strain/1e6,'The strain fraction is correct in mm/mm. The requested scale counts millionths.','prefix']],
      'List the two extensions between the fixed machine base and the moving head.',
      'Use the calibrated grip movement to correct total travel before dividing by original gauge length.',
      `The specimen extends ${fmt(total-grip)} mm. Dividing by ${L} mm and multiplying by 10⁶ gives ${fmt(strain)} με. A perfectly rigid specimen would leave only the grip reading.`,
      {label:'Specimen strain',assumptions:'The uniform gauge section and the grips contribute all axial motion. Grip compliance repeats at equal force. The calibration bar has negligible extension.'})
  }),
  test1:({b,pick})=>{
    const w=pick(12,16,20), t=b?4:3, F=pick(3.6,4.32,6.6)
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
  mixed:twoApplications(({b})=>many(
    `A lab measures the ${b?'extension':'compression'} of an unmarked coupon. Which additional records are needed for an engineering stress–strain plot if load and gauge-length change are already known?`,
    ['Original area normal to the load','Original gauge length'],
    [['Current area at every point','A changing area would support a true-stress calculation. Check the requested convention.','reference'],
     ['Crosshead speed','Speed can matter to the test conditions. The recorded force and length changes still need specimen dimensions.','boundary']],
    'Name the denominator for each plotted axis.',
    'Use F/A₀ and ΔL/L₀ for the engineering definitions.',
    'Initial area converts measured force to engineering stress. Initial gauge length converts the recorded change to engineering strain.',
    {purpose:'model'}), ()=>many(
    'A load frame reports stress and strain magnitudes for a specimen that shortened under compression. Which signed quantities should be negative under the course convention?',
    ['Engineering strain','Average axial normal stress'],
    [['Original gauge length','A reference length is a positive size. Its change can be negative.','reference'],
     ['Magnitude of the compressive force','A magnitude is nonnegative. Its signed axial component carries the compression sign.','magnitude']],
    'Check how the course represents compression and shortening.',
    'Divide a negative axial force and a negative length change by positive reference dimensions.',
    'Compression gives negative normal stress and shortening gives negative strain. The original gauge length and the force magnitude stay positive.',
    {purpose:'model',assumptions:'Straight uniform specimen compressed axially from its unloaded reference length. Tension and extension are positive.'})),
  exam:({pick})=>{
    const n=pick(10,12,8), d=pick(20,16,25), F=pick(24,18,35)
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
  diagnostic:twoApplications(({b})=>one(
    `After a ${b?'wire':'metal coupon'} is unloaded, the marks remain farther apart than they started. Which observation most directly supports plastic deformation?`,
    'A permanent extension at zero load',
    [['A steep initial stress–strain slope','The initial slope measures stiffness. Inspect the spacing after the load is removed.','strength-stiffness'],
     ['A high force reading at peak load','Peak force by itself does not establish whether the extension recovers.','force-stress'],
     ['A nonzero extension while loaded','An elastic part also extends under load. Follow the unloading branch to zero stress.','recovery']],
    'Compare the same gauge at zero force before and after the cycle.',
    'An elastic length change vanishes on unloading. Permanent set remains.',
    'The remaining extension is the permanent part of the deformation. The recovered part of the peak extension was elastic.',
    {purpose:'interpretation'}), ()=>one(
    'An alloy stretches under a small pull. The extension doubles when the force doubles. After unloading, the original length returns. Which description best fits these observations over the tested range?',
    'A linear elastic response.',
    [['A permanent plastic set.','A permanent set would leave a residual extension at zero force.','plasticity'],
     ['A loss of stiffness at the larger force.','Doubling force and extension together preserves the measured ratio of force to extension.','stiffness'],
     ['A measured value for the yield stress.','These observations do not locate the onset of irreversible deformation. A stress value would also require an area.','yield']],
    'Separate what happens during loading from what remains after unloading.',
    'Proportional extension suggests linearity. Recovery of the original length indicates reversibility.',
    'The two observations support linear elastic behavior over this range. A higher load could still leave a permanent extension.',
    {purpose:'interpretation'})),
  concept:twoApplications(({b})=>one(
    `Two alloys have the same initial elastic modulus. Alloy B begins to yield at ${b?'three':'two'} times the stress of A. Under the same uniaxial stress well below either yield point, which one strains more?`,
    'Neither. Their elastic strains match.',
    [['A strains more because it yields sooner.','Yield stress sets a boundary. Use the slope of the part of the curve being sampled.','strength-stiffness'],
     ['B strains more because it can carry a larger stress.','Both tests stop at the same stress. Compare their initial slopes.','strength-stiffness'],
     ['The comparison requires their gauge lengths.','Strain already normalizes extension by length. The material relation uses stress and modulus.','length']],
    'Draw the same horizontal stress line across the common straight part of both curves.',
    'Below yield the strain is σ/E.',
    'With the same elastic slope and applied stress, both curves reach the same strain. The higher yield stress matters if the loading continues.'), ()=>one(
    'Two alloys have the same yield stress. Alloy A has twice the initial elastic modulus of B. Which reaches first yield at the larger strain?',
    'B reaches yield at twice the strain of A.',
    [['They reach yield at the same strain.','They share a stress threshold. Their elastic slopes differ.','strength-stiffness'],
     ['A reaches yield at twice the strain of B.','On the steeper line, the same height is reached in less horizontal travel.','inversion']],
    'Draw two straight loading lines from zero to the same stress level.',
    'At first yield, strain is yield stress divided by the elastic modulus.',
    'The smaller slope of B requires twice the strain to reach the common yield stress. This comparison assumes linear response all the way to first yield.',
    {assumptions:'Uniform uniaxial loading. Both alloys follow a straight stress–strain line from zero to first yield.'})),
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
  transfer:twoApplications(({b})=>one(
    `A spring contact must return to its original position after a ${b?'0.40':'0.30'}% imposed uniaxial strain. Which strip remains below first yield?`,
    'Strip B',
    [['Strip A','Its higher yield stress comes with a much steeper elastic slope. Check the stress generated by the imposed motion.','strength-stiffness'],
     ['Both','Compare each ratio σᵧ/E with the imposed fractional extension.','strain-limit'],
     ['Neither','Strip B builds stress more slowly. Evaluate the stress along its initial loading line.','strain-limit']],
    'The fixture prescribes a movement. Equal strain can generate different stresses in the two materials.',
    'Use the yield strain σᵧ/E with both quantities in MPa.',
    `A reaches yield at 400/200000 = 0.20%. B reaches yield at 250/50000 = 0.50%. Only B stays elastic at the requested ${b?'0.40':'0.30'}%.`,
    {purpose:'model',figure:table(['Strip','Modulus (GPa)','Yield (MPa)'],[['A',200,400],['B',50,250]],'Fictional material cards for two straight strips.')}), ({pick})=>{
    const E=pick(200,70,120,100), yieldStress=pick(250,140,300,200), motion=pick(.18,.25,.30,.16)
    const L=motion*E*1000/yieldStress
    return calc(
      `An elastic pull strip must take up ${motion} mm of travel. Its modulus is ${E} GPa and its first yield stress is ${yieldStress} MPa. What original length puts the strip exactly at first yield at full travel?`,
      'mm',L,[
        [L/1000,'The modulus is in gigapascals and first yield is in megapascals. Bring both to one stress unit before dividing.','scale'],
        [motion*yieldStress/(1000*E),'For a fixed extension, a lower allowed strain requires a longer strip. Check which way the ratio acts.','inversion'],
        [L+motion,'The engineering strain uses the unloaded length. The size at full travel includes an extra extension.','reference']],
      'Find the strain at the end of the initial elastic line.',
      'Set motion divided by original length equal to yield stress divided by the elastic modulus.',
      `First yield occurs at ${fmt(yieldStress/(10*E))}% strain. Spreading ${motion} mm over ${fmt(L)} mm produces that strain. A longer strip would stay below first yield under the same travel.`,
      {purpose:'model',label:'Original length',min:0,abs:.01,rel:0,assumptions:'Uniform axial strip loaded from zero. Linear elastic response up to the stated yield stress. No compliance elsewhere. The question asks for the threshold only.'})
  }),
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
      b?`In a tensile test, stress rises linearly from zero through ${y/2} MPa at ${e/2}% strain to ${y} MPa at ${e}%. It holds steady to 0.8% strain, then rises to ${y+30} MPa. At what stress does yielding begin?`:
        'The trace has a distinct plateau. Read the stress where yielding starts.',
      `${y} MPa`,
      [[`${y/2} MPa`,'At this reading the slope still agrees with the initial straight segment.','slope'],
       [`${y+30} MPa`,'This is a later stress after the plateau. Find the first change in slope.','yield-ultimate']],
      'Follow the initial line up from zero and mark where it first levels off.',
      'At yield onset the strain starts to grow with almost no additional stress on this specimen.',
      `The plateau begins at ${e}% strain and ${y} MPa. The later rise to ${y+30} MPa occurs after yielding.`,
      {purpose:'interpretation',figure:b?undefined:plot('Strain (%)','Stress (MPa)',[[0,0],[e/2,y/2],[e,y],[.8,y],[1,y+30]],'Tensile test with a horizontal yield segment.')})
  },
  mixed:twoApplications(({b})=>one(
    `A ${b?'leaf clip':'test strip'} has a smooth transition into plastic flow. A report specifies a 0.2% offset proof stress. How should it be located?`,
    'Shift the elastic line right by 0.2% strain and read its intersection.',
    [['Read the stress directly above 0.2% total strain.','Part of the extension is elastic. The offset refers to the intercept of the reference line.','offset'],
     ['Take 0.2% of the highest stress recorded.','The percentage is a strain offset on the horizontal axis.','dimension'],
     ['Read the point where the stress is largest.','Peak engineering stress and offset yield stress mark different parts of a tensile test.','yield-ultimate']],
    'Mark 0.002 on the fractional strain axis at zero stress.',
    'Slide the initial elastic line right by that strain without changing its slope.',
    'Read stress where the shifted elastic line crosses the measured loading curve. This defines a repeatable proof stress when there is no sharp yield point.',
    {purpose:'model',source:'https://www.ae.msstate.edu/vlsm/materials/strength_chars/yield.htm'}), ()=>one(
    'Two unloaded coupons retain the same total extension after testing. Their original gauge lengths differ. Which comparison would establish whether the permanent strains match?',
    'Divide each residual extension by its own original gauge length.',
    [['Compare only the maximum applied forces.','Peak load leaves out the original size and how much elastic recovery occurred.','yield'],
     ['Divide each extension by the final unloaded length.','Use the reference length before the test for engineering strain.','reference'],
     ['Compare the initial elastic slopes.','The slope controls recoverable strain per unit stress. The permanent extension also depends on loading history.','strength-stiffness']],
    'Read the remaining extension at zero force.',
    'Use the same denominator as for the original engineering strain.',
    'The residual reading is the permanent extension after recovery. Normalizing it by the original gauge length lets different specimens be compared.',
    {purpose:'model'})),
  exam:({b,pick})=>{
    const i=laterRecord(pick,'every')
    const actual=[30,45,70,b?24:18,b?12:36][i]
    const initial=[100,100,100,b?47.8:74.9,b?37.95:125.8][i]
    const recovery=[20,20,20,b?16:9,b?8:14][i]
    return one(
      `A coupon starts at ${initial} mm. Read the load cycle and identify its permanent elongation after full unloading.`,
      `${fmt(actual/100)} mm`,
      [[`${fmt((actual+recovery)/100)} mm`,'That is the extension at peak load. Follow the final row back to zero force.','recovery'],
       [`${(recovery/100).toFixed(2)} mm`,'This is the change during unloading. Compare the two zero-force lengths instead.','difference'],
       ['0 mm','The last gauge reading remains above its original value even after the force returns to zero.','reference']],
      'Compare the first and last measurements under the same zero load.',
      'Permanent elongation is the final unloaded length minus the original length.',
      `The last reading is ${fmt(initial+actual/100)} mm. Subtracting the initial ${initial} mm gives ${fmt(actual/100)} mm permanent extension.`,
      {purpose:'interpretation',figure:table(['Stage','Load (kN)','Length (mm)'],[['Start',0,initial],['Peak',b?8:6,fmt(initial+(actual+recovery)/100)],['Unload',0,fmt(initial+actual/100)]],'Three readings over one cycle.')})
  }
})


const bars=book('https://mechref.engr.illinois.edu/sol/axial.html','Small-strain linear elastic bars with uniform sections and centered axial loads. Ignore self-weight, joint compliance and thermal changes unless stated. Positive force extends a bar.',{
  diagnostic:diagnosticPair(({b})=>one(
    `A tension tie is shortened to ${b?'a third':'half'} its original length while area and material stay fixed. What happens to its axial stiffness?`,
    b?'It triples.':'It doubles.',
    [['It stays the same because the alloy is unchanged.','The alloy sets E. The length determines how much extension accumulates under a fixed force.','strength-stiffness'],
     [b?'It falls to a third.':'It halves.','A shorter gauge extends less under the same load. Compare force per unit extension.','inversion'],
     ['The force must be known first.','The straight-line force-to-extension ratio stays constant in the stated elastic range.','model-scope']],
    'Imagine the original tie divided into equal pieces, each carrying the same tensile load.',
    'Use k = EA/L. Only the denominator changes.',
    `The shorter member stretches ${b?'one third':'half'} as much per newton. Its stiffness is therefore ${b?'three':'two'} times as large.`),({b})=>one(
    `An elastic tie of length 60 mm is replaced by one of length ${b?150:90} mm. Material and area stay fixed. What happens to the axial stiffness?`,
    b?'It falls to two fifths of its old value.':'It falls to two thirds of its old value.',
    [['It stays the same because the alloy is unchanged.','Material stiffness sets the strain per unit stress. A longer tie accumulates that strain over more length.','strength-stiffness'],
     [b?'It grows to 2.5 times its old value.':'It grows to 1.5 times its old value.','That factor describes the increase in extension for the same pull. Stiffness is force per unit extension.','inversion'],
     ['The force must be known first.','The slope of a linear force versus extension relation does not depend on the test force.','model-scope']],
    'Measure out each tie in 30 mm sections. Compare the extensions under the same pull.',
    'Under one common force the extensions add. Compare the force per millimeter of extension.',
    `The longer tie extends ${b?'2.5':'1.5'} times as much under a given pull. Its stiffness is 60/${b?150:90} = ${b?'2/5':'2/3'} of the original.`)),
  concept:twoApplications(({b})=>one(
    `Parallel bars A and B connect the same two rigid plates. Their stiffnesses differ. The plates move apart by ${b?0.3:0.2} mm along the bars without rotating. What must the two bars share?`,
    'Equal extension',
    [['Equal force','The same movement requires more force from the stiffer member.','compatibility'],
     ['Equal normal stress regardless of material','The stress also depends on modulus and initial gauge length.','force-stress'],
     ['Equal increase in stiffness','Linear elastic stiffness remains fixed during this motion. The plates impose a displacement.','stiffness']],
    'Mark the ends of each bar on the two plates.',
    'Each moving end advances with the same rigid plate. Neither end slides in its mount.',
    `Both bars lengthen by ${b?0.3:0.2} mm. That geometric requirement is compatibility. Each force then follows from that bar’s own stiffness.`), ()=>one(
    'Two unlike straight bars are joined end to end. A pull stretches the pair slowly. No load acts at the joint. Which quantity has the same magnitude in both segments?',
    'Axial force',
    [['Elastic extension','Each extension depends on that segment’s stiffness. Equal force can stretch the softer bar farther.','compatibility'],
     ['Average stress regardless of area','Dividing the transmitted force by different areas gives different stresses.','area'],
     ['Elastic strain regardless of material','The modulus and cross section both enter the strain.','stiffness']],
    'Isolate the unloaded connection.',
    'The two axial actions at the connection must balance.',
    'The common force passes through both sections. Different stiffnesses change how the overall extension is shared.')),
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
      `Two initially unstressed parallel bars of stiffness ${k} and ${2*k} kN/mm support a rigid plate. A frictionless guide allows only axial translation. A note splits a ${F} kN tensile load equally. Find the force in each bar.`,
      [['Softer bar','kN',F/3],['Stiffer bar','kN',2*F/3]],[
        [[F/2,F/2],'Those forces balance the total but stretch the two bars by different amounts. The guide forbids that motion.','compatibility'],
        [[2*F/3,F/3],'At equal travel, the stiffer bar develops more force. Check the order of the readings.','inversion']],
      'Both bars stretch by the same amount because the plate cannot tilt.',
      'The force ratio must match the stiffness ratio. The two forces add to the applied load.',
      `A common travel of ${fmt(F/(3*k))} mm gives ${F/3} kN in the softer bar and ${2*F/3} kN in the stiffer bar. The guide prevents rotation.`,
      {purpose:'interpretation'})
  },
  exit:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const k1=pick(12,16,18), k2=pick(6,8,12), extension=pick(.75,.6,1.2)
    const load=extension/(1/k1+1/k2)
    return calc(
      `Two elastic ties with stiffnesses ${k1} and ${k2} kN/mm are joined end to end. A screw imposes ${extension} mm of total extension. What tension does the joint transmit?`,
      'kN',load,[
        [extension*(k1+k2),'Adding stiffnesses would suit ties stretched equally in parallel. Here the two extensions sum to the screw motion.','series-parallel'],
        [extension*k2,'This assigns the entire extension to the softer tie. The stiffer tie also stretches.','compatibility']],
      'Both ties carry the same force. Express each extension using that shared force.',
      `Solve F/${k1} + F/${k2} = ${extension} with F in kN.`,
      `The common tension is ${fmt(load)} kN. The two extensions are ${fmt(load/k1)} and ${fmt(load/k2)} mm. Their sum recovers ${extension} mm.`,
      {label:'Joint tension',min:0})
  }),
  transfer:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const rig=pick(24,15,20), total=pick(8,10,15), bar=rig*total/(rig-total)
    return calc(
      `A load frame and a tie deform in series. The measured stiffness at the crosshead is ${total} kN/mm. With a rigid replacement tie, the machine alone measures ${rig} kN/mm. Infer the actual tie stiffness.`,
      'kN/mm',bar,[
        [rig-total,'The same force passes through both components. Their extensions add. Work in extension per unit force.','series-parallel'],
        [total,'A finite frame stiffness makes the installed pair softer than the tie by itself.','boundary'],
        [rig*total/(rig+total),'That result would make the tie softer than the pair. Take the frame deformation out of the measured total.','sign']],
      'Imagine applying 1 kN and compare how far the crosshead travels in the two tests.',
      `Tie extension per kilonewton equals 1/${total} − 1/${rig} mm. Convert that compliance back to stiffness.`,
      `Removing the machine compliance gives ${fmt(1/bar)} mm/kN. The reciprocal is ${fmt(bar)} kN/mm. Combining this tie with the frame would reduce the assembly stiffness to ${total} kN/mm.`,
      {label:'Tie stiffness',min:0,assumptions:'One axial force passes through a linear elastic frame and tie. The replacement has negligible extension. Both runs use identical connections without slip.'})
  }),
  test1:({b,pick})=>{
    const F=pick(4,9,12), d=b?.4:.2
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
  mixed:twoApplications(({b})=>match(
    `A ${b?'fixture':'test head'} uses three distinct load paths. Match each arrangement to its geometric or force constraint.`,
    [['Bars end to end without an intermediate load','Equal axial force'],['Parallel ties between translating plates','Equal extension'],['Heated bar between fixed stops','Zero net extension']],
    'The junction between series bars is free to move. Two parallel ties share the end motion.',
    'Follow the force through a series chain. Follow the displacement across a pair of plates.',
    'The fixed stops prevent a total length change even when free thermal strain is nonzero.',
    'Series force follows equilibrium at the joint. Parallel extension follows the plate motion. Fixed stops constrain the sum of elastic and thermal length changes.'), ()=>match(
    'Three separate changes are made to one uniform elastic tie. Match each change to the resulting axial stiffness.',
    [['Double only the area','Twice the original stiffness'],['Double only the length','Half the original stiffness'],['Double both area and length','Original stiffness']],
    [[0,1,'The area and length enter opposite sides of the ratio. Keep the material fixed.'],
     [1,2,'At the same force a longer tie stretches farther. To preserve stiffness when length doubles, the area must change too.','strength-stiffness']],
    'Write stiffness as EA/L and compare each modified expression with the original.',
    'The last modification changes numerator and denominator by the same factor.',
    'Doubling the area doubles force per unit extension. Doubling the length halves it. Applying both changes restores the original ratio.')),
  exam:examRetake(({b})=>one(
    `Two identical tension links connect rigid guided plates. A third identical link is installed alongside them without slack. The same total force is applied again. What happens to the plate movement?`,
    'It falls to two thirds of its old value.',
    [['It rises by half.','More parallel load paths resist the same movement more strongly.','inversion'],
     ['It falls to one third of its old value.','Compare three links with the two already installed. The original stiffness was 2k.','reference'],
     ['It stays fixed because the material is unchanged.','The material modulus is unchanged. Count how many links now carry the force.','stiffness']],
    'The guided plate gives every link the same extension.',
    'The combined stiffness increases from 2k to 3k.',
    'For fixed force F the motion changes from F/(2k) to F/(3k). The new-to-old ratio is 2/3.',
    {figure:table(['Test','Link count','Pull (kN)'],[['Before',2,b?12:9],['After',3,b?12:9]],'Total force held fixed.')}), ()=>one(
    'A tensile link is cut at midlength and joined again with a perfectly rigid connector of negligible length. The two half-length segments remain in line. Under the same pull, what happens to total elastic extension?',
    'It stays the same.',
    [['It halves because each segment is shorter.','Each half stretches half as far as the original link. Add both extensions along the load path.','series'],
     ['It doubles because both segments carry the full pull.','Both transmit the same force, but their combined length remains the original length.','length'],
     ['It falls to one quarter because the force also halves.','An in-line joint transmits the force from one piece to the next. Force splitting requires separate parallel paths.','parallel']],
    'Isolate the connector and balance the pulls from its two sides.',
    'Each segment carries the same force with the same material and area. Its extension is proportional to its length.',
    'The halves extend by FL/(2EA) each. Their sum FL/(EA) matches the extension before cutting. Real connector compliance would add a separate contribution.')),
})


const twist=book('https://mechref.engr.illinois.edu/sol/torsion.html','Uniform solid circular shaft under pure elastic torque. Saint-Venant torsion away from load introduction. Ignore keyways, shoulders and warping restraint. Use magnitudes unless a direction is specified.',{
  diagnostic:twoApplications(({b})=>one(
    `A ${b?'brass':'steel'} drive shaft carries torque. Where is the torsional shear stress largest on a cross section?`,
    'At the outside radius',
    [['At the centerline','Material at the center has zero radius. Follow the circumferential displacement as radius grows.','radius'],
     ['At half radius','For circular elastic torsion the shear stress rises linearly from zero to the rim.','radius'],
     ['Uniform over the whole section','The material near the axis and the outer surface travel different arcs for the same twist.','distribution']],
    'Mark two points on one radius and turn the next section by a small angle.',
    'Local shear stress is proportional to radius at a given torque and polar moment.',
    'A longer radius sweeps a longer arc. In elastic circular torsion τ = Tr/J, so the outer surface has the largest stress.'), ({pick})=>{
    const stress=pick(30,40,60)
    return one(
      `A solid circular shaft carries pure torque. The shear stress magnitude at the surface is ${stress} MPa. What is it halfway from the center to the surface?`,
      `${stress/2} MPa`,
      [[`${stress} MPa`,'The torque is common to the whole section. The shear stress varies with radius.','uniform'],
       [`${stress/4} MPa`,'The stress varies linearly with distance from the shaft axis. Squaring the radius ratio overcorrects it.','exponent'],
       ['0 MPa','The center has zero radius. This point sits a finite distance from the axis.','axis']],
      'The stress is zero on the shaft axis.',
      'At fixed torque and section, τ = Tr/J is proportional to r.',
      `The local radius is half the outer radius, so the shear stress magnitude is ${stress}/2 = ${stress/2} MPa.`)
  }),
  concept:({b})=>one(
    `A shaft is lengthened by a factor of ${b?3:2} with the same diameter, material and transmitted torque. What changes?`,
    `Twist grows ${b?3:2}× and peak stress stays fixed.`,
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
  transfer:twoApplications(({pick})=>{
    const phi=pick(.45,.6,.35), r=pick(100,80,150)
    const d=pick(20,24,25), replacement=pick(22,27,30), rise=pick(20,40,25)
    const ratio=1+rise/100
    // Any common length and G cancel. Use a 1 m reference shaft with
    // G = 80 GPa and a 1 N·m baseline to compare elastic twist.
    const change=shaft(ratio,1,80e9,replacement/1000).twist/shaft(1,1,80e9,d/1000).twist
    const old=r*phi*Math.PI/180, offset=old*change
    return calc(
      `A label drum lags its drive by ${phi}° at steady load. The shop fits a thicker solid shaft, and running torque rises ${rise}%. How far behind its unloaded registration mark is the drum rim now? Give the arc length.`,
      'mm',offset,[
        [old,'That arc belongs to the original shaft and load. Compare the two elastic twists.','old-lag'],
        [old*ratio,'The load change increases twist at fixed stiffness. The diameter changes too.','shaft-change'],
        [old*ratio*(d/replacement)**3,'The cube of diameter appears in the outer shear stress. The registration mark responds to twist. Check the polar second moment.','twist-power'],
        [r*phi*change,'This multiplies the radius by an angle in degrees. One turn is 360° or 2π radians.','arc-units']],
      'Use the old lag as a measurement of elastic twist. Compare the torques and torsional stiffnesses.',
      'For a solid shaft, twist scales as T/d⁴ at fixed length and shear modulus. Convert the revised angle to radians before finding the arc.',
      `The new lag is ${phi}° × ${ratio} × (${d}/${replacement})⁴ ≈ ${fmt(phi*change)}°. At the rim this gives ${r} × ${fmt(phi*change)} × π/180 ≈ ${fmt(offset)} mm. This is a fixed phase offset at steady load. It does not accumulate each revolution.`,
      {revision:2,label:'Rim offset',min:0,seconds:120,
        assumptions:'Both shafts are solid and circular. They have the same length and shear modulus and stay elastic. Only shaft twist contributes to lag. The rigid drum has the same radius in both runs.',
        figure:apparatus('drum',[['Original shaft diameter (mm)',d],['Replacement diameter (mm)',replacement],['Drum radius (mm)',r]],'Original and replacement shafts fitted to the same drum.')})
  }, ({pick})=>{
    const diameter=pick(18,22,25), drive=pick(45,60,80), extraction=pick(15,20,25), L=pick(.6,.4,.5)
    const upstream=shaft(drive,L,80e9,diameter/1000).twist, downstream=shaft(drive-extraction,L,80e9,diameter/1000).twist
    const degrees=180/Math.PI
    return calc(
      `A drive supplies ${drive} N·m to a shaft of diameter ${diameter} mm and total length ${2*L} m. A pulley at midlength takes ${extraction} N·m. A second pulley at the far end takes the balance. Find the total elastic twist between the motor and far pulley for G = 80 GPa.`,
      '°',(upstream+downstream)*degrees,[
        [2*upstream*degrees,'This sends full motor torque through both halves. The first pulley removes some torque.','cut'],
        [2*downstream*degrees,'The motor-side half supplies both pulleys. Only the far half carries the smaller torque.','cut'],
        [upstream+downstream,'The shaft law returns radians. Convert the accumulated angle to degrees.','angle']],
      'Cut the shaft once in each half. Which loads lie beyond each cut?',
      'Calculate TL/(GJ) for each segment using its own transmitted torque, then add the two angles.',
      `The near half carries ${drive} N·m and the far half carries ${drive-extraction} N·m. Their twists are ${fmt(upstream*degrees)}° and ${fmt(downstream*degrees)}°, adding to ${fmt((upstream+downstream)*degrees)}°. Moving both takeoffs to the far end would restore full torque along both halves.`,
      {label:'Total twist',min:0,assumptions:'Steady rotation, negligible losses, same resisting sense at each pulley. Uniform solid circular elastic shaft. Ignore bending and local keyway stresses.'})
  }),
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
    const a=pick(12,16,20), r=b?pick(1.5,1.75,1.2):pick(2,1.25,1.8)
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
  mixed:twoApplications(({b})=>many(
    `A ${b?'servo':'drum'} shaft passes its shear limit but twists too far. Which changes alone reduce twist at the same torque without increasing shear stress?`,
    ['Shorten the unsupported torque path.','Use a higher shear modulus with the same geometry.','Increase the solid diameter.'],
    [['Use a higher yield strength with unchanged shear modulus and dimensions.','Strength changes the stress margin. Inspect the properties in TL/(GJ).','strength-stiffness'],
     ['Reduce the diameter to lower mass.','A smaller shaft reduces J and raises both twist and rim stress.','stress-twist']],
    'Check torque, length, shear modulus and polar moment one at a time.',
    'Shear follows Tc/J. Twist follows TL/(GJ). Check which quantities appear in both.',
    'Shortening the torque path or increasing G reduces twist without affecting stress. Increasing diameter lowers both readings.',
    {purpose:'model'}), ()=>many(
    'A constant torque passes through a solid circular shaft. Which individual changes lower the largest torsional shear stress?',
    ['Increase the shaft diameter.','Divide the torque equally between two identical shafts of the original diameter.'],
    [['Shorten the shaft without changing diameter.','Length alters the accumulated twist. Each cross section still transmits the same torque.','stress-twist'],
     ['Raise the shear modulus while holding the geometry and torque fixed.','A higher modulus reduces the strain needed to carry a given stress. The stress follows torque and geometry.','strength-stiffness']],
    'Compare torque per shaft and the radius dependence of the circular stress formula.',
    'For each shaft, peak shear is 16T/(πd³).',
    'Increasing d lowers peak shear. Two shafts sharing the total torque equally each carry half of it, which halves their individual peak stress.',
    {purpose:'model'})),
  exam:examRetake(({b})=>one(
    `A ${b?'hexagonal':'rectangular'} drive extension replaces a round shaft. A worksheet uses the new polar second moment in the circular formula τ = Tr/J. What should the analyst do?`,
    'Use the torsional stress field for the actual shape.',
    [['Use the distance to the farthest corner as r.','The linear radial stress law depends on the circular section. A corner is not generally the peak shear location.','model-scope'],
     ['Keep the round-shaft result whenever the areas match.','Equal area alone does not preserve torsional rigidity or the shear distribution.','mass-geometry'],
     ['Replace J by the weak-axis bending moment of area.','One bending axis cannot represent torsion of a general section.','section-property']],
    'Examine the shape of the end face after a small twist. A noncircular cross section can warp.',
    'For general sections the torsion constant and the stress field depend on shape and restraint.',
    'The circular law relies on the symmetry of a round shaft. Use a section-specific torsion constant for the stiffness and the appropriate stress solution for that shape.',
    {purpose:'model',assumptions:'Uniform, linear elastic material under pure torque. The section has no holes. Consider a region away from the ends.'}), ()=>one(
    'A redesign adds a small-radius shoulder to a circular shaft at its bearing seat. The transmitted torque stays unchanged. Which model best addresses the peak shear stress close to that shoulder?',
    'Resolve the transition or use a matching stress concentration factor.',
    [['Use the smaller uniform section’s nominal stress as the exact peak.','That section gives a useful nominal stress. The abrupt geometry disturbs the local field.','local'],
     ['Average the two diameters before evaluating the uniform formula.','Averaging removes the very change of section that concentrates the stress.','geometry'],
     ['Infer the peak from the measured twist of the complete shaft alone.','Total twist combines deformation along the whole shaft and can miss a highly localized peak.','local-global']],
    'Decide whether the requested quantity is local to the shape change.',
    'A torsion formula for a uniform cylinder assumes a section away from load introduction and abrupt changes.',
    'The shoulder changes the local stress field. A resolved transition model or a concentration factor for the measured geometry and torsional loading addresses that peak.',
    {purpose:'model',source:'https://huginn.eng.umd.edu/ebooks/ENES220_2018/resources/_pdfs_/Chapter_9_rev_6_5th_ed_11_6_2017-RJB_and_JWD_6.pdf',assumptions:'Elastic circular shaft with two different diameters and a small measured fillet at the shoulder. Only steady torque acts.'}))
})

export default withChecks({'05-01':stress,'05-02':yieldPoint,'05-03':bars,'05-04':twist} satisfies Chapter,checks,variations,reviews,followups)
