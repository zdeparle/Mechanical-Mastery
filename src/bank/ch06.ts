import { beam } from '../rail/model'
import { euler, ix, reactions } from '../rigs/physics'
import { book, calc, design, fmt, many, match, one, order, plot, sketch, slider, table, vector } from './author'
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
  concept: ({b}) => one(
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
    {source:bending}),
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
  exit: ({pick}) => {
    const P=pick(240,180,300,150), L=pick(1.2,1.6,.8,1)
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
  },
  transfer: ({pick}) => {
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
  },
  test1: ({b,pick}) => {
    const f=pick(40,60,80,50)
    const d=pick(.2,.3,.4,.25)
    const read= b ? table(['Center load (N)','Sag (mm)'],[[0,0],[f,d],[2*f,2*d]],'Load test on the original rail.') :
      plot('Center load (N)','Sag (mm)',[[0,0],[f,d],[2*f,2*d]],'Linear load test on the original rail.')
    return calc(
      b?`The replacement must carry ${3*f} N at midspan while staying within ${d} mm. By what factor must EI increase over the recorded rail at the same span?`:
        `The replacement must limit sag to ${2*d} mm at a central load of ${4*f} N. What minimum ratio of new EI to tested EI meets this limit at the same span?`,
      '',b?3:2,[
        [b?1/3:.5,'A ratio below one describes a softer beam. Here each millimeter of sag must carry more load.','inversion'],
        [1,'Compare the load corresponding to the allowed sag with the proposed load.','load'],
      ],
      'Read the old load at the permitted sag.',
      'At fixed sag and span, P/EI is fixed.',
      `The rig carried ${b?f:2*f} N at the allowed deflection. The new load is ${b?3*f:4*f} N. Divide new load by old load to obtain EI₂/EI₁ = ${b?3:2}. Any smaller ratio misses the target.`,
      {figure:read,purpose:'interpretation',label:'EI ratio',min:0})
  },
  test2: ({b,pick}) => {
    const P=pick(100,110,120,130), area=b?500:400, L=b?1.1:1
    const limit=b?.6:.5
    const h=Array.from({length:25},(_,i)=>i+8).find(h=>beam(area/h,h,L/2,P,L).sag<=limit)!
    const m=beam(area/h,h,L/2,P,L)
    return design(
      b?'A projector track must pass both limits on the drawing. Set its vertical depth. The solid section’s width follows from its fixed area.':
        `Set the depth of a solid instrument rail with 400 mm² of area, 1 m span and E = 200 GPa. Under ${P} N at midspan, keep sag ≤ 0.50 mm and peak stress ≤ 25 MPa. Width follows from area.`,
      'rail',[area,P,L,limit,25],[slider('Depth','mm',8,32,1,12)],[h],[
        [[12],'At 12 mm the optics move beyond the sag limit. Inspect both readings as the depth increases.','stress-sag'],
      ],
      'Try both extremes of the permitted depth range.',
      'At fixed area I = Ah²/12. Check both the sag and the stress as depth increases.',
      `One feasible design uses ${h} mm depth and ${fmt(area/h)} mm width. The center sag is ${fmt(m.sag)} mm and peak stress is ${fmt(m.stress)} MPa. A deeper permitted section passes too. These are exercise limits only.`,
      b?{figure:table(['Quantity','Drawing'],[['Area','500 mm²'],['Span','1.10 m'],['E','200 GPa'],['Center load',P+' N'],['Sag limit','0.60 mm'],['Stress limit','25 MPa']],'Projector track requirements.')}: {})
  },
  mixed: ({b}) => many(
    `An elastic ${b?'inspection bed':'robot rail'} carries a single midspan load. A replacement alloy has the same dimensions but ${b?'half':'twice'} the modulus. Which readings stay the same? Select all that apply.`,
    ['Vertical support reactions','Peak bending stress magnitude'],
    [
      ['Maximum sag','The same bending moment produces a different curvature when E changes. Integrating that curvature gives sag.','strength-stiffness'],
      ['Outer-fiber strain','For the same stress, compare strain through σ = Eε.','strain-stress'],
    ],
    'Start with the quantities fixed by the external force balance.',
    'With unchanged geometry, M and I determine stress. E determines how that stress relates to strain.',
    `The reactions and moment diagram are fixed by equilibrium, so stress Mc/I is unchanged. Both sag and strain ${b?'double':'halve'} when E ${b?'halves':'doubles'}.`,
    {purpose:'model',source:bending}),
  exam: ({b,pick}) => {
    const h=pick(12,20,16,24), sigma=pick(24,18,30,21)
    const loadFactor=b?1.5:2
    return one(
      `An optical bench has a solid rectangular tie with vertical depth ${h} mm, fixed area and baseline peak stress ${sigma} MPa. The depth doubles at the same span. The center load rises by a factor of ${loadFactor}. What happens to peak stress and sag?`,
      `${fmt(sigma*loadFactor/2)} MPa and ${loadFactor/4} of the former sag`,
      [
        [`${fmt(sigma*loadFactor/4)} MPa and ${loadFactor/4} of the former sag`,'The outer fiber has moved twice as far from the neutral axis. The stress calculation includes that extra factor of two.','stress-sag'],
        [`${fmt(sigma*loadFactor/2)} MPa and ${loadFactor/8} of the former sag`,'The depth doubled at constant area. Check the new width.','fixed-width'],
        [`${fmt(sigma*loadFactor)} MPa and ${loadFactor} times the former sag`,'That scaling applies to an unchanged section. Doubling the depth at fixed area also changes its bending stiffness.','mass-geometry'],
      ],
      'Track changes to M, c and I separately.',
      'At fixed area, doubling depth quadruples I and doubles c.',
      `Stress ratio = ${loadFactor} × 2 / 4 and sag ratio = ${loadFactor} / 4. That gives ${fmt(sigma*loadFactor/2)} MPa at the face and ${loadFactor/4} of the initial sag.`,
      {purpose:'calculation',source:bending})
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
      `A pin and roller at 0 and ${L} m carry ${P} N downward at x = ${fmt(a,8)} m. Find signed shear and moment at x = ${x} m.`,
      [['Shear','N',V],['Moment','N·m',M]],[
        [[left,left*x],'The cut is beyond the point load. Include that force in the left segment.','cut'],
        [[-V,M],'Shear is the upward force sum to the left. The right reaction has the opposite sign in that balance.','sign']],
      'Find the support reactions before cutting the member.',
      'To the right of the load, V = Rₗ − P. The simple right segment gives M = Rᵣ(L − x).',
      `The reactions are ${fmt(left)} and ${fmt(right)} N. The left segment gives V = ${fmt(left)} − ${P} = ${fmt(V)} N. The right support gives M = ${fmt(right)} × ${x} = ${fmt(M)} N·m.`)
  },
  debug:({b,pick})=>{
    const q=pick(120,160,80), L=b?4:6
    return one(
      `A draft shows a linear shear ramp and a straight sloping moment line for a ${L} m simply supported beam under ${q} N/m downward along the whole length. Which correction belongs on the sketch?`,
      'Keep the shear ramp. Curve the moment diagram into a parabola.',
      [['Make both lines straight and horizontal.','Each additional meter brings another strip of distributed load into the force sum.','distribution'],
       ['Make both diagrams parabolas.','A uniform load changes shear by the same number of newtons per meter.','slope'],
       ['Add a jump in moment at midspan.','The load is continuous. No concentrated couple acts at the center.','cut']],
      'Compare the moment slope near the left reaction with its slope at the center.',
      'A linear shear function integrates to a quadratic moment function.',
      `Shear falls from +${q*L/2} to −${q*L/2} N. Its integral starts at zero, reaches a smooth peak of ${q*L*L/8} N·m at midspan and returns to zero.`,
      {purpose:'interpretation'})
  },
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
      `The triangular diagram rises by ${P/2} N·m per meter to ${M} N·m and falls at the same rate. Quarter-point values are ${M/2} N·m.`)
  },
  transfer:({pick})=>{
    const a=pick(.3,.45,.25,.4), W=pick(90,80,120,60), P=pick(30,60,40,50)
    return calc(
      `A wall-mounted arm carries a lamp head weighing ${W} N at ${a} m from the wall. The horizontal arm itself weighs ${P} N uniformly along that length. Find the signed bending moment just inside the wall connection.`,
      'N·m',-a*(W+P/2),[
        [-a*W,'The arm’s own weight has a moment about the wall too. Place its resultant at half length.','load-center'],
        [-a*(W+P),'The head acts at the tip. The arm’s weight is spread along the span.','load-center'],
        [a*(W+P/2),'Look at the upper fibers next to a wall bracket bending downward. Those fibers stretch in this case.','sign']],
      'Cut just beyond the wall and keep the hanging part.',
      'The lamp gives a moment Wa. The arm gives Pa/2. The section bends with the top in tension.',
      `The internal moment is −(${W} × ${a} + ${P} × ${fmt(a/2)}) = ${fmt(-a*(W+P/2))} N·m. The wall reaction couple on the complete assembly has the opposite sign.`,
      {label:'Internal moment'})
  },
  test1:({b,pick})=>{
    const V=pick(30,50,80), L=b?3:2, M=pick(60,90,120)
    return calc(
      b?`An instrumented segment has initial M = ${M} N·m. Use the shear log to find M at the last station.`:
        `At x = 0 the moment is ${M} N·m. Use the straight shear trace to calculate M at x = 2 m.`,
      'N·m',M+V*L/2,[
        [V*L/2,'The triangular area gives the change. Include the moment already present at the first station.','initial-condition'],
        [M+V*L,'The shear declines to zero. The rectangle at the peak height encloses too much area.','integration']],
      'The area below shear and above the axis contributes positive moment change.',
      'Calculate half the base times the triangle height and add the initial moment.',
      `The moment gain is ${L} × ${V}/2 = ${L*V/2} N·m. Add ${M} N·m to obtain ${M+L*V/2} N·m.`,
      {purpose:'interpretation',figure:b?table(['x (m)','Shear (N)'],[[0,V],[L/2,V/2],[L,0]],'Shear varies linearly with no applied couples.'):plot('x (m)','Shear (N)',[[0,V],[L,0]],'Linear shear segment with no applied couples.')})
  },
  test2:({b,pick})=>{
    const L=b?6:4, a=L/4, P=pick(80,100,120)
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
  mixed:({b})=>match(
    `While reviewing a ${b?'gantry':'catwalk'} diagram, pair each feature with its direct cause. Use interior points away from supports.`,
    [['Jump in shear only','Transverse point load'],['Jump in moment only','Applied point couple'],['Sloping linear shear throughout an interval','Uniform nonzero load']],
    'A force adds to the shear sum immediately. A free couple adds moment without any net vertical force.',
    'Draw a short slice enclosing each concentrated action.',
    'As the slice shrinks, ordinary distributed loading contributes a vanishing force. A point force or couple still contributes a finite change.',
    'A point force jumps shear, a point couple jumps moment and uniform distributed loading gives constant shear slope.'),
  exam:({b,pick})=>{
    const x=pick(1,2,3), P=b?80:60
    return one(
      'There are no applied couples on the plotted segment. Which statement follows from this shear record?',
      `The moment has a local maximum at x = ${x} m.`,
      [[`The moment must be zero at x = ${x} m.`,'The ordinate is shear. It fixes how fast moment changes, not the absolute value.','slope'],
       [`The moment has a local minimum at x = ${x} m.`,'Trace moment from left to right while shear is positive, then negative.','sign'],
       ['The moment jumps where shear crosses zero.','A moment jump requires a concentrated couple. None is specified.','cut']],
      'Use the slope of the moment curve on either side of the crossing.',
      'Where V goes from positive to negative, M goes from rising to falling.',
      `The sign of V changes from positive to negative at ${x} m. The bending moment peaks there. The actual peak value would require a reference moment.`,
      {purpose:'interpretation',figure:plot('x (m)','Shear (N)',[[0,P],[x,0],[2*x,-P]],'A continuous declining shear segment.')})
  }
})


const area=book('https://engineeringstatics.org/Chapter_10.html','Uniform section material. Coordinates are measured vertically from the stated datum. I refers to area about a horizontal axis, with no overlap between component areas.',{
  diagnostic:({b})=>one(
    `The same ${b?'flange':'strip'} sits twice as far from a fixed axis. How does its parallel-axis term Ad² change?`,
    'It quadruples.',
    [['It doubles.','The area stays fixed. The distance appears twice in the product.','distance-power'],
     ['It stays fixed.','The strip’s own centroidal term stays fixed, but its offset has changed.','axis'],
     ['It increases eightfold.','Only the offset changes here. The shape and height of the strip are fixed.','geometry']],
    'Compare a strip at d with the same strip at 2d.',
    'Divide A(2d)² by Ad².',
    'Both factors of d double. The offset term grows by four, while the strip’s own centroidal second moment remains the same.'),
  concept:({b})=>one(
    `Two equal-area strips lie the same distance ${b?'above and below':'on opposite sides of'} a horizontal axis. Which statement correctly describes their area moments about that axis?`,
    'Their first moments cancel. Their second moments add.',
    [['Both first and second moments cancel.','A patch below the axis has a negative y but positive y².','sign'],
     ['Both first and second moments cancel only if the strips touch.','The moments depend on area and location relative to the axis. No shared edge is needed.','axis'],
     ['First moments add and second moments cancel.','Inspect Ay and Ay² for the lower strip. Only one keeps a negative sign.','distance-power']],
    'Take one strip at +d and the other at −d.',
    'The first moment uses signed y. The second moment uses y².',
    'The two signed first moments sum to zero, placing their combined centroid on the axis. Each second moment is positive for a strip of finite area.'),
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
  transfer:({pick})=>{
    const b=pick(20,24,30), h=pick(40,48,50), t=pick(2,3,4)
    const outer=ix(b/1000,h/1000)*1e12, inner=ix((b-2*t)/1000,(h-2*t)/1000)*1e12
    const fraction=(outer-inner)/outer
    return calc(
      `A solid ${b} mm wide × ${h} mm high rung becomes a hollow tube with the same outer dimensions and a ${t} mm uniform wall. Corners are square. What percentage of the original horizontal centroidal I remains?`,
      '%',100*fraction,[
        [100*(1-fraction),'This is the fraction removed with the core. Account for the walls that remain.','difference'],
        [100*(1-(b-2*t)*(h-2*t)/(b*h)),'This is the remaining area fraction. The outer walls count more heavily in I.','mass-geometry']],
      'Both the original and the removed rectangle share the requested axis.',
      'Subtract the inner bh³/12 from the outer value, then divide by the outer value.',
      `The opening is ${b-2*t} × ${h-2*t} mm. The fraction left is 1 − ${fmt(inner,7)}/${fmt(outer,7)} ≈ ${fmt(100*fraction)}%. Removing material near the axis costs relatively little bending stiffness.`,
      {label:'I retained',min:0,max:100})
  },
  test1:({b,pick})=>{
    const a=pick(20,40,60), y=b?15:10, d=b?6:4
    const n=2*a*d*d
    return calc(
      b?`Find the sum of offset terms about y = ${y} mm for the two parts in the section table. Exclude local centroidal terms.`:
        `Two flanges each have area ${a} mm² and are centered at y = 6 and 14 mm. Find only the sum of their offset terms about y = 10 mm.`,
      'mm⁴',n,[
        [0,'Offsets on opposite sides have opposite signs, but their squares are both positive.','sign'],
        [n/2,'Both sides of the section contribute. Check the number of flanges.','sum'],
        [4*n,'Use each center’s distance to the axis, not the full center-to-center spacing.','distance']],
      'Measure the two offsets from the same reference line.',
      'Calculate A₁d₁² + A₂d₂².',
      `Both offset magnitudes are ${d} mm. The two terms sum to 2 × ${a} × ${d}² = ${n} mm⁴.`,
      {min:0,label:'Offset contribution',...(b?{figure:table(['Part','Area (mm²)','y (mm)'],[['Upper',a,y+d],['Lower',a,y-d]],'Locations relative to the same datum.')}:{})})
  },
  test2:({b,pick})=>{
    const a=pick(400,600,800), x=b?4:2
    const y=20+x, yn=(20*a-.2*a*y)/(.8*a)
    return calc(
      b?`Use the section record to find the remaining centroid after machining away the pocket.`:
        `The original section has area ${a} mm² and centroid at y = 20 mm. A pocket of area ${.2*a} mm² is removed at y = 22 mm, measured to its center. Where is the remaining centroid?`,
      'mm',yn,[
        [20+x*.25,'Removing material above the old center should shift the center down.','sign'],
        [20,'The removed area is off center. Its first moment about the old centroid is nonzero.','axis']],
      'Treat the missing pocket as a negative area and negative first moment.',
      'Subtract Apocket ypocket from Aoriginal yoriginal and divide by the remaining area.',
      `The remaining area is ${a*.8} mm². The centroid is (${a} × 20 − ${.2*a} × ${y})/${.8*a} = ${fmt(yn)} mm. It moves down because the cut is above the original center.`,
      {source:'https://engineeringstatics.org/Chapter_07.html',label:'Centroid height',...(b?{figure:table(['Region','Area (mm²)','Center y (mm)'],[['Before',a,20],['Removed',.2*a,y]],'Pocket centroid and original center.')}:{})})
  },
  mixed:({b})=>order(
    `A ${b?'channel':'T-section'} combines nonoverlapping rectangles. Order the calculation checkpoints for its horizontal centroidal second moment.`,
    ['Record each part’s area and center height from one datum.','Use those records to calculate the combined centroid.','Find the offset of each part from that centroid.','Add each local I plus its area times the squared offset.'],
    'The global offsets cannot be calculated until the common centroid is known.',
    'Keep all heights on a common datum until the combined centroid has been found.',
    'The offset in the parallel-axis term connects the local and final centroidal axes.',
    'Local areas and heights determine the section center. Distances to that line then determine the offset terms to add to the local second moments.'),
  exam:({b})=>one(
    `A stack of ${b?'same-material plates':'identical strips'} is moved vertically as a rigid group without changing the shape. Which quantity stays unchanged for every such translation?`,
    'I about the section’s own horizontal centroidal axis',
    [['Height of the centroid above the shop floor','The measuring datum stays on the floor as the part moves.','reference'],
     ['I about a fixed horizontal line on the floor','The offset of the center from the floor changes.','axis'],
     ['First moment of area about the floor','The floor-based first moment contains the moving centroid height.','reference']],
    'Draw a line attached to the section and a second line fixed to the floor.',
    'Only one reference moves along with every patch of area.',
    'Translation preserves the distance of every patch from the moving centroidal line, so the centroidal second moment is unchanged. A fixed floor datum gives different distances.')
})


const mast=book('https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/9aebe9fc6669d928aa716a5033cc9c9f_lab_1_s04.pdf','Ideal straight, slender, prismatic elastic column under centered axial compression. The stated effective length factor K describes the specified buckling plane. Ignore imperfections and lateral loads unless explicitly testing the assumptions.',{
  diagnostic:({b})=>one(
    `The camera rail now stands vertically as a slender mast. The ${b?'lens platform':'carriage'} loads it straight down through its center. Which new mode could deflect it sideways even before yielding?`,
    'Elastic buckling under compression',
    [['Center sag from a transverse point force','Draw the load parallel to the mast. The rail’s old transverse load is gone.','orientation'],
     ['Torsional twist from a drive torque','A centered axial force supplies no twisting moment about the mast.','model-scope'],
     ['A pure tensile rupture','The support and payload push inward along the column.','sign']],
    'Distinguish the direction of the load from the direction a slender member can bow.',
    'An axial compressive force can amplify a small lateral bow.',
    'Above a critical compression, a straight column can lose lateral stability. The bending model for a horizontal rail under a transverse payload does not predict this threshold.',
    {purpose:'model'}),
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
  transfer:({pick})=>{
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
  },
  test1:({b,pick})=>{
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
    const load=pick(6,9,12), L=b?1.5:2, K=b?1:1, E=b?70:200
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
  mixed:({b})=>many(
    `A slender test leg ${b?'starts to bow':'shortens under load'}. Which observations challenge the ideal elastic column assumptions? Select all that apply.`,
    ['A permanent bend remains after unloading.','The actuator pushes well to one side of the centroid.'],
    [['The member is straight before loading.','Initial straightness is an explicit assumption of the perfect-column model.','model-scope'],
     ['The end pins rotate freely as intended.','Ideal pins permit rotation. Check the restraint against lateral motion instead.','support']],
    'Separate observations that point to inelasticity or eccentric loading from the intended end behavior.',
    'A reversible elastic model cannot leave permanent strain. A centered axial load supplies no initial bending couple.',
    'A residual bend calls for a material or damage check. Off-center loading introduces a primary bending moment. Either effect can invalidate an ideal centered-load threshold.',
    {purpose:'model',assumptions:'The candidate model describes an initially straight, perfectly elastic pin-ended leg under a centered axial force.'}),
  exam:({b})=>one(
    `A ${b?'short actuator pin':'stocky spacer'} has a calculated Euler stress of 500 MPa. Its material first yields near 240 MPa. Which next step is justified?`,
    'Check yielding and inelastic stability before using the elastic threshold.',
    [['Adopt 500 MPa as the usable stress.','The ideal column model assumes linear elasticity up to its predicted threshold. Compare that range with the yield reading.','model-scope'],
     ['Use the larger value because buckling always governs compression.','A short member may leave the elastic range before an Euler mode develops.','first-limit'],
     ['Replace the elastic modulus with the yield stress.','The slope of a material curve and the stress where it yields play different roles.','strength-stiffness']],
    'Compare the material’s elastic range with the predicted instability stress.',
    'If yield occurs first, a model requiring elastic behavior at the higher stress has left its domain.',
    'The 500 MPa prediction depends on preserving elastic stiffness beyond 240 MPa. Examine compression yielding and an appropriate inelastic stability model before drawing a design conclusion.',
    {purpose:'model',assumptions:'Centered compression at room temperature. Use the stated nominal section properties and yield stress.'})
})

export default {'06-01':shear,'06-02':area,'06-03':rail,'06-04':mast} satisfies Chapter
