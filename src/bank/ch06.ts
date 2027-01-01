import {withChecks} from './checks/attach'
import variations from './checks/variations06'
import reviews from './checks/reviews06'
import checks,{followups} from './checks/ch06'
import { beam } from '../rail/model'
import { euler, ix, reactions } from '../rigs/physics'
import { book, twoApplications, examRetake, laterRecord, practiceRetake, calc, design, fmt, many, match, one, order, plot, sketch, slider, table, vector } from './author'
import type { Chapter } from './author'

const support = 'Prismatic elastic member on a pin and roller. Small deflections, no self-weight, shear deformation or dynamic effects. Loads act vertically through the section center.'
const tables = 'https://www.purdue.edu/freeform/me323/wp-content/uploads/sites/2/2024/02/ME-323-Craig-Superposition-Tables.pdf'
const bending = 'https://mechref.engr.illinois.edu/sol/bending.html'

const rail = book(tables,support,{
  diagnostic: ({b}) => one(
    b?'The client wants the same deflection with twice the central payload. Which change alone works?':'The camera rig must sag half as much under the same central load. Which change alone works?',
    b?'Double the second moment of area':'Double the elastic modulus',
    [
      ['Double the material’s yield stress','The beam stays elastic. Yield stress marks a limit, while the slope of the elastic stress–strain line sets stiffness.','strength-stiffness'],
      ['Double the span','Moving the supports apart increases both the arm of each reaction and the length over which the beam bends.','span'],
      [b?'Halve the elastic modulus':'Halve the section’s second moment','Less resistance to curvature makes the error grow.','inversion'],
    ],
    'Compare the applied load with the beam’s resistance to curvature.',
    'With a center load and fixed span, sag scales with P/(EI).',
    b?'Twice the load and twice I keep P/(EI) unchanged. Strength alone does not change elastic compliance.':'Doubling E doubles EI. With the same force and span, center sag falls by half. The yield stress does not enter this prediction.',
    {purpose:'model',source:bending}),
  concept:twoApplications(({b}) => one(
    `A uniform ${b?'solid square bar':'square tube with equal wall thicknesses'} turns 90° about its long axis in compatible supports. The camera returns to midspan. Why is the sag unchanged?`,
    'The area occupies the same distances from the horizontal neutral axis.',
    [
      ['Keeping the mass fixed always keeps the sag fixed.','A flat ruler keeps its mass on edge and becomes harder to bend downward. Trace where the material goes.','mass-geometry'],
      ['Equal support reactions force equal deflection.','Equal reactions give the same moment diagram here. Curvature also depends on how the section resists bending.','equilibrium-stiffness'],
      ['The outer fibers carry no normal stress.','In bending, fibers farthest from the neutral axis stretch or shorten the most.','axis'],
    ],
    'Trace the outline before and after the turn, including any opening.',
    'Each patch contributes its area times its squared distance from the neutral axis.',
    'The quarter turn maps the whole section onto itself. Neither I nor E changes, so this loading gives the same sag. Equal mass alone would not establish that.',
    {source:bending}), ()=>one(
    'A rectangular guide doubles its vertical depth while keeping its width fixed. The center load and span stay the same. What fraction of the original sag remains?',
    'One eighth.',
    [['One quarter.','That would match a fixed-area change that halves the width. The width here stays fixed.','fixed-area'],
     ['One half.','The material moves farther from the neutral axis as more area is added. Check the power on depth.','distance-power'],
     ['The entire original sag.','The reactions are unchanged. The section’s bending rigidity changes.','equilibrium-stiffness']],
    'Compare two rectangles with the same width and different heights.',
    'For a solid rectangle, I = bh³/12. At unchanged E, span and load, sag varies inversely with I.',
    'The deeper section has eight times the second moment of area. The same material and loading then produce one eighth the original sag.',
    {assumptions:support+' Same linear elastic material and a solid rectangular section.'})),
  apply: ({pick}) => {
    const P=pick(80,60,120,90,110)
    const before=beam(40,10,0.5,P)
    const after=beam(10,40,0.5,P)
    return calc(
      `An inspection sled weighs ${P} N. At midspan a 40 mm wide × 10 mm high rail sags ${fmt(before.sag)} mm. Rotate it to 10 mm wide × 40 mm high without changing anything else. What is the new downward sag?`,
      'mm',after.sag,[
        [before.sag/64,'Cubing the height ratio assumes a fixed width. The width shrinks from 40 mm to 10 mm as the rail turns.','fixed-width'],
        [before.sag/4,'A factor of four applies to the peak bending stress. Sag depends on I itself.','stress-sag'],
        [before.sag,'Identical area does not keep metal at the same distance from the neutral axis.','mass-geometry'],
      ],
      'Take a ratio to cancel the unknown modulus and span.',
      'The new I divided by the old I is (10/40)(40/10)³.',
      `The section gains (¼) × 4³ = 16 in I. Sag varies inversely with I, so ${fmt(before.sag)} mm ÷ 16 ≈ ${fmt(after.sag,6)} mm. Less sag is consistent with the larger bending stiffness.`,
      {label:'Sag',min:0,abs:.00051})
  },
  debug: ({b}) => {
    const ratio=b?3:4
    return one(
      `A solid rectangle turns on edge. Its vertical depth grows by ${ratio}× and the same central force still acts. A technician divides both sag and maximum bending stress by ${ratio**2}. Which correction is needed?`,
      `Divide stress by ${ratio} because the outer fiber moved farther from the neutral axis.`,
      [
        [`Divide both by ${ratio**3} because height is cubed.`,'At fixed area, a taller section also gets narrower.','fixed-width'],
        ['Keep the stress unchanged because the bending moment is unchanged.','The moment stays fixed. The section modulus I/c changes when the area moves away from the neutral axis.','equilibrium-stiffness'],
        ['No correction is needed. Both use the same I.','Both depend on I. The stress also depends on the distance from the neutral axis to the outer face.','stress-sag'],
      ],
      'Write a separate proportionality for each result.',
      'Sag follows 1/I, while peak stress magnitude follows c/I with c = h/2.',
      `At fixed area I grows by ${ratio**2}×, but c grows by ${ratio}×. Peak stress falls to 1/${ratio} and sag to 1/${ratio**2} of the old values. The transverse reactions are unchanged.`,
      {source:bending,purpose:'interpretation'})
  },
  exit: practiceRetake(({pick}) => {
    const P=pick(240,210,300,150), L=pick(1.2,1.6,.8,1)
    const m=beam(20,30,L/2,P,L)
    return calc(
      `A scanning head applies ${P} N at the center of a ${L} m support span. A solid rectangular guide is 20 mm across and 30 mm high. Find the magnitude of the largest bending stress.`,
      'MPa',m.stress,[
        [2*m.stress,'The neutral axis passes through the center. Measure from that axis to just one face.','axis'],
        [m.stress/2,'Check the moment from one support reaction acting over half the span.','reaction'],
        [m.stress*1.5,'This result fits the guide on its other side. Use 30 mm as the vertical depth in both I and c.','orientation'],
      ],
      'Cut under the load and evaluate the bending moment using just the left half.',
      'Use M = PL/4, I = bh³/12 and c = h/2. Convert N·m to N·mm.',
      `Each support carries ${P/2} N. M = ${fmt(m.M)} N·m. Using mm, I = 45 000 mm⁴ and c = 15 mm, so Mc/I = ${fmt(m.M*1000)} × 15 / 45 000 = ${fmt(m.stress)} N/mm² = ${fmt(m.stress)} MPa. The two faces have opposite signs.`,
      {label:'Peak magnitude',min:0,source:bending})
  },({b})=>{
    const area=b?480:500, span=b?800:750, load=b?72:60, seat=b?25:28
    const sagLimit=b?.34:.30,stressLimit=b?10.3:10
    const bySag=Math.sqrt(load*span**3/(4*200000*area*sagLimit))
    const byStress=1.5*load*span/(area*stressLimit)
    const first=Math.ceil(Math.max(bySag,byStress)), last=Math.floor(area/seat)
    const reading=(h:number)=>beam(area/h,h,span/2000,load,span/1000)
    const m=reading(first),shallow=first-1,narrow=last+1
    return design(
      `A thread guide pulls down with ${load} N at the center of a steel crossbar spanning ${span} mm. The guide needs a flat seat at least ${seat} mm wide. Choose the vertical depth of a solid rectangular section with area ${area} mm² and E = 200 GPa. Limit center sag to ${sagLimit.toFixed(2)} mm and bending stress magnitude to ${stressLimit} MPa.`,
      'rail',[area,load,span/1000,sagLimit,stressLimit,seat],[slider('Vertical depth','mm',10,24,1,12)],[first],[
        [[shallow],byStress>bySag
          ?`The sag passes at ${shallow} mm, but the outer fibers reach ${fmt(reading(shallow).stress)} MPa. Check the stress limit separately.`
          :`The bending stress passes at ${shallow} mm. The guide still drops ${fmt(reading(shallow).sag)} mm. Check the displacement limit separately.`,'stress-sag'],
        [[narrow],`The bar bends very little here, but the seat is only ${fmt(area/narrow)} mm wide. Check how much width remains as you add depth.`,'constraint'],
      ],
      'Try one shallow section and one deep section. Which reading gets worse as the depth grows?',
      'For depth h and fixed area A, the width is A/h and I = Ah²/12. Use the center load to find the least depth that meets both bending limits.',
      `Any whole depth from ${first} through ${last} mm works. In N and mm, the center sag PL³/(4EAh²) requires h ≥ ${fmt(bySag)} mm. The stress 3PL/(2Ah) requires h ≥ ${fmt(byStress)} mm. The seat sets h ≤ ${fmt(area/seat)} mm. At ${first} mm, the bar is ${fmt(area/first)} mm wide with ${fmt(m.sag)} mm of sag and ${fmt(m.stress)} MPa of peak bending stress.`,
      {purpose:'calculation'})
  }),
  transfer:twoApplications(({pick}) => {
    const d=pick(.32,.24,.45,.18,.27), limit=pick(.5,.4,.6,.3,.45), L=pick(1,2,1.5,.8,1.2)
    const max=L*Math.cbrt(limit/d)
    return calc(
      `A glass engraver loses ${d} mm of focus height solely from rail sag under its central lens. The supports are ${L} m apart. The installer can move both supports symmetrically. The lens and cross section stay the same. What is the largest support spacing that keeps error at or below ${limit} mm?`,
      'm',max,[
        [L*limit/d,'The moment rises with span, and the longer rail accumulates more rotation. Center sag grows faster than span alone.','span'],
        [L*Math.sqrt(limit/d),'The load adds one length factor through the moment arm. Integrating curvature twice adds two more.','span'],
        [L*Math.cbrt(d/limit),'The allowed error exceeds the measured sag. That leaves room to widen the spacing before reaching the limit.','inversion'],
      ],
      'Use the first focus measurement as a calibration of this rail under the same lens.',
      'With the load fixed at the center, divide the two deflection equations and solve a cubic ratio.',
      `For fixed load and section, δ₂/δ₁ = (L₂/L₁)³. At the limit L₂ = ${L} × (${limit}/${d})^(1/3) ≈ ${fmt(max,6)} m. Round down if the shop must choose a discrete spacing. Stress would need a separate check.`,
      {label:'Spacing',min:0,abs:.00051})
  }, ({pick})=>{
    const depth=pick(24,30,18), factor=pick(1.5,2,1.25), ratio=pick(1.2,.9,1.5)
    const h=depth*ratio*Math.cbrt(factor)
    return calc(
      `An inspection bridge uses a rectangular rail ${depth} mm deep. A new head multiplies its midspan load by ${factor}. The span becomes ${fmt(ratio*100)}% of its old value. Keep the rail width and material fixed. What depth reproduces the original sag?`,
      'mm',h,[
        [depth*Math.cbrt(factor),'That depth accounts for the new head only. Deflection also depends strongly on the support spacing.','span'],
        [depth*ratio,'Scaling depth with span compensates for the change of length. The new head also changes the force.','load'],
        [depth*Math.sqrt(factor*ratio**3),'A squared depth law applies at fixed area. With the same width, adding depth also adds material.','fixed-area']],
      'Compare the two center deflections. Most constants are identical in the two runs.',
      'At fixed width and material, sag scales as PL³/h³. Solve for the new depth after equating the two sags.',
      `The span ratio is ${ratio}. Holding sag fixed requires h₂/h₁ = ${ratio} × ∛${factor}. That gives ${fmt(h)} mm. Without a change in head load, depth could simply follow span.`,
      {label:'New depth',min:0})
  }),
  test1: ({b,pick}) => {
    const f=pick(40,60,80,50)
    const d=pick(.2,.3,.4,.25), ratio=b?pick(3,3.5,4,3.2):pick(2,1.5,2.5,1.8)
    const read= b ? undefined :
      plot('Center load (N)','Sag (mm)',[[0,0],[f,d],[2*f,2*d]],'Linear load test on the original rail.')
    return calc(
      b?`The original rail sags ${2*d} mm under ${2*f} N at midspan. Its replacement must carry ${fmt(ratio*f)} N with at most ${d} mm sag. Find the minimum ratio of new EI to old EI at the same span.`:
        `The replacement must limit sag to ${2*d} mm at a central load of ${fmt(2*ratio*f)} N. What minimum ratio of new EI to tested EI meets this limit at the same span?`,
      '',ratio,[
        [1/ratio,'A ratio below one describes a softer beam. Here each millimeter of sag must carry more load.','inversion'],
        [1,'Compare the load corresponding to the allowed sag with the proposed load.','load'],
      ],
      'Find the load that would produce the permitted sag in the original rail.',
      'At fixed sag and span, P/EI is fixed.',
      `${b?'Halving the original sag at the same EI halves the load. ':''}The original rail would carry ${b?f:2*f} N at the allowed deflection. The new load is ${fmt((b?f:2*f)*ratio)} N. Divide new load by old load to obtain EI₂/EI₁ = ${ratio}. Any smaller ratio misses the target.`,
      {figure:read,purpose:'interpretation',label:'EI ratio',min:0})
  },
  test2: ({b,pick}) => {
    const P=pick(100,110,120,130), area=b?600:400, L=b?1.1:1
    const sagLimit=b?.70:.50, stressLimit=b?15:16.5, minWidth=b?25:13
    const valid=Array.from({length:25},(_,i)=>i+8).filter(h=>{
      const section=beam(area/h,h,L/2,P,L)
      return area/h>=minWidth && section.sag<=sagLimit && section.stress<=stressLimit
    })
    const h=valid[0], m=beam(area/h,h,L/2,P,L)
    const range=valid.length===1?`Only ${h} mm works.`:`Any whole depth from ${h} through ${valid.at(-1)} mm works.`
    return design(
      b?'Set the vertical depth of a solid rectangular projector rail. Its width follows from its fixed area. Meet all three drawing limits.':
        `Set the depth of a solid rectangular instrument rail with area 400 mm², span 1 m and E = 200 GPa. Under ${P} N at midspan, keep sag ≤ 0.50 mm and peak stress ≤ 16.5 MPa. The rail must be at least 13 mm wide to seat the carriage.`,
      'rail',[area,P,L,sagLimit,stressLimit,minWidth],[slider('Depth','mm',8,32,1,12)],[h],[
        [[12],'At 12 mm the optics move beyond the sag limit. Increase the depth and inspect the stress too.','stress-sag'],
        [[32],'This stiff rail has too little width for the carriage. Reduce depth and recheck both bending limits.','constraint'],
      ],
      'Try both ends of the depth range. Watch the width of the seating surface.',
      'At fixed area A, I = Ah²/12 and width is A/h. More depth helps bending but leaves less width.',
      `${range} At ${h} mm depth the width is ${fmt(area/h)} mm, center sag is ${fmt(m.sag)} mm and peak stress is ${fmt(m.stress)} MPa. Beyond ${valid.at(-1)} mm the carriage loses the required seating width.`,
      {version:2,...(b?{figure:table(['Quantity','Drawing'],[['Area','600 mm²'],['Span','1.10 m'],['E','200 GPa'],['Center load',P+' N'],['Maximum sag','0.70 mm'],['Maximum stress','15 MPa'],['Minimum width','25 mm']],'Projector track requirements.')}: {})})
  },
  mixed:twoApplications(({b}) => many(
    `An elastic ${b?'inspection bed':'robot rail'} carries a single midspan load. A replacement alloy has the same dimensions but ${b?'half':'twice'} the modulus. Which readings stay the same? Select all that apply.`,
    ['Vertical support reactions','Peak bending stress magnitude'],
    [
      ['Maximum sag','The same bending moment produces a different curvature when E changes. Integrating that curvature gives sag.','strength-stiffness'],
      ['Outer-fiber strain','For the same stress, compare strain through σ = Eε.','strain-stress'],
    ],
    'Start with the quantities fixed by the external force balance.',
    'With unchanged geometry, M and I determine stress. E determines how that stress relates to strain.',
    `The reactions and moment diagram are fixed by equilibrium, so stress Mc/I is unchanged. Both sag and strain ${b?'double':'halve'} when E ${b?'halves':'doubles'}.`,
    {purpose:'model',source:bending}), ()=>many(
    'A simply supported solid rectangular rail goes from flat to upright at fixed area. Its vertical depth doubles under the same central load. Which quantities decrease?',
    ['Vertical deflection at midspan','Peak bending stress magnitude'],
    [['Left support reaction','The same load remains centered at the same span. Equilibrium still assigns half the load to each support.','equilibrium-stiffness'],
     ['Distance from the neutral axis to the outer fiber','The outer fiber lies at half the depth. That distance doubles with the depth.','axis'],
     ['Horizontal centroidal second moment','At fixed area the second moment grows with depth squared.','fixed-area']],
    'Track the bending moment, the second moment of area and the outer-fiber distance separately.',
    'The new I is four times as large and c doubles. Compare 1/I for sag and c/I for stress.',
    'The unchanged central moment acts on a section with four times the area moment. Sag falls to one quarter. The doubled distance to the outside leaves half the former peak stress.',
    {purpose:'model',source:bending})),
  exam: ({b,pick}) => {
    const h=pick(12,20,16,24), sigma=pick(24,18,30,21)
    // Cycle both loads through every section even on the assigned exam form.
    const switchLoads=pick(false,false,false,false,true,true,true,true)
    const loadFactor=b!==switchLoads?1.5:2
    // Each pair of results appears once. Across the four sections, the
    // correct stress and sag each occupy both ranks equally often.
    const stress=sigma*loadFactor/2, sag=loadFactor/4
    const ignoresDepth=pick(false,true,false,true), usesModulus=pick(false,false,true,true)
    const otherStress=ignoresDepth?sigma*loadFactor:stress/2
    const otherSag=usesModulus?loadFactor/2:loadFactor/8
    const pair=(s:number,d:number)=>`${fmt(s)} MPa and ${fmt(d)} of the former sag`
    const stressClue=ignoresDepth
      ?'Scaling stress by load alone leaves the old section modulus in place. Recalculate I/c.'
      :'Check the outer fiber distance in Mc/I. It doubles even though the area is fixed.'
    const sagClue=usesModulus
      ?'Sag uses the full second moment I. The section modulus I/c belongs in the stress calculation.'
      :'An eightfold increase in I would keep the width fixed. Here the area stays fixed.'
    return one(
      `An optical bench has a solid rectangular tie with vertical depth ${h} mm, fixed area and baseline peak stress ${sigma} MPa. The depth doubles at the same span and elastic modulus. The center load rises by a factor of ${loadFactor}. What happens to peak stress and sag?`,
      pair(stress,sag),
      [
        [pair(otherStress,sag),'The sag fits. '+stressClue,'section-stress'],
        [pair(stress,otherSag),'The stress fits. '+sagClue,'section-sag'],
        [pair(otherStress,otherSag),'Revisit both readings. '+stressClue+' '+sagClue,'section-pair'],
      ],
      'Track changes to M, c and I separately.',
      'At fixed area, doubling depth quadruples I and doubles c.',
      `Stress ratio = ${loadFactor} × 2 / 4 and sag ratio = ${loadFactor} / 4. That gives ${fmt(sigma*loadFactor/2)} MPa at the face and ${loadFactor/4} of the initial sag.`,
      {revision:2,purpose:'calculation',source:bending})
  }
})


const shear=book('https://engineeringstatics.org/Chapter_08.html','Planar static loading. Use x from the left. Positive shear is the sum of upward external forces to the left of the cut. Positive bending moment puts the lower fibers in tension. Ignore self-weight unless stated.',{
  diagnostic:({b})=>one(
    `A gauge scans across a single ${b?'upward reaction':'downward point load'} away from the beam ends. How does the shear diagram change from just left to just right?`,
    b?'It jumps up by the reaction.':'It jumps down by the load.',
    [[b?'It jumps down by the reaction.':'It jumps up by the load.','Include the new force in the signed sum of forces to the left.','sign'],
     ['It passes through without a jump.','Draw two nearby cuts. Only one left-hand segment contains the concentrated force.','cut'],
     ['It changes gradually over the rest of the span.','A gradual change requires load spread over a finite length.','distribution']],
    'Compare two cuts separated by a vanishingly small distance.',
    'Shear on the right equals shear on the left plus the new upward force, counted with its sign.',
    `The vertical force enters the left segment all at once. The shear step is ${b?'positive for the upward support reaction':'negative for the downward point load'}.`),
  concept:({b})=>one(
    `The shear reading stays at zero throughout ${b?'a central':'an unloaded'} interval. Its left end carries a bending moment of ${b?60:80} N·m. What does the moment diagram do across that interval if no couple is applied there?`,
    `It stays at ${b?60:80} N·m.`,
    [['It must drop to zero.','A flat moment line can sit above the horizontal axis. Compare its slope and its height.','slope'],
     ['It increases linearly.','A rising straight line would need a constant positive slope. The shear reading fixes that slope.','slope'],
     ['It jumps at the midpoint.','A jump in moment needs an applied couple at that location.','distribution']],
    'Take moments on a short slice with zero shear at both ends.',
    'The moment slope dM/dx equals V between concentrated actions.',
    'Zero shear means zero change in bending moment over the interval. The nonzero initial moment passes through unchanged.'),
  apply:({pick})=>{
    const L=pick(6,4,8), P=pick(180,240,360), a=L/3, x=L/2
    const {left,right}=reactions(P,L,a)
    const V=left-P, M=right*(L-x)
    return vector(
      `A horizontal beam has a pin at x = 0 and a smooth roller at x = ${L} m. A ${P} N point load acts downward at x = ${fmt(a,8)} m. Find signed shear and moment at x = ${x} m.`,
      [['Shear','N',V],['Moment','N·m',M]],[
        [[left,left*x],'The cut is beyond the point load. Include that force in the left segment.','cut'],
        [[-V,M],'Shear is the upward force sum to the left. The right reaction has the opposite sign in that balance.','sign']],
      'Find the support reactions before cutting the member.',
      'To the right of the load, V = Rₗ − P. The simple right segment gives M = Rᵣ(L − x).',
      `The reactions are ${fmt(left)} and ${fmt(right)} N. The left segment gives V = ${fmt(left)} − ${P} = ${fmt(V)} N. The right support lies ${L} − ${x} m from the cut, giving M = ${fmt(right)} × ${L-x} = ${fmt(M)} N·m.`)
  },
  debug:twoApplications(({b,pick})=>{
    const q=pick(120,160,80), L=b?4:6
    return one(
      `A draft shows a linear shear ramp and a straight sloping moment line for a ${L} m simply supported beam under ${q} N/m downward along the whole length. Which correction belongs on the sketch?`,
      'Keep linear shear. Draw a parabolic moment curve.',
      [['Make both lines straight and horizontal.','Each additional meter brings another strip of distributed load into the force sum.','distribution'],
       ['Make both diagrams parabolas.','A uniform load changes shear by the same number of newtons per meter.','slope'],
       ['Add a jump in moment at midspan.','The load is continuous. No concentrated couple acts at the center.','cut']],
      'Compare the moment slope near the left reaction with its slope at the center.',
      'A linear shear function integrates to a quadratic moment function.',
      `Shear falls from +${q*L/2} to −${q*L/2} N. Its integral starts at zero, reaches a smooth peak of ${q*L*L/8} N·m at midspan and returns to zero.`,
      {purpose:'interpretation'})
  }, ()=>one(
    'A sketch shows shear jumping at the location of a concentrated couple inside a beam. There is no transverse force there. How should that location be drawn?',
    'Continue shear smoothly and place the jump in moment.',
    [['Keep the shear jump and make moment continuous.','A shear jump requires a concentrated transverse force. The applied action here is a pure couple.','couple'],
     ['Draw jumps in both diagrams.','Balance vertical forces across a short slice around the couple. It contributes no resultant force.','equilibrium'],
     ['Keep both curves continuous.','The applied couple remains finite as the slice width shrinks. A finite change of internal moment must balance it.','cut']],
    'Isolate a thin slice containing the applied couple.',
    'Separate the slice’s vertical force balance from its moment balance.',
    'A pure couple has no transverse force, so shear is continuous. The internal bending moment changes by the couple magnitude across that location.',
    {purpose:'interpretation',assumptions:'Static planar beam. The only applied action near the station is a specified point couple. No support or point force acts there.'})),
  exit:({pick})=>{
    const L=pick(4,6,8), P=pick(80,120,150)
    const M=P*L/4
    return sketch(
      `A beam spans ${L} m between a pin and roller. A point load of ${P} N acts downward at midspan. Draw the bending moment by setting the five station values. Join adjacent readings with straight lines.`,
      'Station (m)',[0,L/4,L/2,3*L/4,L],'Moment','N·m',[0,M/2,M,M/2,0],[
        [[0,M,M*2,M,0],'Each support carries half the load. Check the moment arm and the force on the left half.','reaction'],
        [[0,-M/2,-M,-M/2,0],'The bottom fibers lengthen under this downward load. Use the stated sagging-positive sign.','sign']],
      'Both simple end supports have zero end moment. Place the maximum under the load.',
      'Before the load, the slope is P/2. Beyond it, the slope is −P/2.',
      `Moment is 0 N·m at each end support. It rises by ${P/2} N·m per meter to ${M} N·m under the load and falls at the same rate. Both quarter points reach ${M/2} N·m.`)
  },
  transfer:twoApplications(({pick})=>{
    const a=pick(.3,.45,.25,.4), W=pick(90,80,120,60), P=pick(30,60,40,50)
    return calc(
      `A horizontal arm is fixed into a wall. A lamp weighing ${W} N hangs at its free end ${a} m from the wall. The arm weighs ${P} N uniformly along that length. Find the signed internal bending moment at the wall face.`,
      'N·m',-a*(W+P/2),[
        [-a*W,'The arm’s own weight has a moment about the wall too. Place its resultant at half length.','load-center'],
        [-a*(W+P),'The head acts at the tip. The arm’s weight is spread along the span.','load-center'],
        [a*(W+P/2),'Look at the upper fibers next to a wall bracket bending downward. Those fibers stretch in this case.','sign']],
      'Cut just beyond the wall and keep the hanging part.',
      'The lamp gives a moment Wa. The arm gives Pa/2. The section bends with the top in tension.',
      `The internal moment is −(${W} × ${a} + ${P} × ${fmt(a/2)}) = ${fmt(-a*(W+P/2))} N·m. The wall reaction couple on the complete assembly has the opposite sign.`,
      {label:'Internal moment'})
  }, ({pick})=>{
    const length=pick(2,3,4), start=pick(60,100,160), end=pick(-40,-20,-80)
    const rate=(start-end)/length
    return calc(
      `A horizontal cable tray carries only a uniform downward load between two instrumented cuts ${length} m apart. The left cut reads +${start} N of shear and the right cut reads ${end} N. Find the downward load per meter.`,
      'N/m',rate,[
        [(start+end)/length,'Shear crosses zero. The total drop includes the positive starting value and the magnitude of the negative ending value.','sign'],
        [start-end,'This is the force accumulated between the cuts. Divide by their spacing to get the load intensity.','distribution'],
        [-rate,'The shear slope is negative. The question asks for the positive magnitude of the downward load.','sign']],
      'Moving from left to right sweeps up more of the downward load.',
      'The change of shear equals the signed distributed force over the interval. Use the full drop from positive to negative.',
      `The shear decreases by ${start-end} N in ${length} m. The uniform intensity is ${fmt(rate)} N/m downward. Starting at +${start} N and subtracting that total recovers ${end} N.`,
      {label:'Downward intensity'})
  }),
  test1:({b,pick})=>{
    const V=pick(30,50,80), L=b?3:2, M=pick(60,90,120)
    return calc(
      b?`At the first station, M = ${M} N·m. Over the next ${L} m, shear falls linearly from +${V} N to zero. There are no applied couples. Find the moment at the last station.`:
        `At x = 0 the moment is ${M} N·m. Use the straight shear trace to calculate M at x = 2 m.`,
      'N·m',M+V*L/2,[
        [V*L/2,'The triangular area gives the change. Include the moment already present at the first station.','initial-condition'],
        [M+V*L,'The shear declines to zero. The rectangle at the peak height encloses too much area.','integration']],
      'The area below shear and above the axis contributes positive moment change.',
      'Calculate half the base times the triangle height and add the initial moment.',
      `The moment gain is ${L} × ${V}/2 = ${L*V/2} N·m. Add ${M} N·m to obtain ${M+L*V/2} N·m.`,
      {purpose:'interpretation',label:'Final moment',figure:b?undefined:plot('x (m)','Shear (N)',[[0,V],[L,0]],'Linear shear segment with no applied couples.')})
  },
  test2:({b,pick})=>{
    const L=b?6:4, a=L/4, P=pick(80,100,110)
    return calc(
      b?'A lighting bridge has the two identical loads shown in the schedule. Find the maximum bending moment.':
        `A simply supported 4 m rail carries two downward lights of ${P} N each at x = 1 and 3 m, measured from the left end. Find the maximum bending moment.`,
      'N·m',P*a,[
        [P*L/2,'This places the entire lighting load at the midpoint. That replacement preserves reactions but changes the internal moments.','load-center'],
        [0,'Between the lights, shear vanishes. The moment reached at the first light carries through the gap.','slope']],
      'Use symmetry to find the two reactions. Follow shear past the first light.',
      'Each reaction is P. At the first load M = Pa. The next interval has zero shear.',
      `Each end supplies ${P} N. Moment rises to ${P*a} N·m at x = ${a} m, stays constant between lights and then falls to zero.`,
      {label:'Peak moment',...(b?{figure:table(['x (m)','Feature'],[[0,'Pin'],[a,P+' N down'],[L-a,P+' N down'],[L,'Roller']],'Bridge station schedule.')}:{})})
  },
  mixed:twoApplications(({b})=>match(
    `While reviewing a ${b?'gantry':'catwalk'} diagram, pair each feature with its direct cause. Use interior points away from supports.`,
    [['Jump in shear only','Transverse point load'],['Jump in moment only','Applied point couple'],['Sloping linear shear throughout an interval','Uniform nonzero load']],
    [[0,1,'A point force changes shear immediately. A free couple changes moment without adding a net vertical force.','couple']],
    'Draw a short slice enclosing each concentrated action.',
    'As the slice shrinks, ordinary distributed loading contributes a vanishing force. A point force or couple still contributes a finite change.',
    'A point force jumps shear, a point couple jumps moment and uniform distributed loading gives constant shear slope.'), ()=>match(
    'Match a steady shear reading in an unloaded interval to the resulting moment trace as x increases. No couples act inside the interval.',
    [['Positive constant shear','A straight line rising to the right'],['Zero shear','A horizontal line'],['Negative constant shear','A straight line falling to the right']],
    'Moment can be positive while decreasing. Use shear to infer slope.',
    'Ask how much moment is gained or lost across a small positive distance.',
    'The local relation is dM/dx = V. A constant derivative gives a straight line.',
    'Positive shear increases moment with x. Zero shear preserves the incoming moment. Negative shear decreases it. None of the three readings alone sets the starting height.')),
  exam:({b,pick})=>{
    const i=laterRecord(pick,'every')
    if(i>=3){
      const x=i===3?(b?1.25:1.5):(b?2.25:2.5),P=b?48:30
      return one(
        'There are no applied couples on this segment. Which statement follows from the shear readings?',
        `The moment has a local minimum at x = ${x} m.`,
        [[`The moment must be zero at x = ${x} m.`,'Zero shear fixes the slope there. To find a moment value, start from a known moment at another station.','slope'],
         [`The moment has a local maximum at x = ${x} m.`,'Shear is negative before the crossing. Which way is the moment changing on that side?','sign'],
         ['The moment jumps where shear crosses zero.','Shear changes continuously through zero here. A concentrated couple would be needed for a jump in the moment.','cut']],
        'Use the shear sign to predict whether moment rises or falls between each pair of stations.',
        'The slope of the moment curve equals the shear. Read the sign on each side of the zero.',
        `Moment falls where V is negative and rises where V is positive. The turn at x = ${x} m is a local minimum. Its value depends on the moment entering this segment.`,
        {purpose:'interpretation',figure:plot('x (m)','Shear (N)',[[0,-P],[x,0],[3*x,2*P]],'Shear measurements along a rail.')})
    }
    const x=[1,2,3][i], P=b?80:60
    return one(
      'There are no applied couples on the plotted segment. Which statement follows from this shear record?',
      `The moment has a local maximum at x = ${x} m.`,
      [[`The moment must be zero at x = ${x} m.`,'The vertical axis gives shear. That determines the slope of the moment curve. Its height also depends on the starting moment.','slope'],
       [`The moment has a local minimum at x = ${x} m.`,'Trace moment from left to right while shear is positive, then negative.','sign'],
       ['The moment jumps where shear crosses zero.','A moment jump requires a concentrated couple. None is specified.','cut']],
      'Use the slope of the moment curve on either side of the crossing.',
      'Where V goes from positive to negative, M goes from rising to falling.',
      `The sign of V changes from positive to negative at ${x} m. The bending moment peaks there. The actual peak value would require a reference moment.`,
      {purpose:'interpretation',figure:plot('x (m)','Shear (N)',[[0,P],[x,0],[2*x,-P]],'A continuous declining shear segment.')})
  }
})


const area=book('https://engineeringstatics.org/Chapter_10.html','Uniform section material. Coordinates are measured vertically from the stated datum. I refers to area about a horizontal axis, with no overlap between component areas.',{
  diagnostic:twoApplications(({b})=>one(
    `The same ${b?'flange':'strip'} sits twice as far from a fixed axis. How does its parallel-axis term Ad² change?`,
    'It quadruples.',
    [['It doubles.','The area stays fixed. The distance appears twice in the product.','distance-power'],
     ['It stays fixed.','The strip’s own centroidal term stays fixed, but its offset has changed.','axis'],
     ['It increases eightfold.','Only the offset changes here. The shape and height of the strip are fixed.','geometry']],
    'Compare a strip at d with the same strip at 2d.',
    'Divide A(2d)² by Ad².',
    'Both factors of d double. The offset term grows by four, while the strip’s own centroidal second moment remains the same.'), ()=>one(
    'A rectangular cross section doubles in width while its vertical depth stays fixed. How does its second moment of area about the horizontal centroidal axis change?',
    'It doubles.',
    [['It grows eightfold.','The dimension raised to the third power is perpendicular to this axis. The depth has stayed fixed.','axis'],
     ['It grows fourfold.','Each element’s distance from the axis stays the same. The amount of area doubles.','scaling'],
     ['It stays the same.','The new width adds area above and below the axis at finite distances. Both sides contribute positively.','area']],
    'Picture an identical rectangle beside the first one.',
    'The two rectangles share the same horizontal centroidal axis. Their area moments add.',
    'Every strip at height y has twice the area. Its contribution y² dA doubles, so the section moment doubles.')),
  concept:twoApplications(({b})=>one(
    `Two equal-area strips lie the same distance ${b?'above and below':'on opposite sides of'} a horizontal axis. Which statement correctly describes their area moments about that axis?`,
    'Their first moments cancel. Their second moments add.',
    [['Both first and second moments cancel.','A patch below the axis has a negative y but positive y².','sign'],
     ['Both first and second moments cancel only if the strips touch.','The moments depend on area and location relative to the axis. No shared edge is needed.','axis'],
     ['First moments add and second moments cancel.','Inspect Ay and Ay² for the lower strip. Only one keeps a negative sign.','distance-power']],
    'Take one strip at +d and the other at −d.',
    'The first moment uses signed y. The second moment uses y².',
    'The two signed first moments sum to zero, placing their combined centroid on the axis. Each second moment is positive for a strip of finite area.'), ()=>one(
    'A small patch of cross-sectional area moves from just above a horizontal axis to the mirrored position equally far below it. Which contribution changes sign?',
    'The first area moment only.',
    [['The second area moment only.','Squaring a negative distance makes the contribution positive.','distance-power'],
     ['Both area moments.','The first power of signed distance changes sign. The second power does not.','sign'],
     ['Neither area moment.','The first moment uses the signed height, so opposite sides have opposite signs.','distance']],
    'Keep the same patch area during the reflection.',
    'Compare y dA and y² dA after replacing y by −y.',
    'The first moment changes sign because y changes sign. Squaring the height removes that sign in the second moment.')),
  apply:({pick})=>{
    const w=pick(15,30,20,36), h=pick(45,60,30,20)
    const I=ix(w/1000,h/1000)*1e12
    return calc(
      `A rectangular rail section is ${w} mm wide and ${h} mm high. Find I about the horizontal axis through its center.`,
      'mm⁴',I,[
        [ix(h/1000,w/1000)*1e12,'That value belongs to the vertical centroidal axis. Identify the dimension perpendicular to the requested axis.','axis'],
        [I*4,'That larger value belongs to the bottom edge. The requested line passes through the center.','axis'],
        [w*h,'Width times height is an area. The second moment also weights squared distance.','dimension']],
      'A horizontal centroidal line divides the height into two equal halves.',
      'Use bh³/12 with the vertical dimension cubed.',
      `I = ${w} × ${h}³ / 12 = ${fmt(I,8)} mm⁴. A vertical-axis calculation would cube ${w} instead.`,
      {min:0,label:'Second moment'})
  },
  debug:({pick})=>{
    const h=pick(20,30,40,50), w=pick(10,15,20,25), A=h*w
    const I=ix(w/1000,h/1000)*1e12
    return calc(
      `A designer copies a rectangular rib’s centroidal I into a sum about its bottom edge. The rib is ${w} mm wide and ${h} mm high. What term must be added for the axis shift?`,
      'mm⁴',A*(h/2)**2,[
        [I,'That term is already in the sum. The missing part accounts for the centroid’s offset.','axis'],
        [A*h*h,'The offset runs from the edge to the centroid, half the rib height.','distance'],
        [4*I,'That is the entire edge value. Find the increase over the centroidal value.','difference']],
      'Keep the local second moment and add a separate translation term.',
      'The distance from the centroid to the base is h/2. Add A(h/2)².',
      `The missing term is ${A} × ${h/2}² = ${A*(h/2)**2} mm⁴. It is three times this rib’s centroidal I.`,
      {label:'Added term',min:0,purpose:'interpretation'})
  },
  exit:({pick})=>{
    const d=pick(12,15,20), h=pick(24,36,48), A=pick(60,90,120)
    const y=(d+2*h)/3
    return calc(
      `A section has a web of area ${A} mm² centered at y = ${d} mm and a top flange of area ${A*2} mm² centered at y = ${h} mm. Find the combined centroid height above the datum.`,
      'mm',y,[
        [(d+h)/2,'An ordinary midpoint would give both parts equal weight. Compare the two areas.','weighting'],
        [(2*d+h)/3,'The larger area belongs to the higher part. The centroid should lie closer to the flange.','orientation']],
      'Balance first moments using each part’s centroid height.',
      'Divide the sum of area times height by the total area.',
      `The area-weighted height is (${A} × ${d} + ${2*A} × ${h}) / ${3*A} = ${fmt(y)} mm. It lies two thirds of the way from web center to flange center.`,
      {label:'Centroid height',source:'https://engineeringstatics.org/Chapter_07.html'})
  },
  transfer:twoApplications(({pick})=>{
    const b=pick(20,24,30), h=pick(40,48,50), t=pick(2,3,4)
    const outer=ix(b/1000,h/1000)*1e12, inner=ix((b-2*t)/1000,(h-2*t)/1000)*1e12
    const fraction=(outer-inner)/outer
    // At 24 × 48 × 3 mm the removed and retained percentages both
    // round to 50. Ask for a tenth and keep the two bands separate.
    const closePair=Math.abs(fraction-.5)<.0025
    return calc(
      `A solid ${b} mm wide × ${h} mm high rung becomes a hollow tube with the same outer dimensions and a ${t} mm uniform wall. Corners are square. What percentage of the original horizontal centroidal I remains?`+
        (closePair?' Report the percentage to one decimal place.':''),
      '%',100*fraction,[
        [100*(1-fraction),'This is the fraction removed with the core. Account for the walls that remain.','difference'],
        [100*(1-(b-2*t)*(h-2*t)/(b*h)),'This is the remaining area fraction. The outer walls count more heavily in I.','mass-geometry']],
      closePair?'Both rectangles share the requested axis. Keep the full values until you round the final percentage.':'Both the original and the removed rectangle share the requested axis.',
      'Subtract the inner bh³/12 from the outer value, then divide by the outer value.',
      `The opening is ${b-2*t} × ${h-2*t} mm. The fraction left is 1 − ${fmt(inner,7)}/${fmt(outer,7)} ≈ ${fmt(100*fraction)}%. `+
        (closePair?`The walls retain ${(100*fraction).toFixed(1)}% of I. The opening accounts for ${(100*(1-fraction)).toFixed(1)}%. `:'')+
        'Removing material near the axis costs relatively little bending stiffness.',
      {label:'I retained',min:0,max:100,...(closePair?{version:4,setup:'primary' as const,abs:.05,rel:0}:{})})
  }, ({pick})=>{
    const w=pick(30,20,40), t=pick(4,6,3), center=pick(10,15,20)
    const A=w*t, local=ix(w/1000,t/1000)*1e12
    const target=2*(local+A*center**2), gap=2*center-t
    return calc(
      `A sandwich panel has two identical faces ${w} mm wide and ${t} mm thick. Ignore the core’s own area contribution. What clear gap between the faces gives a horizontal centroidal second moment of ${fmt(target,8)} mm⁴?`,
      'mm',gap,[
        [2*center,'This is the spacing between the two face centers. The core ends at the inner surface of each face.','reference'],
        [center,'This measures from the panel midplane to one face center. The requested dimension runs between the two inner surfaces.','distance'],
        [2*Math.sqrt(target/(2*A))-t,'Each face already has its own centroidal second moment. Account for that before assigning the rest to the spacing.','local-inertia']],
      'Locate the common midplane by symmetry. Let d measure from it to the center of either face.',
      'Each face contributes wt³/12 + wtd². Once d is known, the clear gap is 2d − t.',
      `Each face contributes ${fmt(local)} mm⁴ locally. The remaining ${fmt(target-2*local,8)} mm⁴ equals 2 × ${A} × d², giving d = ${center} mm. The clear gap is ${2*center} − ${t} = ${gap} mm.`,
      {label:'Gap',min:0,abs:.001,rel:0,assumptions:'Identical parallel face sheets. The gap is measured normal to the faces. Compute the geometric area property of the sheets together.'})
  }),
  test1:({b,pick})=>{
    const a=pick(20,40,60), y=b?15:10, d=b?6:4
    const n=2*a*d*d
    return calc(
      b?`Find the sum of offset terms about y = ${y} mm for the two parts in the section table. Exclude local centroidal terms.`:
        `Two flanges each have area ${a} mm² and are centered at y = 6 and 14 mm. Find only the sum of their offset terms about y = 10 mm.`,
      'mm⁴',n,[
        [0,'Offsets on opposite sides have opposite signs, but their squares are both positive.','sign'],
        [n/2,'Both sides of the section contribute. Check the number of flanges.','sum'],
        [4*n,'Measure from each center to the axis. The full spacing reaches across both offsets.','distance']],
      'Measure the two offsets from the same reference line.',
      'Calculate A₁d₁² + A₂d₂².',
      `Both offset magnitudes are ${d} mm. The two terms sum to 2 × ${a} × ${d}² = ${n} mm⁴.`,
      {min:0,label:'Offset contribution',...(b?{figure:table(['Part','Area (mm²)','y (mm)'],[['Upper',a,y+d],['Lower',a,y-d]],'Locations relative to the same datum.')}:{})})
  },
  test2:({b,pick})=>{
    const a=pick(400,600,800), x=b?pick(4,8,-2):pick(2,-6,6)
    const y=20+x, yn=(20*a-.2*a*y)/(.8*a)
    return calc(
      b?`Use the section record to find the remaining centroid after machining away the pocket.`:
        `The original section has area ${a} mm² and centroid at y = 20 mm. A pocket of area ${.2*a} mm² is removed at y = ${y} mm, measured to its center. Where is the remaining centroid?`,
      'mm',yn,[
        [20+x*.25,'The centroid moves away from the removed material. Check which side of the old center contained the pocket.','sign'],
        [20,'The removed area is off center. Its first moment about the old centroid is nonzero.','axis']],
      'Treat the missing pocket as a negative area and negative first moment.',
      'Subtract Apocket ypocket from Aoriginal yoriginal and divide by the remaining area.',
      `The remaining area is ${a*.8} mm². The centroid is (${a} × 20 − ${.2*a} × ${y})/${.8*a} = ${fmt(yn)} mm. It moves ${x>0?'down':'up'} because the cut is ${x>0?'above':'below'} the original center.`,
      {source:'https://engineeringstatics.org/Chapter_07.html',label:'Centroid height',...(b?{figure:table(['Region','Area (mm²)','Center y (mm)'],[['Before',a,20],['Removed',.2*a,y]],'Pocket centroid and original center.')}:{})})
  },
  mixed:twoApplications(({b})=>order(
    `A ${b?'channel':'T-section'} combines nonoverlapping rectangles. Order the calculation checkpoints for its horizontal centroidal second moment.`,
    ['Record each part’s area and center height from one datum.','Use those records to calculate the combined centroid.','Find the offset of each part from that centroid.','Add each local I plus its area times the squared offset.'],
    'The global offsets cannot be calculated until the common centroid is known.',
    'Keep all heights on a common datum until the combined centroid has been found.',
    'The offset in the parallel-axis term connects the local and final centroidal axes.',
    'Local areas and heights determine the section center. Distances to that line then determine the offset terms to add to the local second moments.'), ()=>order(
    'A hollow section is symmetric about a known horizontal centerline. Order the steps of a subtraction calculation for its second moment.',
    ['Identify the outer solid rectangle and the centered rectangular opening.','Compute both rectangle moments about the shared horizontal centerline.','Subtract the opening moment from the outer moment.','Compare the resulting section moment with that of the uncut solid.'],
    'A subtraction is meaningful only after both moments use the same reference axis.',
    'Treat the opening as missing material.',
    'A centered opening keeps the shared centroidal line. The result must lie below the solid value.',
    'Compute the outer and inner bh³/12 values about the shared line. Subtracting the inner contribution leaves a positive second moment smaller than the full rectangle’s.')),
  exam:examRetake(({b})=>one(
    `A stack of ${b?'same-material plates':'identical strips'} is moved vertically as a rigid group without changing the shape. Which quantity stays unchanged for every such translation?`,
    'I about the section’s own horizontal centroidal axis',
    [['Height of the centroid above the shop floor','The measuring datum stays on the floor as the part moves.','reference'],
     ['I about a fixed horizontal line on the floor','The offset of the center from the floor changes.','axis'],
     ['First moment of area about the floor','The floor-based first moment contains the moving centroid height.','reference']],
    'Draw a line attached to the section and a second line fixed to the floor.',
    'Only one reference moves along with every patch of area.',
    'Translation preserves the distance of every patch from the moving centroidal line, so the centroidal second moment is unchanged. A fixed floor datum gives different distances.'), ()=>one(
    'A machinist removes two equal small pockets from a symmetric section, one above and one below its horizontal centroidal axis at equal distances. Which statement follows for the remaining section?',
    'The centroid height stays fixed and the second moment decreases.',
    [['The centroid rises and the second moment stays fixed.','Equal mirrored removals have canceling first moments. Their second moments have the same sign.','first-second'],
     ['Both the centroid height and second moment stay fixed.','Symmetry preserves the centroid. Each removed patch carried a positive second moment.','symmetry'],
     ['The centroid stays fixed and the second moment increases.','The pockets remove material away from the axis. Subtract the two positive contributions from the original section.','void']],
    'Separate a signed first moment from the squared distance used for the second moment.',
    'The removed areas contribute equal and opposite first moments but add positive quantities to the original second moment.',
    'The retained section stays symmetric in height. Removing both pockets reduces the sum of y² dA about the same axis. The farther the pockets lie from that axis, the larger the reduction.'))
})


const mast=book('https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/9aebe9fc6669d928aa716a5033cc9c9f_lab_1_s04.pdf','Ideal straight, slender, prismatic elastic column under centered axial compression. The stated effective length factor K describes the specified buckling plane. Ignore imperfections and lateral loads unless explicitly testing the assumptions.',{
  diagnostic:twoApplications(({b})=>one(
    `The camera rail now stands vertically as a slender mast. The ${b?'lens platform':'carriage'} loads it straight down through its center. Which new mode could deflect it sideways even before yielding?`,
    'Elastic buckling under compression',
    [['Center sag from a transverse point force','Draw the load parallel to the mast. The rail’s old transverse load is gone.','orientation'],
     ['Torsional twist from a drive torque','A centered axial force supplies no twisting moment about the mast.','model-scope'],
     ['A pure tensile rupture','The support and payload push inward along the column.','sign']],
    'Distinguish the direction of the load from the direction a slender member can bow.',
    'An axial compressive force can amplify a small lateral bow.',
    'Above a critical compression, a straight column can lose lateral stability. The bending model for a horizontal rail under a transverse payload does not predict this threshold.',
    {purpose:'model'}), ()=>one(
    'A slender strut of nonsquare rectangular section can bow freely in either principal plane. Both planes have the same end conditions. Which section property identifies the axis about which elastic buckling begins first?',
    'The smaller centroidal second moment.',
    [['The larger centroidal second moment.','Greater bending stiffness raises the critical load for that plane. The first loss of stability occurs at the lower load.','axis'],
     ['The cross-sectional area alone.','The area is the same for both planes and cannot distinguish their bending stiffnesses.','area'],
     ['The distance from the base to the applied load.','The effective lengths are equal here. This distance cannot select the weaker plane.','length']],
    'Compare the loads for two possible directions of bending.',
    'With E and effective length shared, the Euler load is proportional to the corresponding area moment I.',
    'The smaller I gives the lower critical compression. The strut first bends about that weaker axis.',
    {purpose:'model'})),
  concept:({b})=>one(
    `The unbraced length of a slender post ${b?'triples':'doubles'}. Its section, material and end details stay the same. What happens to the Euler load?`,
    b?'It falls to one ninth.':'It falls to one quarter.',
    [[b?'It falls to one third.':'It halves.','A longer bow is easier to develop. The length enters the critical-load denominator twice.','length-power'],
     ['It stays fixed because the area is unchanged.','A short block and a thin column can have the same area but different stability limits.','mass-geometry'],
     ['It increases with length.','Picture trying to push a long ruler and a short stub of the same ruler end to end.','inversion']],
    'Keep the bending stiffness constant as the unsupported span grows.',
    'The elastic stability load scales with 1/(KL)².',
    `Multiplying the free length by ${b?3:2} multiplies the squared effective length by ${b?9:4}. Divide the old buckling load by that factor.`),
  apply:({pick})=>{
    const L=pick(2,1.6,1.8,2.4), I=pick(4500,3000,5000,6000)
    const P=euler(200e9,I*1e-12,L,1)
    return calc(
      `A ${L} m pin-ended strut has E = 200 GPa and weak-axis I = ${I} mm⁴. Calculate its ideal elastic critical load for K = 1.`,
      'kN',P/1000,[
        [P,'The SI expression produces newtons. Either attach N to this value or convert it to kilonewtons.','scale'],
        [P/4000,'That corresponds to K = 2. The specified ends are free to rotate but restrained against lateral translation.','support']],
      'Convert the fourth power of millimeters before combining it with pascals.',
      'Use π²EI/(KL)² with I in m⁴.',
      `I = ${fmt(I*1e-12)} m⁴. The Euler load is π² × 200 × 10⁹ × ${fmt(I*1e-12)} / ${L}² ≈ ${fmt(P/1000)} kN. This is the perfect-column prediction.`,
      {min:0,label:'Critical load'})
  },
  debug:({pick})=>{
    const P=pick(4,8,10,6)
    return calc(
      `A worksheet predicts ${P} kN using K = 1. The mast is fixed at the base and completely free at the loaded end. Correct the value using K = 2 for that support condition.`,
      'kN',P/4,[
        [P/2,'Effective length doubles. The stability equation uses its square.','length-power'],
        [4*P,'The free top removes lateral restraint. A larger effective length lowers the critical load.','inversion']],
      'Compare the two effective lengths using the same physical mast.',
      'Use the ratio (Kold/Knew)².',
      `The corrected load is ${P} × (1/2)² = ${P/4} kN. The unsupported end permits a longer buckling mode than the worksheet assumed.`,
      {purpose:'interpretation',min:0,label:'Corrected load'})
  },
  exit:({pick})=>{
    const w=pick(12,16,10), h=pick(36,32,40), L=pick(1.8,2.4,2)
    const a=ix(w/1000,h/1000), b=ix(h/1000,w/1000)
    return one(
      `A pinned mast has a ${w} mm width along x and ${h} mm depth along y. It is ${L} m tall with equal lateral restraint in both directions. Which centroidal I controls first buckling?`,
      `Iᵧ = ${fmt(b*1e12,7)} mm⁴`,
      [[`Iₓ = ${fmt(a*1e12,7)} mm⁴`,'A horizontal bending axis cubes the larger depth. The first mode uses the smaller rigidity.','axis'],
       [`Iₓ + Iᵧ = ${fmt((a+b)*1e12,7)} mm⁴`,'Bending in either principal plane is available separately. Summing the two gives a polar quantity.','axis']],
      'Sketch a bow toward the narrow side. The bending axis is perpendicular to that lateral deflection.',
      'Use Iₓ = wh³/12 and Iᵧ = hw³/12. With equal effective lengths, compare the smaller value.',
      `The narrow dimension ${w} mm is cubed in Iᵧ. That gives ${fmt(b*1e12,7)} mm⁴, below Iₓ. A displacement along x bends about y, so this mode has the lower threshold.`,
      {purpose:'model'})
  },
  transfer:twoApplications(({pick})=>{
    const P=pick(4,9,16), known=pick(1.8,2.4,3), needed=pick(9,16,25)
    const L=known*Math.sqrt(P/needed)
    return calc(
      `A lightweight puppet has a compression link that bows at ${P} kN when its unbraced length is ${known} m. With unchanged end conditions and section, what is the largest unbraced length whose ideal threshold reaches ${needed} kN?`,
      'm',L,[
        [known*P/needed,'This assumes force scales as inverse length. The unbraced length appears squared.','length-power'],
        [known*Math.sqrt(needed/P),'A higher target requires a shorter unsupported segment, if nothing else changes.','inversion']],
      'Take a ratio using the measured threshold as the reference for the ideal model.',
      'The product of critical load and squared unbraced length remains fixed.',
      `L₂ = ${known}√(${P}/${needed}) = ${fmt(L)} m. A shorter segment raises the ideal threshold further, provided its failure mode remains elastic instability.`,
      {min:0,label:'Maximum length'})
  }, ({pick})=>{
    const d=pick(12,16,20), ratio=pick(1.2,1.5,1.25), load=pick(2,3,2.5)
    const required=d*Math.sqrt(ratio)*Math.sqrt(Math.sqrt(load))
    return calc(
      `A round pin-ended compression link has a solid diameter of ${d} mm. A redesign lengthens it to ${fmt(ratio*100)}% of its original length, keeps the same material and calls for ${load} times the ideal elastic buckling load. What new solid diameter just meets that target?`,
      'mm',required,[
        [d*Math.sqrt(ratio),'That diameter keeps the old threshold at the new length. Include the increase in critical load.','load'],
        [d*load**.25,'That allows for the load increase at unchanged length. The longer unsupported link needs greater resistance to bending.','length'],
        [d*ratio*Math.sqrt(load),'That uses a diameter-squared law like axial area. Buckling depends on the area moment.','area-inertia']],
      'Compare the original and proposed links with the same end details. Which property changes fastest with diameter?',
      'A round section has I = πd⁴/64. For the same modulus and end factor, the critical load ratio is the fourth power of the diameter ratio divided by the squared length ratio.',
      `The required diameter ratio is the fourth root of ${load} × ${ratio}². Multiplying by ${d} mm gives ${fmt(required)} mm. A separate stress check would be needed to establish the elastic range.`,
      {label:'Solid diameter',min:0})
  }),
  test1:({b,pick})=>{
    if(pick(false,true)) {
      const EI=pick(600,800,1000), actual=b?2:1.5
      const reference=Math.PI**2*EI/(1000*actual**2), K=b?.5:.6991556596428472
      const observation=reference/K**2
      return one(
        b?`The column buckles near ${fmt(observation)} kN. Which ideal support condition fits this trial most closely?`:
          `A ${actual} m post has EI = ${EI} N·m². It loses stability near ${fmt(observation)} kN. Which ideal end condition best reproduces the test?`,
        b?'Fixed–fixed, K = 0.5':'Pin–fixed, K ≈ 0.699',
        [['Pin–pin, K = 1','Two pins give the reference load for the physical length. The observed load is higher. Which restrictions on rotation could account for that?','support'],
         [b?'Pin–fixed, K ≈ 0.699':'Fixed–fixed, K = 0.5',b?'One fixed end and one pin give about 2.05 times the pin–pin load. Compare this prediction with the larger value in the trial.':'Preventing rotation at both ends raises the pin–pin load by a factor of four. This predicts too high a load for the trial.','support']],
        'Establish a reference with the physical length before changing the end conditions.',
        'Use K = √(Ppin/Pobserved), where Ppin = π²EI/L².',
        `The pin–pin reference is ${fmt(reference)} kN. The measured value is about ${fmt(1/K**2,3)} times that load. The inferred K ≈ ${fmt(K,4)} fits ${b?'two fixed ends':'one pin and one fixed end'} most closely.`,
        {purpose:'interpretation',source:'https://gab.wallawalla.edu/~louie.yaw/Documents/PinnedFixedColumn.pdf#page=6',figure:b?table(['EI','Physical length','Trial'],[[EI+' N·m²','2.0 m','Axial only']],'Flexural rigidity and length in a column test.'):undefined})
    }
    const EI=pick(600,800,1000), L=b?2:1.5
    const P=Math.PI**2*EI/(L*L)/1e3
    return one(
      b?`A ${L} m column buckles near ${fmt(P,5)} kN in a test. Use the bench record to identify the effective end condition among the three candidates.`:
        `A ${L} m post with EI = ${EI} N·m² loses stability near ${fmt(P/4,5)} kN. Which candidate support model best fits this load?`,
      b?'Pin–pin, K = 1':'Fixed–free, K = 2',
      [[b?'Fixed–free, K = 2':'Pin–pin, K = 1','Compute the pin–pin reference first. A free upper end would reduce it by a factor of four.','support'],
       ['Fixed–fixed, K = 0.5','Both built-in ends would raise the pin–pin prediction by a factor of four. Compare with the observed load.','support']],
      'An effective-length factor above one reduces the reference load for pin–pin supports.',
      'Compare the observation to π²EI/L². Divide the reference by K² for each candidate.',
      `The pin–pin reference is ${fmt(P,5)} kN. The observation is ${b?'equal to it, consistent with K = 1':'one quarter of that, consistent with K = 2'}. Matching one idealized load does not prove the actual boundary conditions.`,
      {purpose:'interpretation',...(b?{figure:table(['EI','Physical length','Trial'],[[EI+' N·m²','2.0 m','Axial only']],'Buckling test setup.')}:{})})
  },
  test2:({b,pick})=>{
    const load=pick(6,9,12), L=b?1.5:2, K=1, E=b?70:200
    const I=load*1000*(K*L)**2/(Math.PI**2*E*1e9)*1e12
    return calc(
      b?`A supplier lists the allowed supports and material. Find the minimum weak-axis second moment for an ideal threshold of ${load} kN.`:
        `A 2 m pinned steel leg must reach an ideal critical load of ${load} kN in its weakest plane. With E = 200 GPa and K = 1, what minimum I is required?`,
      'mm⁴',I,[
        [I/1e3,'The load is specified in kilonewtons. Convert it before using E in pascals.','scale'],
        [I/(L*L),'Length still matters in the inverse calculation. Include the effective length squared.','length-power']],
      'Check which stiffness must increase when a compression leg gets longer.',
      'Solve I = P(KL)²/(π²E) and convert m⁴ to mm⁴.',
      `I must be at least ${load*1000} × ${L}²/(π² × ${E} × 10⁹) m⁴ ≈ ${fmt(I)} mm⁴. This screens only the ideal elastic mode.`,
      {label:'Minimum I',min:0,...(b?{figure:table(['Modulus','Length','End factor'],[['70 GPa','1.5 m','1']],'Supplier data for a pinned test leg.')}:{})})
  },
  mixed:twoApplications(({b})=>many(
    `A slender test leg ${b?'starts to bow':'shortens under load'}. Which observations challenge the ideal elastic column assumptions? Select all that apply.`,
    ['A permanent bend remains after unloading.','The actuator pushes well to one side of the centroid.'],
    [['The member is straight before loading.','Initial straightness is an explicit assumption of the perfect-column model.','model-scope'],
     ['The end pins rotate freely as intended.','Ideal pins permit rotation. Check the restraint against lateral motion instead.','support']],
    'Separate observations that point to inelasticity or eccentric loading from the intended end behavior.',
    'A reversible elastic model cannot leave permanent strain. A centered axial load supplies no initial bending couple.',
    'A residual bend calls for a material or damage check. Off-center loading introduces a primary bending moment. Either effect can invalidate an ideal centered-load threshold.',
    {purpose:'model',assumptions:'The candidate model describes an initially straight, perfectly elastic pin-ended leg under a centered axial force.'}), ()=>many(
    'Consider an ideal slender column with unchanged end conditions. Which changes made separately would raise the first Euler load?',
    ['Increase the modulus without changing geometry.','Shorten the unbraced length.'],
    [['Raise the yield stress while keeping modulus fixed.','Yield stress changes where the material leaves elastic behavior. The ideal elastic instability depends on stiffness.','strength-stiffness'],
     ['Increase only the larger of two unequal centroidal moments while both planes remain free to buckle.','The smaller moment still controls the lower mode when the two planes have equal end factors.','weak-axis']],
    'Compare the lowest critical load over the two principal directions.',
    'With the same K in both directions, use π²E Imin/(KL)².',
    'Increasing E raises the elastic threshold in both planes. Reducing the length raises it through the inverse-square dependence. Improving only the stronger axis leaves the first mode unchanged.',
    {purpose:'model',assumptions:'Straight prismatic column, centered load, uniform material, elastic buckling and the same K in both principal planes.'})),
  exam:examRetake(({b})=>one(
    `A ${b?'short actuator pin':'stocky spacer'} has a calculated Euler stress of 500 MPa. Its material first yields near 240 MPa. Which next step is justified?`,
    'Check yielding and inelastic stability before using the elastic threshold.',
    [['Adopt 500 MPa as the usable stress.','The ideal column model assumes linear elasticity up to its predicted threshold. Compare that range with the yield reading.','model-scope'],
     ['Use the larger value because buckling always governs compression.','A short member may leave the elastic range before an Euler mode develops.','first-limit'],
     ['Replace the elastic modulus with the yield stress.','The slope of a material curve and the stress where it yields play different roles.','strength-stiffness']],
    'Compare the material’s elastic range with the predicted instability stress.',
    'If yield occurs first, a model requiring elastic behavior at the higher stress has left its domain.',
    'The 500 MPa prediction depends on preserving elastic stiffness beyond 240 MPa. Examine compression yielding and an appropriate inelastic stability model before drawing a design conclusion.',
    {purpose:'model',assumptions:'Centered compression at room temperature. Use the stated nominal section properties and yield stress.'}), ()=>one(
    'A slender column has a measured initial bow and a small lateral deflection under every positive compression tried. Which model can represent that response below the ideal Euler load?',
    'Use the measured bow and update each moment arm from the fixed load line.',
    [['Treat the column as exactly straight and allow only axial shortening.','That geometry removes the initial offset responsible for the bending response.','imperfection'],
     ['Use the measured material yield stress as a lateral force.','Yield stress describes a material limit and cannot replace the missing geometric offset.','dimension'],
     ['Use the ideal critical load as a constant sideways force.','The critical load is an axial threshold for an ideal member. It does not act as a transverse load.','direction']],
    'Look at where the force line lies relative to the center of a bowed section.',
    'Even a small compressive load has a bending arm when the section center is offset. Further displacement changes that arm.',
    'The load acts along the straight line joining the pins. At a section offset by e, an axial force P produces a bending moment of magnitude P e. As the bow grows, the arm changes. Update it on the displaced shape.',
    {purpose:'model',assumptions:'Slender, elastic column with a known initial bow. The applied compressive force acts on the straight line between the two pinned ends. Ignore lateral loads.'}))
})

export default withChecks({'06-01':shear,'06-02':area,'06-03':rail,'06-04':mast} satisfies Chapter,checks,variations,reviews,followups)
