import {withChecks} from './checks/attach'
import variations from './checks/variations03'
import reviews from './checks/reviews03'
import checks,{followups} from './checks/ch03'

import { book, twoApplications, examRetake, laterRecord, practiceRetake, calc, fbd, fmt, many, match, one, order, plot, table, vector } from './author'
import type { Chapter } from './author'

const physics='https://openstax.org/books/university-physics-volume-1/pages/'
const floor='Use the shop floor as an inertial frame with right and up positive. Ignore air resistance. Only the contacts and drives named in the question act, in addition to gravity.'
const sled='The sled weighs 100 N and the taut rope carries 40 N. Use a particle model on a smooth horizontal floor. No vertical acceleration or air drag. Arrows show direction only.'
const diagram=book(physics+'5-7-drawing-free-body-diagrams',floor,{
  diagnostic:twoApplications(({b})=>one(
    `You are sketching a cart pulled ${b?'left':'right'} by a cord. Which force belongs on the isolated cart?`,
    'The cord’s pull on the cart',
    [['The cart’s pull on the cord','The force label ends with the body receiving the force. This one belongs on the cord.','boundary'],
     ['The cart’s push on the track','Draw that contact on the track when the track is the isolated body.','boundary'],
     ['The cart’s speed in the pull direction','Speed describes motion. A force arrow must identify an interaction acting on the cart.','state-force']],
    'Circle the cart and keep the cord and floor outside your circle.',
    'For a contact crossing the boundary, keep the force exerted by the outside part on the inside part.',
    'The cord pulls the cart. The cart also pulls the cord, but that partner belongs on a separate cord diagram.'), ()=>one(
    'A ceiling hook supports a hanging scale. A bag hangs from the scale. Which force points downward on the isolated hook because of its connection to the scale?',
    'The scale pulling on the hook.',
    [['The hook pulling on the scale.','This is the partner force on the scale. Its arrow belongs on a different body.','action-reaction'],
     ['The bag pulling on the scale.','The bag attaches to the scale. This force has no point of application on the hook.','boundary'],
     ['The ceiling pulling up on the hook.','This force does act on the hook, but it comes from the ceiling and points upward.','direction']],
    'Draw a boundary around the hook alone.',
    'For the lower connection, name the object on the other side and then the object receiving its force.',
    'The scale pulls down on the hook. The hook pulls up on the scale. Only the first force acts on the isolated hook at this connection.')),
  concept:twoApplications(({b})=>one(
    `A test mass rides inside a cart without slipping. As the combined assembly ${b?'brakes':'speeds up'}, why can the mass-to-cart contact disappear from its combined free-body diagram?`,
    'Both sides of that interaction are inside the chosen boundary.',
    [['The contact force vanishes during acceleration.','The mass needs a force to accelerate with the cart. Inspect what touches the mass.','state-force'],
     ['Contact forces never count in a force balance.','The rail still pushes the assembly from outside.','boundary'],
     ['Its direction matches the acceleration.','A matching direction does not remove an external force. Follow the boundary around both parts.','axis']],
    'Draw the assembly as a box containing both bodies.',
    'Add the two individual balances. The cart-on-mass and mass-on-cart terms cancel.',
    'The contact transfers momentum between parts inside the boundary. Its equal and opposite actions cancel from the total balance even when each is nonzero.'), ()=>one(
    'A rider stands on a force plate. You isolate the rider alone. Why must the plate reaction now appear in the balance?',
    'The plate is outside the rider’s boundary and touches the rider.',
    [['The reaction always equals the rider’s weight.','The plate reading changes when the rider accelerates vertically. Membership depends on contact and the chosen boundary.','support'],
     ['The rider’s push and the plate’s push both act on the rider.','The rider pushes on the plate. Only the plate’s action has the rider as recipient.','boundary'],
     ['The reaction appears only when the rider moves.','A stationary rider also needs vertical support.','rest']],
    'Draw a loop around the rider’s shoes and body, excluding the plate.',
    'Locate the interaction at the sole. Which side of the contact is inside?',
    'The plate exerts an external contact force on the rider. Choosing rider and plate together would place that interaction inside the system.')),
  apply:({b})=>fbd(
    `A block slides ${b?'left':'right'} along a stationary, rough horizontal track. The hand that started it moving has let go. Which force arrows belong on the block now?`,
    'block',
    [['Track normal',0,1,'The block stays at one height. Which contact keeps it from falling through the track?'],
     ['Weight',0,-1,'If the track disappeared, what would accelerate the block toward the ground?'],
     ['Sliding friction',b?1:-1,0,'The hand has left, yet the block slows. Which surface interaction can change its horizontal velocity?']],
    [[['Continuing hand force',b?-1:1,0],'The hand is no longer touching the block. Its earlier push set the block moving.','boundary'],
     [['Block pressing on track',0,-1],'This arrow acts on the track. Include the reaction acting on the block.','boundary'],
     [['Force of motion',b?-1:1,0],'Motion can persist without a driving force. Friction changes the speed.','state-force']],
    'Begin at the contact patch. The track can push normally and rub tangentially.',
    'Sliding friction opposes the block’s motion relative to the track. Weight points downward.',
    `The diagram needs weight, an upward normal and friction pointing ${b?'right':'left'}. The hand has released the block, so no hand force remains.`),
  debug:twoApplications(({b})=>one(
    `A free-body sketch for a ${b?'hanging sensor':'suspended lamp'} shows the cord tension upward, weight downward and a second downward arrow labeled “pull on the cord.” Which edit fixes the sketch?`,
    'Move the object’s pull on the cord to the cord diagram.',
    [['Remove weight instead.','Earth attracts the hanging part even while the support is taut.','boundary'],
     ['Remove upward tension.','Cut the cord mentally. The object would immediately lose an upward action.','boundary'],
     ['Keep all three arrows and add acceleration as a force.','Acceleration belongs on the other side of ΣF = ma. Identify the body receiving each existing force first.','state-force']],
    'Read every force as “source acting on target.”',
    'The isolated body is the hanging object. Both the cord and Earth act on it.',
    'Only weight and the force from the cord belong on the object. The opposite contact arrow acts on the cord and is needed when you isolate the cord.',
    {purpose:'interpretation'}), ()=>one(
    'A cart coasts right on a smooth floor after the hand pushing it has left. Its force diagram still shows a rightward arrow labeled “motion.” Which edit repairs the model?',
    'Remove that arrow and show velocity separately.',
    [['Keep it until the cart stops.','A continuing push would require an interaction still acting on the cart.','force-motion'],
     ['Add an equal leftward arrow called inertia.','Inertia is a property of the cart. It supplies no extra contact force in this floor frame.','inertia'],
     ['Replace it with friction to the left.','The floor is smooth in this model. Find a horizontal interaction before adding an arrow.','friction']],
    'Name the external object responsible for each proposed force.',
    'With no push and a smooth floor, only vertical forces remain.',
    'The hand has left and the floor supplies only the normal force. Weight and normal balance. The cart can retain horizontal velocity with zero horizontal acceleration.',
    {purpose:'interpretation'})),
  exit:practiceRetake(({b})=>fbd(
    `A cart accelerates ${b?'left':'right'} on a level track. A parcel rides on the cart’s horizontal bed without slipping. Only the bed touches the parcel. Select all force arrows on the parcel.`,
    'parcel',
    [['Weight',0,-1,'One interaction would remain even if the cart dropped away. Which body exerts it?'],
     ['Normal from bed',0,1,'The parcel moves horizontally at constant height. What keeps its vertical acceleration at zero?'],
     ['Static friction from bed',b?-1:1,0,'The parcel has the same horizontal acceleration as the cart. Which contact can supply that acceleration without slipping?']],
    [[['Static friction from bed',b?1:-1,0],'Without friction the parcel would lag behind the accelerating bed. The friction on the parcel carries it along with the cart.','sign'],
     [['Opposite inertial push',b?1:-1,0],'The floor frame is inertial. No object supplies this extra push.','state-force'],
     [['Motor thrust on parcel',b?-1:1,0],'The motor drives the cart. Follow the force through the only surface touching the parcel.','boundary']],
    'In the floor frame the parcel also accelerates. Locate the horizontal contact that can make it follow the cart.',
    'The bed supplies both an upward normal and static friction along the acceleration.',
    `Weight and the bed normal balance vertically. Static friction points ${b?'left':'right'} to accelerate the parcel with the cart. No relative slip is needed.`),({b})=>{
    const weight=b?165:216,pull=b?-45:35
    const normal=weight-2*pull
    return calc(
      `A valve body weighing ${weight} N rests on a horizontal scale. Two vertical springs attached symmetrically to the valve body each pull ${b?'down':'up'} with ${Math.abs(pull)} N. The spring anchors stand on a separate frame. All parts are stationary. What is the upward force of the scale on the valve body?`,
      'N',normal,[
        [weight,'The scale senses the contact load. Include both spring forces on the body before reading that load.','support'],
        [weight+2*pull,`Both springs pull ${b?'downward':'upward'} on the body. Check whether the scale has to carry more or less than the weight alone.`,'sign']],
      'Isolate the valve body. Mark the weight, the two spring pulls and one resultant from the scale.',
      'Use up as positive. The two spring forces enter the vertical balance with the same sign.',
      `The springs contribute ${2*pull} N in total. Let R be the scale force. The balance R + (${2*pull}) − ${weight} = 0 gives R = ${normal} N. The positive result is consistent with contact.`,
      {purpose:'model',label:'Scale force',min:0})
  }),
  transfer:twoApplications(({b})=>many(
    `A ${b?'lift platform':'weighing platform'} hangs from a single cable with a motor resting on top. Draw one boundary around the platform and motor together. Which actions cross it?`,
    ['Earth pulling on the motor','Earth pulling on the platform','Cable pulling upward on the platform'],
    [['Motor pressing on platform','The motor and its contact surface lie inside this combined system.','boundary'],
     ['Platform pushing on motor','A separate motor-only diagram would show this contact. The combined system includes both bodies.','boundary']],
    'Trace the outside of the platform and motor as one object.',
    'The cable and Earth lie outside. The interface under the motor lies inside.',
    'Both weights cross the boundary, as does the cable tension. The two interface forces cancel in the combined balance.',
    {purpose:'model'}), ({pick})=>{
    const drive=pick('right','left','toward the loading dock','away from the loading dock')
    return many(
      `A motor on a trolley winds a cable anchored to a wall. The cable pulls the trolley ${drive} on a smooth level guide. Draw a boundary around the motor and trolley, leaving the cable and guide outside. Which forces belong in the balance?`,
      [`Cable pulling ${drive} on the drum`,'Guide pushing up on the trolley','Earth pulling down on the motor and trolley'],[
        ['Mounting bolts pulling the motor against the trolley','Both ends of each bolt attach to parts inside the boundary. Its forces cancel in the combined balance.','boundary'],
        ['Wall pulling on the cable','That load acts on a cable outside the chosen boundary. Follow the tension to the drum.','boundary'],
        ['Drum pulling on the cable','That is the partner force applied by the drum to a body outside the boundary.','action-reaction']],
      'Trace each proposed force to the body that receives it.',
      'The drum is inside the moving assembly. The cable is outside. Treat the motor mount as part of the assembly.',
      'The external forces are the cable pull, guide reaction and combined weight. The motor mount carries load between two parts of the same assembly. Including its force on just one part would spoil the balance.',
      {purpose:'model',assumptions:'The motor includes its winding drum. Horizontal cable, smooth guide, no other contacts or drives. Battery aboard. Neglect air resistance.'})
  }),
  test1:({b,pick})=>{
    if(pick(false,true)) return fbd(
      b?'Use the routing record to isolate the sled. Include one arrow for each nonzero force acting on it.':
        'A taut rope leaves a high eye on a sled and runs toward a low guide on the right, at 60° below horizontal. The sled stays on a smooth floor. Build its force diagram.',
      'sled',
      [['Weight',0,-1,'Even with the rope removed, what force would the floor still need to balance?'],
       ['Floor normal',0,1,'The sled has no vertical acceleration. Which surface can balance both downward contributions?'],
       ['Rope tension',b?-.6:.5,b?-.8:-Math.sqrt(3)/2,'Which interaction acts from the high eye toward the lower guide?']],
      [[['Sliding resistance',b?1:-1,0],'The smooth contact can supply a normal force only. Compare that direction with the floor.','support'],
       [['Rope tension',b?.6:-.5,b?.8:Math.sqrt(3)/2],'The taut rope pulls the eye toward the guide. Follow the segment from the sled toward its lower end.','boundary'],
       [['Vertical component of rope tension',0,-1],'The diagonal tension already includes its downward component. Use one arrow for the whole interaction.','projection']],
      'Locate the guide relative to the sled attachment.',
      'The rope pulls down toward the guide. Include the two separate interactions with Earth and the floor.',
      `The rope pulls down and ${b?'left':'right'}. Its downward component adds to the weight. The floor pushes up with 100 + ${b?'40 × 4/5 = 132':'40 sin 60° ≈ 134.64'} N. The smooth floor supplies no horizontal force.`,
      {purpose:'model',assumptions:sled,figure:b?table(['Interaction','Observation'],[['Taut rope from sled to guide','3 left, 4 down'],['Floor','Horizontal, smooth'],['Contact','Maintained']],'Direction of a cable leading from a high eye to a lower guide.'):undefined})
    return fbd(
      b?'Use the contact record to isolate the moving sled. Select one arrow per external action.':
        'A test sled stays in contact with a smooth horizontal floor. A taut tow rope pulls up and to the right at 30° above horizontal. Include one arrow per force on the sled.',
      'sled',
      [['Weight',0,-1,'The rope pulls partly upward. Which interaction still pulls the sled toward the ground?'],
       ['Floor normal',0,1,'Even the full rope tension is smaller than the weight. What supplies the remaining vertical support?'],
       ['Rope tension',b?-.8:Math.sqrt(3)/2,b?.6:.5,'A smooth floor cannot supply the tow. Which single interaction has both a horizontal and a vertical component?']],
      [[['Sliding resistance',b?1:-1,0],'The floor is smooth. It can press upward on the sled, with no horizontal resistance.','support'],
       [['Rope tension',b?.8:-Math.sqrt(3)/2,b?-.6:-.5],'That direction represents the sled pulling on the rope. Reverse the arrow for the force on the sled.','boundary'],
       [['Vertical component of rope tension',0,1],'A diagonal arrow already contains that component. Drawing it again counts the same action twice.','projection']],
      'The rope pulls along itself. A smooth floor supplies a single normal force.',
      'Use one tension arrow in the stated direction and two vertical arrows from the floor and Earth.',
      `The rope pulls up and ${b?'left':'right'}. It carries ${b?'40 × 3/5 = 24':'40 sin 30° = 20'} N of the 100 N weight. The floor supplies the remaining ${b?76:80} N upward. There is no friction.`,
      {purpose:'model',assumptions:sled,...(b?{figure:table(['Interaction','Observation'],[['Taut rope from sled','4 left, 3 up'],['Floor','Horizontal, smooth'],['Contact','Maintained']],'Towed sled contact record.')}:{})})
  },
  test2:({b,pick})=>{
    const W=pick(140,160,200), F=b?40:60
    return calc(
      b?'The balance was zeroed under the empty tray. Use the instrument’s force record to recover the loaded reading.':
        `An instrument weighs ${W} N. A strap pulls it upward with ${F} N while it remains on a stationary horizontal tray. What upward normal does the tray exert?`,
      'N',b?W+F:W-F,[
        [W,'The normal equals weight only when the other vertical forces sum to zero. Include the strap.','support'],
        [b?W-F:W+F,'Draw the strap force on the instrument. Its direction determines whether it relieves or increases the tray reaction.','sign']],
      'Isolate the instrument. The tray reports a contact force. Include the strap as a separate action.',
      'Balance the three vertical arrows with zero vertical acceleration.',
      b?`The instrument presses on the tray with ${W} + ${F} = ${W+F} N. The frame takes the upward pull at the strap anchor. The balance therefore senses the full downward load after the tray weight is removed.`:
        `The strap carries ${F} N of the weight. The tray supplies ${W} − ${F} = ${W-F} N.`,
      {label:'Normal force',min:0,...(b?{figure:table(['Instrument record','Reading'],[['Weight',W+' N down'],['Strap',F+' N down'],['Acceleration','Zero']],'Instrument resting on a horizontal tray.')}:{})})
  },
  mixed:twoApplications(({b})=>match(
    `A ${b?'guide wheel':'slider'} contacts a rail and is pulled by a spring. Match each force on the part to its interaction partner.`,
    [['Rail on part','Part on rail'],['Spring on part','Part on spring'],['Earth on part','Part on Earth']],
    'Pair forces at the same interface. Exchanging a spring for a rail changes the interaction.',
    'Reverse the source and target of each named action.',
    'An interaction pair always involves the same two bodies. The partner of weight acts on Earth.',
    'At each interface the actions are equal in magnitude and opposite in direction. Only the action received by the isolated part appears in its own force balance.'), ()=>match(
    'A load rests in an elevator suspended from a cable. Match each boundary to the upward external contact or tension force in its vertical balance.',
    [['Load alone','Floor pushing on load'],['Car and load together','Cable pulling on car'],['Cable alone','Winch pulling on cable']],
    'A force belongs to the balance only if its recipient lies inside the chosen boundary.',
    'Keep the physical system fixed while changing the enclosure you draw.',
    'The floor contact becomes internal when both load and car enter the boundary.',
    'The floor supports the load. The cable supports the combined car and load. The winch pulls upward on the cable. A boundary change moves the external contact from one interface to the next.',
    {assumptions:'Vertical cable, no counterweight, no vertical guide forces. The load stays in contact with the car floor.'})),
  exam:examRetake(({b})=>one(
    `Two crates touching end to end accelerate together when the ${b?'rear':'left'} crate is pushed. You need the compression force at their interface. Which boundary makes it an external unknown while omitting the drive force?`,
    'Isolate the crate that never touches the drive.',
    [['Isolate both crates together.','The mutual contact would then cancel from the balance.','boundary'],
     ['Isolate the floor and both crates together.','The requested interface remains inside that larger boundary.','boundary'],
     ['Isolate only the actuator.','The actuator touches just the driven crate, away from the requested interface.','boundary']],
    'Choose a boundary that crosses the interface exactly once.',
    'The undriven crate gains speed through contact with the driven one.',
    'On the undriven crate the horizontal interaction is external and the drive itself is absent. The balance for this crate directly exposes the contact force.',
    {purpose:'model',assumptions:'Smooth horizontal track, horizontal push, firm contact and no other horizontal interactions.'}), ()=>one(
    'A fixed pulley turns a taut cable from horizontal to vertical. A load hangs from the vertical end. The two cable tensions are known. Which free-body boundary makes both cable pulls and the axle reaction external forces on one part?',
    'Enclose the pulley alone.',
    [['Enclose the pulley and its supporting axle.','Taking the axle inside makes the pulley-to-axle contact internal. A larger support reaction would appear instead.','boundary'],
     ['Enclose the hanging load alone.','The load touches only the vertical cable segment. Neither the axle nor the horizontal segment touches the load.','contact'],
     ['Enclose only the horizontal cable segment.','A single cable segment cannot show the axle reaction. Trace the contact between the cable and the wheel.','boundary']],
    'Find the one solid part that touches the cable and bears directly on the axle.',
    'Cut both interfaces. The cable must lie outside the chosen boundary, and the axle must also be outside it.',
    'The cable pulls on the pulley along its two outgoing runs. Isolating the pulley leaves those pulls and the axle reaction on one diagram. Including the axle would hide the desired contact.',
    {purpose:'model',assumptions:'Static pulley with negligible weight. Replace the flexible cable’s distributed action on the wheel by the equivalent pair of tangential pulls. The axle is a separate part.'}))
})


const second=book(physics+'5-3-newtons-second-law',floor+' Mass stays constant throughout each observation.',{
  diagnostic:twoApplications(({b})=>one(
    `A cart moves ${b?'left':'right'} at a steady speed along a straight level track. What is its net horizontal force?`,
    'Zero',
    [[b?'Leftward':'Rightward','A cart can coast with the drive off. Look for a change in velocity to determine net force.','state-force'],
     [b?'Rightward':'Leftward','A sustained force opposing the motion would slow the cart. Its speed here is steady.','sign'],
     ['Impossible to tell without the cart’s mass','The acceleration is zero. Multiplying zero by any finite mass gives the same result.','equilibrium']],
    'Pick two times and compare the signed velocities.',
    'Zero change in velocity over each time interval means zero acceleration.',
    'The cart has a fixed velocity. Its horizontal force sum is ma = 0, even if a motor is actively balancing resistance.'), ()=>one(
    'A test sled is moving left along a straight track. It slows continuously under a constant horizontal braking force. Which way does its net horizontal force point during braking?',
    'To the right.',
    [['To the left.','A leftward force would increase the magnitude of the leftward velocity.','velocity-force'],
     ['The net force is zero.','A zero net force would leave the velocity unchanged. The sled is slowing.','equilibrium'],
     ['The direction depends on the sled’s mass.','A positive mass scales the force required. It cannot reverse the direction of acceleration.','mass']],
    'Compare a velocity of −5 m/s with a later value of −3 m/s.',
    'The velocity becomes less negative. Use the sign of its change for the acceleration.',
    'The acceleration points right as the leftward speed falls. A positive mass requires the net force to point right too.')),
  concept:twoApplications(({b})=>one(
    `A light cart collides with a cart ${b?'four':'three'} times as massive. While the bumpers touch, which statement describes their interaction?`,
    'Equal and opposite forces give the lighter cart more acceleration.',
    [['The heavier cart exerts the larger contact force.','Both bumper forces belong to one interaction. Compare their effects on the two different masses.','interaction'],
     ['The force magnitudes and acceleration magnitudes must both match.','Divide the same force by each cart’s mass.','mass'],
     ['The forces cancel on each cart separately.','Draw a boundary around one cart. Only one side of the contact pair crosses it.','boundary']],
    'Separate the force the bumpers exchange from the motion that follows.',
    'Each cart receives one force of the same magnitude. Contact acceleration scales as 1/m.',
    `Newton’s third law gives matching force magnitudes. The lighter cart has ${b?'four':'three'} times the acceleration magnitude due to that force.`,
    {source:physics+'5-5-newtons-third-law'}), ()=>one(
    'Two identical carts are pushed along smooth horizontal rails by different constant forces. From rest, cart B reaches twice the speed in the same time. What does that imply?',
    'B has twice the net force.',
    [['B has four times the net force.','Kinetic energy scales with speed squared. Here the comparison uses velocity change over equal times.','energy-force'],
     ['The net forces match because the masses match.','Equal mass ties the force ratio to the acceleration ratio. The accelerations differ.','mass'],
     ['B has half the net force.','A larger velocity change over the same time needs a larger acceleration.','inversion']],
    'Compare velocity changes over the shared interval.',
    'Constant acceleration from rest is final velocity divided by elapsed time.',
    'Cart B gains twice as much velocity in the same time. Its acceleration doubles. Equal masses then require a force ratio of two.')),
  apply:({pick})=>{
    const m=pick(12,8,15,20), drive=pick(48,56,60,90), f=pick(12,16,30,10)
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
    const m=pick(4,7,8,5), a=b?-2:2, g=10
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
  transfer:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const m=pick(12,18,25), resistance=pick(6,9,20), a=pick(3,4,2)
    return calc(
      'A sled crosses the same timing gate twice at the same rightward speed. The drive setting changes between runs. Use the log to infer the mass of the moving assembly.',
      'kg',m,[
        [(m*a+resistance)/a,'Dividing the second drive force by acceleration treats the drive as the net force. Check the steady-speed run.','net-force'],
        [resistance/a,'At steady speed the drive balances drag. The accelerating run has a different unbalanced force.','boundary'],
        [1/m,'Force per unit acceleration has the dimensions of mass. Check which change goes in the numerator.','inversion']],
      'In one run the drive works without changing the sled’s speed. What balances that force?',
      'At the same speed the resisting force repeats. Subtract the two horizontal force balances to eliminate it.',
      `The steady run establishes ${resistance} N of drag. The accelerating run supplies ${m*a} N beyond that drag. A net ${m*a} N at ${a} m/s² implies ${m} kg.`,
      {label:'Moving mass',min:0,figure:table(['Run','Drive right (N)','Acceleration right (m/s²)'],[['Steady',resistance,0],['Accelerating',m*a+resistance,a]],'Two passes through the same gate.'),assumptions:'Same moving mass on both runs. The only resistance acts left and depends on speed alone. The gate is fixed to the level floor.'})
  }),
  test1:({b,pick})=>{
    const m=pick(10,12,8), a=b?-3:2, t=b?2:4, u=b?9:1
    return calc(
      b?`The cart in this velocity record has a mass of ${m} kg. Find the signed net horizontal force.`:
        `A carriage of mass ${m} kg accelerates uniformly from +${u} to +${u+a*t} m/s in ${t} s. Find the signed net horizontal force.`,
      'N',m*a,[
        [m*(u+a*t)/t,'The initial velocity is nonzero. Work with the difference of readings.','initial-condition'],
        [m*a*t,'This is the momentum change. Spread it over the duration of the recorded segment.','dimension']],
      'Read acceleration as the change in velocity per second.',
      'Multiply the signed slope by the recorded mass.',
      `Acceleration is (${u+a*t} − ${u})/${t} = ${a} m/s². The net force is ${m} × (${a}) = ${m*a} N.`,
      {label:'Net force',figure:b?plot('Time (s)','Velocity (m/s)',[[0,u],[t,u+a*t]],'A uniform braking interval.'):undefined})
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
     ['There can be no forces in the direction of travel.','An active motor and a stronger brake can act at the same time. The sum determines acceleration.','net-force'],
     [`Net force points ${b?'right':'left'}.`,'A net force along the velocity would increase speed. Compare the velocity now with a smaller velocity in the same direction a moment later.','velocity-force']],
    'Separate the direction of velocity from the direction of its change.',
    'During slowing in straight-line motion, velocity and acceleration point in opposite directions.',
    `The speed falls while velocity points ${b?'right':'left'}, so acceleration and net force point ${b?'left':'right'}. Individual force directions need not all agree.`),
  exam:({pick})=>{
    const m=pick(6,10,5), x=pick(18,32,10), y=pick(24,24,20)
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
  diagnostic:twoApplications(({b})=>one(
    `A smooth horizontal track supports a ${b?'moving cart':'sliding package'}. How much work does its upward normal force do over the horizontal travel?`,
    'Zero, since the normal is perpendicular to the displacement.',
    [['Positive work because the force points up.','A vertical arrow has no component along the horizontal path.','projection'],
     ['Negative work because the track resists gravity.','Work sign follows the angle to displacement. Gravity is also perpendicular to this motion.','sign'],
     ['Work equals the normal force times the distance.','That product requires a force parallel to travel.','projection']],
    'Project the normal force onto the direction of motion.',
    'Work for a constant force is Fd cos θ. The angle here is 90°.',
    'The normal holds the carriage up. Its vertical point of application has no vertical motion, so it transfers zero work over this segment.'), ()=>one(
    'A lift lowers a crate at constant speed. The crate stays on the platform. What is the sign of the work done on the crate by the platform during the descent?',
    'Negative. The support force opposes travel.',
    [['Zero. The speed is constant.','Constant speed makes total work zero. Separate the work done by gravity and by the platform.','net-work'],
     ['Positive. The platform supports the weight.','The force points up and the displacement points down. A positive upward force need not do positive work.','sign'],
     ['Zero. A normal force cannot do work.','The contact surface moves. The upward force and downward displacement are collinear.','moving-support']],
    'Follow the contact point on the crate in the floor frame.',
    'The platform pushes up during a downward displacement. The angle between the two vectors is 180°.',
    'Support work is negative because the force opposes the displacement. Gravity does equal positive work, so the speed stays constant.')),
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
  transfer:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const m=pick(12,24,16), h=pick(1.5,2,1.2), v=pick(4,5,3)
    const supplied=m*10*h, final=m*v*v/2
    return calc(
      `A parcel of mass ${m} kg starts from rest on a chute and drops ${h} m vertically. It leaves at ${v} m/s. How much mechanical energy was dissipated in the slide?`,
      'J',supplied-final,[
        [supplied,'This is the work supplied by gravity. The parcel leaves with some of that energy in motion.','energy-balance'],
        [final,'That is the kinetic energy remaining at the outlet. Compare it with the available drop energy.','energy-balance'],
        [supplied+final,'The parcel trades gravitational energy for both motion and heating. Both come out of the same supply.','sign']],
      'Compare the actual exit with an ideal slide that converts the entire loss in height into motion.',
      'Gravity supplies mgh. At the bottom, ½mv² remains as kinetic energy. The rest was dissipated.',
      `The drop supplies ${supplied} J. The parcel leaves with ${fmt(final)} J of kinetic energy, so ${fmt(supplied-final)} J was dissipated. A perfectly smooth chute would give zero loss.`,
      {label:'Dissipated energy',min:0,assumptions:'Use g = 10 m/s². The parcel slides without rotating. Friction is the only dissipative force. The chute is stationary.'})
  }),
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
    const x=b?.3:.2, F=pick(200,350,400)
    return calc(
      b?`A press compresses an initially unloaded spring through ${x} m. The force rises linearly to ${F} N. How much work does the press supply to the spring?`:
        'Use the force versus compression trace to find the work supplied to the spring over this stroke.',
      'J',F*x/2,[
        [F*x,'The spring starts unloaded. A rectangle at final force doubles the actual area.','integration'],
        [F/x,'That ratio is spring stiffness. Work is the area under the force curve.','operation']],
      'Estimate the typical force over the stroke before multiplying by distance.',
      'The triangle area is half the final force times the final compression.',
      `A linear increase from zero to ${F} N gives a mean force of ${F/2} N. Over ${x} m the input work is ${fmt(F*x/2)} J.`,
      {purpose:'interpretation',label:'Work supplied',figure:b?undefined:plot('Compression (m)','Force (N)',[[0,0],[x,F]],'Linear loading stroke.')})
  },
  mixed:twoApplications(({b})=>match(
    `A ${b?'brake test':'drive test'} plots three records. Pair each operation with the mechanical quantity it yields. The cart moves in the +x direction throughout. Force means the signed x component.`,
    [['Signed area under force vs. position','Work'],['Force times instantaneous velocity','Power'],['Signed area under force vs. time','Impulse']],
    'A distance axis gives newton meters when multiplied by force. An instantaneous speed gives newton meters per second.',
    'Multiply the vertical and horizontal units to identify each area.',
    'Joules measure work. Watts measure how quickly a force transfers that work. Newton seconds measure momentum transfer.',
    'An area in N·m is work, a product in N·m/s is power, and an area in N·s is impulse. Check the horizontal axis before using an integral.',
    {source:physics+'7-4-power'}), ()=>match(
    'A winch lifts a load steadily, holds it fixed, then lowers it steadily. Match each phase to the work done by cable tension on the load.',
    [['Lifting','Positive work'],['Holding','Zero work'],['Lowering','Negative work']],
    [[0,1,'A taut cable still exerts tension when a load stands still. Work also requires displacement.'],
     [1,2,'During descent the tension points up as the load travels down. Constant speed makes the total work zero because gravity also does work.','net-work']],
    'The cable tension on the load points upward throughout.',
    'Compare the direction of each displacement with tension.',
    'Tension helps the upward displacement, acts through zero distance during the hold and opposes the downward displacement. The net work during steady motion is zero because gravity also acts.')),
  exam:examRetake(({b,pick})=>{
    const i=laterRecord(pick,'paired')
    if(i>=3){
      const rows:[string,number,number][]=i===3
        ? b?[['A',80,4],['B',150,2],['C',40,7]]:[['A',90,3],['B',180,1],['C',48,5]]
        : b?[['A',40,8],['B',115,3],['C',84,5]]:[['A',45,6],['B',130,2],['C',75,4]]
      const winner=i===3?'A':'C',longest=i===3?'C':'A'
      const energies=rows.map(([,p,t])=>p*t)
      return one(
        'Which interval transfers the most energy to the drive? Power stays constant within each interval.',
        'Interval '+winner,
        [['Interval B','This is the highest power. How many joules does the drive receive before that short command ends?','work-power'],
         ['Interval '+longest,'This interval lasts longest but has the lowest power. Compare the area under each command.','work-power'],
         ['All three transfer equal energy.','Pairs of power and duration can compensate exactly. Multiply each pair to check whether they do here.','integration']],
        'A watt supplies one joule in one second. Count how many seconds each setting lasts.',
        'Draw one rectangle per row. Its width is duration and its height is power.',
        `The drive receives ${energies[0]} J in A, ${energies[1]} J in B and ${energies[2]} J in C. Interval ${winner} transfers the most even though B reaches the highest power.`,
        {purpose:'interpretation',source:physics+'7-4-power',figure:table(['Interval','Power (W)','Duration (s)'],rows,'Piecewise constant input power.')})
    }
    const P=[400,800,600][i],d=b?4:2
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
  }, ({pick})=>{
    const i=laterRecord(pick,'paired')
    if(i>=3){
      const rows:[string,number,number,number][]=i===4
        ? [['A',1,5,-35],['B',5,6,70],['C',6,9,35]]
        : [['A',2,7,-25],['B',7,13,25],['C',13,15,60]]
      const [winner,peak,other]=i===4?['A','B','C']:['B','C','A']
      const energies=rows.map(([,start,end,p])=>(end-start)*p)
      return one(
        'A servo records signed mechanical power during three consecutive intervals. Which interval changes the load’s mechanical energy by the largest magnitude? Power stays constant in each interval.',
        'Interval '+winner,
        [['Interval '+peak,'The highest power lasts for the shortest time. Compare the full energy transfers before ranking.','rate'],
         ['Interval '+other,'The negative sign marks energy returned by the load. Include that transfer and compare its size with each gain.','sign'],
         [`Intervals A and ${i===4?'C':'B'} tie.`,'The two powers have equal magnitudes. Measure the duration of each interval from the two time stamps.','duration']],
        'The time stamps start after zero. Subtract the start from the end in every row.',
        'Multiply each duration by its signed power. Compare absolute values only after this multiplication.',
        `The changes are ${energies[0]} J, +${energies[1]} J and +${energies[2]} J. Interval ${winner} has the greatest magnitude. The load ${i===4?'returns energy to the servo':'gains energy from the servo'} during that interval.`,
        {purpose:'interpretation',assumptions:'Positive mechanical power flows into the load. No other work or losses occur. The load starts with enough kinetic energy to complete the sequence.',figure:table(['Interval','Start (s)','End (s)','Power (W)'],rows,'Power supplied to the load over three named time intervals.')})
    }
    const n=[1,2,3][i]
    return one(
      'A servo records signed mechanical power during three consecutive intervals. Which interval changes the load’s mechanical energy by the largest magnitude? Power stays constant in each interval.',
      'Interval C',
      [['Interval A','The greatest instantaneous power occurs in A. Its short duration limits the energy passed.','rate'],
       ['Interval B','This longer interval supplies positive energy. The comparison also includes energy taken back by the motor.','sign'],
       ['Intervals A and C tie.','Compute both areas with their own durations. Comparing the power magnitudes alone leaves out time.','duration']],
      'For each interval use its end time minus its start time.',
      'Multiply signed power by duration, then compare the magnitudes of the resulting changes.',
      `The load gains ${60*n} J in A and ${80*n} J in B, then gives back ${100*n} J in C. The last interval has the largest magnitude and removes energy.`,
      {purpose:'interpretation',assumptions:'Positive mechanical power flows into the load. No other work or losses occur. The load starts with enough kinetic energy to complete the sequence.',figure:table(['Interval','Start (s)','End (s)','Power (W)'],[['A',0,1,60*n],['B',1,3,40*n],['C',3,7,-25*n]],'Power supplied to the load over three named time intervals.')})
  })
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
    `The magnitude of the mean force falls to ${b?'one third':'one half'} of the former value.`,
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
  transfer:twoApplications(({pick})=>{
    const m=pick(12,8,9), p=pick(3,2,6), v=pick(5,6,4)
    return calc(
      `A mail trolley of mass ${m} kg rolls at +${v} m/s beneath a chute. A sack of mass ${p} kg drops vertically into the trolley and stays aboard. The wheels roll freely. Find the common horizontal speed immediately afterward.`,
      'm/s',m*v/(m+p),[
        [v,'The sack arrives with no horizontal momentum. It leaves moving with the cart.','boundary'],
        [(m+p)*v/m,'An initially stationary horizontal load gains speed at the trolley’s expense. The trolley should slow.','inversion']],
      'Draw a boundary around sack and trolley during the catch. The chute supplies no horizontal push.',
      'Initial horizontal momentum is mv. After the catch both masses travel together.',
      `The trolley brings ${m*v} kg·m/s. Share this between ${m+p} kg to get ${fmt(m*v/(m+p))} m/s. Kinetic energy can decrease in the catch.`,
      {source:physics+'9-3-conservation-of-linear-momentum',min:0,label:'Combined speed',assumptions:'Neglect wheel inertia and external horizontal impulse during the catch. Vertical motion can transfer momentum to the track.'})
  }, ({pick})=>{
    const mass=pick(6,8,10), other=pick(2,3,4), relative=pick(4,5.5,7)
    const left=-other*relative/(mass+other)
    return calc(
      `A latch releases two test carts initially at rest together. The left cart has mass ${mass} kg and the right one ${other} kg. Their separation grows at ${relative} m/s. Find the left cart’s signed velocity.`,
      'm/s',left,[
        [-left,'The left cart moves away from the right cart in the negative direction.','sign'],
        [-other*relative/mass,'The sensor gives the rate at which the gap grows. Both cart motions contribute to that reading.','relative-motion'],
        [-relative/2,'Equal speed magnitudes would conserve momentum here only if the two masses were equal.','mass-ratio']],
      'The carts have opposite momenta. Their speeds add to the measured separation rate.',
      `Write ${mass}vₗ + ${other}vᵣ = 0 and vᵣ − vₗ = ${relative}. Eliminate the rightward velocity.`,
      `Substituting vᵣ = vₗ + ${relative} gives vₗ = −${other} × ${relative}/${mass+other} = ${fmt(left)} m/s. The lighter cart goes right at ${fmt(relative+left)} m/s.`,
      {label:'Left velocity',source:physics+'9-3-conservation-of-linear-momentum',assumptions:'Right is positive. A light spring inside the pair drives separation. Neglect horizontal external impulse and wheel inertia.'})
  }),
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
    const m=pick(6,8,10,5), v=pick(4,5,3,7)*(b?-1:1)
    const kick=b?pick(34,57,42,49):pick(-36,-56,-41,-44)
    const trim=b?pick(-23,-9,-17,8):pick(5,35,15,-6)
    const rebound=m*v+kick, final=rebound+trim
    const motion=(p:number)=>`It moves ${p>0?'right':'left'} with momentum magnitude ${Math.abs(p)} N·s.`
    return one(
      b?'A cart on a test track receives two pulses from its drive coils. Use the run sheet to identify its motion after the second pulse.':
        `A cart of mass ${m} kg travels at +${v} m/s. Two powered coils deliver consecutive impulses of ${kick} N·s and ${trim>0?'+':''}${trim} N·s. What is the final motion?`,
      motion(final),[
        [motion(-final),'The magnitude fits. Check the sign of the momentum left after both pulses on the right-positive axis.','final-sense'],
        [motion(Math.sign(final)*Math.abs(rebound)),'The direction fits, but that magnitude applies just after the first pulse. Keep both signed impulses in the sum.','last-pulse'],
        [motion(-Math.sign(final)*Math.abs(rebound)),'That magnitude occurs before the second pulse. Recompute the signed total and use its sign for direction.','pulse-record']],
      'Find the signed momentum of the arriving cart. Each impulse changes that reading.',
      `The first coil leaves ${m*v} + (${kick}) = ${rebound} kg·m/s. Add the second impulse with its sign.`,
      `Momentum starts at ${m*v} kg·m/s. The first pulse changes it to ${rebound} kg·m/s. The second gives ${rebound} + (${trim}) = ${final} kg·m/s. The cart moves ${final>0?'right':'left'}, with momentum magnitude ${Math.abs(final)} N·s.`,
      {revision:2,purpose:'interpretation',...(b?{figure:table(['Run sheet','Reading'],[['Cart mass',m+' kg'],['Entry velocity',v+' m/s'],['First impulse','+'+kick+' N·s'],['Second impulse',(trim>0?'+':'')+trim+' N·s']],'Horizontal test track with two pulsed coils.')}:{})})
  },
  mixed:twoApplications(({b})=>one(
    `A brief ${b?'bumper impact':'latch engagement'} has an irregular force history. The logger stores only the total impulse and contact duration. Which additional result can be recovered exactly?`,
    'Signed average force over contact',
    [['Peak contact force','Many differently shaped pulses fit the same duration and area. A narrow spike can change the peak.','peak-average'],
     ['Work done by the bumper','Recovering work needs displacement along the force as well as the force history.','operation'],
     ['Instant of largest acceleration','An integrated force reading does not preserve a timestamp for the largest force.','local-global']],
    'Inspect the available dimensions. Dividing impulse by time leaves units of force.',
    'The constant force giving the same impulse over the same contact interval is the mean.',
    'Average force equals total signed impulse divided by contact duration. The peak and its timestamp require information about the waveform.',
    {purpose:'model'}), ()=>one(
    'A force sensor stores the peak and duration of a latch pulse but loses its shape. Which additional record would let you recover the exact signed impulse?',
    'The signed mean force over that pulse.',
    [['The time of the highest peak.','Moving the peak does not fix the area on either side of it.','peak-average'],
     ['The largest speed seen at any instant.','A single speed omits mass and the two endpoint velocities needed for a momentum change.','momentum'],
     ['The force reading immediately before contact.','That value lies outside the lost interval. It gives no measure of its area.','interval']],
    'Compare a rectangular pulse and a triangular pulse with the same peak and width.',
    'Find a quantity that, multiplied by contact duration, gives the full signed area.',
    'The mean force is the signed pulse area divided by duration. Multiplying that mean by the known duration recovers impulse even if the original pulse contained several peaks.',
    {purpose:'model'})),
  exam:examRetake(({b})=>one(
    `Two isolated carts latch together. The heavier cart was initially ${b?'moving left':'at rest'}. Which statement must hold through their horizontal collision?`,
    'The pair’s total horizontal momentum is unchanged.',
    [['Each cart keeps its own momentum.','The latch carries an internal impulse from one cart to the other.','boundary'],
     ['The pair’s kinetic energy must stay unchanged.','Latching can convert relative kinetic energy into heat and deformation.','energy-momentum'],
     ['The heavier cart keeps its initial velocity.','A finite interaction impulse can also change the heavier cart’s velocity.','mass']],
    'Compare the horizontal impulses on the two carts at the latch.',
    'The two internal impulses are equal and opposite. The external horizontal impulse is zero.',
    'The impulse sum for the pair vanishes. Individual momenta may change, and latching may dissipate kinetic energy, while total horizontal momentum is conserved.',
    {source:physics+'9-3-conservation-of-linear-momentum'}), ()=>one(
    'Two carts of unequal mass on a level track approach each other with equal and opposite momenta. A bumper spring rebounds and returns all its stored energy. There is no external horizontal impulse. What follows immediately after the carts separate?',
    'The two outgoing momenta still sum to zero.',
    [['Both carts remain at rest together.','A zero sum allows the two carts to carry opposite momenta. A full rebound returns the stored kinetic energy.','momentum-energy'],
     ['The heavier cart leaves with the greater momentum magnitude.','For a zero total, the two outgoing magnitudes must match regardless of the masses.','mass-ratio'],
     ['Each cart keeps its own original momentum.','The bumper impulse changes the momentum of each cart while canceling inside the pair.','boundary']],
    'Choose both carts as one system and add their initial momenta.',
    'No external horizontal impulse changes that sum. The spring changes the individual momenta.',
    'The pair starts with zero total horizontal momentum and retains that total through the rebound. Opposite outgoing momenta permit both carts to move.'))
})

export default withChecks({'03-01':diagram,'03-02':second,'03-03':energy,'03-04':impulse} satisfies Chapter,checks,variations,reviews,followups)
