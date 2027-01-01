import {curvature} from '../entry/bridges/physics1'
import figures,{model} from '../figures/physics1/06'
import type {Week} from '../types'

export default {
  figures,model,
  preparation:[curvature],
  id:'06', title:'Potential energy and stability',
  question:'A bead has enough energy to reach the height of a loop. Will it stay on the track all the way around?',
  goals:[
    'Choose a system and a potential reference that avoid counting work twice.',
    'Use the slope and curvature of a potential to distinguish equilibrium, stability and a turning point.',
    'Check energy predictions against contact forces and dissipative losses.',
  ],
  needs:['Net work and kinetic energy','First and second derivatives and the meaning of a local minimum','Normal acceleration on a circular path','At the top of a circular arc, which way is inward? The center is below the particle. A normal force from a surface underneath points outward there.'],
  workshop:'10-04',
  onPaper: {
    after:"What the slope says about force",
    title:"When one spring gives two resting positions",
    ask:"A slider moves without friction on a horizontal line. A pin-ended ideal spring connects it to an anchor a distance h > 0 directly above x = 0. The spring can extend and compress axially without buckling. Its natural length is L = 0.50 m and its stiffness is 120 N/m. Derive the horizontal force. As h passes from 0.40 to 0.60 m, how do the equilibria and their stability change? Resolve the case h = L.",
    steps:[
      {text:"The guide carries the vertical reaction. Only the spring energy changes with x. Differentiate its actual length as well as its extension.",
        math:"\\ell=\\sqrt{x^2+h^2},\\quad U=\\tfrac12 k(\\ell-L)^2,\\quad F_x=-k(\\ell-L)x/\\ell"},
      {text:"The center is always an equilibrium. When h < L there are two additional positions with zero spring extension. At h = 0.40 m they are x = ±0.30 m. Each is a strict minimum of the energy.",
        math:"x_\\pm=\\pm\\sqrt{L^2-h^2}"},
      {text:"At the center the energy curvature switches sign. It is −30 N/m at 0.40 m and +20 N/m at 0.60 m. The center changes from unstable to stable as the two off-center positions merge with it.",
        math:"U''(0)=k(1-L/h)"},
      {text:"At h = L the curvature vanishes. Rationalize the length change. Any nonzero displacement raises the energy above zero, proving stability even though the linear restoring stiffness is zero.",
        math:"U(x)=\\frac{kx^4}{2(\\sqrt{x^2+L^2}+L)^2}"},
    ],
    verify:"At h = 0.40 m the center stores 0.60 J while the two side minima store zero. At h = 0.60 m the spring is stretched everywhere, so its horizontal component always points back toward the center for nonzero x.",
  },
  sections:[
    {title:'Keep a ledger for the chosen system',steps:[
      {text:'A raised mass and Earth store gravitational potential energy together. A compressed spring stores elastic energy. For a conservative interaction the work between two points is independent of path. Define the change in potential energy as the negative of that work.',math:String.raw`U_B-U_A=-\int_A^B\mathbf F_c\cdot d\mathbf r`},
      {text:'With y positive upward near Earth, the vertical force is −mg. For a linear spring, the force along its extension x from natural length is −kx. Integrate each force and choose a convenient zero.',math:String.raw`U_g=mgy,\qquad U_s=\tfrac12 kx^2`},
      {text:'Move the conservative work to the kinetic-energy side. Put any other work on the right. For instance, account for a rough stationary floor by negative friction work on the moving object, with any resulting heat outside this mechanical ledger.',math:String.raw`(K_B+U_B)-(K_A+U_A)=W_{\rm other}`},
      {text:'Include a gravitational potential difference or the work of gravity once. Using both counts the same transfer twice. Shifting a potential by a constant shifts both sides of any comparison of total energy with potential and leaves the motion unchanged.'},
    ]},
    {title:'What the slope says about force',steps:[
      {text:'In one dimension, differentiate the definition of potential. The force points toward decreasing potential. For a particle under that force alone, a horizontal tangent identifies an equilibrium position at which the particle could remain if placed at rest.',math:String.raw`F(x)=-\frac{dU}{dx},\qquad U'(x_e)=0`},
      {text:'Displace the particle a small distance δ from equilibrium. The tangent approximation to the force gives a restoring force for positive curvature and an amplifying force for negative curvature.',math:String.raw`F(x_e+\delta)\approx-U''(x_e)\delta`},
      {text:'A strict local minimum in a smooth well confines sufficiently small disturbances. A strict local maximum is unstable. Zero curvature leaves this test undecided. For example, a positive fourth power still has a minimum even though its second derivative vanishes there.'},
      {text:'In a conservative system a displaced particle may oscillate about a stable point indefinitely. To explain settling, identify how mechanical energy leaves the motion.'},
    ]},
    {title:'Can the particle get there?',steps:[
      {text:'For a time-independent potential with constant total mechanical energy E, the available kinetic energy is E − U. A region with U greater than E is inaccessible. Two allowed regions separated by such a barrier do not make one continuous path.',math:String.raw`|v|=\sqrt{\frac{2(E-U)}m}`},
      {text:'At a simple intersection where E = U and the slope is nonzero, the particle stops and accelerates back into the allowed region. A flat maximum needs a different check. The particle may approach it ever more slowly without crossing in finite time.'},
      {text:'For example, suppose the energy available for motion near a barrier is Cx² with C positive. Approach the top at x = 0 from the right. Speed is proportional to x, so each halving of the remaining distance takes the same time.',math:String.raw`\Delta t=\sqrt{\frac{m}{2C}}\int_{x/2}^{x}\frac{ds}{s}=\sqrt{\frac{m}{2C}}\ln 2`},
      {text:'Reaching zero would take infinitely many such intervals. The endpoint passes the energy check, but it never appears in a finite time record.'},
      {text:'Finally test any constraint used to define the path. Energy can give a positive speed at the top of a loop while the assumed circular motion would require the track to pull. The next step then belongs to a free-flight model.'},
    ]},
  ],
  worked:[
    {title:'Find the fastest point on a vertical spring',prompt:'A 2.00 kg mass hangs from an ideal spring of stiffness 400 N/m. It starts at rest at the natural length and drops vertically. Find the greatest extension and the speed at equilibrium for g = 9.80 m/s². Neglect losses.',steps:[
      {text:'Let x be extension measured downward. Gravity lowers the potential as x grows. Both initial kinetic energy and the chosen initial potential are zero.',math:String.raw`U=\tfrac12 kx^2-mgx,\qquad K=-U`},
      {text:'At maximum extension K vanishes again. Discard the starting root x = 0 and obtain 2mg/k = 0.0980 m.'},
      {text:'K reaches its maximum at the minimum of U, where kx = mg. At this 0.0490 m extension the mass passes through equilibrium with speed about 0.693 m/s.',math:String.raw`\tfrac12 mv_{\max}^2=\frac{(mg)^2}{2k}`},
    ],check:'The mass crosses the force-balance point halfway to the first turning point. Zero force there is consistent with maximum speed.'},
    {title:'Will a sliding latch clear a detent?',prompt:'A frictionless 0.50 kg latch moves along a guide from x = 0 toward x = L, with L = 60 mm. Over this interval its potential is 0.36 J times 3u² − 2u³, where u = x/L. Where does it turn for a launch at 0.96 m/s? Could 1.20 m/s carry it through the far end?',steps:[
      {text:'The potential rises throughout the interior because its derivative with respect to u is proportional to u(1 − u). At 0.96 m/s the starting kinetic energy is 0.2304 J. Divide by 0.36 J to get the target level.'},
      {text:'The normalized potential is 0.50 at u = 0.50 and 0.648 at u = 0.60. Repeatedly halve this bracket, keeping the side that contains 0.64. The turn is about 35.67 mm from the start.',math:String.raw`3u^2-2u^3=0.64\quad\Rightarrow\quad u\approx0.59446`},
      {text:'At 1.20 m/s the starting energy equals the height of the flat barrier. Factoring the available kinetic energy gives v = 1.20(1 − u)√(1 + 2u) m/s. For 0 ≤ u < 1 the square root is at most √3. Since dt = L du/v, the travel time is bounded below by a positive constant times the integral of 1/(1 − u). Its primitive −ln(1 − u) grows without limit as u approaches one from below.',math:String.raw`1-3u^2+2u^3=(1-u)^2(1+2u)`},
      {text:'That integral diverges logarithmically. This ideal model requires a launch speed strictly above 1.20 m/s to cross the far end in finite time.'},
    ],check:'The lower-energy trajectory encounters a nonzero opposing force at the turn. At the limiting energy both force and speed approach zero together.'},
    {title:'Does the bumper push the load back?',prompt:'A 1.50 kg block moving at 2.00 m/s meets an uncompressed horizontal spring of stiffness 300 N/m on a level surface. The kinetic and static friction coefficients are 0.20 and 0.30. Find maximum compression and decide whether the block remains there. Use g = 9.80 m/s².',steps:[
      {text:'During compression the friction force has magnitude 2.94 N. It removes energy in proportion to the distance slid. Write x as the compression in meters.',math:String.raw`3.00=150x^2+2.94x`},
      {text:'The positive root gives 0.13196 m. At this instant the velocity is zero, so switch from kinetic friction to a test of static balance.'},
      {text:'The compressed spring pushes back with about 39.59 N. Static friction can provide only 4.41 N. The block begins its return, and friction now points toward the spring.'},
    ],check:'Without friction the compression would reach about 0.1414 m. The predicted smaller value agrees with the energy loss.'},
    {title:'Where does the bead leave the outside of a dome?',prompt:'A bead starts at the top of a fixed smooth spherical dome of radius 2.00 m with horizontal speed 2.00 m/s. It slides on the outside with no attachment. Use g = 10.0 m/s² and neglect drag. A sensor on the surface sits 60° down from the upward vertical in the plane of motion. Will the bead still be touching the dome there?',steps:[
      {text:'Let θ increase down the dome from the top. While the bead stays on the surface, its vertical drop is R(1 − cos θ). The dome is fixed. Its reaction changes as the bead moves, yet remains perpendicular to the displacement and does no work.',math:String.raw`v^2=v_0^2+2gR(1-\cos\theta)`},
      {text:'Choose inward as positive for the radial balance. Gravity has an inward component. The dome pushes outward, so increasing the required curvature force reduces the reaction available.',math:String.raw`mg\cos\theta-N=\frac{mv^2}R,\qquad\frac Nm=3g\cos\theta-2g-\frac{v_0^2}R`},
      {text:'Initially N/m = 8.00 m/s². It decreases as the angle grows. Find its first zero and the speed there.',math:String.raw`\cos\theta_*=\frac{2+v_0^2/(gR)}3=\frac{11}{15},\qquad v_*=\sqrt{gR\cos\theta_*}`},
      {text:'The bead leaves at 42.83° with speed 3.830 m/s. Following the dome farther would require a pull. Could it land on the sensor later? Measure time τ from release, x to the right and y up from the dome center. Squaring and adding the free-flight coordinates cancels the quadratic term because v² at release equals gR cos θ at release. The remaining terms beyond R² are positive for every τ > 0. The bead stays outside the dome.',math:String.raw`\begin{aligned}x&=R\sin\theta_*+v_*\tau\cos\theta_*\\y&=R\cos\theta_*-v_*\tau\sin\theta_*-\tfrac12g\tau^2\\ x^2+y^2-R^2&=gv_*\sin\theta_*\,\tau^3+\tfrac14g^2\tau^4>0\quad(\tau>0)\end{aligned}`},
    ],check:'Forcing the circular model to 60° gives N/m = −7.00 m/s². After release the bead follows a projectile path. On a track enclosing a bead from the outside, the direction of the available reaction would reverse.'},
  ],
  practice:[
    {kind:'number',label:'Signed force along x',unit:'N',value:6.25,abs:0.02,
      prompt:'A carriage has the potential below. Find the force due to this potential at x = 1.50 m. The variable u is x divided by 1 m.',
      math:String.raw`U=(7+2u-5u^2+u^3)\,\mathrm J`,
      hint:'Differentiate with respect to distance. Which way does a force point on a descending potential?',
      slips:[{value:-6.25,feedback:'This is the potential slope in J/m. The conservative force points downhill.'}],
      solution:[
        {text:'Differentiate the cubic and include the factor du/dx = 1/m. The resulting slope at u = 1.50 is −6.25 J/m.',math:String.raw`U'(x)=(2-10u+3u^2)\,\mathrm{J/m}`},
        {text:'Negating the slope gives +6.25 N along x. The 7 J offset disappears.'},
      ],check:'Moving slightly right lowers the potential here, so the force must do positive work on a small rightward displacement.'},
    {kind:'choice',prompt:'A particle moves without damping in a potential U = Cx⁴ with C positive. Which statement about x = 0 is justified?',
      options:[
        {text:'It is unstable because the linear stiffness is zero.',feedback:'Zero curvature only leaves the linear test undecided. Check the force on either side.'},
        {text:'It is neutral because a small displacement creates no force.',feedback:'A derivative zero at one point need not be zero at nearby points.'},
        {text:'It is stable because the cubic force is restoring.',feedback:'Both sides rise away from the minimum. The derivative gives a force back toward the origin.'},
        {text:'It settles at rest from a nearby moving state.',feedback:'Without damping the particle keeps its energy. A restoring force need not remove kinetic energy over a cycle.'},
      ],correct:2,hint:'Inspect the signs of −dU/dx for small positive and negative x.',
      solution:[
        {text:'The cubic force changes sign to oppose displacement. Small positive energies confine motion to a small interval.',math:String.raw`F=-4Cx^3,\qquad |x|\leq(E/C)^{1/4}`},
        {text:'The origin is a strict potential minimum. Its zero curvature prevents a nonzero linear spring constant from describing the local force.'},
      ],check:'Doubling a small displacement multiplies the restoring force magnitude by eight in this model.'},
    {kind:'number',label:'Maximum spring compression',unit:'m',value:0.20,abs:0.001,
      prompt:'A 2.00 kg cart starts from rest, descends 0.25 m and compresses an initially relaxed 200 N/m spring on a level section. Dissipation over the entire trip to maximum compression is 0.90 J. Ignore wheel inertia and use g = 9.80 m/s². How far does the spring compress?',
      hint:'At both endpoints the speed is zero. Subtract the stated energy loss before solving the spring equation.',
      slips:[{value:Math.sqrt(9.8/200),feedback:'That result sends the entire gravitational energy into the spring. Account for the measured loss.'}],
      solution:[
        {text:'The cart loses 4.90 J of gravitational potential. Dissipation leaves 4.00 J for the spring.'},
        {text:'Take the positive root for compression magnitude.',math:String.raw`x=\sqrt{\frac{2(4.00\,\mathrm J)}{200\,\mathrm{N/m}}}=0.200\,\mathrm m`},
      ],check:'A 40 N final spring force and zero starting force give a mean of 20 N over 0.20 m, storing 4.0 J.'},
    {kind:'number',label:'Minimum speed at the bottom',unit:'m/s',value:7,abs:0.01,
      prompt:'A point mass enters a smooth vertical loop of radius 1.00 m on the inside. Its track can push inward only. What minimum bottom speed just maintains contact over the loop for g = 9.80 m/s²? Count zero reaction at the top as the limiting case.',
      hint:'Start at the top with the limiting contact force. Then account for the full rise from bottom to top.',
      slips:[{value:Math.sqrt(39.2),feedback:'This allows arrival at the top with zero speed. How could the mass then follow the circular track?'},{value:Math.sqrt(9.8),feedback:'That is the limiting speed at the top. The bottom speed must also cover the increase in potential.'}],
      solution:[
        {text:'Inward weight at the top must supply all the required inward force when N = 0. Thus the top speed squared is gR.'},
        {text:'The 2R height gain adds 4gR to the needed bottom speed squared. Lower points have more speed and a smaller inward gravity component, so the top governs.',math:String.raw`v_b=\sqrt{gR+4gR}=\sqrt{5gR}=7.00\,\mathrm{m/s}`},
      ],check:'An equivalent lossless release from rest would need a height 2.5R above the bottom.'},
  ],
  assignment:{
    title:'Find the feasible release height',
    brief:'A 0.250 kg bead starts from rest at height h above the bottom of a vertical loop. A descending approach guides the bead to the bottom for all release heights under consideration. The approach removes between 0.120 and 0.160 J before entry. The loop itself is smooth, has radius 0.400 m and supports the bead only by pushing inward. Use g = 9.80 m/s². The bead must enter at the bottom and complete a full revolution without leaving the surface. The contact force anywhere on the loop must lie between 0 and 15.0 N inclusive. Treat this as a point model and ignore air resistance.',
    deliverables:[
      'Measure angle from the downward radius. Derive speed squared and the normal reaction as functions of angle, h and approach loss. Locate both reaction extremes.',
      'Find every h that satisfies both constraints for every allowed loss. Choose a setting in whole centimeters and give its worst reaction at each extreme.',
      'Recheck the choice if actual release height can differ by ±5 mm. Can any nominal height meet both limits under that extra uncertainty? Suggest one physical change and explain which bound it affects.',
    ],
    review:[
      {text:'Call the positive loss D. At angle θ the height above the bottom is R(1 − cos θ). The inward component of gravity is −mg cos θ.',math:String.raw`\begin{aligned}v^2&=2g[h-R(1-\cos\theta)]-2D/m\\ N&=mv^2/R+mg\cos\theta\end{aligned}`},
      {text:'The coefficient of cos θ in N is 3mg. The top has the smallest reaction and the bottom the largest. More loss reduces both. Use 0.160 J at the top and 0.120 J at the bottom.'},
      {text:'At the top, N = 2(mgh − D)/R − 5mg must be nonnegative. At the bottom, N = 2(mgh − D)/R + mg must be at most 15.0 N. Using the respective losses gives the interval below. At 1.07 m the worst top reaction is 0.0575 N and the largest bottom reaction is 14.9575 N.',math:String.raw`1.06531\,\mathrm m\ \lesssim h\lesssim\ 1.07347\,\mathrm m`},
      {text:'For a 1.07 m setting, check 1.065 m with maximum loss and 1.075 m with minimum loss. The first would require a negative top reaction, −0.00375 N. The second gives 15.01875 N at the bottom. A ±5 mm setting spans 10 mm, wider than the entire feasible interval of about 8.16 mm. No nominal setting guarantees both limits. Reducing the spread of approach loss would help. For example, reducing only its upper bound lowers the minimum h without raising the required bottom force at fixed h.'},
    ],
  },
  readings:[
    {title:'OpenStax University Physics I, 8.2 Conservative and Non-Conservative Forces',url:'https://openstax.org/books/university-physics-volume-1/pages/8-2-conservative-and-non-conservative-forces',lookFor:'Translate work along a coordinate into a difference in potential, then differentiate to recover force.'},
    {title:'OpenStax University Physics I, 8.3 Conservation of Energy',url:'https://openstax.org/books/university-physics-volume-1/pages/8-3-conservation-of-energy',lookFor:'Check which work terms remain outside the mechanical energy sum.'},
    {title:'OpenStax University Physics I, 8.4 Potential Energy Diagrams and Stability',url:'https://openstax.org/books/university-physics-volume-1/pages/8-4-potential-energy-diagrams-and-stability',lookFor:'Compare the roles of a potential minimum and a crossing with the total energy level.'},
  ],
} satisfies Week
