import {withChecks} from './checks/attach'
import variations from './checks/variations04'
import reviews from './checks/reviews04'
import checks,{followups} from './checks/ch04'
import { torque, reactions } from '../rigs/physics'
import { book, twoApplications, examRetake, practiceRetake, apparatus, calc, fbd, fmt, many, match, one, order, plot, table, vector } from './author'
import type { Chapter } from './author'

const planar = 'Rigid planar parts. Counterclockwise moments and upward forces are positive. Ignore component weight unless stated.'
const lever = book('https://engineeringstatics.org/Chapter_04.html',planar,{
  diagnostic:twoApplications(({b})=>one(
    `Which pull on a horizontal door lever gives zero moment about the hinge at its ${b?'right':'left'} end?`,
    'A pull along the lever’s centerline',
    [['An upward pull midway along it','The midpoint and hinge lie on different vertical lines. Trace the gap between them.','line-of-action'],
     ['A downward pull at its free end','At the free end, that downward pull acts a full lever length from the hinge.','sign'],
     ['A pull at 45° to the lever at its free end','The component perpendicular to the lever still turns it. Resolve the inclined pull into two arrows.','projection']],
    'Extend each force arrow into a line.',
    'Look for the line whose perpendicular distance to the hinge is zero.',
    'A force parallel to the lever and applied on its centerline passes through the hinge. Its shortest distance to the hinge is zero, so Fd = 0.'), ()=>one(
    'A horizontal balance arm extends left from its pivot. A test weight pulls straight down at the free end. What is the sign of the moment about the pivot?',
    'Positive, counterclockwise.',
    [['Negative, clockwise.','A downward force gives this sign when it acts to the right of the pivot. Check the side carrying the weight.','sign'],
     ['Zero because the force is vertical.','The horizontal distance to this vertical line of action is nonzero.','arm'],
     ['The sign depends on the weight.','Changing a positive weight scales the turning effect. It leaves the direction unchanged.','magnitude']],
    'Imagine the loaded left end moving down just a little.',
    'With right and up positive, x and the vertical force component are both negative.',
    'Lowering the left end turns the arm counterclockwise. The moment xFᵧ is the product of two negative quantities and is positive.')),
  concept: ({b})=>one(
    `Two equal and opposite vertical forces act on a ${b?'steering wheel':'film spool'} along lines separated horizontally by 0.20 m. The right force points ${b?'down':'up'}. What remains when you sum the loads?`,
    `No net force and a ${b?'clockwise':'counterclockwise'} couple`,
    [['Neither force nor moment','The lines of action are parallel but distinct. Imagine your hands turning a wheel.','couple'],
     [`No net force and a ${b?'counterclockwise':'clockwise'} couple`,'Imagine the left contact fixed and follow the motion of the right contact under its force.','sign'],
     ['Twice one force and zero couple','Add the forces as signed vectors, then examine their positions.','vector-sum']],
    'A couple can spin a free part without accelerating its center of mass.',
    'Take moments at the left contact. The other force has a 0.20 m arm.',
    `The forces cancel in translation. The right-hand force turns the part ${b?'clockwise':'counterclockwise'} with moment ${b?'−':'+'}0.20 F in newton meters for F in newtons. Every reference point gives the same couple.`),
  apply: ({pick})=>{
    const r=pick(.30,.25,.4,.2,.35), F=pick(100,80,60,110,150), a=pick(30,60,45,40)
    const M=torque(r,F,a)
    const errors:[number,string,string][]=[
      [r*F,'That would work if the whole pull were perpendicular. Trace the line of the pull. How far does it pass from the pivot?','projection'],
      [-M,'The pull lifts the right end. Compare that rotation with the counterclockwise sign convention.','sign'],
      [M/F,'That number gives the perpendicular distance in meters. Multiply by the full pull to obtain a moment.','distance'],
      [M*1000,'This number fits N·mm. Convert the length in the moment to meters or enter your unit.','scale'],
    ]
    if (a!==45) errors.push([torque(r,F,90-a),'The angle starts at the handle. The component on its opposite side is perpendicular to the wrench.','angle'])
    return calc(
      `A ${r.toFixed(2)} m horizontal wrench points right from its pivot. You pull with ${F} N at ${a}° above the handle, measured counterclockwise from the positive handle axis, at its free end. Find the signed moment about the pivot.`,
      'N·m',M,errors,
      'Trace the line of the pull. Drop a perpendicular from the pivot to that line.',
      `Resolve the perpendicular force as ${F} sin(${a}°) ≈ ${fmt(M/r)} N. Assign the sign using the rotation this upward component produces.`,
      `The upward component produces a positive moment. Use ${fmt(M/F)} m × ${F} N or ${r.toFixed(2)} m × ${fmt(M/r)} N. Both give +${fmt(M)} N·m. An axial pull would give zero.`,
      {label:'Signed moment',figure:{kind:'wrench',length:r,force:F,angle:a,alt:`A right-pointing horizontal handle with the pull angled ${a}° upward at the right end.`}})
  },
  debug: ({pick})=>{
    const r=pick(.3,.4,.25,.2), F=pick(100,80,120,150), a=pick(30,60,45)
    const M=torque(r,F,a)
    return calc(
      `A controller rejects every pull angle above 90°. A ${r} m arm points right. What angle in [0°, 180°] measured counterclockwise from the arm gives +${fmt(M,7)} N·m with ${F} N at its tip? Give either valid angle.`,
      '°',a,[
        [90,'A right angle maximizes the moment. Compare the requested moment with rF.','projection'],
        [M/(r*F),'You found the perpendicular fraction of the force. Take the inverse sine in degrees.','angle'],
      ],
      'Sketch equal upward components with positive and negative horizontal components.',
      'The sine of an angle equals the sine of its supplement.',
      `sin θ = M/(rF) ≈ ${fmt(M/(r*F))}. Both ${a}° and ${180-a}° give the same upward component. The controller incorrectly discards the second branch.`,
      {label:'Angle',also:[180-a],min:0,max:180,abs:.05,rel:0,purpose:'interpretation'})
  },
  exit: practiceRetake(({pick})=>{
    const x=pick(.4,.3,.6,.25), y=pick(.2,.15,.1,.2), fx=pick(60,80,100,50), fy=pick(20,60,40,80)
    const M=x*fy-y*fx
    return calc(
      `A robot gripper pin lies ${x} m right and ${y} m above its pivot. The cable force there is ${fx} N right and ${fy} N up. Find the signed moment about the pivot.`,
      'N·m',M,[
        [x*fy+y*fx,'A rightward push above the pivot turns the gripper clockwise. The upward component turns it the other way.','sign'],
        [x*fy,'The pin is above the pivot. The horizontal pull has a nonzero arm too.','line-of-action'],
        [-M,'Check which component gives counterclockwise rotation.','sign'],
      ],
      'Draw one force component at a time through the pin.',
      'Use M = xFᵧ − yFₓ, with positive x right and y up.',
      `The upward pull gives +${fmt(x*fy)} N·m. The rightward pull gives −${fmt(y*fx)} N·m. Their sum is ${fmt(M)} N·m, ${M>0?'counterclockwise':'clockwise'}.`,
      {label:'Signed moment'})
  },({b})=>{
    const force=b?115:-84,arm=b?240:350,moment=-arm*force/1000
    return vector(
      `A cable pulls ${b?'up':'down'} with ${Math.abs(force)} N at a hole ${arm} mm left of a flange’s locating pin. A load report needs the equivalent vertical force and couple at the pin center. Give both signed values for the applied load.`,
      [['Vertical force','N',force],['Added couple','N·m',moment]],[
        [[force,0],'The force through the pin center has no moment about that center. The original cable does. What would carry that turning effect?','equivalence'],
        [[force,-moment],'The hole lies left of the pin. Imagine the left edge moving in the direction of the cable pull and check the sense of rotation.','sign']],
      'This is a replacement for the cable load. A support reaction would answer a different question.',
      'Preserve the vertical force. With x positive to the right, use the signed offset in M = xFᵧ.',
      `The replacement force is ${force} N. Its line now passes through the pin center. Add a couple of (−${arm/1000}) × (${force}) = ${moment} N·m, ${moment>0?'counterclockwise':'clockwise'}, to preserve the cable’s moment.`)
  }),
  transfer:twoApplications(({pick})=>{
    const d=pick(.12,.15,.2,.08), W=pick(90,160,120,110), arm=pick(.4,.35,.3,.32)
    const F=W*arm/d
    return calc(
      `A service hatch weighs ${W} N. Its center of mass is ${arm} m horizontally from a frictionless hinge. A gas strut opposes closure. Its thrust line passes ${d} m from the hinge at closest approach. What thrust holds the hatch still?`,
      'N',F,[
        [W,'The hinge also carries force. Take moments at the hinge to eliminate its unknown reaction.','equilibrium'],
        [W*d/arm,'The strut has the shorter arm. Its force must be larger to produce the same turning effect.','inversion'],
      ],
      'Imagine the hatch starting to close. Compare where the weight and strut push relative to the hinge.',
      'The strut’s line-to-hinge distance is already perpendicular. Multiply by thrust.',
      `Take moments about the hinge. F × ${d} = ${W} × ${arm} N·m, giving F ≈ ${fmt(F)} N. The shorter strut arm amplifies the required force.`,
      {min:0,label:'Thrust'})
  }, ({pick})=>{
    const T=pick(45,54,84), r=pick(150,180,200), slack=pick(40,70,90), tight=T*1000/r+slack
    return calc(
      `Two vertical belt runs contact opposite sides of a pulley of radius ${r} mm. Both pull downward. The left run carries ${slack} N. What right-run tension produces a clockwise belt moment of ${T} N·m about the axle?`,
      'N',tight,[
        [T*1000/r,'That gives the tension difference. The left run still pulls on the pulley.','net-force'],
        [T*1000/r-slack,'Pushing down on opposite sides produces opposite moments. The right run has to overcome the left run.','sign'],
        [T*500/r+slack,'Each belt line lies one radius from the axle. A diameter spans both lines.','distance']],
      'Cover the right run. Which way would the left run turn the pulley?',
      `Using meters for radius, the belt moment is r(${slack} − Fᵣ). Clockwise makes the requested moment negative.`,
      `The right side needs ${fmt(T*1000/r)} N more tension than the left. Its tension is ${fmt(tight)} N. Equal tensions would give zero belt moment despite a downward bearing load.`,
      {label:'Right tension',min:0,assumptions:'Rigid pulley. Two tangent belt forces in its plane. Counterclockwise is positive. Consider only the moment supplied by the belt.'})
  }),
  test1: ({b,pick})=>{
    const d=pick(.4,.6,.3,.5), F=pick(60,50,80,70), M=(b?-1:1)*d*F
    return calc(
      b?'The baseplate sees the listed vertical loads. Find the signed net couple about the origin.':
        `Two vertical forces of ${F} N act on a handwheel. The left one pulls down and the right one pulls up. Their lines are ${d} m apart. Find their signed net couple about a reference point 1 m left of the wheel.`,
      'N·m',M,[
        [0,'The net force vanishes, but there is a gap between the two lines of action. Take moments about one of them.','couple'],
        [-M,'Take moments on the left force line and check the rotation of the right force.','sign'],
        [2*M,'The separation is the full distance between force lines. A moment at either line uses only one force.','couple'],
      ],
      'Move the moment reference to one of the force lines.',
      'A pure couple has magnitude F times the perpendicular separation.',
      `The resultant force vanishes. The couple is independent of the chosen point. Use the force on the right times the separation to get ${b?'−':'+'}${F} × ${d} = ${fmt(M)} N·m.`,
      {label:'Net couple',figure:b?table(['x (m)','Upward force (N)'],[[.1,F],[fmt(.1+d),-F]],'Two vertical force lines.'):undefined})
  },
  test2: ({b,pick})=>{
    const F=pick(150,120,80,90), x=pick(250,300,400,120), M=(b?1:-1)*x*F/1000
    return vector(
      b?`Move this load to the left datum x = 0. Use the load record to specify the equivalent vertical force and added couple.`:
        `A bracket sees ${F} N downward ${x} mm right of the wall. Replace the load by a force and couple at the wall without changing its external effect. Find both signed quantities.`,
      [['Vertical force','N',b?F:-F],['Added couple','N·m',M]],[
        [[b?F:-F,0],'Equal force alone reproduces the translation but loses the original turning effect.','equivalence'],
        [[b?F:-F,-M],'That couple would oppose the original moment. A replacement has to preserve its sense of rotation.','sign'],
      ],
      'Preserve both resultant force and moment about the chosen datum.',
      'Convert mm to m before multiplying the horizontal offset by the vertical force.',
      `Keep a vertical force of ${b?F:-F} N. The force moved to the datum now has no arm there. Add its old moment, ${x/1000} × (${b?F:-F}) = ${fmt(M)} N·m.`,
      b?{figure:table(['Offset right (mm)','Vertical force (N)'],[[x,F]],'Single vertical load.')}: {})
  },
  mixed:twoApplications(({b})=>many(
    `A pull acts diagonally on a rigid ${b?'hinged panel':'rocker arm'}. Which changes preserve its nonzero signed moment about the pivot? Select all that apply.`,
    ['Slide the point of application along the same force line.','Double the force and halve the perpendicular distance, preserving the turning sense.'],
    [
      ['Reverse the pull in place.','The force line stays put. Reversing the pull reverses the rotation about the pivot.','sign'],
      ['Move the force onto a parallel line through the pivot.','The new line passes through the pivot. Its perpendicular arm vanishes.','line-of-action'],
    ],
    'Think about signed perpendicular distance from pivot to force line.',
    'Compare the products of force and signed moment arm.',
    'Sliding along the force line leaves the perpendicular arm fixed. Doubling F and halving d also leaves Fd unchanged. A reversal changes sign, while a line through the pivot gives zero.',
    {purpose:'model'}), ()=>many(
    'An upward force acts to the right of a pivot. Which changes alone reverse the sign of its moment while preserving the magnitude?',
    ['Reverse the force at its current location.','Keep the upward force and move its line the same distance left of the pivot.'],
    [['Move the force farther up its current line.','Sliding a force along its line preserves both the perpendicular distance and the turning sense.','line-of-action'],
     ['Reverse the force and move it to the matching point on the left.','Two sign reversals cancel in the product of horizontal offset and vertical force.','sign']],
    'Sketch where the part would begin to turn in each case.',
    'For a vertical force the signed moment is xFᵧ. Change exactly one factor’s sign and keep both magnitudes.',
    'The original moment is positive. Reversing only the load or only its signed horizontal offset changes it to negative with the same magnitude. Reversing both restores the positive moment.',
    {purpose:'model'})),
  exam: ({pick})=>{
    const x=pick(1,0,-2,6), y=pick(0,2,0,0)
    const single=x>4?'reverses':x<0?'increases':x===0?'stays the same':'decreases'
    const other=x===0?'increases':'stays the same'
    const changed=x>4?'reverses':x>0?'decreases':'increases'
    const report=(a:string,b:string)=>`Couple moment ${a}. Force moment ${b}.`
    return one(
      'Two rigs give the same positive moment about O. One applies a pure couple. The other applies one upward force. If both moments are reported about P instead, how do they change?',
      report('stays the same',single),[
        [report(changed,single),'A couple has zero resultant force. Moving the reporting point changes the two force moments by equal and opposite amounts.','couple-origin'],
        [report('stays the same',other),'For the upward force, compare the signed horizontal distances from O and P to its line of action.','force-origin'],
        [report(changed,other),'The resultant force differs between the rigs. Compare the change of reference point for each load system separately.','load-systems']],
      'Imagine two opposite parallel forces making the couple. Which distance sets their joint moment?',
      'A pure couple depends on the separation of its force lines. The single force uses the horizontal arm from the reporting point.',
      `The couple keeps its original moment. For the upward force the signed arm changes from 4 m to ${4-x} m. Its moment ${single}${x>4?' because P lies beyond the force line':y?' because the shift is parallel to the force':''}.`,
      {revision:2,figure:apparatus('datum',[['Force line, x (m)',4],['New point P, x (m)',x],['New point P, y (m)',y]],'O is the origin. The force points up. Positive x points right and positive y points up.')})
  }
})


const supports=book('https://engineeringstatics.org/Chapter_05.html',planar,{
  diagnostic:({b})=>one(
    `A frictionless roller touches a ${b?'vertical wall':'horizontal floor'}. Which action can it exert on the supported part?`,
    b?'A horizontal compressive force':'A vertical compressive force',
    [[b?'A vertical force along the wall':'A horizontal force along the floor','A smooth roller can move along the surface without resistance. That direction has no reaction.','support'],
     ['A pure resisting moment','A resisting couple would oppose rotation. This ideal roller allows the supported part to rotate.','support'],
     ['Any pair of independent force components','A pin can supply two independent reactions. A roller blocks motion in only one direction.','support']],
    'The roller cannot pull the surface toward itself.',
    'At smooth contact the reaction is normal to the surface.',
    `The contact can push only along the normal. That direction is ${b?'horizontal for a vertical wall':'vertical for a horizontal floor'}. Neither a tangential force nor a couple is available.`,
    {purpose:'model'}),
  concept:twoApplications(({b})=>one(
    `A rail bears on three vertical spring supports at its two ends and center. They start level with equal free heights. A ${b?120:90} N force acts downward at the center. The two outer springs are identical but stiffness data are missing. Can static force and moment balance alone fix the center reaction?`,
    'No. The end reactions are equal, but the split also depends on deformation.',
    [['Yes. Each spring always takes one third.','Reflection swaps the two ends but leaves the center in place. Try a much softer middle spring.','determinacy'],
     ['Yes. The middle spring takes everything because it is under the load.','That split would leave both end springs uncompressed. Equilibrium also permits the ends to share the load.','determinacy'],
     ['Yes. Each outer spring takes half and the center takes zero.','That removes a support without accounting for contact and deformation.','support']],
    'Count the independent vertical reaction components and the independent balances that contain them.',
    'The outer reactions are equal by moments about center. The force equation still contains two unknown magnitudes.',
    `Call the center reaction Rₘ in newtons. Each end carries (${b?120:90} − Rₘ)/2 N. Even a rigid rail could give different answers. A middle spring half as stiff as either end takes one fifth of the load. One twice as stiff takes half. The actual split needs the spring stiffnesses and the rail’s deformation model.`,
    {purpose:'model',assumptions:'Symmetric geometry, linear springs in contact, small displacements and no rail weight. No rigid-rail or equal-spring assumption.'}), ()=>one(
    'A perfectly rigid horizontal rail is carried on three identical vertical springs at its ends and midpoint. They start level, with no preload. A centered 90 N downward force acts. What does the center spring carry?',
    '30 N',
    [['45 N','This assumes the middle spring takes as much as the two outer springs combined. Compare their shortenings.','compatibility'],
     ['90 N','For the middle spring to shorten under a rigid rail, the end heights must also change.','rigidity'],
     ['The reactions remain unknowable.','The added assumptions supply compatibility and the spring force law. Combine them with equilibrium.','determinacy']],
    'Symmetry prevents rotation under a centered load.',
    'A rigid rail moving straight down shortens the three identical springs equally.',
    'Equal shortening and equal stiffness give equal reactions. The three forces must total 90 N, so each is 30 N. Replacing the middle spring with a softer one would change the split.',
    {purpose:'model',assumptions:'Rigid rail with negligible weight, equal free spring heights and linear stiffnesses. All three springs contact the rail and remain in compression.'})),
  apply:({pick})=>{
    const L=pick(4,6,5,3), P=pick(240,300,500,180), x=pick(1,4,2,1)
    const r=reactions(P,L,x)
    return vector(
      `A stable truss spans ${L} m between a left pin and a smooth right roller on level ground. A light fixture pulls down with ${P} N at ${x} m from the left support. Find the two vertical reactions.`,
      [['Left','N',r.left],['Right','N',r.right,{min:0}]],[
        [[r.right,r.left],'The nearer support carries more. Taking moments about the left pin gives the right reaction.','reverse'],
        [[P/2,P/2],'Equal sharing needs the resultant load halfway across the support span.','symmetry']],
      'Ignore internal truss forces when drawing the entire assembly.',
      'About the pin, RᵣL = Px. Then add vertical forces.',
      `Rᵣ = ${P} × ${x}/${L} = ${fmt(r.right)} N. Rₗ = ${P} − ${fmt(r.right)} = ${fmt(r.left)} N. The support nearer the fixture carries the greater load.`)
  },
  debug:({b,pick})=>{
    const L=pick(6,4,8), q=pick(100,150,120)
    return one(
      `A horizontal plank has a pin at x = 0 and a roller at x = ${L} m. A uniform downward load of ${q} N/m covers the ${b?'right':'left'} half. A partner places its resultant at midspan. Where should the equivalent force act instead?`,
      `At x = ${b?.75*L:.25*L} m`,
      [[`At x = ${L/2} m`,'Midspan is the boundary of this patch. Mark the two ends of the loaded region before halving its length.','load-center'],
       [`At x = ${b?L:0} m`,'A force at the support has no moment there. Every slice of the distributed load away from that support contributes a moment.','load-center'],
       [`At x = ${b?.25*L:.75*L} m`,'The centroid must lie inside the loaded interval for a uniform positive load.','orientation']],
      'Replace the load diagram by a rectangle of the same area.',
      'Locate the center of just that rectangle.',
      `The total force is ${q} × ${L/2} = ${q*L/2} N. The midpoint of the loaded interval is x = ${b?.75*L:.25*L} m. This location preserves both force and moment.`,
      {purpose:'interpretation'})},
  exit:({pick})=>{
    const H=pick(60,80,90,50), V=pick(150,180,240,140)
    return calc(
      `A horizontal bar is pinned on the left with a smooth roller on a level floor at the right. A cable at midspan pulls ${H} N right and ${V} N downward along the bar’s center plane. Find the signed horizontal reaction at the pin. Right is positive.`,
      'N',-H,[
        [H,'A rightward pin reaction would add to the cable pull. The bar has no horizontal acceleration.','sign'],
        [-H/2,'Splitting the horizontal load assumes two horizontal reactions. The smooth floor roller supplies only a vertical one.','support'],
        [-V/2,'That uses the downward cable component. Sum only forces along the bar to isolate the pin’s horizontal action.','axis']],
      'Inspect the directions each support can provide.',
      'There is only one horizontal reaction, so ΣFₓ = Rₓ + H = 0.',
      `The roller supplies no horizontal force. Force balance along x gives Rₓ = −${H} N at the pin. The vertical loading affects different components.`,
      {label:'Pin x reaction'})
  },
  transfer:twoApplications(({pick})=>{
    const W=pick(600,720,450,900), arm=pick(.35,.4,.3,.25), spacing=pick(.7,.9,.6,.75)
    const T=W*arm/spacing
    return calc(
      `A cabinet’s weight of ${W} N acts ${arm} m out from a wall. A lower wall pin and a horizontal upper tie ${spacing} m above it hold the cabinet. What tension must the tie provide?`,
      'N',T,[
        [W,'The lower pin can carry the entire vertical load. Take moments about it to eliminate both pin components.','support'],
        [W*spacing/arm,'The tie’s arm exceeds the weight’s arm. Its force can be smaller and still balance the weight’s moment.','inversion']],
      'Choose a point where two unknown force components have no moment.',
      'The upper tie’s arm is the vertical distance from the lower pin.',
      `Taking moments about the lower pin gives T × ${spacing} = ${W} × ${arm} N·m. Thus T = ${fmt(T)} N. The lower pin carries the vertical load and balances the tie’s horizontal force.`,
      {min:0,label:'Tie tension'})
  }, ({pick})=>{
    const span=pick(1.2,1.5,2), over=pick(.3,.5,.4), W=pick(240,300,500), hold=W*over/span
    return calc(
      `A horizontal display beam has an anchor pin at A and a smooth roller on level ground at B, ${span} m to the right. A model weighing ${W} N hangs ${over} m beyond B. Find the signed vertical force on the beam at A.`,
      'N',-hold,[
        [hold,'The load tends to lift A. Which way must the pin act to prevent that motion?','sign'],
        [W+hold,'This is the roller reaction at B. Include the pin force when balancing vertical forces.','support'],
        [0,'A pin anchored to the floor can pull downward. Removing that reaction would leave an unbalanced moment about B.','boundary']],
      'Imagine removing the pin and tipping the beam around the roller.',
      'Use moments about B. The load acts through the overhang. The pin acts through the support spacing.',
      `About B, −${span}Rₐ − ${W} × ${over} = 0. Hence Rₐ = −${fmt(hold)} N. The roller pushes up with ${fmt(W+hold)} N, balancing the hanging load and the downward hold at A.`,
      {label:'Reaction at A'})
  }),
  test1:({b,pick})=>{
    if(pick(false,true)) {
      const span=pick(4,8,6)
      return one(
        b?'An unanchored rail rests on two smooth level pads. Use the load map to determine the vertical reactions at static equilibrium.':
          `An unanchored rail rests on two smooth level pads at 0 and ${span} m. A single downward force acts at ${span/4} m from the left pad, between the pads. Which reaction pattern follows?`,
        b?'Only the left pad carries load. The right reaction is zero.':'Both reactions are positive and the left one is larger.',
        [[b?'Only the right pad carries load.':'Only the left pad carries load.','Take moments about the left pad. Determine whether the downward load has a lever arm there before inferring the right reaction.','reverse'],
         ['The reactions split the load equally.','Equal reactions would place their resultant at midspan. Compare that position with the actual load location.','support'],
         ['The right pad pulls the rail downward.','An unanchored pad can only press upward while in contact or carry no force.','support']],
        'Take moments about the left pad. Its own reaction has zero arm there.',
        b?'The applied load also passes through the left pad. Only the right reaction could create a moment about it.':
          'The right reaction has four times the arm of the downward load about the left pad.',
        b?'The load passes through the left pad, so the right reaction must vanish. The left reaction balances the full load. A zero reaction alone does not prove there is a gap.':
          'The right pad carries one fourth of the load and the left pad carries the remaining three fourths. Both reactions are compressive, so the two-contact model is consistent.',
        {purpose:'model',figure:b?table(['Feature','Position x (m)'],[['Left pad',0],['Right pad',span],['Downward load',0]],'Positions of two pad contacts and one applied load.'):undefined})
    }
    const L=pick(4,8,6,10), x=b?-.5:L+.5
    return one(
      b?'Two smooth level pads support an unanchored rail. Use the load map to decide which pad cannot stay in compression under the applied force.':
        `Two smooth level pads support an unanchored plank at x = 0 and ${L} m. A lone downward force acts at x = ${x} m. Which pad cannot stay in compression?`,
      b?'The right pad unloads.':'The left pad unloads.',
      [[b?'The left pad unloads.':'The right pad unloads.','Trace a small rotation about the pad closest to the load. The other end of the rail rises.','reverse'],
       ['Both pads continue to support positive forces.','Two upward reactions have a resultant between the pads. The given load acts outside that interval.','support'],
       ['The farther pad pulls down.','A loose pad can push against the rail only while they touch. It cannot pull the rail down.','support']],
      'Draw the load and both support locations on a single horizontal line.',
      'A negative normal reaction in a two-contact calculation violates unilateral contact.',
      `The load falls outside the ${b?'left':'right'} pad. The moment about that pad would require a downward pull at the opposite pad. That pad unloads and the two-contact static model stops applying.`,
      {purpose:'model',...(b?{figure:table(['Feature','Position x (m)'],[['Left pad',0],['Right pad',L],['Downward load',x]],'Support and load positions.')}:{})})
  },
  test2:({b,pick})=>{
    const L=pick(5,6,4), l=b?160:120, r=b?80:200
    return calc(
      b?`A movable lamp is the only load on a ${L} m span. Infer its position from the left pin from the reaction log.`:
        `A pin and roller ${L} m apart register 120 N up at the left pin and 200 N up at the right roller. Where is the single downward load measured from the pin?`,
      'm',L*r/(l+r),[
        [L*l/(l+r),'That measures from the right support. Taking moments about the left pin gives the distance from the requested origin.','reverse'],
        [L/2,'A centered load would give equal readings. Check the two sensors.','symmetry']],
      'First infer the total downward force by vertical balance.',
      'Take moments about the left support. Its own reading has no arm there.',
      `Load = ${l+r} N. Balance moments about the left pin to get x = ${r} × ${L}/${l+r} ≈ ${fmt(L*r/(l+r))} m.`,
      {label:'Load position',min:0,max:L,...(b?{figure:table(['Support','Vertical reaction (N)'],[['Pin, left',l],['Roller, right',r]],'Forces after subtracting fixture weight.')}:{})})
  },
  mixed:({b})=>fbd(
    `A horizontal beam has a pin at its left end and a smooth floor roller at its right end. At midspan, one load pulls 100 N down and another pulls 20 N ${b?'left':'right'} along the line through the supports. Construct the external force diagram.`,
    'beam',
    [['Center load',0,-1,'Which applied force has a turning effect about both supports?'],
     ['Axial pull',b?-1:1,0,'A force along the support line has no moment about either support. Does it still enter horizontal force balance?'],
     ['Pin vertical',0,1,'Take moments about the roller. Which action can balance the central load’s moment there?'],
     ['Pin horizontal',b?1:-1,0,'The 20 N pull needs an opposing force. Which support prevents motion along the beam?'],
     ['Roller reaction',0,1,'Take moments about the pin. Which contact at the other end can stop the beam from rotating?']],
    [[['Roller horizontal',b?1:-1,0],'A frictionless floor roller can only push upward.','support'],[['Force exerted on floor',0,-1],'That arrow acts on the floor. The isolated beam receives the opposite force from its support.','boundary']],
    'Retain all applied forces, then replace each support by its allowed reactions.',
    'The pin can supply two components. The roller supplies only a normal force.',
    `The central load has half the arm of the roller about the pin. Each support therefore supplies 50 N upward. The horizontal pull has zero arm there. The pin supplies 20 N ${b?'right':'left'} to balance it because the smooth roller permits horizontal motion.`,
    {purpose:'model',source:'https://engineeringstatics.org/Chapter_05-free-body-diagrams.html',assumptions:'Static beam of negligible weight. Ideal pin and roller at the same height on level ground. Show each nonzero component of a reaction separately. Arrows show direction only.'}),
  exam:({b,pick})=>{
    const W=pick(200,360,480), L=b?3:4
    return one(
      `A constant downward load travels slowly to the right across a horizontal beam. A pin at the left end and a smooth roller at the right end support the beam. Which support and load magnitude fit the chart?`,
      `${b?'Left':'Right'} support, ${W} N load`,
      [[`${b?'Right':'Left'} support, ${W} N load`,'A support directly below the load carries all of it in this ideal model. Check the initial reading.','reverse'],
       [`${b?'Left':'Right'} support, ${W/2} N load`,'The middle reading shares the load between two supports.','symmetry'],
       [`Sum of both reactions, peaking at ${W} N`,'The sum would be constant at every position, including the midpoint. Compare that prediction with the changing trace.','equilibrium']],
      'Compare the two endpoint readings.',
      'The reaction nearest the load rises as their separation decreases.',
      `The span is ${L} m. Balance moments about the pin. The right reaction times ${L} m equals the load times x. The right reaction grows as x increases and the left falls. The trace is for the ${b?'left':'right'} support. At the endpoint above it, that support carries all ${W} N.`,
      {purpose:'interpretation',figure:plot('Load x from left (m)','Vertical reaction (N)',[[0,b?W:0],[L/2,W/2],[L,b?0:W]],'Recorded reaction at three load positions.')})
  }
})


const truss=book('https://engineeringstatics.org/Chapter_06.html','Straight planar bars, frictionless pins, loads at joints only and negligible member weight unless a change is specified. Positive axial force denotes tension.',{
  diagnostic:twoApplications(({b})=>one(
    `A weightless ${b?'brace':'tie'} slopes upward to the right and is pinned at its two ends with no other loads. If it carries force, what line must both end forces follow?`,
    'The line joining the two pins',
    [['Any two parallel lines','Separate parallel lines leave a couple. Neither pin can supply the opposing moment.','couple'],
     ['A line perpendicular to the bar','A perpendicular force at one pin has the entire bar length as its arm about the other pin.','line-of-action'],
     ['The vertical through each pin regardless of slope','Gravity does not set the line of action for a weightless inclined two-force bar.','axis']],
    'Isolate the bar and take moments about either pin.',
    'There are only two forces and no external couple. The second force must pass through the first pin.',
    'Force balance requires equal and opposite end forces. Moment balance also requires their lines to coincide, so both act on the line between pins.'), ()=>one(
    'A horizontal strut is in compression between two pins. Looking at the isolated strut, which way does the force from the left pin point?',
    'Right, toward the other pin.',
    [['Left, away from the other pin.','That would pull on the strut. A compressive force pushes inward.','tension'],
     ['Upward, transverse to the strut.','A transverse end component would produce a moment about the other pin with no balancing couple.','line-of-action'],
     ['The left pin exerts no force.','A compressed two-force member carries a nonzero force at both ends.','equilibrium']],
    'Imagine squeezing the strut between two hands.',
    'The end forces act along the pin centers. Under compression both point inward on the strut.',
    'The left pin pushes right on the strut, and the right pin pushes left. The reaction drawn on the left pin itself would point left.')),
  concept:twoApplications(({b})=>one(
    `An unloaded interior truss joint joins two ${b?'vertical':'horizontal'} collinear bars and a third diagonal. No support acts here. What follows for the diagonal in this load case?`,
    'It carries zero axial force.',
    [['It carries all force from the other bars.','Both aligned bars have zero force component across their shared line. The diagonal cannot leave a transverse force unbalanced.','projection'],
     ['It must be in compression.','Try a compressive arrow on the diagonal and check both directions of force balance.','sign'],
     ['It can be removed for every loading.','Apply a small load across the aligned bars. The diagonal would then be needed for equilibrium.','model-scope']],
    'Resolve joint forces parallel and normal to the two aligned bars.',
    'Only the diagonal could supply a normal component. The normal balance requires zero.',
    'The noncollinear member must be unloaded here. It may still be needed for stability, for another load case or to brace a compression member.'), ()=>one(
    'An unloaded truss joint away from a support connects exactly two noncollinear pin-ended bars. What can their axial forces be for this load case?',
    'Both are zero.',
    [['They must be equal nonzero tensions.','Two pulls along different lines leave a resultant. Sketch their vector sum.','joint-equilibrium'],
     ['One is in compression and one in tension of equal magnitude.','Reversing one arrow still leaves two noncollinear forces. They cannot close the force balance.','collinearity'],
     ['Either bar can carry the full truss load.','The joint has no local external load to balance a lone bar force.','boundary']],
    'Project the joint balance perpendicular to either bar.',
    'Only the other bar can contribute on that perpendicular axis. Its force must vanish.',
    'A pair of noncollinear forces can sum to zero only when both are zero. A support reaction or load at this joint would change that conclusion.')),
  apply:({pick})=>{
    const a=pick(30,45,60,40), W=pick(600,400,900,500)
    const T=W/(2*Math.sin(a*Math.PI/180))
    return calc(
      `Two symmetric tie rods lead upward and outward at ${a}° above horizontal from a joint carrying ${W} N downward. What is the tension in each rod?`,
      'N',T,[
        [W/2,'Each rod carries half the load vertically. Its full axial force is inclined.','projection'],
        [2*T,'Check how many rods contribute vertical force.','symmetry']],
      'Horizontal components cancel by symmetry. Add the two vertical components.',
      'Each rod contributes T sin θ upward.',
      `2T sin(${a}°) = ${W} N, so T ≈ ${fmt(T)} N. As the rods approach horizontal their required tension grows sharply.`,
      {min:0,label:'Rod tension'})
  },
  debug:({b,pick})=>{
    const n=pick(480,360,750)
    return one(
      `A solver assumes all joint forces point ${b?'toward':'away from'} the joint. It returns −${n} N for bar BC in that convention. How should BC be labeled?`,
      b?`${n} N tension`:`${n} N compression`,
      [[b?`${n} N compression`:`${n} N tension`,'A negative coefficient reverses the solver’s trial arrow. Start from its stated direction before labeling the member.','sign'],
       ['Zero force because a negative magnitude is impossible.','The unknown is a signed component along a chosen line.','sign'],
       ['A missing reaction because a truss cannot push.','A straight bar can push on the pin in compression. A slack cable would require a different model.','model-scope']],
      'Start with the assumed arrow on the isolated joint.',
      'Reversing a trial arrow switches pull to push or push to pull.',
      `The assumed direction represented ${b?'compression':'tension'}. A negative coefficient reverses it. In the course’s tension-positive convention BC is ${b?'+':'−'}${n} N.`,
      {purpose:'interpretation',assumptions:'The solver uses the trial directions stated in the question. A member pulling on a joint is in tension.'})
  },
  exit:({pick})=>{
    const P=pick(240,360,420,600)
    return calc(
      `A joint is loaded ${P} N downward. One bar runs left horizontally and a brace runs down and left with a 3 m vertical drop per 4 m horizontal run. Find the signed axial force in the brace.`,
      'N',-P*5/3,[
        [P*5/3,'A brace in tension pulls toward its lower end. That would add to the downward load here.','sign'],
        [-P*5/4,'The 4 m run gives the horizontal projection. Use the 3 m drop for the component that carries the weight.','projection'],
        [-P,'The brace is not vertical. Resolve its force first.','axis']],
      'The horizontal bar contributes no vertical component.',
      'A unit tension arrow on the brace points (−4/5, −3/5).',
      `Vertical balance gives −3F/5 − ${P} = 0. Thus F = ${-P*5/3} N. The negative sign indicates compression, which pushes this joint upward.`,
      {label:'Brace force'})
  },
  transfer:twoApplications(({b,pick})=>{
    const T=pick(80,120,90,160), W=b?T*.8:T*1.2
    const factor=W/(2*T)
    return calc(
      `A suspended microphone weighing ${W} N hangs between two identical taut cords leading upward to a gantry. Each cord may carry at most ${T} N in this exercise. What is the minimum cord angle above horizontal?`,
      '°',Math.asin(factor)*180/Math.PI,[
        [Math.acos(factor)*180/Math.PI,'That angle starts from vertical. Its complement starts from the horizontal reference used here.','angle'],
        [factor,'The force ratio sets a trigonometric function. Convert it to an angle.','angle']],
      'Shallower cords need more tension to provide the same vertical support.',
      'At the limiting angle, 2Tₘₐₓ sin θ = W.',
      `Each cord must lift ${W/2} N vertically. Thus sin θ ≥ ${fmt(factor)}. The smallest angle is approximately ${fmt(Math.asin(factor)*180/Math.PI)}°. Steeper symmetric cords also satisfy the ideal force bound.`,
      {label:'Minimum angle',min:0,max:90,assumptions:'Mirror-symmetric cords are massless and meet at the same support point. The microphone is stationary.'})
  }, ({pick})=>{
    const W=pick(500,650,800), left=.6*W,right=.8*W
    return vector(
      `Two cords meet at a ring supporting a lantern that weighs ${W} N. Read the measured directions from the ring toward the ceiling anchors. What tension does each cord carry?`,
      [['Left tension','N',left,{min:0}],['Right tension','N',right,{min:0}]],[
        [[right,left],'The shallower left cord delivers more sideways force per newton. It needs less tension to balance the right cord.','projection'],
        [[W/2,W/2],'Equal tensions would leave a sideways imbalance because these cords leave at different angles.','symmetry'],
        [[.36*W,.64*W],'Those are vertical components. The tension runs along the entire cord.','component']],
      'Draw two pulls leaving the ring. Each direction triangle has a hypotenuse of five.',
      'The horizontal balance is 4Tₗ = 3Tᵣ. Vertically, 3Tₗ/5 + 4Tᵣ/5 equals the lantern weight.',
      `The horizontal balance gives a tension ratio of 3 to 4. The two tensions are ${left} N and ${right} N. Their vertical components add to ${fmt(.36*W)} + ${fmt(.64*W)} = ${W} N.`,
      {figure:table(['Cord','Horizontal run (m)','Rise (m)'],[['Left','4 left',3],['Right','3 right',4]],'Directions from the ring to each anchor.'),assumptions:'The ring and two straight taut cords have negligible weight. The lantern and ring remain stationary.'})
  }),
  test1:({b,pick})=>{
    const N=pick(150,240,300,450), a=b?60:30
    const F=N/Math.cos(a*Math.PI/180)
    return calc(
      b?'A vertical guide bar and a diagonal tie meet at a loaded pin. Find the diagonal tension from the joint record.':
        `A pin sees ${N} N to the right. One connecting bar is vertical and the other rises to the left at 30° above horizontal. Find tension in the sloping bar.`,
      'N',F,[
        [N/Math.sin(a*Math.PI/180),'The angle starts on a horizontal line. Its adjacent side represents the horizontal component that balances the load.','angle'],
        [N,'The diagonal also has a vertical component. Its full force exceeds its horizontal projection.','projection']],
      'Eliminate the vertical bar by choosing the horizontal balance.',
      'Resolve tension toward the upper left. The horizontal magnitude is F cos θ.',
      `F cos(${a}°) = ${N} N. The tension must be ${fmt(F)} N, with the vertical bar balancing the remaining component.`,
      {min:0,label:'Diagonal tension',...(b?{figure:table(['Joint action','Direction'],[[N+' N','Right'],['Guide bar','Vertical'],['Tie','60° above left horizontal']],'Three actions at the joint.')}:{})})
  },
  test2:({b,pick})=>{
    if(pick(false,true)) return one(
      b?'A cut crosses three truss bars with the measured force directions below. Which one balance gives the axial force in R without first solving for P or Q?':
        'A section cuts three truss members. A and B run horizontally at different heights, while C climbs at 35° to the right. All other forces on the cut body are known. Which single balance isolates C?',
      b?'Balance the horizontal force components.':'Balance the vertical force components.',
      [[b?'Balance the vertical force components.':'Balance the horizontal force components.','Both parallel bars contribute to force balance along their common direction. Choose the perpendicular projection.','axis'],
       ['Take moments at the intersection of the two parallel lines.','Distinct parallel lines have no finite intersection for this moment calculation.','line-of-action'],
       ['Take moments where the target crosses one of the parallel lines.','That point removes the target from the moment equation. The other parallel bar retains a nonzero arm.','equilibrium']],
      'Identify a direction in which neither parallel bar has a component.',
      `The two unwanted forces run ${b?'vertically':'horizontally'}. The inclined member has nonzero components along both coordinate axes.`,
      `Project onto the ${b?'horizontal':'vertical'} axis. Both parallel forces disappear, leaving just the projected component of ${b?'R':'C'} to balance the known forces.`,
      {purpose:'model',figure:b?table(['Member','Line of action'],[['P','Vertical at x = 1 m'],['Q','Vertical at x = 3 m'],['R','40° above horizontal']],'All other forces on the cut body are known.'):undefined,
       assumptions:'Plane pin truss with straight two-force bars. Every external force on the isolated section, including supports, is known.'})
    return one(
      b?'A truss cut crosses the three force lines in the record. All external loads are known. Which single balance isolates member R?':
        'A cut crosses three truss members A, B and C. A and B intersect at joint J. C misses J. All external forces are known. Which single balance isolates C?',
      b?'Take moments about K.':'Take moments about J.',
      [[b?'Take moments about M.':'Take moments about a point on C.','The target member needs a nonzero arm in the chosen moment equation.','line-of-action'],
       ['Add vertical forces alone, regardless of the directions.','Both unwanted members can contribute vertical force. Use their common intersection to remove both from a moment balance.','axis'],
       ['Take moments about a point on just one unwanted line.','Only one unwanted member would then have zero arm. Its neighbor would still contribute an unknown moment.','equilibrium']],
      'Choose a reference that eliminates both unwanted unknowns.',
      'The required point lies on both unwanted force lines and off the target line.',
      b?'At K the P and Q moments vanish, while R has a nonzero arm. One moment equation can therefore determine R.':'At J both A and B have zero arm. The force in C still has a moment there and follows from the known external moments.',
      {purpose:'model',...(b?{figure:table(['Member','Line information'],[['P','Passes K'],['Q','Intersects P only at K'],['R','Passes M and misses K']],'All applied actions on the cut body are known.')}:{})})
  },
  mixed:twoApplications(({b})=>many(
    `A pin-connected ${b?'roof brace':'camera boom'} currently acts as a two-force member. Which changes would require checking a more general member model? Select all that apply.`,
    ['Hang a transverse load at midlength.','Apply a nonzero end couple.'],
    [['Replace the bar by a longer straight bar with the same ideal end conditions and no intermediate loads.','A longer unloaded bar still has just two end actions. The equilibrium argument works at any length.','model-scope'],
     ['Reverse both collinear end forces at the same magnitude.','Reversing the arrows preserves the two collinear end forces. Compression raises a separate stability question.','sign']],
    'Count the external actions on the isolated bar.',
    'Two-force equilibrium assumes exactly two applied forces and no external couple.',
    'A transverse point load adds a third force. A couple also invalidates the collinear end-force argument. Either requires considering bending as well as axial force.',
    {purpose:'model'}), ()=>many(
    'A straight link has one pin at each end and carries nonzero load. Which changes still permit a two-force model if nothing else is added?',
    ['Change the link length while keeping two freely turning end pins.','Use a tapered cross section with the same two end contacts.'],
    [['Attach a third taut brace at midlength.','An active brace adds a third external force. The old two-end model loses that load.','boundary'],
     ['Lock one end so it transmits a nonzero reaction couple.','A pure force pair cannot account for an added end moment.','couple']],
    'Count external interactions before worrying about stress inside the link.',
    'Two end forces alone must act along the line joining the pins for equilibrium.',
    'Length and section shape affect internal stresses and deformation. Two freely turning pins still leave two external forces. A loaded brace or an end couple changes the external actions.',
    {purpose:'model'})),
  exam:examRetake(({b})=>one(
    `A designer counts ${b?'9 bars and 6 joints':'7 bars and 5 joints'} in a planar pin truss with three independent support reactions. The count m + r = 2j holds. What must still be checked before trusting a unique force solution?`,
    'Joint and member geometry may still permit a mechanism.',
    [['Nothing. The count proves stability.','A special geometry can make two equilibrium equations dependent even when the equation count matches.','determinacy'],
     ['The material modulus must be measured before any joint balance.','For a stable determinate truss, loads and joint geometry suffice for force balance. Modulus enters a deformation calculation.','model-scope'],
     ['Each bar must have identical cross-sectional area.','Changing a bar area changes its stiffness. It cannot add a missing geometric constraint.','mass-geometry']],
    'Distinguish the number of equations from their independence.',
    'A redundant constraint in one region can coexist with a free motion elsewhere.',
    'Counting is a useful necessary check for a stable determinate truss, but it cannot establish independent constraints. Inspect the geometry and support directions or check equilibrium matrix rank.',
    {purpose:'model'}), ()=>one(
    'A planar pin truss has six joints, ten bars and three independent support reactions. It passes a separate stability check. What else is needed to predict the force split under a joint load?',
    'Member stiffnesses and compatible joint motion.',
    [['One more force balance on the truss as a whole.','Overall equilibrium is already contained in the joint balances. It supplies no extra independent equation.','balance'],
     ['The member yield stresses alone.','A strength limit describes when a bar yields. It does not establish how a small elastic load is divided.','strength'],
     ['A convention assigning every bar a positive tensile force.','Sign conventions define how answers are reported. They cannot supply the missing physical relation.','sign']],
    'Count the member forces and support reactions, then count the independent components of joint balance.',
    'There are thirteen force unknowns and at most twelve independent equilibrium equations. Elastic deformation must agree at shared joints.',
    'The stable truss has one redundant force. A stiffness model relates bar forces to compatible joint motion and supplies the information absent from equilibrium alone.',
    {purpose:'model',assumptions:'A stable planar truss of straight, linearly elastic bars with ideal pins, no initial strain or support settlement, small displacements and loads applied only at joints.'}))
})


const feet=book('https://engineeringstatics.org/Chapter_09.html','Rigid block on a level floor with unilateral contact and dry Coulomb friction. Centered weight. Increase one horizontal force slowly from rest. Stop at first motion.',{
  diagnostic:({b})=>one(
    `A heavy crate stays still under a ${b?35:20} N horizontal push. The static friction limit is 80 N. What is the actual friction magnitude?`,
    b?'35 N':'20 N',
    [['80 N','The quoted limit is the most the floor can supply. Balance the actual push while the crate is stationary.','friction-cap'],
     ['0 N','With no friction the push would accelerate the crate. The observation rules that out.','equilibrium'],
     [b?'45 N':'60 N','That difference measures spare capacity. Use the horizontal force balance to find the friction already acting.','friction-cap']],
    'The horizontal acceleration is zero.',
    'Static friction adjusts to balance the horizontal push up to its limit.',
    `The friction magnitude is ${b?35:20} N, opposing the push. It reaches 80 N only at impending slip.`),
  concept:({b})=>one(
    `A wide case is pushed ${b?'left':'right'} near its top. Before any sliding, which edge first loses floor contact as tipping begins?`,
    b?'The right edge':'The left edge',
    [[b?'The left edge':'The right edge','The corner toward the push becomes the pivot. Trace a slight rotation and watch the opposite corner lift.','pivot'],
     ['Both edges together','The weight still needs an upward reaction as tipping begins. One edge remains in contact.','equilibrium'],
     ['Neither edge because the weight is centered.','The elevated push adds an overturning moment. A centered floor reaction could not oppose it.','moment']],
    'Trace where the resultant normal force must move to balance the push moment.',
    'At tipping the resultant acts through the edge on the side of the push.',
    `The floor reaction migrates toward the ${b?'left':'right'} edge. The opposite edge unloads because the floor cannot pull down.`),
  apply:({pick})=>{
    const W=pick(400,300,680,800), mu=pick(.3,.5,.25,.4)
    return calc(
      `A low test sled weighs ${W} N. Its push line is at floor level and μₛ = ${mu}. What horizontal force reaches impending slip?`,
      'N',W*mu,[
        [W,'Weight fixes the normal force. The friction limit is a fraction of that reading set by the coefficient.','friction-cap'],
        [W/mu,'Dividing by the coefficient would make a slipperier floor resist a larger push. Check the limit as μₛ approaches zero.','inversion']],
      'The push has no vertical component or moment about the contact plane in this model.',
      'Use N = W and the limiting friction μₛN.',
      `At impending slip the force is ${mu} × ${W} = ${fmt(W*mu)} N. Below this value friction adjusts to the required magnitude.`,
      {label:'Slip threshold',min:0})
  },
  debug:({pick})=>{
    const W=pick(400,600,500,800), B=pick(.6,.5,.8,.4), H=pick(1,1.2,1.5,.8), F=W*B/(2*H)
    return calc(
      `A technician predicts tipping at F = W × full base width / push height. The cabinet weighs ${W} N and spans ${B} m in the push direction. Find the corrected tipping force for a horizontal push at height ${H} m. Traction is sufficient.`,
      'N',F,[
        [2*F,'Draw the weight line through the center. Its arm stops at the pivot edge, halfway across the base.','pivot'],
        [W*H/B,'Raising the push should reduce the required force. Check which arm belongs to each force.','inversion']],
      'Take moments at the edge toward the push.',
      'The weight’s restoring arm is half the footprint width. Balance FH = WB/2.',
      `The weight line lies ${B/2} m from the tipping edge. F = ${W} × ${B/2}/${H} ≈ ${fmt(F)} N. Using the whole width doubles the result.`,
      {label:'Tipping threshold',min:0,purpose:'interpretation'})
  },
  exit:({b,pick})=>{
    const W=pick(500,800,1000,600), mu=b?.5:.2, Fs=W*mu,Ft=W*.3
    return one(
      `A stand weighs ${W} N. Its base spans 0.60 m along the push direction. A horizontal push acts at height 1.0 m. The static coefficient is ${mu}. Which event occurs first?`,
      b?`Tipping at ${fmt(Ft)} N`:`Sliding at ${fmt(Fs)} N`,
      [[b?`Sliding at ${fmt(Fs)} N`:`Tipping at ${fmt(Ft)} N`,'That limit applies only while the other constraint still holds. Compare the two forces before choosing the first event.','first-limit'],
       ['Both start together.','Compare μₛ directly with half-width divided by push height.','pivot'],
       [`Tipping at ${fmt(2*Ft)} N`,'The weight acts through the middle of the base. Its arm reaches only halfway across the footprint.','pivot']],
      'Compute a separate threshold for each model.',
      'Compare μₛW with W × 0.30/1.0. The smaller force sets the first motion.',
      `Slip would require ${fmt(Fs)} N. Tipping would require ${fmt(Ft)} N. The first onset is ${b?'tipping':'sliding'} at ${fmt(Math.min(Fs,Ft))} N. Later motion needs a new model.`,
      {purpose:'model'})
  },
  transfer:twoApplications(({pick})=>{
    const B=pick(.8,.6,.5,.9), mu=pick(.4,.25,.5,.3), H=B/(2*mu)
    return calc(
      `An exhibit base is ${B} m long in the push direction. Its static coefficient is ${mu}. Find the push height at which the two possible first motions reach their limits together.`,
      'm',H,[
        [2*H,'The restoring arm runs from the weight line to one edge. The other half of the footprint contributes no extra arm.','pivot'],
        [B*mu/2,'Higher friction raises the slip threshold. A shorter push arm is then needed to raise the tipping force by the same factor.','inversion']],
      'Express both candidate thresholds in terms of the same unknown weight.',
      'At simultaneous onset, μₛW = WB/(2H). The weight cancels.',
      `H = ${B}/(2 × ${mu}) = ${fmt(H)} m. Above that height the overturning limit is lower. Below it the sliding limit is lower.`,
      {min:0,label:'Transition height'})
  }, ({pick})=>{
    const F=pick(120,160,90,100), H=pick(.9,.4,.6,1.2), mu=pick(.4,.5,.25,.3)
    const slip=F/mu, tip=F*H/.3, limit=Math.max(slip,tip)
    return calc(
      `A test stand has a centered ballast tray and a base 0.60 m wide in the push direction. A horizontal force of ${F} N acts ${H} m above the floor. With μₛ = ${mu}, find the least total weight that can balance this load without sliding or tipping.`,
      'N',limit,[
        [Math.min(slip,tip),'Meeting one weight limit still leaves the other mode free to occur. Check both conditions.','constraint'],
        [slip+tip,'The same downward weight resists both motions. A single setting can meet both inequalities.','double-count'],
        [F*mu,'The coefficient multiplies normal force. Solve the inequality for the unknown weight.','inversion']],
      'Use the floor force limit for sliding. For tipping, take moments about the leading edge.',
      `The weight must satisfy ${mu}W ≥ ${F} and 0.30W ≥ ${F} × ${H}. Include equality at the threshold.`,
      `Sliding requires W ≥ ${fmt(slip)} N and edge balance requires W ≥ ${fmt(tip)} N. The larger bound is ${fmt(limit)} N, where ${slip>tip?'sliding':'tipping'} is just imminent. This ideal threshold contains no reserve.`,
      {label:'Minimum total weight',min:0,assumptions:'Level dry floor with unilateral contact. The combined weight remains centered. Quasi-static push. Equality at impending motion is allowed in this exercise.'})
  }),
  test1:({b,pick})=>{
    const W=pick(600,800,400), P=b?pick(150,240,180):pick(120,280,160)
    return calc(
      b?'The sled is just about to slip in this pull test. Determine the static friction coefficient.':
        `A sled weighing ${W} N just starts to slip under a horizontal ground-level pull of ${P} N. Find μₛ.`,
      '',P/W,[
        [W/P,'The coefficient describes how much tangential force is available per unit normal force.','inversion'],
        [P,'A force reading still carries newtons. Divide by the normal force to obtain a dimensionless coefficient.','dimension']],
      'At impending slip the horizontal load equals the friction limit.',
      'Divide the limiting tangential force by the normal reaction.',
      `μₛ = ${P}/${W} = ${P/W}. The ratio has no units and is specific to the tested surfaces.`,
      {label:'Static coefficient',min:0,...(b?{figure:table(['Normal reaction','Horizontal pull'],[[W+' N',P+' N']],'Force readings at first slip.')}:{})})
  },
  test2:({b,pick})=>{
    const B=pick(1.2,1.32,1,2), W=b?600:800, x=B/(b?3:4)
    return calc(
      b?'Use the test record to infer the location of the floor’s resultant normal force measured to the right of the base center. The case remains at rest.':
        `A loaded case weighs 800 N. Its center of mass sits over the middle of its ${B} m base. It stays at rest under a rightward push of ${fmt(W*x)} N applied 1 m above the ground. How far right of the base center does the vertical ground reaction act?`,
      'm',x,[
        [B/2,'The edge is the tipping limit. Compare the actual push moment with the restoring moment about that edge.','pivot'],
        [0,'A centered normal reaction supplies no moment to balance the elevated push.','moment']],
      'Take moments about the point on the floor directly below the center of mass.',
      'The floor friction and weight have zero arm about that point. Set Nx = PH.',
      `The normal force equals ${W} N. Its moment balances ${fmt(W*x)} N·m, so x = ${fmt(x)} m. This is inside the half-width ${B/2} m.`,
      {label:'Offset',min:0,max:B/2,...(b?{figure:table(['Base width','Weight','Push right','Height'],[[B+' m','600 N',fmt(W*x/2)+' N','2 m']],'Centered weight and horizontal push.')}:{})})
  },
  mixed:twoApplications(({b})=>many(
    `A stage riser tips before sliding under a high lateral push. Which modifications alone raise its theoretical tipping force, holding the ${b?'weight':'centered weight'} fixed? Select all that apply.`,
    ['Widen the support footprint in the push direction.','Move the same push point lower.'],
    [['Increase the floor friction coefficient.','Friction changes the slip threshold. Both arms about the tipping edge stay the same.','first-limit'],
     ['Widen the footprint only perpendicular to the push.','Measure the weight’s arm in the plane of potential rotation.','axis']],
    'Inspect moments about the edge toward the push.',
    'For a centered load, the tipping threshold is WB/(2H).',
    'A wider base in the push direction increases the restoring arm. A lower push decreases the overturning arm. Friction still deserves a separate slip check.',
    {purpose:'model'}), ()=>many(
    'A cabinet starts to slide before tipping. Which changes raise the force needed for sliding, whether or not tipping then occurs first?',
    ['Increase the static friction coefficient.','Add centered ballast without changing the floor contact law.'],
    [['Widen the footprint at fixed weight.','The ideal Coulomb limit uses total normal force. The footprint width instead enters the tipping balance.','friction-area'],
     ['Lower the horizontal push point.','This shortens the overturning arm. It leaves the normal force unchanged.','moment-arm']],
    'Isolate the limiting horizontal reaction at the floor.',
    'A horizontal push leaves the normal force equal to weight. The slip threshold is μₛ times that force.',
    'More friction or more weight raises μₛW. Check tipping again after either modification because the first event depends on both thresholds.',
    {purpose:'model'})),
  exam:({pick})=>{
    const W=pick(900,800,1000), H=pick(1.5,1.2,1), F=pick(180,160,250)
    return calc(
      `A piece of scenery weighs ${W} N. The horizontal stage push is ${F} N at ${H} m and μₛ = 0.40. What full centered base width puts tipping exactly at this push?`,
      'm',2*F*H/W,[
        [F*H/W,'You found the distance from the weight line to the edge. The drawing calls for full width.','pivot'],
        [2*.4*H,'That width aligns the tipping and slip thresholds. The specified push is below the maximum static friction.','friction-cap']],
      'Check traction before using the tipping boundary.',
      'With enough friction, solve WB/2 = FH for B.',
      `The slip limit is ${.4*W} N, above the applied force. B = 2 × ${F} × ${H}/${W} = ${fmt(2*F*H/W)} m. A case exactly at a boundary has no margin.`,
      {min:0,label:'Full width'})
  }
})

export default withChecks({'04-01':lever,'04-02':supports,'04-03':truss,'04-04':feet} satisfies Chapter,checks,variations,reviews,followups)
