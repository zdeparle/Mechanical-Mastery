import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Physics I · Midterm B', minutes:100,
  description:'Choose your axes and draw each system boundary on scratch paper. Use the stated field strength and laboratory frame unless the question specifies a moving observer. Keep extra digits through your calculations.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A probe drifts along one axis. Its velocity record is shown below with t in seconds. The counter measures motion in either direction. Find the average speed over the first 4.00 s.',
      math:String.raw`v(t)=(8e^{-t/2}-2)\,\mathrm{m/s}`,
      label:'Average speed', unit:'m/s', value:4-2*Math.log(4)+4*Math.exp(-2), abs:0.003,
      slips:[
        {value:2-4*Math.exp(-2),feedback:'This is the signed average velocity. Count the travel after the reversal positively.'},
        {value:(12-4*Math.log(4))/4,feedback:'The first leg ends before the measurement window closes. Include what happens after the velocity reaches zero.'},
      ],
      hint:'Locate the time when the exponential term drops to 2 m/s. Split the integral of speed there.',
      solution:[
        {text:'The instrument turns back when the two terms balance. Integrate velocity to obtain position relative to the start.',math:String.raw`t_*=2\ln4,\qquad x(t)=16(1-e^{-t/2})-2t`},
        {text:'The first leg reaches x = 12 − 4 ln 4. During the return the counter adds the drop from that maximum to the final position.',math:String.raw`D=2x(t_*)-x(4)=16-8\ln4+16e^{-2}`},
        {text:'Divide by the full four-second interval.',math:String.raw`\bar s\approx1.769\,\mathrm{m/s}`},
      ],
      check:'The signed average is about 1.46 m/s. The average speed must be higher because some travel cancels in the signed displacement.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'At the instant a target at (12 m, 8 m) is released moving horizontally to the left at 4.00 m/s, a point projectile leaves the origin at 45° above the positive horizontal axis. Both then fall freely with g = 9.80 m/s². Ignore drag and seek an interception above the floor y = 0. Find the required launch speed.',
      label:'Launch speed', unit:'m/s', value:8*Math.SQRT2, abs:0.02,
      slips:[
        {value:8,feedback:'This is the speed in each coordinate direction. Combine the orthogonal components.'},
        {value:12*Math.SQRT2,feedback:'The target moves horizontally while falling. Find where it is at the interception time.'},
      ],
      hint:'Subtract the two vertical position equations. The same gravitational displacement appears in both.',
      solution:[
        {text:'Imagine a frame falling with the target. Gravity accelerates both bodies equally, so relative acceleration vanishes. At 45° the projectile’s horizontal and vertical launch components are equal.',math:String.raw`\mathbf r_{\rm target}-\mathbf r_{\rm projectile}=(12-(4+u)t,\ 8-ut)`},
        {text:'Let u be either launch component. Equal vertical positions require the projectile to close the original vertical gap.',math:String.raw`ut-\tfrac12gt^2=8-\tfrac12gt^2\quad\Longrightarrow\quad ut=8`},
        {text:'At that instant the two horizontal positions also match.',math:String.raw`ut=12-4t\quad\Longrightarrow\quad t=1\,\mathrm s,\quad u=8\,\mathrm{m/s}`},
        {text:'The requested magnitude uses both components.',math:String.raw`v_0=\sqrt{u^2+u^2}=8\sqrt2\,\mathrm{m/s}\approx 11.314\,\mathrm{m/s}`},
      ],
      check:'Both objects reach x = 8 m and y = 3.10 m at one second. The mathematical intersection occurs above the floor.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'Block A of mass 4 kg sits on a smooth 30° ramp. Block B of mass 3 kg sits on a smooth 60° ramp on the opposite side of the same peak. A single taut light cord passes over a fixed ideal pulley at the peak. The spans run along the slopes. Angles are above horizontal. What follows when the system is released?',
      correct:1,
      options:[
        {text:'A accelerates down its ramp at (4 − 3)g/7.',feedback:'Only the component of each weight along its ramp drives motion.'},
        {text:'B accelerates down its ramp at (3 sin 60° − 4 sin 30°)g/7.',feedback:'The steeper ramp gives B the larger downhill pull. Both masses contribute to the inertia.'},
        {text:'B accelerates down its ramp at (3 sin 60° − 4 sin 30°)g/3.',feedback:'The moving cord also accelerates A. Its inertia appears in the denominator.'},
        {text:'The two blocks remain at rest under equal cord tensions.',feedback:'Equal tension does not guarantee that each downslope component of weight is balanced.'},
      ],
      hint:'Give the cord one positive direction, from A up its ramp to B down its ramp. Project both force balances onto that direction.',
      solution:[
        {text:'The fixed pulley imposes equal acceleration magnitudes. Write both equations with B descending as positive.',math:String.raw`3g\sin60^\circ-T=3a,\qquad T-4g\sin30^\circ=4a`},
        {text:'Addition removes the internal tension. The positive result confirms the guessed sense.',math:String.raw`a=\frac{3\sin60^\circ-4\sin30^\circ}{7}g\approx0.0854g`},
      ],
      check:'Each block has acceleration well below its free downslope acceleration. Tension computed from either equation is positive.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'At t = 0 a 0.120 kg bead moves downward at 9.00 m/s through a still liquid. Its weight minus buoyancy is 0.180 N downward. The resistive force has magnitude bv with b = 0.0600 kg/s and opposes motion throughout. How far does the bead travel before its speed first reaches 4.50 m/s?',
      label:'Downward travel', unit:'m', value:9+6*Math.log(4), abs:0.03,
      slips:[
        {value:9,feedback:'This accounts for travel from the excess speed above terminal speed. The steady drift contributes throughout.'},
        {value:6*Math.log(4),feedback:'This counts only travel at terminal speed. The bead is moving faster during the measurement.'},
      ],
      hint:'Measure velocity relative to terminal speed. That difference decays exponentially, even when the bead enters faster than its terminal speed.',
      solution:[
        {text:'Use downward as positive. The terminal speed is 3 m/s, and the time constant is 2 s.',math:String.raw`0.120\dot v=0.180-0.0600v,\qquad v=3+6e^{-t/2}`},
        {text:'The excess speed falls from 6 to 1.5 m/s, a factor of four.',math:String.raw`t_*=2\ln4\ \mathrm s`},
        {text:'Integrate the constant drift and the transient over the same time.',math:String.raw`D=3t_*+12(1-e^{-t_*/2})=(6\ln4+9)\,\mathrm m\approx 17.318\,\mathrm{m}`},
      ],
      check:'The average speed is about 6.25 m/s, between the two readings and below their arithmetic mean. The bead decelerates most rapidly near entry.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A 4 kg trolley enters an 8 s test with positive velocity. Its net mechanical power follows the program shown, with t in seconds. It must keep moving forward at 2.00 m/s or faster for the entire interval. What minimum entry speed achieves this?',
      math:String.raw`P_{\rm net}(t)=(8t-32)\,\mathrm W,\qquad 0\le t\le8`,
      label:'Entry speed', unit:'m/s', value:6, abs:0, context:'specified limit',
      limitFeedback:{
        below:"The trolley spends energy until the power crosses zero. Subtract the area of that first triangle from the entry kinetic energy. Too little remains to maintain the speed floor.",
        above:"A faster start leaves excess kinetic energy at the low point. Set the kinetic energy there equal to the amount needed at the speed floor and work back to entry."
      },
      slips:[
        {value:2,feedback:'The total work over the run is zero, but some energy leaves the trolley before it returns. Check the lowest speed.'},
        {value:Math.sqrt(32),feedback:'This would leave zero kinetic energy at the minimum. The trolley must still travel at 2 m/s.'},
      ],
      hint:'Locate the minimum of accumulated work. Compare the kinetic energy there with the required floor.',
      solution:[
        {text:'The end of the test can hide a mid-run violation. Net power is the time derivative of kinetic energy. The first four seconds remove energy and the next four return it.',math:String.raw`K(t)=K_0+\int_0^t P_{\rm net}(s)\,ds=K_0+4t^2-32t`},
        {text:'Power is negative until 4 s and positive thereafter. Integrating from the start gives the largest energy loss at 4 s.',math:String.raw`\Delta K(4)=\int_0^4(8t-32)\,dt=-64\,\mathrm J`},
        {text:'The required speed floor corresponds to 8 J. The energy at entry must cover the loss and still leave that much.',math:String.raw`K_0\ge64+\tfrac12(4)(2^2)=72\,\mathrm J`},
        {text:'Take the positive speed at equality.',math:String.raw`v_{0,\min}=\sqrt{2(72)/4}=6.00\,\mathrm{m/s}`},
      ],
      check:'From 4 to 8 s the positive triangular power area restores exactly 64 J. The trolley returns to its entry speed.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A particle on a horizontal frictionless guide is attached to a spring of stiffness k. From rest at its relaxed position x = 0, a constant force F to the right is switched on and held. Both F and k are positive. Where is the first rightward turning point, and which way does the net force point there?',
      correct:2,
      options:[
        {text:'At F/k, with zero net force.',feedback:'The force vanishes there, but the particle has gained speed on the way.'},
        {text:'At F/k, with net force to the left.',feedback:'At that position the spring force exactly balances the applied force.'},
        {text:'At 2F/k, with net force to the left.',feedback:'The work supplied equals the stored spring energy and the spring force has grown to twice the drive.'},
        {text:'No turn, with a persistent force to the right.',feedback:'The spring force grows with displacement. Its stored energy eventually grows faster than the applied work.'},
      ],
      hint:'Compare the work of the constant force with the rise in spring energy. The kinetic energy vanishes at either turning point.',
      solution:[
        {text:'Starting at rest, the particle has kinetic energy equal to applied work less stored elastic energy.',math:String.raw`K(x)=Fx-\tfrac12kx^2`},
        {text:'The second zero of this expression lies beyond the position of force balance.',math:String.raw`x_{\rm turn}=\frac{2F}{k},\qquad F_{\rm net}=F-kx_{\rm turn}=-F`},
      ],
      check:'The turning positions zero and 2F/k are symmetric about the shifted equilibrium F/k.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A 1.00 kg block moving downward at 3.00 m/s strikes a compliant horizontal floor. It rebounds upward at 2.00 m/s. Both velocities are measured in the same inertial frame. The floor force during contact is shown below. Contact lasts 0.100 s. Gravity also acts with g = 9.80 m/s². Find the peak force applied by the floor.',
      math:String.raw`N(t)=N_{\max}\sin(\pi t/T),\qquad 0\le t\le T`,
      label:'Peak normal force', unit:'N', value:5.98*Math.PI/.2, abs:0.12,
      slips:[
        {value:5*Math.PI/.2,feedback:'This treats the floor as the only source of impulse. The weight acts during the full contact.'},
        {value:59.8,feedback:'This is the mean contact force. The sinusoidal pulse is smaller than its peak for most of the interval.'},
      ],
      hint:'Assign a sign to each velocity. Find the required upward impulse after including weight, then integrate the complete sine pulse.',
      solution:[
        {text:'Take upward as positive. Add the weight impulse magnitude to the required net momentum change.',math:String.raw`\int_0^T N(t)\,dt=m(v_f-v_i)+mgT=5.98\,\mathrm{N\,s}`},
        {text:'The vertical momentum change is 5.00 N·s. Gravity contributes −0.98 N·s during contact, so the floor must deliver more than the net impulse. Integrating the force shape relates that impulse to its peak.',math:String.raw`\int_0^T\sin(\pi t/T)\,dt=\left[-\frac T\pi\cos(\pi t/T)\right]_0^T=\frac{2T}{\pi}`},
        {text:'The sine covers one positive half-wave. Its area equals the peak times 2T/π.',math:String.raw`\frac{2TN_{\max}}{\pi}=5.98\,\mathrm{N\,s}\quad\Longrightarrow\quad N_{\max}\approx93.93\,\mathrm N`},
      ],
      check:'The mean normal force is 59.8 N. Subtracting 9.8 N leaves an average net force of 50 N, enough for a 5 N·s change.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A ball is thrown from an elevator platform that continues upward at a constant 3 m/s. The ball leaves at 8 m/s upward and 5 m/s east relative to that platform. Compare the time of maximum height above the moving platform with the time of maximum height above the ground. Ignore drag and take g = 10 m/s². Which statement holds?',
      correct:3,
      options:[
        {text:'Platform maximum at 0.8 s, ground maximum at 0.8 s.',feedback:'Equal accelerations do not imply equal initial velocities.'},
        {text:'Platform maximum at 1.1 s, ground maximum at 0.8 s.',feedback:'The ground observer sees an additional upward velocity from the elevator.'},
        {text:'Platform maximum at 1.1 s, ground maximum at 1.1 s.',feedback:'Maximum height relative to the elevator occurs when the ball and platform share a vertical velocity.'},
        {text:'Platform maximum at 0.8 s, ground maximum at 1.1 s.',feedback:'Each observer sets a different initial vertical velocity and measures the same gravitational acceleration.'},
      ],
      hint:'Write the vertical velocity seen in each frame and find its zero. Horizontal speed does not set the time of maximum height.',
      solution:[
        {text:'The elevator moves at constant speed. The vertical velocities differ by 3 m/s for all times.',math:String.raw`v_{\rm platform}=8-10t,\qquad v_{\rm ground}=11-10t`},
        {text:'The earlier zero is for the relative coordinate. Both vertical accelerations are negative, so both extrema are maxima.',math:String.raw`t_{\rm rel}=0.8\,\mathrm s,\qquad t_{\rm ground}=1.1\,\mathrm s`},
      ],
      check:'At 0.8 s the ground observer still sees the ball rising at 3 m/s. The platform is rising at exactly that speed.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A straight uniform cable of mass 4.00 kg slides on a frictionless horizontal table. Its left end is pulled left with 8.00 N and its right end right with 20.0 N. Treat the cable as inextensible and taut. A negligible-mass sensor cuts across it one quarter of the length from the left. What tension does it measure?',
      label:'Tension', unit:'N', value:11, abs:0.02,
      slips:[
        {value:14,feedback:'This tension belongs at the midpoint. A quarter of the cable has a different mass to accelerate.'},
        {value:3,feedback:'That is the net force on the left quarter. The 8 N end pull still acts on it.'},
      ],
      hint:'Use the whole cable to find the common acceleration. Then isolate only the portion to the left of the sensor.',
      solution:[
        {text:'Take right as positive. The total mass shares the same acceleration along the table.',math:String.raw`a=\frac{20-8}{4}=3\,\mathrm{m/s^2}`},
        {text:'The left quarter has a mass of 1 kg. Its right end is pulled by the sensor tension.',math:String.raw`T-8=(1)(3)\quad\Rightarrow\quad T=11.0\,\mathrm N`},
      ],
      check:'The other 3 kg feels 20 N right and 11 N left, also giving 3 m/s². The tension gradient supplies the distributed inertia.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A 0.400 kg bob traces a horizontal circle on a light taut string of length 1.25 m fixed at the upper end. The angle to the vertical adjusts with speed. The string tension may reach 8.00 N. Ignoring drag and using g = 9.80 m/s², find the speed at this limiting tension.',
      label:'Bob speed', unit:'m/s', value:Math.sqrt(25*(1-.49**2)), abs:0.006,
      slips:[
        {value:5,feedback:'This uses the full string length as radius and the entire tension as inward force. Project both quantities.'},
        {value:Math.sqrt(25*Math.sqrt(1-.49**2)),feedback:'One sine factor accounts for the radius. Another comes from the horizontal tension component.'},
      ],
      hint:'Use the vertical component of tension to find the inclination. The horizontal radius then follows from the same inclination.',
      solution:[
        {text:'There is no vertical acceleration. Measure θ from vertical.',math:String.raw`\cos\theta=\frac{mg}{T}=0.490,\qquad r=L\sin\theta`},
        {text:'Only the horizontal tension acts inward. Substitute the radius before eliminating the angle.',math:String.raw`T\sin\theta=\frac{mv^2}{L\sin\theta},\qquad v^2=\frac{TL}{m}(1-\cos^2\theta)`},
        {text:'Use the positive square root.',math:String.raw`v=\sqrt{25(1-0.49^2)}\approx4.36\,\mathrm{m/s}`},
      ],
      check:'The bob slows to rest as the tension approaches its weight. At the upper end, 4.36 m/s is a rounded estimate of the boundary. Compare squared speeds before choosing a setting. The model allows 4.358 m/s but 4.359 m/s would exceed the tension limit.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A guide takes a probe once counterclockwise around a circle of radius R centered at the origin. A planar force field acts throughout, with positive constant k in N/m and coordinates in meters. What is the work done by this field over the loop?',
      math:String.raw`\mathbf F(x,y)=(ky,-kx)`,
      correct:0,
      options:[
        {text:'−2πkR²',feedback:'The field follows the clockwise tangent with constant magnitude kR.'},
        {text:'Zero',feedback:'Returning to the same point guarantees zero work only for a conservative force.'},
        {text:'+2πkR²',feedback:'The direction of traversal matters. At the rightmost point the probe moves up and the force points down.'},
        {text:'−πkR²',feedback:'Force magnitude times a half-circumference accounts for half the circuit.'},
      ],
      hint:'Parameterize the path with increasing angle. Take the dot product with the vector differential of position.',
      solution:[
        {text:'For counterclockwise traversal the angle runs from zero to 2π.',math:String.raw`\mathbf r=R(\cos\theta,\sin\theta),\qquad d\mathbf r=R(-\sin\theta,\cos\theta)\,d\theta`},
        {text:'The field is opposite the direction of travel at every point.',math:String.raw`\mathbf F\cdot d\mathbf r=-kR^2\,d\theta,\qquad W=-2\pi kR^2`},
      ],
      check:'Reverse the circuit and the work changes sign. Keeping the speed constant would require another force to replace the lost energy.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Two pucks of masses 1 kg and 3 kg initially slide together east at 4 m/s on a frictionless plane. An internal release sends the smaller puck due north at 6 m/s in the lab frame. Neglect rotation and external impulse. How much does total translational kinetic energy increase?',
      label:'Increase', unit:'J', value:104/3, abs:0.05,
      slips:[
        {value:200/3,feedback:'That is the final energy of both pucks. Subtract the kinetic energy present before release.'},
        {value:86/3,feedback:'The larger puck also needs a southward component to cancel the smaller puck’s northward momentum.'},
      ],
      hint:'Conserve the two components of total momentum. The unknown puck’s squared momentum determines its kinetic energy directly.',
      solution:[
        {text:'Take east and north as positive. Subtract the smaller puck’s final momentum from the original total.',math:String.raw`\mathbf p_2=(16,0)-(0,6)=(16,-6)\,\mathrm{kg\,m/s}`},
        {text:'The center-of-mass motion initially accounts for all kinetic energy. After release there is also relative motion.',math:String.raw`K_i=\tfrac12(4)(4^2)=32\,\mathrm J,\qquad K_f=\tfrac12(1)(6^2)+\frac{16^2+6^2}{2(3)}=\frac{200}3\,\mathrm J`},
        {text:'Subtract the initial value.',math:String.raw`\Delta K=\frac{104}3\,\mathrm J\approx34.67\,\mathrm J`},
      ],
      check:'The center of mass still moves east at 4 m/s. The release adds translational kinetic energy without changing total momentum.',
    }},
  ],
} satisfies Assessment
