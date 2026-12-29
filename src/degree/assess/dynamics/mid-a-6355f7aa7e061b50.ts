import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Dynamics · Midterm A', minutes:100,
  description:'Use inertial coordinates unless a moving frame is specified. Treat all mechanisms as rigid and all ideal guides and pins as frictionless. Check that a constraint can actually supply the force or motion you infer.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A carriage follows the upper half of the elliptical guide below. At x = 3 m and y = 1.6 m, the horizontal actuator gives ẋ = 2 m/s and ẍ = 0. Find the instantaneous vertical acceleration. Positive y is upward.',
      math:String.raw`\frac{x^2}{25}+\frac{y^2}{4}=1\qquad(x,y\ \mathrm{in\ m})`,
      label:'Vertical acceleration', unit:'m/s²', value:-0.625, abs:0.001,
      slips:[
        {value:0,feedback:'A constant horizontal speed can coexist with vertical acceleration on a curved guide. Differentiate the geometric relation twice.'},
        {value:-0.4,feedback:'The derivative of y times its velocity contains a squared-velocity term. Evaluate the vertical velocity before the acceleration.'},
      ],
      hint:'After one derivative both coordinates and their rates appear. Use the product rule on each term in the second derivative.',
      solution:[
        {text:'The tangent constraint fixes the missing vertical speed.',math:String.raw`x\dot x/25+y\dot y/4=0\quad\Rightarrow\quad\dot y=-0.60\ \mathrm{m/s}`},
        {text:'Apply the product rule to each term. Constant horizontal speed eliminates the horizontal acceleration term, but the squared horizontal speed remains. It contributes to the downward curvature acceleration.',math:String.raw`\frac{\dot x^2+x\ddot x}{25}+\frac{\dot y^2+y\ddot y}{4}=0`},
        {text:'Differentiate again and insert both velocity components.',math:String.raw`\ddot y=-\frac{4}{1.6}\left(\frac{2^2}{25}+\frac{0.60^2}{4}\right)=-0.625\ \mathrm{m/s^2}`},
      ],
      check:'The trajectory is concave downward on this branch. With zero horizontal acceleration the vertical acceleration must point downward.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A small cart travels over the outside of a smooth convex track with no hold-down wheels. At the horizontal crest an assumed path solution gives a required inward acceleration of 12 m/s². Gravity is 9.81 m/s². There are no other forces except a possible track normal force. Which interpretation is consistent?',
      correct:0,
      options:[
        {text:'Contact is lost and acceleration is 9.81 m/s² downward.',feedback:'The one-sided support can only reduce the downward acceleration supplied by gravity at the crest.'},
        {text:'A downward normal force adds the missing 2.19 m/s².',feedback:'A downward track force at the crest would require a hold-down mechanism or another constraint.'},
        {text:'An upward normal corresponding to 2.19 m/s² maintains the prescribed curvature.',feedback:'An upward normal subtracts from downward gravity. It cannot increase the inward acceleration.'},
        {text:'Both normal force and acceleration vanish at loss of contact.',feedback:'Losing the normal force leaves gravity acting. The velocity need not be constant.'},
      ],
      hint:'Draw the inward normal pointing downward. The track pushes in the opposite direction at the crest.',
      solution:[
        {text:'Testing the candidate motion gives the required contact force.',math:String.raw`mg-N=m(12),\qquad N/m=9.81-12=-2.19\ \mathrm{m/s^2}`},
        {text:'A one-sided normal cannot have that sign. The free trajectory follows gravity until another contact occurs.'},
      ],
      check:'The data do not locate the first separation point. They suffice to rule out the specified contact motion at the crest.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A small particle glides without friction on a horizontal plane under a central spring force directed toward a fixed origin. The ideal spring has zero natural length and potential kr²/2. At a radial turning point r = 1.20 m the speed is purely transverse, 1.50 m/s. With mass 2.0 kg and k = 18 N/m, find the radius at the other turning point.',
      label:'Other turning radius', unit:'m', value:0.5, abs:0.001,
      slips:[
        {value:1.2,feedback:'This is the given root of the turning equation. Recover its other positive solution.'},
        {value:Math.sqrt(1.2**2+.25),feedback:'That estimate puts all energy into the spring. At a turning point transverse speed remains nonzero.'},
      ],
      hint:'At each turning point radial speed vanishes, but angular momentum about the origin is conserved. Express the remaining kinetic energy through radius.',
      solution:[
        {text:'The spring acts through the origin, so angular momentum about that point is constant. Its potential is time independent. At either radial turning point the transverse motion alone carries kinetic energy.',math:String.raw`\dot r=0,\qquad v_\theta=H/(mr),\qquad K=\frac{H^2}{2mr^2}`},
        {text:'Compute angular momentum and total energy at the specified radius.',math:String.raw`H=2(1.20)(1.50)=3.60\ \mathrm{kg\,m^2/s},\quad E=\tfrac12(2)(1.50)^2+9(1.20)^2=15.21\ \mathrm J`},
        {text:'At either turning point E = H²/(2mr²) + kr²/2. Multiply by r² and factor.',math:String.raw`9r^4-15.21r^2+3.24=0\quad\Rightarrow\quad(r^2-1.44)(r^2-0.25)=0`},
        {text:'The other positive radius is 0.500 m. At this point the transverse speed is 3.60 m/s.'},
      ],
      check:'The second turning point has kinetic energy 12.96 J and spring energy 2.25 J, interchanging the initial values.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A 40 kg trolley moves along a horizontal straight guide at 2.0 m/s. Its drive supplies a time-averaged mechanical power of 300 W over the next 2.0 s against a constant resistance of 25 N. A distance sensor reports that the trolley moved 7.0 m over those two seconds. Use the energy ledger to infer the terminal speed and treat the measured distance as given.',
      label:'Final speed', unit:'m/s', value:Math.sqrt(25.25), abs:0.009,
      slips:[
        {value:Math.sqrt(34),feedback:'This gives the speed if all drive work raised kinetic energy. The resistance also consumes work.'},
        {value:Math.sqrt(21.25),feedback:'The net work is the change in kinetic energy. Retain the initial kinetic energy.'},
      ],
      hint:'Integrate drive power over time and resisting force over distance. Include the initial kinetic energy.',
      solution:[
        {text:'The drive delivers 600 J while the resistance dissipates 25 × 7 = 175 J. Initial energy is 80 J.',math:String.raw`K_f=\tfrac12(40)(2^2)+300(2)-25(7)=505\ \mathrm J`},
        {text:'Recover the positive speed from the final energy.',math:String.raw`v_f=\sqrt{2K_f/m}=\sqrt{25.25}=5.025\ \mathrm{m/s}`},
      ],
      check:'The implied mean speed is 3.5 m/s, between the two endpoint speeds. Energy consistency alone does not validate a complete sensor history.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'Two isolated smooth disks meet obliquely in the horizontal plane. Neglect spin and any impulse from the supporting surface in that plane. Normal restitution is zero and their incoming tangential velocities differ. What must be true immediately after impact?',
      correct:3,
      options:[
        {text:'Both disks move together with identical velocity vectors.',feedback:'Only the normal relative velocity goes to zero. The smooth contact supplies no tangential impulse.'},
        {text:'All kinetic energy in the laboratory frame is lost.',feedback:'Center-of-mass motion and tangential relative motion can retain kinetic energy.'},
        {text:'The normal velocities reverse independently and tangential velocities become equal.',feedback:'That would require both a rebound and an impulse along the tangent. Neither follows from the data.'},
        {text:'Normal velocities agree and tangential velocities still differ.',feedback:'Zero restitution sets relative normal speed to zero. Smooth contact preserves each particle’s tangential component.'},
      ],
      hint:'Resolve the impulse into the line of centers and the common tangent. Apply restitution to the former component only.',
      solution:[
        {text:'The restitution law acts on relative normal speed.',math:String.raw`v_{B,n}-v_{A,n}=e(u_{A,n}-u_{B,n})=0`},
        {text:'A smooth contact has zero tangential impulse on either disk. The original difference along the tangent therefore survives.',math:String.raw`v_{A,t}=u_{A,t},\quad v_{B,t}=u_{B,t}`},
      ],
      check:'The disks may slide past one another with different tangential speeds. Zero normal restitution alone does not attach them.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A planar rigid arm has point A moving with velocity (2, −1) m/s. Point B is displaced (0.40, 0.30) m from A. At this instant B is constrained by a fixed straight guide parallel to (1, 2). With counterclockwise positive, determine the angular velocity of the arm.',
      label:'Angular velocity', unit:'rad/s', value:5, abs:0.008,
      slips:[
        {value:-5,feedback:'A positive turn decreases the horizontal velocity of B relative to A and increases its vertical component. Check the cross product order.'},
        {value:2.5,feedback:'This value would give zero vertical velocity at B. The guide is inclined, so B may move vertically.'},
      ],
      hint:'Write B’s velocity as A’s velocity plus the rotational term. Its y component must equal twice its x component.',
      solution:[
        {text:'For a positive angular rate, the relative velocity is perpendicular to the offset.',math:String.raw`\mathbf v_B=(2-0.30\omega,\,-1+0.40\omega)\ \mathrm{m/s}`},
        {text:'The fixed guide dictates the ratio of these components.',math:String.raw`-1+0.40\omega=2(2-0.30\omega)\quad\Rightarrow\quad\omega=5.00\ \mathrm{rad/s}`},
      ],
      check:'The resulting velocity (0.50, 1.00) m/s follows the guide, and its difference from A’s velocity has zero dot product with the arm.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A sleeve slides along a straight rotating guide. At the instant shown by the data, the guide points right from its translating origin O. Positive angular rates are counterclockwise. In the inertial frame O accelerates upward at 1.2 m/s². Find the sleeve’s signed upward acceleration.',
      math:String.raw`r=0.60\ \mathrm m,\quad \dot r=-0.40\ \mathrm{m/s},\quad \ddot r=0.50\ \mathrm{m/s^2},\quad\omega=3\ \mathrm{rad/s},\quad \alpha=5\ \mathrm{rad/s^2}`,
      label:'Upward acceleration', unit:'m/s²', value:1.8, abs:0.003,
      slips:[
        {value:4.2,feedback:'This includes origin and angular acceleration but omits the transverse term from relative sliding.'},
        {value:0.6,feedback:'That is the transverse acceleration relative to a nonrotating frame translating with O. Include the upward motion of O.'},
      ],
      hint:'At this instant the transverse direction is vertical. Project each moving-frame acceleration term onto it, retaining the inward slide’s sign.',
      solution:[
        {text:'The tangential acceleration due to angular acceleration is upward. The Coriolis term points down because the sleeve slides inward.',math:String.raw`(a_S-a_O)_\theta=r\alpha+2\omega\dot r=0.60(5)+2(3)(-0.40)=0.60\ \mathrm{m/s^2}`},
        {text:'The guide’s radial terms are horizontal. Add the origin’s vertical acceleration.',math:String.raw`a_y=1.20+0.60=1.80\ \mathrm{m/s^2}`},
      ],
      check:'With no sliding, the vertical acceleration would be 4.2 m/s². The inward motion reduces it by 2.4 m/s².',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'Two sliders are connected by one flexible inextensible cable of available free length L. The required taut path length is x + 2y, with x and y measured away from fixed pulleys. At one instant x + 2y = L and both sliders are at rest. The proposed accelerations satisfy ẍ + 2ÿ < 0. No device takes up slack. What follows locally if both prescribed motions are enforced smoothly?',
      correct:1,
      options:[
        {text:'The cable stretches because the commanded length grows.',feedback:'At zero initial rates a negative second derivative makes the required path shorter over a small positive time.'},
        {text:'The cable slackens because the path shortens.',feedback:'The required path becomes shorter than the available length. A cable can bend and go slack.'},
        {text:'A compressive cable reaction maintains the taut constraint.',feedback:'A flexible cable cannot provide a compressive reaction. The excess length is accommodated by slack.'},
        {text:'Taut motion remains possible because the first derivative is zero initially.',feedback:'A single instant of velocity compatibility cannot override incompatible accelerations.'},
      ],
      hint:'Expand the required path length about the instant of rest through the first nonzero time-dependent term.',
      solution:[
        {text:'The linear term vanishes. The sign of the quadratic term therefore decides which side of L the path enters.',math:String.raw`x(t)+2y(t)=L+\tfrac12(\ddot x+2\ddot y)t^2+o(t^2)`},
        {text:'The required taut path shortens. Excess cable length implies loss of tension and release of the equality constraint.'},
      ],
      check:'If the second derivative were positive instead, the proposed paths would require stretching and could not both be enforced with this cable.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A bead of mass 0.50 kg follows a prescribed spiral about a fixed origin on a horizontal plane. Its radius obeys r = 0.20 + 0.10θ in meters with θ in radians. At θ = 2 rad the angular speed is 4 rad/s and angular acceleration is −3 rad/s². Find the net horizontal force component in the outward radial direction, with sign.',
      label:'Radial component', unit:'N', value:-3.35, abs:0.004,
      slips:[
        {value:-3.2,feedback:'The radius changes with angle. Its second derivative contributes even when evaluating a radial component.'},
        {value:3.05,feedback:'The centripetal acceleration is inward. In the outward basis its sign is negative.'},
      ],
      hint:'Use the chain rule to find both radius derivatives and distinguish the rate of change of radius from radial acceleration.',
      solution:[
        {text:'Since r is affine in θ, the radial coordinate has the same scaled angular acceleration.',math:String.raw`r=0.400\ \mathrm m,\qquad\ddot r=0.10\ddot\theta=-0.300\ \mathrm{m/s^2}`},
        {text:'The basis also turns, contributing an inward term. Multiply the complete radial acceleration by the mass.',math:String.raw`F_r=m(\ddot r-r\dot\theta^2)=0.50[-0.30-0.40(16)]=-3.35\ \mathrm N`},
      ],
      check:'The coordinate r is increasing at 0.40 m/s, even though both terms of radial acceleration are inward.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A particle coasts on a level line under a resistance of magnitude cv² opposite its velocity. Mass m and coefficient c are positive constants. It starts at speed v₀ > 0. Which statement describes speed as a function of distance traveled under this model alone?',
      correct:2,
      options:[
        {text:'Speed falls linearly to zero at distance m/c.',feedback:'Linear decay with distance follows from a resistance proportional to speed. Quadratic resistance gives a different distance law.'},
        {text:'The square of speed decreases linearly with distance until the particle stops.',feedback:'That energy change per meter would require a constant resisting force.'},
        {text:'Speed falls exponentially with distance and stays positive at every finite distance.',feedback:'Writing acceleration as v dv/dx reduces the quadratic resistance equation to a first-order linear equation in speed.'},
        {text:'Speed is inversely proportional to one plus a constant times distance.',feedback:'The reciprocal-linear decay occurs in time. The switch to distance adds a factor of v to the acceleration expression.'},
      ],
      hint:'Express acceleration as speed times the spatial derivative of speed. Use the initial condition after separating variables.',
      solution:[
        {text:'While v is positive, cancel one factor of v from the two sides of the equation.',math:String.raw`mv\frac{dv}{dx}=-cv^2\quad\Rightarrow\quad\frac{dv}{v}=-\frac{c}{m}\,dx`},
        {text:'Integration from the starting point gives a positive exponential.',math:String.raw`v(x)=v_0e^{-cx/m}`},
      ],
      check:'Every additional distance m/c multiplies speed by e⁻¹. A finite stopping distance would require a different force law near zero.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A freely rolling cart of initial mass 24 kg carries a supply of pellets. It travels right at 3 m/s, then releases pellets continuously with horizontal velocity 2 m/s to the left relative to the cart at each release. The final cart mass including its remaining contents is 18 kg. Ignore all external horizontal forces. Find the final rightward speed.',
      label:'Final speed', unit:'m/s', value:3+2*Math.log(24/18), abs:0.005,
      slips:[
        {value:4,feedback:'Conserving momentum of the cart alone would require the released mass to have zero horizontal velocity in the ground frame.'},
        {value:3.5,feedback:'Using the original mass for the entire acceleration neglects the decreasing inertia of the cart.'},
      ],
      hint:'Apply the momentum balance to the changing mass. The specified relative ejection velocity is constant even though the ground-frame release velocity changes.',
      solution:[
        {text:'Take the cart and a small departing mass as a closed system over one short interval. The departing mass leaves at ground speed v − 2. Cancel the common translation and discard the product of small increments.',math:String.raw`mv=(m-\Delta m)(v+\Delta v)+\Delta m(v-2),\quad\Delta m>0\text{ released}`},
        {text:'For a positive release rate q, the ejected speed relative to the cart is −2 m/s. Its momentum transfer accelerates the cart forward.',math:String.raw`m\dot v=2q,\qquad \dot m=-q\quad\Rightarrow\quad dv=-2\,dm/m`},
        {text:'Integrate over the actual mass range.',math:String.raw`v_f=3+2\ln(24/18)=3.575\ \mathrm{m/s}`},
      ],
      check:'Released pellets still travel right in the ground frame. They carry part of the original momentum away, leaving the cart slower than 4 m/s.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Points A and B belong to one rigid planar plate. Their separation vector is rB − rA = (0.30, −0.40) m and the measured acceleration difference aB − aA is (−3.2, 7.6) m/s². Determine the magnitude of the plate’s angular velocity at this instant.',
      label:'Angular speed', unit:'rad/s', value:4, abs:0.005,
      slips:[
        {value:16,feedback:'The projection along the separation determines squared angular speed. Take a square root for speed.'},
        {value:Math.sqrt(Math.hypot(3.2,7.6)/.5),feedback:'Only the component of relative acceleration along the separation is centripetal. The perpendicular part can be nonzero.'},
      ],
      hint:'Dot the rigid-body acceleration difference with the separation vector. The angular-acceleration term disappears from that projection.',
      solution:[
        {text:'Relative acceleration contains a tangential term and a radial term. The tangential term is perpendicular to the separation.',math:String.raw`\Delta\mathbf a=\alpha\hat k\times\mathbf r-\omega^2\mathbf r,\qquad\Delta\mathbf a\cdot\mathbf r=-\omega^2|\mathbf r|^2`},
        {text:'The measured dot product is −4.00 m²/s² and the squared separation is 0.25 m².',math:String.raw`|\omega|=\sqrt{-[-3.2(0.30)+7.6(-0.40)]/0.25}=4.00\ \mathrm{rad/s}`},
      ],
      check:'The remaining acceleration difference after subtracting the radial term is (1.6, 1.2) m/s², perpendicular to the separation. The spin direction itself is undetermined.',
    }},
  ],
} satisfies Assessment
