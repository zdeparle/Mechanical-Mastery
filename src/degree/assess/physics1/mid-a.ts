import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Physics I · Midterm A', minutes:100,
  description:'Draw a free-body diagram or mark the system boundary on your scratch paper before calculating. Use the reference frame and sign convention stated in each question. Give numerical results in the indicated units or compatible units.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A tide gauge tracks a float constrained to move vertically. At t = 0 the float crosses the zero mark. The recorder counts travel in both directions. How much travel should it report by t = 5.00 s?',
      math:String.raw`z(t)=(0.800\,\mathrm m)\sin\left(\frac{\pi t}{3.00\,\mathrm s}\right)`,
      label:'Total travel', unit:'m', value:0.8*(4-Math.sqrt(3)/2), abs:0.004,
      slips:[
        {value:.4*Math.sqrt(3),feedback:'This is the magnitude of the end-to-end change. The float reverses twice.'},
        {value:2.4,feedback:'At the low point the clock reads 4.50 s. Include the last half-second of motion.'},
      ],
      hint:'Differentiate to find when the travel direction changes. Add the lengths of the separate legs.',
      solution:[
        {text:'The sign of the cosine gives the direction. Its zeros in the record are at 1.50 and 4.50 seconds.',math:String.raw`v(t)=\frac{0.8\pi}{3}\cos(\pi t/3)\,\mathrm{m/s}\quad(t\text{ in seconds})`},
        {text:'Split at each direction change. The final position is still below zero, but after 4.50 s the float rises from its lowest point. That last rise adds positive travel to the counter.',math:String.raw`D=\int_0^5 |v(t)|\,dt=\sum_j |z(t_{j+1})-z(t_j)|`},
        {text:'The successive heights in meters are zero, +0.8, −0.8 and −0.4√3.',math:String.raw`D=0.8+1.6+(0.8-0.4\sqrt3)=2.507\ \mathrm m`},
      ],
      check:'A full 6 s cycle covers 3.20 m. The missing final second would carry the float another 0.693 m back to zero.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A launcher on a cart moving east at 3.00 m/s fires a ball at 8.00 m/s west and 7.35 m/s up relative to the cart. It lands on open ground 4.90 m below the muzzle. Ignore air resistance and take g = 9.80 m/s². A fixed camera tracks the incoming trajectory. What angle does the velocity make below the westward horizontal just before impact? Give a positive angle.',
      label:'Impact angle', unit:'°', value:Math.atan(12.25/5)*180/Math.PI, abs:0.08,
      slips:[
        {value:Math.atan(12.25/8)*180/Math.PI,feedback:'This angle uses the horizontal speed seen from the cart. The camera is fixed to the ground.'},
        {value:Math.atan(7.35/5)*180/Math.PI,feedback:'At launch height the downward speed would equal the initial upward speed. The ground is lower.'},
      ],
      hint:'Add the cart velocity before using the horizontal component. Find the impact time from the vertical coordinate.',
      solution:[
        {text:'In the ground frame the westward velocity has magnitude 5 m/s.',math:String.raw`v_x=3-8=-5\,\mathrm{m/s}`},
        {text:'The vertical displacement is negative. Only the positive time corresponds to impact.',math:String.raw`-4.90=7.35t-4.90t^2\quad\Longrightarrow\quad t=2.00\,\mathrm s\ \text{or}\ -0.50\,\mathrm s`},
        {text:'The vertical component at impact is 7.35 − 9.80(2) = −12.25 m/s. Use the magnitudes relative to the westward horizontal.',math:String.raw`\alpha=\tan^{-1}(12.25/5)\approx67.8^\circ`},
      ],
      check:'The downward speed exceeds twice the horizontal speed. The incoming direction must be steeper than 63° below horizontal.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'Two blocks touch on a frictionless horizontal track. One actuator pushes the 3 kg left block to the right with 20 N. The other pushes the 2 kg right block to the left with 5 N. Both start at rest. Which pair gives the common acceleration and the contact force on the right block?',
      correct:3,
      options:[
        {text:'3 m/s² right and 6 N right',feedback:'The 6 N is the net force on the right block. Its actuator still pushes left.'},
        {text:'5 m/s² right and 15 N right',feedback:'The actuators oppose each other. Use the signed sum when treating the two blocks as one system.'},
        {text:'3 m/s² right and 11 N left',feedback:'This contact force would make both forces on the right block point left. Check which member exerts the force.'},
        {text:'3 m/s² right and 11 N right',feedback:'The contact force overcomes the opposing 5 N and leaves the right block with the required net force.'},
      ],
      hint:'Draw one boundary around both blocks, then another around the right block only. Which force appears when you change boundaries?',
      solution:[
        {text:'The internal contact pair cancels from the combined equation. Take right as positive.',math:String.raw`(3+2)a=20-5,\qquad a=3\,\mathrm{m/s^2}`},
        {text:'The right block has an unknown push from its neighbor and a 5 N opposing load.',math:String.raw`C-5=2(3)\quad\Longrightarrow\quad C=11\,\mathrm N`},
      ],
      check:'On the left block, 20 N right and 11 N left leave 9 N right. Its acceleration is also 3 m/s², so the contact assumption holds.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A test vehicle follows a horizontal circle of radius 40 m on a track banked upward toward the outside. The bank angle satisfies tan θ = 0.25. The static friction coefficient is 0.35. Model the vehicle as a particle with no aerodynamic force. At constant speed, what is the highest speed consistent with no sliding? Use g = 9.80 m/s².',
      label:'Limiting speed', unit:'m/s', value:Math.sqrt(392*.6/.9125), abs:0.03,
      slips:[
        {value:Math.sqrt(392*.25),feedback:'At this speed the bank alone provides the needed inward force. Static friction can still assist.'},
        {value:Math.sqrt(392*.6),feedback:'The downslope friction has a vertical component. At the upper limit that component increases the required normal force.'},
      ],
      hint:'At the upper speed limit the vehicle tends to slide up the bank. Resolve the actual friction force along the downward slope.',
      solution:[
        {text:'At high speed the vehicle tends to climb the bank relative to the road. Static friction must point downhill. It adds inward force but reduces the upward component available to balance weight.',math:String.raw`f_{\rm inward}=\mu N\cos\theta,\quad f_{\rm up}=-\mu N\sin\theta`},
        {text:'Use horizontal inward and vertical upward axes. Limiting friction points inward and down.',math:String.raw`N(\sin\theta+\mu\cos\theta)=\frac{mv^2}{r},\qquad N(\cos\theta-\mu\sin\theta)=mg`},
        {text:'Divide the equations to eliminate the normal force. Divide numerator and denominator by cos θ.',math:String.raw`v^2=rg\frac{\tan\theta+\mu}{1-\mu\tan\theta}=\frac{392(0.60)}{0.9125}\,\mathrm{m^2/s^2}`},
        {text:'Take the positive root for speed.',math:String.raw`v\approx16.05\,\mathrm{m/s}`},
      ],
      check:'Without friction the bank alone allows 9.90 m/s. With friction, substitute each candidate speed in the inward force balance. At 16.05 m/s the required friction is available. At 16.06 m/s it exceeds the limit.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A 2 kg shuttle enters a horizontal guide at x = 0 with velocity +1 m/s. The actuator force decreases with position as shown. Sliding friction has constant magnitude 4 N. Find the highest speed the shuttle reaches as it travels from x = 0 to x = 4 m.',
      math:String.raw`F(x)=20\,\mathrm N-(5\,\mathrm{N/m})x`,
      label:'Maximum speed', unit:'m/s', value:Math.sqrt(26.6), abs:0.008,
      slips:[
        {value:5,feedback:'This is the speed at the far end. Check the sign of the net force over the last part of the guide.'},
        {value:Math.sqrt(25.6),feedback:'The net work to the speed maximum is correct. The shuttle also carries kinetic energy at entry.'},
      ],
      hint:'Use the sign of the derivative of kinetic energy with respect to position to locate its maximum. Then integrate only up to that location.',
      solution:[
        {text:'Net force is positive at entry and negative at the far end. Its zero gives the position of peak kinetic energy.',math:String.raw`\frac{dK}{dx}=16-5x=0\quad\Longrightarrow\quad x_*=3.2\,\mathrm m`},
        {text:'The positive work is a triangle under the net force curve. Add the initial 1 J.',math:String.raw`K_* = 1+\tfrac12(16)(3.2)=26.6\,\mathrm J`},
        {text:'Solve for speed using the shuttle mass.',math:String.raw`v_*=\sqrt{2K_*/m}=5.158\,\mathrm{m/s}`},
      ],
      check:'The final 0.8 m removes 1.6 J. This leaves 25 J at the exit and confirms that the shuttle continues moving forward.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A bead can move along a straight track with the conservative potential shown. U₀ and a are positive. Which equilibrium classification follows for small displacements along the track?',
      math:String.raw`U(x)=U_0\left[(x/a)^4-2(x/a)^2\right]`,
      correct:1,
      options:[
        {text:'Stable at x = 0, with no other equilibria.',feedback:'A nonzero displacement can also make the slope vanish. Factor the derivative before dividing by x.'},
        {text:'Unstable at x = 0 and stable at x = ±a.',feedback:'The central stationary point is a local maximum and both outer points are minima.'},
        {text:'Stable at x = 0 and unstable at x = ±a.',feedback:'A restoring force points toward a local minimum. Check the minus sign relating force and slope.'},
        {text:'Neutral at x = 0 and neutral at x = ±a.',feedback:'A vanishing force identifies equilibrium. Its variation after a small displacement determines stability.'},
      ],
      hint:'Differentiate once to locate the stationary points and again to measure local curvature.',
      solution:[
        {text:'The derivative vanishes at the origin and at two symmetric points.',math:String.raw`U'=\frac{4U_0x}{a^2}\left(\frac{x^2}{a^2}-1\right)=0\quad\Rightarrow\quad x=0,\ \pm a`},
        {text:'At the origin the curvature is negative. At either outer point it is positive.',math:String.raw`U''=\frac{4U_0}{a^2}\left(3\frac{x^2}{a^2}-1\right)`},
        {text:'A displacement from a minimum produces a force directed back toward it. No damping is needed for local stability.'},
      ],
      check:'For a small positive x, the force −U′ is positive. It drives the bead farther away from the origin.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A 5 kg instrument glides east at 2 m/s on a frictionless horizontal table. During separation it ejects a 2 kg module. A fixed external tether pulls the system west for 0.50 s with the force magnitude shown. At the end, the ejected module moves west at 2.5 m/s in the ground frame. Find the eastward velocity of the remaining body. East is positive.',
      math:String.raw`F(t)=(24\,\mathrm N)\frac{t}{0.50\,\mathrm s},\qquad 0\le t\le0.50\,\mathrm s`,
      label:'Remaining body velocity', unit:'m/s', value:3, abs:0.004,
      slips:[
        {value:5,feedback:'This leaves total momentum at its original value. The tether acts from outside the separating pair.'},
        {value:0.8,feedback:'The whole assembly’s center of mass has this speed. The two pieces finish with different velocities.'},
      ],
      hint:'The internal separation forces cancel when both pieces are inside the boundary. Integrate the tether force with a westward sign.',
      solution:[
        {text:'The impulse is the negative of a triangular area. The eastward momentum changes from 10 to 4 kg·m/s.',math:String.raw`J_x=-\tfrac12(24)(0.50)=-6\,\mathrm{N\,s}`},
        {text:'The module contributes negative momentum, leaving the rest for the 3 kg body.',math:String.raw`3v+2(-2.5)=4\quad\Rightarrow\quad v=3\,\mathrm{m/s}`},
      ],
      check:'A mass-weighted average of +3 and −2.5 m/s gives +0.8 m/s. The total impulse divided by 5 kg changes the initial center-of-mass speed by −1.2 m/s.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'Two autonomous carts approach the same floor crossing on perpendicular tracks at constant speeds. Cart A is 12 m west of the crossing traveling east at 4 m/s. Cart B is 3 m south traveling north at 3 m/s. Treat them as points and continue both paths through the crossing. When is their separation smallest?',
      correct:0,
      options:[
        {text:'After 2.28 s.',feedback:'At that instant the rate of change of squared separation vanishes and switches sign.'},
        {text:'After 1.00 s.',feedback:'A is still 8 m from the crossing then. Relative motion continues to close the gap.'},
        {text:'After 2.00 s.',feedback:'The crossing times have different weights in the squared separation because the speeds differ.'},
        {text:'After 3.00 s.',feedback:'B has already moved 6 m beyond the crossing. The carts are moving apart by then.'},
      ],
      hint:'Choose the crossing as origin. Minimize the squared relative distance to avoid differentiating a square root.',
      solution:[
        {text:'Take east and north as positive. Subtract one position from the other.',math:String.raw`d^2(t)=(12-4t)^2+(3-3t)^2`},
        {text:'The derivative is linear and its slope is positive.',math:String.raw`\frac{d}{dt}d^2=50t-114=0\quad\Rightarrow\quad t=2.28\,\mathrm s`},
      ],
      check:'At the closest approach the two coordinate differences have magnitudes 2.88 m and 3.84 m. The resulting separation is 4.80 m.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A 12 kg sled carries a light movable pulley on a smooth incline rising 30° above horizontal. One rope end is fixed uphill. The rope passes down around the pulley and back up to a winch. Both straight spans run parallel to the incline. Starting from rest, the winch takes in taut rope with constant acceleration 1.20 m/s². Find the tension in one span. Use g = 9.80 m/s², a massless inextensible rope and an ideal pulley.',
      label:'Tension', unit:'N', value:33, abs:0.04,
      slips:[
        {value:36.6,feedback:'This assigns the full rope take-up acceleration to the sled. Both spans shorten as the sled advances.'},
        {value:66,feedback:'This is the combined uphill force from the two parallel spans. The required reading is for one span.'},
      ],
      hint:'For a small upward motion of the sled, find the change in total free rope length. Then draw the two tension forces on the sled and pulley together.',
      solution:[
        {text:'Mark the sled position s uphill. Each supporting span shortens by s. The same two spans also pull uphill on the moving pulley, each with tension T in the ideal rope.',math:String.raw`\Delta\ell_{\rm wound}=2\Delta s,\qquad F_{\rm rope}=2T`},
        {text:'The take-up length is twice the distance the pulley moves. The same factor applies after two time derivatives.',math:String.raw`a_s=\tfrac12 a_\mathrm{rope}=0.60\,\mathrm{m/s^2}`},
        {text:'Project the weight along the incline and take uphill as positive.',math:String.raw`2T-mg\sin30^\circ=ma_s,\qquad T=\frac{12(4.90+0.60)}{2}=33.0\,\mathrm N`},
      ],
      check:'At constant speed each span would carry 29.4 N. The 3.6 N increase in each span provides 7.2 N of uphill net force.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A 0.60 kg puck enters a horizontal damping bath at 4.0 m/s. Its only horizontal force is −bv with b = 1.20 kg/s. How far does it move while its speed falls to 1.0 m/s? Assume the linear force law holds over this range.',
      label:'Travel', unit:'m', value:1.5, abs:0.002,
      slips:[
        {value:2,feedback:'That is the asymptotic travel as speed approaches zero. The measurement stops earlier.'},
        {value:.5*Math.log(4),feedback:'This is the elapsed time in seconds. Integrate the changing speed or eliminate time.'},
      ],
      hint:'Use acceleration equal to velocity times its derivative with respect to position. The speed remains positive during this measurement.',
      solution:[
        {text:'For this part of the motion a factor of v cancels. Speed decreases linearly with position.',math:String.raw`mv\frac{dv}{dx}=-bv\quad\Rightarrow\quad\frac{dv}{dx}=-\frac bm`},
        {text:'Integrate between the measured speeds and solve for the distance.',math:String.raw`\Delta x=\frac m b(v_0-v_f)=0.50(4.0-1.0)=1.50\,\mathrm m`},
      ],
      check:'The exponential time solution gives a remaining travel of 0.50 m from 1 m/s to rest in the limit. The two distances add to 2.00 m.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A drive supplies constant positive mechanical power P to a cart on a level track. A constant resistance R opposes motion. The initial speed is positive and below P/R. Ignore drivetrain losses and rotational inertia. Which statement describes the continuing motion?',
      correct:2,
      options:[
        {text:'The cart gains equal amounts of speed in equal time intervals.',feedback:'Constant acceleration would require constant net force. The drive force varies with speed.'},
        {text:'The kinetic energy increases at exactly P joules per second.',feedback:'The resistance removes mechanical energy at a rate that increases with speed.'},
        {text:'Speed approaches P/R from below as acceleration tends to zero.',feedback:'The available drive force falls with speed. It balances the resistance at the limiting speed.'},
        {text:'The cart reaches P/R with positive acceleration and then overshoots.',feedback:'At P/R the drive force equals the resistance. The first-order speed equation gives no mechanism for overshoot.'},
      ],
      hint:'Write the power lost to resistance at the current speed. Which part of the supplied power can still raise kinetic energy?',
      solution:[
        {text:'The net power is the time derivative of kinetic energy. Divide by positive speed to isolate acceleration.',math:String.raw`\frac{d}{dt}\frac{mv^2}{2}=P-Rv,\qquad \dot v=\frac{P/v-R}{m}`},
        {text:'Below P/R the right side is positive. It falls continuously to zero as v increases. The balance is a stable limiting speed.'},
      ],
      check:'Power divided by force has units of speed. Doubling resistance at fixed power halves the steady speed.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A 2 kg glider moving east at 6 m/s sticks to a 3 kg glider moving north at 4 m/s. Model them as point masses. During the brief collision the external horizontal impulse is negligible. How much translational kinetic energy is lost? Give a positive amount.',
      label:'Energy loss', unit:'J', value:31.2, abs:0.04,
      slips:[
        {value:28.8,feedback:'This is the translational kinetic energy remaining after the impact.'},
        {value:2.4,feedback:'This loss would fit two collinear incoming velocities in the same direction. The two momentum vectors are perpendicular.'},
      ],
      hint:'Keep the two momentum components separate until you compute the squared magnitude. Kinetic energy is a scalar.',
      solution:[
        {text:'Each incoming body supplies one component of total momentum. The combined mass is 5 kg.',math:String.raw`\mathbf p=(12,12)\,\mathrm{kg\,m/s},\qquad K_f=\frac{\mathbf p\cdot\mathbf p}{2(5)}=28.8\,\mathrm J`},
        {text:'The initial energies add. Subtract the remaining translational energy.',math:String.raw`K_i=\tfrac12(2)(6^2)+\tfrac12(3)(4^2)=60\,\mathrm J,\qquad K_i-K_f=31.2\,\mathrm J`},
      ],
      check:'The relative speed squared is 52 m²/s². Half the reduced mass, 0.6 kg, times this quantity gives the same loss.',
    }},
  ],
} satisfies Assessment
