import {projection} from '../entry/bridges/physics1'
import figures,{model} from '../figures/physics1/05'
import type {Week} from '../types'

export default {
  figures,model,
  preparation:[projection],
  id:'05', title:'Work, energy and power',
  question:'A drive delivers only 24 W on average. Why might an 80 W motor still fail to follow the commanded move?',
  goals:[
    'Compute the work of a varying force along a specified path.',
    'Use net work to predict speed and test whether an endpoint is reachable.',
    'Distinguish force, instantaneous power, work per cycle and energy drawn from a supply.',
  ],
  needs:['Vector projections and signed displacement','Integrating a polynomial and differentiating a product','Newton’s second law for a particle','Multiply a signed force of +8 N by a velocity of −0.50 m/s along the same axis. A result of −4 W means that this force is taking energy out of the motion.'],
  workshop:'08-01',
  sections:[
    {title:'Count work along the motion',steps:[
      {text:'A vertical support can carry a large load while a carriage moves horizontally. The support contributes no work to this horizontal motion. Project a force onto each short displacement before adding its contributions. In a fixed Cartesian frame the projection is expressed by the dot product.',math:String.raw`dW=\mathbf F\cdot d\mathbf r=F_x\,dx+F_y\,dy+F_z\,dz`},
      {text:'In a straight pull of constant force the work is force magnitude times travel times the cosine of the angle between them. A perpendicular force contributes zero and an opposing force contributes negative work. One joule equals one newton meter.'},
      {text:'If the force varies, specify the path of its application point. A cable attached to one end of a rotating bar moves with that end, which can travel faster than the center of mass. Use that end’s displacement when computing the cable work. For a time record, differentiate position first. The two integrals below describe the same work.',math:String.raw`W=\int_A^B\mathbf F\cdot d\mathbf r=\int_{t_A}^{t_B}\mathbf F\cdot\mathbf v\,dt`},
      {text:'A force measured against time cannot be integrated over time alone to obtain work. The resulting units would be N·s. Velocity supplies the missing displacement rate.'},
    ]},
    {title:'From the equation of motion to kinetic energy',steps:[
      {text:'Take the dot product of the net external force on a constant-mass particle with its velocity. The product rule turns velocity dotted with its derivative into half the derivative of speed squared.',math:String.raw`\sum\mathbf F\cdot\mathbf v=m\dot{\mathbf v}\cdot\mathbf v=\frac{d}{dt}\left(\tfrac12 m|\mathbf v|^2\right)`},
      {text:'Integrate over time. The net work equals the change of kinetic energy K. Include every force doing work on the particle. For a whole machine, rotating or deforming parts may store energy beyond this single-particle model.',math:String.raw`K_B=K_A+\sum W_{A\to B},\qquad K=\tfrac12 mv^2`},
      {text:'When a sensor gives acceleration as a function of position along a straight line, the net force is ma(x). Divide the work equation by m. This gives the speed at a reachable position without first finding the trip time.',math:String.raw`v_B^2=v_A^2+2\int_{x_A}^{x_B}a(x)\,dx`},
      {text:'A positive final kinetic energy gives a speed. To recover a signed velocity, establish direction separately. Also check the path leading there. If the running kinetic energy would go negative, the proposed uninterrupted motion becomes impossible earlier.'},
      {text:'A smooth fixed guide supplies a normal force perpendicular to motion. It can change momentum direction at constant speed. A moving contact can do work even if it sticks, because its point of application can move in the chosen frame.'},
    ]},
    {title:'How fast must the motor deliver energy?',steps:[
      {text:'The instantaneous power of one force is the rate at which it does work. A watt is a joule per second. For a prescribed path, find velocity and required force at the same instant.',math:String.raw`P=\mathbf F\cdot\mathbf v,\qquad \bar P=\frac{1}{\Delta t}\int P(t)\,dt`},
      {text:'A large force at rest has zero mechanical power at that instant. An energized actuator can still draw electrical power to hold its load. A model of conversion efficiency during motion alone cannot predict that holding loss.'},
      {text:'Take positive mechanical power to mean energy delivered to the load. In motoring, divide by efficiency to find input power. During regenerative braking only a fraction of the absorbed mechanical power returns to the supply. Use separate fractions for the two directions.',math:String.raw`P_{\rm supply}=\begin{cases}P/\eta_{\rm drive}&P>0\\\eta_{\rm return}P&P<0\end{cases}`},
      {text:'Averaging positive and negative mechanical work before converting conceals losses. Keep the two intervals separate. A power limit also needs the largest instantaneous demand in each direction.'},
    ]},
  ],
  worked:[
    {title:'Move the probe through a position-dependent field',prompt:'A horizontal force has x component 12y N when y is in meters. Its other components vanish. A guide moves a probe from (0, 0) to (0.60, 0.30) m on a path y = H(x/L)², with H = 0.30 m and L = 0.60 m. Compare the field work with a path that raises the probe first and then moves it horizontally.',steps:[
      {text:'Only horizontal displacement contributes, but the value of the horizontal force depends on height. Write b = 12 N/m and substitute the curved path into the work integral.',math:String.raw`W=\int_0^L bH\frac{x^2}{L^2}\,dx=\frac{bHL}{3}=0.72\,\mathrm J`},
      {text:'On a vertical lift the field does no work. The horizontal segment at full height then has a constant force bH = 3.60 N. Its work is 2.16 J.'},
      {text:'The field transfers different amounts of energy between the same endpoints. A potential energy assigned to position alone would have the same change along both routes. This force therefore needs a description that retains the path.'},
    ],check:'Reversing the order of the two straight segments gives zero field work. The curved path lies between the two results, as its force stays between zero and 3.60 N.'},
    {title:'Can a brake stop the sled inside the test strip?',prompt:'A 4.0 kg sled reaches a level strip at 6.0 m/s. While it moves forward, the only horizontal force opposes motion with magnitude 12 N plus 30 N/m times distance from entry. Does the sled stop within the available 1.80 m?',steps:[
      {text:'The incoming kinetic energy is 72 J. Integrate the growing resistance with its opposing sign. Denote distance in meters by s.',math:String.raw`K(s)=(72-12s-15s^2)\,\mathrm J`},
      {text:'At the end of the strip, 1.80 J remains. Since the resistance is positive throughout, the kinetic energy decreases monotonically. The sled never stopped earlier.'},
      {text:'The exit speed is about 0.949 m/s. Extending the same law would predict a stop at 1.827 m, about 27 mm beyond the available length.',math:String.raw`v_{\rm exit}=\sqrt{\frac{2(1.80\,\mathrm J)}{4.0\,\mathrm{kg}}}`},
    ],check:'The mean resistance over the strip is the mean of 12 and 66 N for this linear law. Its work magnitude is 39 × 1.80 = 70.2 J.'},
    {title:'Rate an inclined tow line',prompt:'A tug applies 150 N at 30° above horizontal to a load moving horizontally at a steady 1.80 m/s. How much power does the line deliver to the load? At 80% motoring efficiency, how much input power does this require?',steps:[
      {text:'The vertical component has zero velocity along it. The remaining component delivers positive mechanical power.',math:String.raw`P=150(1.80)\cos30^\circ\,\mathrm W=233.83\,\mathrm W`},
      {text:'Input power is about 292.28 W. Conversion losses account for the difference. With steady translational speed, some other force or forces must remove 233.83 W from that motion.'},
    ],check:'The load gains no kinetic energy. The positive line work balances negative work from the other forces.'},
    {title:'Can a test draw power while doing zero net work?',prompt:'Take right as positive. A dynamometer keeps a slide moving at −2.00 m/s for 3.00 s. The motor under test exerts F = (−30 + 20t) N with t in seconds. It converts 75% of electrical input into motoring power and returns 50% of absorbed power electrically. Ignoring standby losses, find the net electrical energy drawn by this motor. Can a supply limited to 70 W delivery run the test?',steps:[
      {text:'Keep the negative velocity. At first the motor pushes left along the motion. It changes from driving to absorbing at 1.50 s, although the slide never reverses.',math:String.raw`P_m=Fv=(60-40t)\,\mathrm W,\qquad 0\le t\le3`},
      {text:'The positive triangular area under the power trace is (1/2)(1.50 s)(60 W) = 45 J. The negative triangle removes the same amount. Their signed sum is zero.'},
      {text:'Convert each part separately. Take positive electrical energy as energy leaving the motor supply. The dynamometer has its own energy exchange outside this calculation.',math:String.raw`E_{\rm drawn}=\frac{45\,\mathrm J}{0.75}-0.50(45\,\mathrm J)=37.5\,\mathrm J`},
      {text:'Mean electrical draw is 12.5 W. The demand at the start is 60/0.75 = 80.0 W. A 70 W supply cannot deliver the prescribed test without another energy source.'},
    ],check:'Conversion loses 15 J while driving and 22.5 J while absorbing. Those losses add to the electrical draw. Under ideal conversion the net draw would vanish.'},
  ],
  practice:[
    {kind:'number',label:'Exit speed',unit:'m/s',value:Math.sqrt(12),abs:0.01,
      prompt:'A 3 kg cart moving right at 2 m/s enters a 4 m track. Take right as positive. The net horizontal force in newtons is 9 − 3x, where x is distance in meters from the entry point. What speed does it have at the far end?',
      hint:'Integrate the signed force. Check whether the negative part near the exit could exhaust the kinetic energy.',
      slips:[{value:Math.sqrt(8),feedback:'This uses only the work on the track. Include the kinetic energy at entry.'},{value:12,feedback:'That number is the squared speed, and also happens to equal the work in joules. Recover speed from kinetic energy.'}],
      solution:[
        {text:'The linear force averages 3 N from entry to exit, for 12 J of net work. Add the initial 6 J. The energy rises until x = 3 m, then falls to 18 J, staying positive.'},
        {text:'Motion continues to the right. Solve for its speed.',math:String.raw`v=\sqrt{2(18)/3}\,\mathrm{m/s}\approx3.464\,\mathrm{m/s}`},
      ],check:'The negative final force means the cart slows near the exit despite leaving faster than it entered.'},
    {kind:'number',label:'Signed mechanical power',unit:'W',value:-22,abs:0.05,
      prompt:'In fixed x and y axes a cable force is (5, −4) N and its attachment moves at (−2, 3) m/s. At what rate does this cable force transfer energy to the body?',
      hint:'Pair the components along each axis. Keep each sign until the two contributions have been added.',
      slips:[{value:22,feedback:'Both components oppose the attachment motion. What sign describes the energy transfer to the body?'}],
      solution:[
        {text:'The x contribution is −10 W and the y contribution is −12 W. The cable removes mechanical energy at this instant.',math:String.raw`P=5(-2)+(-4)(3)=-22\,\mathrm W`},
        {text:'This is one force’s power. To infer the change of kinetic energy you would need the other contributions too.'},
      ],check:'The magnitude cannot exceed the product of the vector magnitudes, about 23.1 W.'},
    {kind:'choice',prompt:'A horizontal belt accelerates a small block to the right without slipping. The belt and block are already moving right relative to the floor. What work rate does the belt’s friction force have on the block in that frame?',
      options:[
        {text:'Positive, since the block moves along the force.',feedback:'The force accelerates the block right. Its application point also moves right relative to the floor.'},
        {text:'Zero, since the contact does not slip.',feedback:'Zero slip concerns the relative motion. The block and belt both move in the floor frame.'},
        {text:'Negative, since friction opposes the block’s motion.',feedback:'Friction can transfer energy from a driven surface to a load. Which way does the block accelerate?'},
      ],correct:0,hint:'Use the velocity of the block at the contact point relative to the floor. Which force supplies its horizontal acceleration?',
      solution:[
        {text:'Model the block as translating. Static friction provides the rightward force needed to accelerate it with the belt. That force and the floor-frame velocity have the same sign.'},
        {text:'The equal and opposite force on the belt has negative power of the same magnitude. Energy passes from belt to block without sliding loss in the ideal model.'},
      ],check:'At a constant speed with no other horizontal load the required friction would fall to zero.'},
    {kind:'number',label:'Net energy drawn from the supply',unit:'J',value:460,abs:1,
      prompt:'One drive cycle delivers 480 J of mechanical work to a carriage and subsequently absorbs 350 J while braking it. Motoring efficiency is 80%. The drive returns 40% of the absorbed work to its source. With standby losses neglected, what net energy leaves the source?',
      hint:'Find the positive electrical draw and the returned electrical energy separately.',
      slips:[{value:130,feedback:'That is the net mechanical work. The conversion losses on the two legs differ.'},{value:162.5,feedback:'Using the motoring divisor on braking would return 350/0.80 = 437.5 J, more than the 350 J absorbed. Use the separate return fraction for that leg.'}],
      solution:[
        {text:'To deliver 480 J mechanically requires 480/0.80 = 600 J from the source. Braking returns 0.40 × 350 = 140 J.'},
        {text:'Subtract the return from the draw. The source loses 460 J over the cycle.'},
      ],check:'The 130 J of net mechanical work plus 120 J of drive loss and 210 J of braking loss account for the full draw.'},
  ],
  assignment:{
    title:'Select a drive for a shuttle move',
    brief:'A 12 kg shuttle follows x = L(3u² − 2u³) for 0 ≤ u ≤ 1, where u = t/T, L = 6.0 m and T = 3.0 s. A constant 12 N resistance opposes its forward motion. The motor is the only other horizontal force. Model 80% efficiency while driving and 50% energy return while braking. Ignore holding losses and use one-sided limits at the endpoints. A candidate motor can deliver 80 W of mechanical power and absorb 40 W of mechanical power. Treat both as instantaneous limits.',
    deliverables:[
      'Derive velocity, acceleration, motor force and signed mechanical power. Check both endpoint speeds and identify the switch from driving to braking.',
      'Find the peak delivery and absorption powers and their times. Compare with the two ratings and with the signed average mechanical power.',
      'Calculate the positive motor work, absorbed mechanical energy and net electrical draw per move. Verify the net motor work without integrating power.',
    ],
    review:[
      {text:'The normalized time brings in a factor 1/T at each differentiation. Velocity is positive inside the move and zero at both ends.',math:String.raw`v=12u(1-u)\,\mathrm{m/s},\qquad a=4(1-2u)\,\mathrm{m/s^2}`},
      {text:'The motor must overcome resistance as well as provide acceleration. It reverses force at u = 5/8, or 1.875 s.',math:String.raw`F_m=(60-96u)\,\mathrm N,\qquad P_m=12u(1-u)(60-96u)\,\mathrm W`},
      {text:'Because u increases with time, the interior peaks occur where dPₘ/du = 144(4u − 1)(6u − 5) W vanishes. The roots are u = 1/4 and 5/6. Check those values alongside u = 0 and 1. The 81 W peak at 0.75 s exceeds the delivery limit. The 33.33 W absorbed at 2.50 s is within range. Both endpoints have zero power.'},
      {text:'The shuttle starts and ends at rest. Its net motor work must cover 12 N through 6 m, or 72 J, averaging 24 W. To split the work, add the kinetic energy at the force switch to the resistance work up to that point.'},
      {text:'At u = 5/8 the shuttle is 4.1015625 m from its start and moving at 2.8125 m/s. The drive has supplied 12(4.1015625) J against resistance and (12/2)(2.8125)² J of kinetic energy. Together these give 96.6797 J. Subtracting 72 J leaves 24.6797 J absorbed in braking. Integrating power in u requires dt = T du. Accounting for conversion on each leg gives about 108.51 J from the source.',math:String.raw`E_{\rm draw}=\left[\frac{96.6797}{0.80}-0.50(24.6797)\right]\mathrm J`},
    ],
  },
  readings:[
    {title:'OpenStax University Physics I, 7.1 Work',url:'https://openstax.org/books/university-physics-volume-1/pages/7-1-work',lookFor:'Follow the projection of force along a curved path and identify the displacement used in the integral.'},
    {title:'OpenStax University Physics I, 7.3 Work-Energy Theorem',url:'https://openstax.org/books/university-physics-volume-1/pages/7-3-work-energy-theorem',lookFor:'Identify where a net force enters the proof and why the result gives a speed.'},
    {title:'OpenStax University Physics I, 7.4 Power',url:'https://openstax.org/books/university-physics-volume-1/pages/7-4-power',lookFor:'Compare the time average with the instantaneous dot product for a moving load.'},
  ],
} satisfies Week
