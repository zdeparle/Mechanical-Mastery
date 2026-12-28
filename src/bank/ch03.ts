
import { book, calc, fbd, fmt, many, match, one, order, plot, table, vector } from './author'
import type { Chapter } from './author'

const physics='https://openstax.org/books/university-physics-volume-1/pages/'
const floor='Use the shop floor as an inertial frame with right and up positive. Ignore air resistance. Only the contacts and drives named in the question act, in addition to gravity.'
const diagram=book(physics+'5-7-drawing-free-body-diagrams',floor,{
  diagnostic:({b})=>one(
    `The diagram isolates a cart pulled ${b?'left':'right'} by a cord. Which force belongs on the cart drawing?`,
    'The cord’s pull on the cart',
    [['The cart’s pull on the cord','The force label ends with the body receiving the force. This one belongs on the cord.','boundary'],
     ['The cart’s push on the track','Draw that contact on the track when the track is the isolated body.','boundary'],
     ['The cart’s speed in the pull direction','Speed describes motion. A force arrow must identify an interaction acting on the cart.','state-force']],
    'Circle the cart and keep the cord and floor outside your circle.',
    'For a contact crossing the boundary, keep the force exerted by the outside part on the inside part.',
    'The cord pulls the cart. The cart also pulls the cord, but that partner belongs on a separate cord diagram.'),
  concept:({b})=>one(
    `A loose test mass rides inside a cart. As the combined assembly ${b?'brakes':'speeds up'}, why can the mass-to-cart contact disappear from its combined free-body diagram?`,
    'Both sides of that interaction are inside the chosen boundary.',
    [['The contact force vanishes during acceleration.','The mass needs a force to accelerate with the cart. Inspect what touches the mass.','state-force'],
     ['Contact forces never count in a force balance.','The rail still pushes the assembly from outside.','boundary'],
     ['Its direction matches the acceleration.','A matching direction does not remove an external force. Follow the boundary around both parts.','axis']],
    'Draw the assembly as a box containing both bodies.',
    'Add the two individual balances. The cart-on-mass and mass-on-cart terms cancel.',
    'The contact transfers momentum between parts inside the boundary. Its equal and opposite actions cancel from the total balance even when each is nonzero.'),
  apply:({b})=>fbd(
    `A block slides ${b?'left':'right'} across a rough horizontal track after a push has ended. Build the force diagram for the moving block. Include each nonzero force once.`,
    'Block',
    [['Track normal',0,1],['Weight',0,-1],['Sliding friction',b?1:-1,0]],
    [[['Continuing hand force',b?-1:1,0],'The hand is no longer touching the block. Its previous push set the speed.'],
     [['Block pressing on track',0,-1],'This arrow belongs to the track. Include the reaction acting on the block.'],
     [['Force of motion',b?-1:1,0],'Motion can persist without a driving force. Friction changes the speed.']],
    'Begin at the contact patch. The track can push normally and rub tangentially.',
    'Sliding friction opposes the block’s motion relative to the track. Weight points downward.',
    `The diagram needs weight, an upward normal and friction pointing ${b?'right':'left'}. The hand has released the block, so no hand force remains.`),
  debug:({b})=>one(
    `A free-body sketch for a ${b?'hanging sensor':'suspended lamp'} shows the cord tension upward, weight downward and a second downward arrow labeled “pull on the cord.” Which edit fixes the sketch?`,
    'Move the object’s pull on the cord to the cord diagram.',
    [['Remove weight instead.','Earth attracts the hanging part even while the support is taut.','boundary'],
     ['Remove upward tension.','Cut the cord mentally. The object would immediately lose an upward action.','boundary'],
     ['Keep all three arrows and add acceleration as a force.','Acceleration belongs on the other side of ΣF = ma. Identify the body receiving each existing force first.','state-force']],
    'Read every force as “source acting on target.”',
    'The isolated body is the hanging object. Both the cord and Earth act on it.',
    'Only weight and the force from the cord belong on the object. The opposite contact arrow acts on the cord and is needed when you isolate the cord.',
    {purpose:'interpretation'}),
  exit:({b})=>fbd(
    `A parcel sits on the horizontal bed of a cart accelerating ${b?'left':'right'}. The parcel stays fixed relative to the bed. No wall touches it. Select all force arrows on the parcel.`,
    'Parcel',
    [['Weight',0,-1],['Normal from bed',0,1],['Static friction from bed',b?-1:1,0]],
    [[['Friction against acceleration',b?1:-1,0],'Without friction the parcel would lag behind the bed. The actual friction carries it along.'],
     [['Opposite inertial push',b?1:-1,0],'The diagram is in the floor frame. No object supplies this extra push.'],
     [['Motor thrust on parcel',b?-1:1,0],'The motor drives the cart. Follow the force through the only surface touching the parcel.']],
    'In the floor frame the parcel also accelerates. Locate the horizontal contact that can make it follow the cart.',
    'The bed supplies both an upward normal and static friction along the acceleration.',
    `Weight and the bed normal balance vertically. Static friction points ${b?'left':'right'} to accelerate the parcel with the cart. No relative slip is needed.`),
  transfer:({b})=>many(
    `A ${b?'lift platform':'weighing tray'} hangs from a single cable with a motor resting on top. Draw one boundary around the platform and motor together. Which actions cross it?`,
    ['Earth pulling on the motor','Earth pulling on the platform','Cable pulling upward on the platform'],
    [['Motor pressing on platform','The motor and its contact surface lie inside this combined system.','boundary'],
     ['Platform pushing on motor','A separate motor-only diagram would show this contact. The combined system includes both bodies.','boundary']],
    'Trace the outside of the platform and motor as one object.',
    'The cable and Earth lie outside. The interface under the motor lies inside.',
    'Both weights cross the boundary, as does the cable tension. The two interface forces cancel in the combined balance.',
    {purpose:'model'}),
  test1:({b})=>fbd(
    b?'Use this contact record to isolate the small test sled. Draw one arrow per external action.':
      'A test sled moves on a smooth horizontal floor. Its only tow rope rises up and to the right, pulling at 30° above horizontal. Include one arrow per force on the sled.',
    'Sled',
    [['Weight',0,-1],['Floor normal',0,1],['Rope tension',b?-.8:Math.sqrt(3)/2,b?.6:.5]],
    [[['Sliding resistance',b?1:-1,0],'The contact is modeled as smooth. No horizontal floor force is available.'],
     [['Downward rope reaction',b?.8:-Math.sqrt(3)/2,b?-.6:-.5],'The sled exerts that reaction on the rope. Reverse it for the force from the rope.'],
     [['Extra vertical tension component',0,1],'A diagonal arrow already contains that component. Drawing it again counts the same action twice.']],
    'The rope pulls along itself. A smooth floor supplies a single normal force.',
    'Use one tension arrow in the stated direction and two vertical arrows from the floor and Earth.',
    `The only diagonal load is rope tension upward and ${b?'left':'right'}. The floor normal is upward and the weight is downward. A smooth floor supplies no friction.`,
    {purpose:'model',...(b?{figure:table(['Interaction','Observation'],[['Rope from sled','4 left, 3 up'],['Floor','Horizontal, smooth'],['Contact','Maintained']],'Towed sled contact record.')}:{})}),
  test2:({b,pick})=>{
    const W=pick(140,160,240), F=b?40:60
    return calc(
      b?'The balance was zeroed under the empty tray. Use the instrument’s force record to recover the loaded reading.':
        `An instrument weighs ${W} N. A strap pulls it upward with ${F} N while it remains on a stationary horizontal tray. What upward normal does the tray exert?`,
      'N',b?W+F:W-F,[
        [W,'The normal equals weight only when the other vertical forces sum to zero. Include the strap.','support'],
        [b?W-F:W+F,'Draw the strap force on the instrument. Its direction determines whether it relieves or increases the tray reaction.','sign']],
      'Isolate the instrument. The tray reading is a contact force, not the weight of everything in sight.',
      'Balance the three vertical arrows with zero vertical acceleration.',
      b?`The strap adds ${F} N downward, so the tray pushes up with ${W} + ${F} = ${W+F} N.`:
        `The strap carries ${F} N of the weight. The tray supplies ${W} − ${F} = ${W-F} N.`,
      {label:'Normal force',min:0,...(b?{figure:table(['Instrument action','Vertical force'],[['Weight',W+' N down'],['Strap',F+' N down'],['Acceleration','Zero']],'Instrument resting on a horizontal tray.')}:{})})
  },
  mixed:({b})=>match(
    `A ${b?'guide wheel':'slider'} contacts a rail and is pulled by a spring. Match each force on the part to its interaction partner.`,
    [['Rail on part','Part on rail'],['Spring on part','Part on spring'],['Earth on part','Part on Earth']],
    'Pair forces at the same interface. Exchanging a spring for a rail changes the interaction.',
    'Reverse the source and target of each named action.',
    'An interaction pair always involves the same two bodies. The partner of weight acts on Earth.',
    'At each interface the actions are equal in magnitude and opposite in direction. Only the action received by the isolated part appears in its own force balance.'),
  exam:({b})=>one(
    `Two crates touching end to end accelerate together when the ${b?'rear':'left'} crate is pushed. You need the compression force at their interface. Which boundary makes it an external unknown while omitting the drive force?`,
    'Isolate the crate that never touches the drive.',
    [['Isolate both crates together.','The mutual contact would then cancel from the balance.','boundary'],
     ['Isolate the floor and both crates together.','The requested interface remains inside that larger boundary.','boundary'],
     ['Isolate only the actuator.','The actuator touches just the driven crate, away from the requested interface.','boundary']],
    'Choose a boundary that crosses the interface exactly once.',
    'The undriven crate gains speed through contact with the driven one.',
    'On the undriven crate the horizontal interaction is external and the drive itself is absent. The balance for this crate directly exposes the contact force.',
    {purpose:'model',assumptions:'Smooth horizontal track, horizontal push, firm contact and no other horizontal interactions.'})
})


const second=book(physics+'5-3-newtons-second-law',floor+' Mass stays constant throughout each observation.',{
  diagnostic:({b})=>one(
    `A cart moves ${b?'left':'right'} at a steady speed along a straight level track. What is its net horizontal force?`,
    'Zero',
    [[b?'Leftward':'Rightward','A cart can coast with the drive off. Look for a change in velocity to determine net force.','state-force'],
     [b?'Rightward':'Leftward','A sustained force opposing the motion would slow the cart. Its speed here is steady.','sign'],
     ['Impossible to tell without the cart’s mass','The acceleration is zero. Multiplying zero by any finite mass gives the same result.','equilibrium']],
    'Pick two times and compare the signed velocities.',
    'Zero change in velocity over each time interval means zero acceleration.',
    'The cart has a fixed velocity. Its horizontal force sum is ma = 0, even if a motor is actively balancing resistance.'),
  concept:({b})=>one(
    `A light cart collides with a cart ${b?'four':'three'} times as massive. While the bumpers touch, which statement describes their interaction?`,
    'The contact forces are equal and opposite. The lighter cart gets the larger acceleration from contact.',
    [['The heavier cart exerts the larger contact force.','Both bumper forces belong to one interaction. Compare their effects on the two different masses.','interaction'],
     ['The force magnitudes and acceleration magnitudes must both match.','Divide the same force by each cart’s mass.','mass'],
     ['The forces cancel on each cart separately.','Draw a boundary around one cart. Only one side of the contact pair crosses it.','boundary']],
    'Separate the force the bumpers exchange from the motion that follows.',
    'Each cart receives one force of the same magnitude. Contact acceleration scales as 1/m.',
    `Newton’s third law gives matching force magnitudes. The lighter cart has ${b?'four':'three'} times the acceleration magnitude due to that force.`,
    {source:physics+'5-5-newtons-third-law'}),
  apply:({pick})=>{
    const m=pick(12,8,15,20), drive=pick(48,40,60,90), f=pick(12,16,30,10)
    return calc(
      `A cart of mass ${m} kg has a drive force of ${drive} N to the right and brake drag of ${f} N to the left. Find the signed acceleration.`,
      'm/s²',(drive-f)/m,[
        [drive/m,'The brake remains engaged. Include its arrow before dividing by mass.','net-force'],
        [(drive+f)/m,'The brake and the drive point opposite ways. Give the brake a negative sign.','sign'],
        [drive-f,'That number is in newtons. Divide the force sum by the cart mass.','dimension']],
      'Draw the drive and the brake on opposite sides of the force balance.',
      'Use maₓ = Fdrive − Fbrake.',
      `Net force is ${drive} − ${f} = ${drive-f} N. Dividing by ${m} kg gives ${fmt((drive-f)/m)} m/s² to the right.`,
      {label:'Acceleration'})
  },
  debug:({b,pick})=>{
    const m=pick(4,6,8,5), a=b?-2:2, g=10
    return calc(
      `An instrument of mass ${m} kg rides on a lift accelerating ${b?'down':'up'} at 2 m/s². A calculation sets the normal force equal to weight throughout the ride. Correct the scale reading in newtons. Use g = 10 m/s².`,
      'N',m*(g+a),[
        [m*g,'Weight stays fixed, but the scale measures contact. The lift must accelerate the instrument.','support'],
        [m*(g-a),'Use upward as positive in N − mg = maᵧ. Check the sign of the specified acceleration.','sign'],
        [m*2,'That gives the net-force magnitude. The platform must also counter the instrument’s weight.','net-force']],
      'The scale reads the support force it supplies to the instrument.',
      `Use N − ${m*g} = ${m} × (${a}) in SI units.`,
      `N = ${m} × (10 ${b?'−':'+'} 2) = ${m*(g+a)} N. The reading ${b?'falls below':'exceeds'} the weight because acceleration is ${b?'downward':'upward'}.`,
      {label:'Scale reading',min:0,purpose:'interpretation'})
  },
  exit:({pick})=>{
    const m=pick(12,10,15), t=pick(2,4,3), u=pick(8,12,9), f=pick(6,5,15)
    const brake=m*u/t-f
    return calc(
      `A sled of mass ${m} kg coasts right at ${u} m/s. A constant brake must stop it in ${t} s. The track already supplies ${f} N opposing motion. Find the extra brake-force magnitude.`,
      'N',brake,[
        [m*u/t,'The track already supplies some stopping force. Subtract its share.','net-force'],
        [m*u/t+f,'The track helps stop the sled. Adding drag to the required net force oversizes the brake.','sign']],
      'Use the required change in velocity to find the total force first.',
      'Both forces oppose motion. Their magnitudes add up to m times the required deceleration magnitude.',
      `The sled needs ${u/t} m/s² of deceleration or ${m*u/t} N of total resistance. The brake supplies ${m*u/t} − ${f} = ${brake} N.`,
      {label:'Added brake force',min:0})
  },
  transfer:({pick})=>{
    const a=pick(2,4,3), F=pick(100,180,120), m=pick(12,15,8)
    return calc(
      `A linear motor delivers at most ${F} N after all losses. Its moving table alone has mass ${m} kg. What payload can the table carry at most if every move must reach at least ${a} m/s² of horizontal acceleration?`,
      'kg',F/a-m,[
        [F/a,'The motor accelerates the table as well as its payload. Remove the table mass from this allowance.','boundary'],
        [m+F/a,'Adding the moving table to the total allowance counts it twice.','mass']],
      'Treat the table and payload as one moving assembly.',
      'The required net force is (mtable + mpayload)a. Set it equal to the available force at the limit.',
      `Total moving mass may reach ${F}/${a} = ${F/a} kg. After accounting for ${m} kg of table, ${F/a-m} kg remains for the payload.`,
      {label:'Payload limit',min:0})
  },
  test1:({b,pick})=>{
    const m=pick(10,12,8), a=b?-3:2, t=b?2:4, u=b?9:1
    return calc(
      b?`The cart in this velocity record has a mass of ${m} kg. Find the signed net horizontal force.`:
        `Find the signed net horizontal force on the ${m} kg carriage using the velocity samples. Acceleration is constant.`,
      'N',m*a,[
        [m*(u+a*t)/t,'The initial velocity is nonzero. Work with the difference of readings.','initial-condition'],
        [m*a*t,'This is the momentum change. Spread it over the duration of the recorded segment.','dimension']],
      'Read acceleration as the change in velocity per second.',
      'Multiply the signed slope by the recorded mass.',
      `Acceleration is (${u+a*t} − ${u})/${t} = ${a} m/s². The net force is ${m} × (${a}) = ${m*a} N.`,
      {label:'Net force',figure:b?plot('Time (s)','Velocity (m/s)',[[0,u],[t,u+a*t]],'A uniform braking interval.'):table(['Time (s)','Velocity (m/s)'],[[0,u],[t,u+a*t]],'Start and end readings.')})
  },
  test2:({b,pick})=>{
    const m1=pick(3,5,6), m2=pick(7,4,9), F=(m1+m2)*(b?3:2)
    return calc(
      b?`The two crates touch on a smooth floor. A horizontal force of ${F} N pushes only A toward B. What is the contact force magnitude?`:
        `Crates A and B touch on a smooth floor. A weighs ${m1*10} N and B weighs ${m2*10} N. A horizontal force of ${F} N pushes A into B. Use g = 10 m/s². Find the contact force magnitude.`,
      'N',F*m2/(m1+m2),[
        [F,'Some of the drive force accelerates A. Only part reaches the second crate.','boundary'],
        [F*m1/(m1+m2),'This is A’s net force. The contact is the only horizontal force on B.','boundary']],
      'Find the acceleration of the pair, then isolate the undriven crate.',
      'Use a = F/(mₐ + mᵦ). The contact supplies mᵦa.',
      `The common acceleration is ${F}/${m1+m2} = ${F/(m1+m2)} m/s². Crate B receives ${m2} × ${F/(m1+m2)} = ${F*m2/(m1+m2)} N through the contact.`,
      {label:'Contact force',min:0,...(b?{figure:table(['Crate','Mass (kg)','Contact'],[['A',m1,'Drive and B'],['B',m2,'A only along x']],'Touching crates on a level floor.')}:{})})
  },
  mixed:({b})=>many(
    `A cart moves ${b?'right':'left'} as it slows. Which statements about this instant are true?`,
    [`Acceleration points ${b?'left':'right'}.`,`Net force points ${b?'left':'right'}.`],
    [['Velocity must already be zero.','A moving cart can lose speed continuously before it stops.','state-force'],
     ['There can be no forces in the direction of travel.','An active motor and a stronger brake can act at the same time. The sum determines acceleration.','net-force']],
    'Separate the direction of velocity from the direction of its change.',
    'During slowing in straight-line motion, velocity and acceleration point in opposite directions.',
    `The speed falls while velocity points ${b?'right':'left'}, so acceleration and net force point ${b?'left':'right'}. Individual force directions need not all agree.`),
  exam:({pick})=>{
    const m=pick(6,8,5), x=pick(18,32,10), y=pick(24,24,20)
    return calc(
      `The net force on a slide has perpendicular components of ${x} N along x and ${y} N along y. The slide has mass ${m} kg. Find the magnitude of its acceleration in the plane.`,
      'm/s²',Math.hypot(x,y)/m,[
        [(x+y)/m,'The force components are perpendicular. Form their diagonal before dividing by mass.','vector-sum'],
        [x/m,'That is just the x component. The y motor also contributes.','axis']],
      'Draw the two force components as the legs of a right triangle.',
      'The resultant force magnitude is √(Fₓ² + Fᵧ²).',
      `The resultant is ${fmt(Math.hypot(x,y))} N. Dividing by ${m} kg gives an acceleration magnitude of ${fmt(Math.hypot(x,y)/m)} m/s².`,
      {label:'Acceleration magnitude',min:0})
  }
})


const energy=book(physics+'7-3-work-energy-theorem','Use the floor frame and count work that adds kinetic energy as positive. Neglect losses and rotating inertia unless specified.',{
  diagnostic:({b})=>one(
    `A smooth horizontal track supports a ${b?'moving cart':'sliding package'}. How much work does its upward normal force do over the horizontal travel?`,
    'Zero, since the normal is perpendicular to the displacement.',
    [['Positive work because the force points up.','A vertical arrow has no component along the horizontal path.','projection'],
     ['Negative work because the track resists gravity.','Work sign follows the angle to displacement. Gravity is also perpendicular to this motion.','sign'],
     ['Work equals the normal force times the distance.','That product requires a force parallel to travel.','projection']],
    'Project the normal force onto the direction of motion.',
    'Work for a constant force is Fd cos θ. The angle here is 90°.',
    'The normal holds the carriage up. Its vertical point of application has no vertical motion, so it transfers zero work over this segment.'),
  concept:({b})=>one(
    `A brake system is tested twice on the same cart. The starting speed ${b?'triples':'doubles'} before the second stop. Both stops end at rest. What happens to the energy that must be removed?`,
    b?'It grows ninefold.':'It grows fourfold.',
    [[b?'It triples.':'It doubles.','Momentum scales linearly with speed. Examine the speed term in kinetic energy.','energy-momentum'],
     ['It stays the same.','Although each final speed is zero, the initial kinetic energies differ.','initial-condition'],
     ['It depends on stopping time alone.','Time affects power. The two endpoint speeds fix the net work for each stop.','work-power']],
    'Compare the two initial kinetic energies with the same mass.',
    'Kinetic energy is mv²/2. Square the speed ratio.',
    `A speed ratio of ${b?3:2} gives a kinetic energy ratio of ${b?9:4}. A stop removes that full initial energy regardless of the time profile.`),
  apply:({pick})=>{
    const F=pick(100,60,80), x=pick(3,5,4), angle=pick(60,30,45)
    const W=F*x*Math.cos(angle*Math.PI/180)
    const errors:[number,string,string][]=[[F*x,'Only the part of the pull parallel to the track contributes work.','projection'],[-W,'The pull helps the cart advance. Work delivered to the cart is positive.','sign']]
    if(angle!==45) errors.push([F*x*Math.sin(angle*Math.PI/180),'The angle starts at the direction of the motion. The adjacent projection counts toward work.','angle'])
    return calc(
      `A cord pulls with ${F} N at ${angle}° above the forward horizontal. The cart advances ${x} m along a level track. Find the signed work done by the cord.`,
      'J',W,errors,
      'Follow the actual displacement of the cord’s attachment to the cart.',
      'Multiply the horizontal projection F cos θ by the travel.',
      `The component along the track is ${fmt(W/x)} N. Over ${x} m it does ${fmt(W)} J of work. The vertical component acts through zero vertical displacement.`,
      {label:'Cord work'})
  },
  debug:({pick})=>{
    const F=pick(180,120,240), d=pick(2,3,1.5), t=pick(4,6,3)
    const P=F*d/t
    return calc(
      `An electric pusher exerts ${F} N through ${d} m of travel in ${t} s. A worksheet labels the product of force and stroke as watts. Find the average mechanical power delivered.`,
      'W',P,[
        [F*d,'That is energy in joules. Divide by the time the stroke takes.','work-power'],
        [F/t,'Force divided by time leaves N/s. Include how far the pusher moves.','dimension']],
      'A power reading describes energy transfer per second.',
      'Compute W = Fd in joules and divide by the stroke duration.',
      `Each stroke transfers ${F*d} J over ${t} s. Average output power is ${fmt(P)} W. The instantaneous power can vary during the stroke.`,
      {source:physics+'7-4-power',purpose:'interpretation',label:'Mean power'})
  },
  exit:({pick})=>{
    const m=pick(20,40,16), u=pick(4,3,5), d=pick(.5,.6,.4), W=m*u*u/2
    return calc(
      `A cart of mass ${m} kg brakes from ${u} m/s to rest over ${d} m on a level track. Find the magnitude of the constant resisting force.`,
      'N',W/d,[
        [W,'This is the energy to remove. Spread it over the available stopping distance.','dimension'],
        [2*W/d,'The kinetic energy contains one half. Check the starting value.','energy']],
      'The brake’s work must remove all translational kinetic energy.',
      'For a constant opposing force, Fd = mv₀²/2 in magnitudes.',
      `The cart starts with ${W} J. A brake working through ${d} m must provide ${W}/${d} = ${fmt(W/d)} N against the motion.`,
      {min:0,label:'Brake force'})
  },
  transfer:({pick})=>{
    const m=pick(18,25,30), h=pick(2,1.2,1.5), t=pick(3,4,5), eta=pick(.75,.8,.6)
    const P=m*10*h/t/eta
    return calc(
      `A stage winch lifts a prop of mass ${m} kg through ${h} m in ${t} s at steady speed. It converts ${fmt(100*eta)}% of its electrical input into lifting work. With g = 10 m/s², what mean electrical power does it draw?`,
      'W',P,[
        [P*eta,'That is mechanical output. The source must also cover the conversion losses.','efficiency'],
        [P*eta**2,'An inefficient drive needs more input than its useful output. Divide by efficiency when working upstream.','inversion']],
      'First account for the prop’s increase in gravitational energy.',
      'Power at the cable is mgh/t. Divide by the fraction of input that reaches the prop.',
      `The prop gains ${m*10*h} J. Cable output is ${fmt(P*eta)} W. The electrical input is ${fmt(P*eta)}/${eta} = ${fmt(P)} W.`,
      {source:physics+'7-4-power',label:'Input power',min:0,assumptions:'The stated drive efficiency includes all conversion losses. Steady lift on Earth for this exercise.'})
  },
  test1:({b,pick})=>{
    const m=pick(10,20,30), start=b?5:2, end=b?2:4
    const W=m*(end**2-start**2)/2
    return calc(
      b?`The carriage in this speed log has a mass of ${m} kg. Find the signed net work.`:
        `A carriage of mass ${m} kg speeds up from 2 to 4 m/s. How much net work is done on it?`,
      'J',W,[
        [m*(end-start)**2/2,'Subtract the two kinetic energies separately. Squaring a speed change loses the sign of braking.','energy'],
        [m*end**2/2,'The carriage already carried energy at entry. Subtract its starting kinetic energy.','initial-condition']],
      'Calculate kinetic energy at the first and last recorded speeds.',
      'Net work equals Kfinal − Kinitial.',
      `K changes from ${m*start**2/2} to ${m*end**2/2} J. Net work is ${W} J, ${b?'removing':'adding'} kinetic energy.`,
      {label:'Net work',...(b?{figure:table(['Sensor','Speed (m/s)'],[['Entry',5],['Exit',2]],'Optical gates on a brake track.')}:{})})
  },
  test2:({b,pick})=>{
    const x=b?.3:.2, F=pick(200,300,400)
    return calc(
      b?'A spring load increases linearly with compression. Use the test points to find the work supplied to the spring.':
        'Use the force versus compression trace to find the work supplied to the spring over this stroke.',
      'J',F*x/2,[
        [F*x,'The spring starts unloaded. A rectangle at final force doubles the actual area.','integration'],
        [F/x,'That ratio is spring stiffness. Work is the area under the force curve.','operation']],
      'Estimate the typical force over the stroke before multiplying by distance.',
      'The triangle area is half the final force times the final compression.',
      `A linear increase from zero to ${F} N gives a mean force of ${F/2} N. Over ${x} m the input work is ${fmt(F*x/2)} J.`,
      {purpose:'interpretation',label:'Work supplied',figure:b?table(['Compression (m)','Force (N)'],[[0,0],[x/2,F/2],[x,F]],'Quasi-static compression test.'):plot('Compression (m)','Force (N)',[[0,0],[x,F]],'Linear loading stroke.')})
  },
  mixed:({b})=>match(
    `A ${b?'brake test':'drive test'} plots three records. Pair each operation with the mechanical quantity it yields. All traces use the same line of motion.`,
    [['Area under force vs. distance','Work'],['Force times instantaneous velocity','Power'],['Area under force vs. time','Impulse']],
    'A distance axis gives newton meters when multiplied by force. An instantaneous speed gives newton meters per second.',
    'Multiply the vertical and horizontal units to identify each area.',
    'Joules measure work. Watts measure how quickly a force transfers that work. Newton seconds measure momentum transfer.',
    'An area in N·m is work, a product in N·m/s is power, and an area in N·s is impulse. Check the horizontal axis before using an integral.',
    {source:physics+'7-4-power'}),
  exam:({b,pick})=>{
    const P=pick(400,800,600), d=b?4:2
    return one(
      'Which interval transfers the most energy to the drive? Power stays constant within each interval.',
      'Interval B',
      [['Interval A','The highest power acts only briefly. Compare the areas of the rectangles in watt seconds.','work-power'],
       ['Interval C','This command lasts longest. Multiply its low power by the actual duration before ranking.','work-power'],
       ['All three transfer equal energy.','Calculate the product in each row. Neither time nor peak power alone determines energy.','integration']],
      'Use energy in joules to compare the intervals.',
      'Multiply the power by the duration for each row.',
      `The products are ${P} J, ${P*1.5} J and ${P*.8} J. Interval B transfers the most despite its lower peak power.`,
      {purpose:'interpretation',source:physics+'7-4-power',figure:table(['Interval','Power (W)','Duration (s)'],[['A',P,1],['B',P*1.5/d,d],['C',P*.8/(2*d),2*d]],'Piecewise constant input power.')})
  }
})


const impulse=book(physics+'9-2-impulse-and-collisions','One-dimensional motion, positive to the right. Use net horizontal force for a single body. For a stated isolated collision, neglect external horizontal impulse during contact.',{
  diagnostic:({b})=>one(
    `A cart moving ${b?'left':'right'} comes to rest. What is the direction of its net stopping impulse?`,
    b?'Right':'Left',
    [[b?'Left':'Right','An impulse in the original travel direction would increase the momentum magnitude.','sign'],
     ['Zero because the final momentum is zero.','A stop removes the initial momentum. Calculate the change from start to finish.','initial-condition'],
     ['Impossible to tell without contact time.','Time changes the average force required. Momentum change already specifies impulse direction.','force-impulse']],
    'Draw the momentum arrow before stopping and a zero-length arrow afterward.',
    'Impulse is the final momentum minus the initial momentum.',
    `The cart loses its original ${b?'leftward':'rightward'} momentum. The net impulse therefore points ${b?'right':'left'}.`),
  concept:({b})=>one(
    `A soft bumper stretches the stop to ${b?'three':'two'} times its original duration. The same cart enters at the same speed and still comes to rest without bounce. What is guaranteed?`,
    `Average force magnitude falls to ${b?'one third':'one half'} of the former value.`,
    [[`Peak force falls to ${b?'one third':'one half'} of its former value regardless of pulse shape.`,'A narrow spike can sit on a long, low pulse. Duration and area alone cannot set its peak.','peak-average'],
     ['Stopping impulse decreases by that same factor.','The two runs have the same start and end momentum.','force-impulse'],
     ['Average force stays fixed because the same energy is lost.','A time average depends on momentum change divided by elapsed time.','energy-momentum']],
    'Compare rectangular pulses with the same signed area and different widths.',
    'Divide the unchanged impulse by the new contact duration.',
    `Both stops remove identical momentum. Taking ${b?'three':'twice'}${b?' times':''} as long reduces the mean-force magnitude by a factor of ${b?3:2}. Compare actual traces before drawing a conclusion about peaks.`),
  apply:({pick})=>{
    const m=pick(8,12,10), v=pick(3,4,2), ms=pick(120,200,80)
    const F=-m*v*1000/ms
    return calc(
      `A sled of mass ${m} kg strikes a bumper at +${v} m/s. It stops without rebound in ${ms} ms. Find the signed average horizontal force on the sled.`,
      'N',F,[
        [-F,'Positive force would push the sled farther right. Keep the sign of final minus initial momentum.','sign'],
        [-m*v,'That is the stopping impulse in N·s. Divide by the contact duration in seconds.','force-impulse'],
        [F/1000,'The interval was recorded in milliseconds. Convert it before dividing.','time-base']],
      'Write the two signed momentum readings at contact and at rest.',
      `The impulse is −${m*v} N·s. Spread it over ${ms/1000} s.`,
      `Mean force = ${-m*v}/${ms/1000} = ${fmt(F)} N. It opposes the incoming motion.`,
      {label:'Mean force'})
  },
  debug:({pick})=>{
    const m=pick(2,4,5), v=pick(5,3,4), u=pick(2,1,3)
    return calc(
      `A test cart of mass ${m} kg strikes a wall at +${v} m/s and returns at ${u} m/s toward the left. A logger subtracts speed magnitudes only. Correct the signed impulse on the cart.`,
      'N·s',-m*(v+u),[
        [m*(u-v),'The return stroke points left. Its momentum has a negative sign before subtraction.','reverse'],
        [-m*v,'That would stop the cart at the wall. Include the momentum needed to send it back.','initial-condition'],
        [m*(u+v),'This magnitude fits the impulse on the wall. Reverse it for the impulse on the cart.','boundary']],
      'Write the outgoing velocity as a signed value first.',
      `J = m(vout − vin). The bracket is −${u} − ${v} m/s.`,
      `The cart receives ${m} × (−${u} − ${v}) = ${-m*(u+v)} N·s. A rebound requires a larger impulse magnitude than a stop at the same approach speed.`,
      {label:'Cart impulse',purpose:'interpretation'})
  },
  exit:({pick})=>{
    const t=pick(.2,.3,.25), F=pick(100,80,120), m=pick(5,4,6)
    const v=F*t/(2*m)
    return calc(
      `The triangular force pulse acts on a stationary cart of mass ${m} kg. Find the velocity just after release.`,
      'm/s',v,[
        [2*v,'The plotted peak is reached at one instant. A rectangle at peak force has twice this pulse’s area.','peak-average'],
        [m*v,'The area is impulse. Convert it to velocity change using the cart’s mass.','dimension']],
      'Estimate the area inside the pulse.',
      'Use ½ × base time × peak force for impulse, then divide by mass.',
      `The pulse area is ${fmt(t*F/2)} N·s. Starting at rest, the cart reaches ${fmt(t*F/2)}/${m} = ${fmt(v)} m/s.`,
      {label:'Exit velocity',figure:plot('Time (s)','Net force (N)',[[0,0],[t/2,F],[t,0]],'A triangular push.')})
  },
  transfer:({pick})=>{
    const m=pick(12,8,9), p=pick(3,2,6), v=pick(5,6,4)
    return calc(
      `A mail trolley of mass ${m} kg rolls at +${v} m/s beneath a chute. A sack of mass ${p} kg drops vertically into the trolley and stays aboard. The wheels roll freely. Find the common horizontal speed immediately afterward.`,
      'm/s',m*v/(m+p),[
        [v,'The sack arrives with no horizontal momentum. It leaves moving with the cart.','boundary'],
        [(m+p)*v/m,'An initially stationary horizontal load gains speed at the trolley’s expense. The trolley should slow.','inversion']],
      'Draw a boundary around sack and trolley during the catch. The chute supplies no horizontal push.',
      'Initial horizontal momentum is mv. After the catch both masses travel together.',
      `The trolley brings ${m*v} kg·m/s. Share this between ${m+p} kg to get ${fmt(m*v/(m+p))} m/s. Kinetic energy can decrease in the catch.`,
      {source:physics+'9-3-conservation-of-linear-momentum',min:0,label:'Combined speed',assumptions:'Negligible external horizontal impulse during the catch. Vertical motion can transfer momentum to the track.'})
  },
  test1:({b,pick})=>{
    const J=pick(20,30,18), t=b?.2:.1
    return calc(
      b?'Use the specified triangular pulse and the impulse demand to recover peak force magnitude.':
        `A triangular stopping pulse lasts 100 ms and must provide an impulse magnitude of ${J} N·s. Find the required peak force magnitude.`,
      'N',2*J/t,[
        [J/t,'That is the mean force. For a triangular pulse the peak is twice its mean.','peak-average'],
        [2*J/(t*1000),'Use seconds for the duration when impulse is in newton seconds.','time-base']],
      'Draw a triangle whose area equals the requested impulse.',
      'With zero force at both ends of a single triangular pulse, J = Fpeak Δt/2 in magnitudes.',
      `Peak magnitude = 2 × ${J}/${t} = ${fmt(2*J/t)} N. A rectangular pulse with the same impulse and duration would need half that peak.`,
      {min:0,label:'Peak force',...(b?{figure:table(['Profile','Duration','Impulse magnitude'],[['Triangle from zero to peak and back','200 ms',J+' N·s']],'Bumper design requirement.')}:{})})
  },
  test2:({b,pick})=>{
    const m=pick(6,8,10), v=pick(4,5,3), J=m*v, sign=b?-1:1
    return one(
      b?`An instrument cart starts with a leftward momentum of ${J} N·s in magnitude. Its brake retracts and recoils as shown. What is the final motion?`:
        `A cart of mass ${m} kg approaches at +${v} m/s. The bumper delivers −${1.5*J} N·s, then a latch delivers +${J/4} N·s. What is the final motion?`,
      `It moves ${b?'right':'left'} with momentum magnitude ${J/4} N·s.`,
      [[`It moves ${b?'left':'right'} with momentum magnitude ${J/4} N·s.`,'The larger pulse reverses the original motion. Check whether the smaller pulse can reverse it again.','sign'],
       [`It moves ${b?'right':'left'} with momentum magnitude ${J/2} N·s.`,'That is the state just after the first pulse. Carry the latch impulse into the final sum.','initial-condition'],
       ['It stops completely.','The signed sum of the two pulses must exactly cancel incoming momentum for a complete stop.','net-force']],
      'Start with signed incoming momentum and update it after each pulse.',
      `After the larger pulse, the cart has ${-sign*J/2} kg·m/s. Add the signed latch impulse next.`,
      `The momentum history in kg·m/s is ${sign*J}, ${-sign*J/2}, then ${-sign*J/4}. The final sign points ${b?'right':'left'}. The latch reduces the rebound without arresting it.`,
      {purpose:'interpretation',...(b?{figure:table(['Stage','Signed impulse (N·s)'],[['Bumper',1.5*J],['Latch',-J/4]],'Horizontal pulse record, in time order.')}:{})})
  },
  mixed:({b})=>one(
    `A brief ${b?'bumper impact':'latch engagement'} has an irregular force history. The logger stores only the total impulse and contact duration. Which additional result can be recovered exactly?`,
    'Signed average force over contact',
    [['Peak contact force','Many differently shaped pulses fit the same duration and area. A narrow spike can change the peak.','peak-average'],
     ['Work done by the bumper','Recovering work needs displacement along the force as well as the force history.','operation'],
     ['Instant of largest acceleration','An integrated force reading does not preserve a timestamp for the largest force.','local-global']],
    'Inspect the available dimensions. Dividing impulse by time leaves units of force.',
    'The constant force giving the same impulse over the same contact interval is the mean.',
    'Average force equals total signed impulse divided by contact duration. The peak and its timestamp require information about the waveform.',
    {purpose:'model'}),
  exam:({b})=>one(
    `Two isolated carts latch together. The heavier cart was initially ${b?'moving left':'at rest'}. Which statement must hold through their horizontal collision?`,
    'The pair’s total horizontal momentum is unchanged.',
    [['Each cart keeps its own momentum.','The latch carries an internal impulse from one cart to the other.','boundary'],
     ['The pair’s kinetic energy must stay unchanged.','Latching can convert relative kinetic energy into heat and deformation.','energy-momentum'],
     ['The heavier cart keeps its initial velocity.','A finite interaction impulse can also change the heavier cart’s velocity.','mass']],
    'Compare the horizontal impulses on the two carts at the latch.',
    'The two internal impulses are equal and opposite. The external horizontal impulse is zero.',
    'The impulse sum for the pair vanishes. Individual momenta may change, and latching may dissipate kinetic energy, while total horizontal momentum is conserved.',
    {source:physics+'9-3-conservation-of-linear-momentum'})
})

export default {'03-01':diagram,'03-02':second,'03-03':energy,'03-04':impulse} satisfies Chapter
