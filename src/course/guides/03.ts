import {decide as d, type Guides} from '../teaching'

export default [
  {
    id:'03-01',
    objective:'Draw the forces on the instrument and on its sled, then use the two diagrams to recover the mount load.',
    encounter:'A tow cable hooks into the nose of a test sled. A small instrument rides on a bracket well behind the hook. The cable goes slack. Floor resistance slows the rightward slide. A sensor in the bracket still registers a horizontal force.',
    prediction:d(
      'With the cable slack and floor resistance still acting, which way does the instrument push on the sled?',
      'To the right',
      'To the left',
      'The mount has to slow the instrument. Its force on the instrument points left, so the instrument pushes back on the sled to the right.',
      'Imagine the mount suddenly released. Would the instrument race ahead of the slowing sled or lag behind? Which way must the mount push to prevent that slip?'
    ),
    investigate:'Load Coasting with drag. On Instrument only, read the two numbers for Mount below playback. They give horizontal and vertical forces in N, with right and up positive. Switch to Sled without instrument and find the two numbers for Instrument. Which signs changed? Select Loaded sled. Which force still slows it?',
    explain:[
      'A free-body diagram shows the forces exerted on one chosen body by everything outside it. Name the receiver before drawing the first arrow. A cable force belongs on the body with the hook.',
      'Draw the instrument alone. Earth pulls down and the mount supports it. The horizontal component of the mount force is the only thing changing the instrument’s velocity along the track.',
      'Draw the bare sled. The instrument pushes down on it and returns the opposite horizontal force. On a diagram around both parts, these two contact forces cancel inside the boundary.',
      'On Coasting with drag, divide −8 N by 12 kg to get −0.667 m/s². To slow the 2 kg instrument at that rate, the mount pushes left with 1.33 N. The instrument pushes the sled right with 1.33 N. The Mount on instrument channel always reports the force on the instrument.'
    ],
    reason:d(
      'On paper, draw the floor reaction as a slanted arrow. Replace it with a vertical support and a horizontal resistance. Should the slanted arrow stay in the force sum?',
      'No, the components already represent the entire reaction.',
      'Yes, the slanted arrow is a separate force from its components.',
      'The slanted arrow is the vector sum of the two components. Including all three would count the floor twice.',
      'Add the two component arrows tip to tail and compare their endpoint with the original arrow.'
    ),
    example:{
      brief:'A 14 kg loaded sled includes a 2 kg instrument. A 32 N cable pulls 60° above horizontal, and floor resistance is 9 N. Find the upward floor support and the horizontal mount force on the instrument.',
      estimate:'The cable lifts only part of the weight. Its horizontal pull is half its tension, leaving a small rightward force after drag.',
      model:'Start with all 14 kg sliding right on level ground. Isolate the instrument only after finding the common acceleration. Assume a rigid mount, no rotation and g = 9.81 m/s². Take right and up as positive.',
      steps:[
        'Cable components are 32 cos 60° = 16 N right and 32 sin 60° ≈ 27.71 N up.',
        'No vertical motion means N + 27.71 N ≈ W. With W = (14 kg)(9.81 m/s²), the floor supplies about 109.63 N upward.',
        'The rightward force is 16 − 9 = 7 N on 14 kg. Both parts accelerate at +0.50 m/s².',
        'On the instrument alone, Mₓ = (2 kg)(+0.50 m/s²) = +1.00 N. The mount also supports its weight, so Mᵧ = 19.62 N.'
      ],
      result:'The floor supplies about 109.63 N vertically. The mount pushes the instrument right with 1.00 N.',
      check:'The bare sled has 16 − 9 − 1 = 6 N on 12 kg, again giving +0.50 m/s². Increase the floor resistance to 16 N and the acceleration vanishes. The bracket then carries only the instrument’s weight.'
    },
    finish:{
      prompt:'Take right as positive. A sled moving right accelerates at −0.75 m/s². Only the rigid mount acts horizontally on a 2 kg instrument fixed to the sled. Give that signed horizontal force on the instrument.',
      unit:'N',answer:-1.5,tolerance:.005,
      hint:'The instrument alone has one horizontal force. Use the acceleration sign even though the instrument is still moving right.',
      solution:'The mount supplies 2 × (−0.75) = −1.50 N. That leftward force slows the instrument.'
    },
    setup:d(
      'A sliding sled carries an instrument on a soft pad. The instrument begins slipping relative to the sled. How should you model their motion?',
      'Assign separate accelerations and include a contact law for the pad.',
      'Use the center-of-mass acceleration for both bodies while they remain in contact.',
      'The pad can now deform or slide. The two parts can exchange force while moving differently. The combined diagram still describes their center of mass.',
      'The earlier shortcut depended on a fixed distance between the instrument and the sled.'
    ),
    reflect:'Which two arrows disappear when you draw one boundary around both bodies, and why do they disappear together?',
    takeaway:'Name the body receiving each force. A mount load appears as an external force only when the boundary cuts through the mount.',
    glossary:[
      ['Free-body diagram','A sketch of one isolated body or assembly with the external forces acting on it.'],
      ['Normal force','The component of a contact force perpendicular to the contacting surface.'],
      ['Interaction pair','Equal and opposite forces exerted by two bodies on each other. Each acts on a different body.']
    ]
  },
  {
    id:'03-02',
    objective:'Predict when a braking sled will stop and determine which part of its velocity trace the brake actually controls.',
    encounter:'The speed trace ends while the sled is still rolling. The test recorder timed out. The brake controller stays on until the wheels stop, then releases.',
    prediction:d(
      'If you extend only the recording time, what happens to the physical stopping mark?',
      'It stays at the same place.',
      'It moves farther down the track.',
      'The recording window limits what the observer sees. The controller releases at zero velocity independently of that window.',
      'At the last recorded frame, what device could actually change the force on the sled?'
    ),
    investigate:'Select Record ends early. Increase Observation time past the reported Time to rest. Follow the velocity to zero, then check Acceleration after release. Reset the experiment. Compare Time to rest and Stopping stroke with Double mass at the same brake force and entry speed.',
    explain:[
      'Newton’s second law relates net external force to the rate of change of momentum. With fixed mass on a straight track this gives ΣFₓ = maₓ. Count every horizontal interaction before dividing by the loaded mass.',
      'The brake control gives a positive magnitude. While the cart moves right, the brake applies that magnitude to the left. A constant negative force gives a straight descending velocity line. The slope has units N/kg, equivalent to m/s².',
      'The time to rest is the incoming speed divided by the magnitude of the slope. The area under the declining line gives the stopping stroke. At fixed force and entry speed, doubling the mass doubles both stopping time and stroke.',
      'At zero speed the controller releases. Both velocity and acceleration stay zero afterward. Continuing the old slope would describe a different controller driving the sled backward.'
    ],
    reason:d(
      'Halfway to the stop in time, has the sled covered half of the stopping distance?',
      'It has covered more than half.',
      'It has covered exactly half.',
      'At halfway in time the remaining velocity triangle has half the original base and half the height. That leaves one quarter of the area, so the sled has already covered three quarters of its stroke.',
      'Split the area under the sloping velocity line with a vertical line at half the stop time.'
    ),
    example:{
      brief:'An 18 kg sled arrives at +3.0 m/s. A constant braking force of 45 N acts until the sled stops. The recorder captures only the first 0.80 s. Find the speed when recording ends and how much farther the sled travels before rest.',
      estimate:'The force removes a little less than 3 m/s each second. The cart should still be moving when the record ends.',
      model:'Neglect rolling resistance. The brake is the only horizontal force. Use a constant acceleration up to rest, then release the brake.',
      steps:[
        'The signed acceleration is −45 N / 18 kg = −2.50 m/s². Solve 0 = 3.0 − 2.50t to get 1.20 s of braking.',
        'At 0.80 s, velocity is 3.0 − 2.50 × 0.80 = +1.00 m/s.',
        'Average velocity during the visible part is (3.00 + 1.00)/2 = 2.00 m/s. The trace accounts for 1.60 m of travel.',
        'The final 0.40 s forms a triangle of height 1.00 m/s. It contributes ½ × 0.40 × 1.00 = 0.20 m.'
      ],
      result:'The sled passes the last recorded frame at +1.00 m/s and rolls another 0.20 m before stopping.',
      check:'The full triangle has area ½ × 1.20 × 3.00 = 1.80 m. A 1.6 s record still ends at 1.80 m because the last 0.40 s adds no area.'
    },
    finish:{
      prompt:'A 20 kg cart enters at 2.40 m/s. A constant 40 N brake supplies the only horizontal force until rest, then releases. How far has the cart traveled when the recorder stops at 1.50 s?',
      unit:'m',answer:1.44,tolerance:.002,
      hint:'Find the duration of the sloping part of the velocity trace. Only that part contributes area.',
      solution:'The deceleration magnitude is 2.00 m/s² and the stop takes 1.20 s. The velocity triangle gives ½ × 1.20 × 2.40 = 1.44 m. The final 0.30 s adds no distance.'
    },
    setup:d(
      'A cart slides to the right. Alongside its brake, a pad adds 5 N of resistance. Take right as positive. How should the acceleration calculation start?',
      'Add the two leftward force magnitudes and apply a negative sign.',
      'Subtract the pad resistance from the brake magnitude because it opposes motion.',
      'Both forces oppose the same rightward motion. They act in the same direction and remove speed together.',
      'Draw the two force arrows on the cart before summing their horizontal components.'
    ),
    reflect:'What feature in a real velocity record would make you abandon the constant-force model before the brake releases?',
    takeaway:'Apply the force law only while its physical conditions hold. The recording interval and the braking interval can end at different times.',
    glossary:[
      ['Net external force','Vector sum of all forces exerted from outside the chosen body.'],
      ['Braking magnitude','Positive size of the deceleration while the brake acts.'],
      ['Stopping stroke','Track length used from brake engagement to the first complete stop.']
    ]
  },
  {
    id:'03-03',
    objective:'Size a constant brake from the energy it must absorb and check its peak power separately.',
    encounter:'The test shop has room for a brake rail twice as long as the old one. Both brakes can absorb the energy of a full stop. The technician wants to know whether they need the same peak power rating.',
    prediction:d(
      'Keep the sled and incoming speed fixed. If you double the allowed stroke and resize the constant brake to use all of it, what happens to peak absorption power?',
      'Peak power falls to half its old value.',
      'It stays fixed because the energy to remove is unchanged.',
      'Twice the stopping distance allows half the opposing force. Peak power occurs at the original entry speed, so the peak falls with the force.',
      'If both brakes absorb the same joules, what happens to the opposing force in joules per meter when the available distance doubles?'
    ),
    investigate:'Set the loaded mass to 12 kg and entry speed to 2 m/s. At the end of each stop, compare Energy absorbed and Peak absorption for strokes of 0.80 and 1.60 m. Replay the shorter stop and find the instant when Power on sled has its greatest magnitude.',
    explain:[
      'Work sums the force component along each short step multiplied by that step’s length. For a constant brake opposing travel through distance d, the work on the sled is −Fd. The wheel supports do no work in the ideal horizontal model.',
      'Net work equals the change in kinetic energy. Stopping removes ½mv₀² joules, so the required brake force is that energy divided by available distance.',
      'Power is the rate of doing work. In a short time dt the sled covers v dt, giving power −Fv on the sled. The brake absorbs the same power magnitude. The speed falls throughout the stop, so peak power occurs at engagement. At 2 m/s the two suggested strokes absorb the same 24 J, but their peak rates are 60 W and 30 W.',
      'The rig tracks mechanical energy. Temperature requires a separate heat balance, especially when another stop begins before the brake has cooled.'
    ],
    reason:d(
      'At half the stopping time the sled still has half its original speed. How much of its initial kinetic energy remains?',
      'One quarter',
      'One half',
      'Kinetic energy is proportional to speed squared. The brake absorbs three quarters of the energy in the first half of this constant-force stop.',
      'Form a ratio of the two kinetic energies so the mass cancels.'
    ),
    example:{
      brief:'A 16 kg sled enters at 2.50 m/s. A constant brake must stop it in 1.25 m. The exercise allows a 90 W peak absorption rate. Check the proposed stop and a longer 2.00 m alternative.',
      estimate:'At 2.50 m/s the sled carries a few dozen joules. A stop lasting around a second may fit a 90 W average while still exceeding a 90 W peak.',
      model:'All translational kinetic energy goes to this brake. Keep mass and entry speed fixed when resizing the force for each stroke. Exclude rebound, rotation and other dissipation.',
      steps:[
        'Entry energy is ½ × 16 kg × (2.50 m/s)² = 50 J. The short stop needs 50 J / 1.25 m = 40 N.',
        'At engagement the short brake absorbs 40 × 2.50 = 100 W. The corresponding power on the sled is −100 W.',
        'The short stop lasts 2 × 1.25/2.50 = 1.00 s. Its mean absorption is 50 J / 1.00 s = 50 W.',
        'For 2.00 m the force falls to 50/2.00 = 25 N. Peak absorption falls to 25 × 2.50 = 62.5 W.'
      ],
      result:'The 1.25 m stop exceeds the peak criterion by 10 W. The 2.00 m stop stays 27.5 W below it. Both brakes must absorb 50 J.',
      check:'Power falls linearly to zero. Each power triangle has area 50 J. At the 90 W limit, 90/2.50 = 36 N is the largest constant force allowed. The shortest acceptable stroke is 50/36 ≈ 1.39 m.'
    },
    finish:{
      prompt:'A sled enters at 3.00 m/s. Its constant brake absorbs all 54 J of kinetic energy over a 1.20 m stroke. Give peak absorption power as a positive magnitude.',
      unit:'W',answer:135,tolerance:.1,
      hint:'Divide the entering energy by the stopping distance to find force. The brake first engages at the highest speed.',
      solution:'The brake needs 54 J / 1.20 m = 45 N. At engagement the absorption rate is 45 N × 3.00 m/s = 135 W. After that the force stays fixed as speed falls.'
    },
    setup:d(
      'A generator returns part of the braking energy to a battery. Which balance still gives the total opposing work required on the sled?',
      'Net mechanical work equals the change in sled kinetic energy.',
      'The rise in brake thermal energy equals the full loss of sled kinetic energy.',
      'The sled still loses the same kinetic energy. Some now reaches the battery. The remaining energy can warm the brake and surroundings.',
      'Draw the sled boundary first, then a larger boundary around the energy recovery hardware.'
    ),
    reflect:'What else would you measure to decide whether the longer brake can repeat the stop once every ten seconds?',
    takeaway:'Stroke changes the required force and peak power. Entry mass and speed set the energy that must go somewhere.',
    glossary:[
      ['Work','Energy transferred by a force along the displacement of its point of application.'],
      ['Kinetic energy','Energy associated with motion, here ½mv² for pure translation.'],
      ['Power','Rate of energy transfer. One watt is one joule per second.']
    ]
  },
  {
    id:'03-04',
    objective:'Compare braking pulses by their impulse, peak force and stopping distance.',
    encounter:'The end stop has little spare travel. Two triangular force records have the same peak and the same area. In one record the force peaks halfway through. In the other it peaks as soon as the cart arrives.',
    prediction:d(
      'With the same entry speed, mass and stop time, which pulse leaves the sled closer to the start of the buffer?',
      'The pulse that removes more momentum early',
      'Both must end at the same mark because they remove the same momentum.',
      'Early braking lowers the velocity sooner. Less area remains under the velocity trace even when both carts reach zero at the same instant.',
      'Cut both force plots at half the stopping time. Which has removed a larger fraction of the required impulse by then?'
    ),
    investigate:'Keep Stopping time fixed. Compare Triangle with Front-loaded ramp. Check Peak magnitude and Required stroke. Replay each history to halfway, then inspect the impulse accumulated by that instant.',
    explain:[
      'Momentum is mass times signed velocity. Integrating net force over time gives impulse, the change of momentum. On a force–time plot, area below the time axis counts as negative impulse. The brake removes rightward momentum.',
      'A complete stop fixes that area at −mv₀. Dividing by duration gives the signed mean force. A peak rating calls for the largest force magnitude reached anywhere in the pulse.',
      'For either triangle the magnitude of impulse is half the peak times the duration. Moving the triangle’s highest point changes when the impulse arrives. Add the signed impulse so far to the entry momentum, then divide by mass for velocity. By halfway the symmetric pulse has delivered half its impulse and the falling pulse has delivered three quarters.',
      'Integrating that velocity gives the stroke. The rigid sled model estimates how much buffer length the cart needs. A flexible sensor mount can respond differently to an abrupt start and a smooth rise.'
    ],
    reason:d(
      'Why does a constant force need a lower peak than a triangular pulse of the same duration and impulse?',
      'It uses the full time at its peak level.',
      'It removes less momentum during the stop.',
      'A rectangle of the same height and width as a triangle has twice the area. Halving the rectangle height preserves impulse.',
      'Draw a rectangle and triangle on the same force and time axes. Compare their areas before resizing either one.'
    ),
    example:{
      brief:'A 16 kg sled enters at 1.80 m/s and must stop in 0.40 s. Compare a symmetric triangle and a linearly falling pulse that starts at its peak. The buffer has 0.30 m of stroke.',
      estimate:'The cart would coast 0.72 m in 0.40 s. A symmetric brake should use about half that distance. The early pulse may fit the shorter buffer.',
      model:'The programmed force is the full horizontal force. Both histories end at rest with no rebound. Compare the force magnitudes while keeping the impulse on the sled negative.',
      steps:[
        'Both stops need −16 kg × 1.80 m/s = −28.8 N·s. Their mean magnitude is 28.8 N·s / 0.40 s = 72 N. From ½ × F × 0.40 s = 28.8 N·s, each triangle peaks at F = 144 N.',
        'For the symmetric pulse the impulse in the first tenth of a second equals that in the last tenth, and likewise for any matching end intervals. Speeds at times equally far from halfway therefore add to 1.80 m/s. Mean speed is 0.90 m/s and the stroke is 0.36 m.',
        'For the falling pulse, let u be the fraction of the stop time elapsed. The remaining force triangle has both height and base scaled by 1 − u. The remaining momentum fraction is therefore (1 − u)².',
        'Velocity is 1.80(1 − u)² m/s. Expand the square to 1 − 2u + u². Its integral from 0 to 1 is [u − u² + u³/3]₀¹ = ⅓.',
        'The mean speed is 1.80/3 = 0.60 m/s. The stroke is 0.60 × 0.40 = 0.24 m.'
      ],
      result:'Only the falling pulse fits the 0.30 m buffer. It starts at 144 N, so a requirement for zero initial force would rule it out.',
      check:'At halfway the falling pulse leaves 0.45 m/s against 0.90 m/s for the symmetric pulse. Shorten either stop toward zero time at fixed impulse. The stroke shrinks, but the required peak 2|impulse|/duration grows without bound.'
    },
    finish:{
      prompt:'A 10 kg cart enters at +2.20 m/s. Its net horizontal impulse up to a marked instant is −15 N·s. Give the signed velocity at that instant.',
      unit:'m/s',answer:.7,tolerance:.002,
      hint:'Add the signed impulse so far to the original momentum. The brake has yet to complete the stop.',
      solution:'Initial momentum is +22 kg·m/s. Since 1 N·s = 1 kg·m/s, the impulse leaves 22 − 15 = +7 kg·m/s. Divide by 10 kg to get +0.70 m/s.'
    },
    setup:d(
      'To avoid a jump in load, the braking force must start and finish continuously at zero. Which profiles should you check next for peak force and required stroke?',
      'The symmetric triangle and the half sine',
      'The constant brake and the falling ramp',
      'The triangle and half sine both begin and end on the zero line. The other two commands apply a finite force immediately on engagement.',
      'Inspect the left endpoint of each force history before comparing its maximum.'
    ),
    reflect:'Two brakes have equal peak force and stroke. What would you want to measure at the instrument itself before choosing one?',
    takeaway:'Force area fixes the momentum change. The timing of that area changes how far the sled rolls.',
    glossary:[
      ['Momentum','Mass times velocity, with the direction of motion retained.'],
      ['Impulse','Signed area under the net force versus time trace, measured in N·s.'],
      ['Peak magnitude','Largest absolute force during a stop, including the instant of engagement.']
    ]
  }
] satisfies Guides
