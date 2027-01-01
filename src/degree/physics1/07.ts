import {pulse} from '../entry/bridges/physics1'
import figures,{model} from '../figures/physics1/07'
import type {Week} from '../types'

export default {
  figures,model,
  preparation:[pulse],
  id:'07', title:'Systems, impulse and collisions',
  question:'Two carts leave a collision with less kinetic energy. What can their force records tell you about the missing energy?',
  goals:[
    'Choose a system and use its external impulse to predict center-of-mass motion.',
    'Integrate a short force record and separate contact impulse from net impulse.',
    'Solve one- and two-dimensional collisions and check the physical meaning of the result.',
    'Account for momentum carried across a changing system boundary.',
  ],
  needs:['Vector addition and signed areas under a time history','Kinetic energy and work','Integration of powers and the natural logarithm','A 2 kg cart moving right at 3 m/s loses 0.5 kg vertically with no horizontal impulse. Where did the missing momentum go? The released mass still carries 1.5 kg·m/s to the right.'],
  workshop:'03-04',
  sections:[
    {title:'An impact is a force history',steps:[
      {text:'Momentum combines mass and velocity in a vector. During impact the force may change too quickly for a useful constant-acceleration model. For a particle of constant mass, integrate the net force over the contact interval.',math:String.raw`\mathbf p=m\mathbf v,\qquad \Delta\mathbf p=\int_{t_1}^{t_2}\sum\mathbf F\,dt=\mathbf J_{\rm net}`},
      {text:'Impulse has units of N·s, equivalent to kg·m/s. Its component along an axis is signed area on that force record. Divide impulse by contact duration for average force. The peak needs the pulse shape.'},
      {text:'A contact sensor usually records just one interaction. During a bounce, gravity also delivers impulse. Estimate its magnitude from weight times duration before neglecting it. Compare the omission with the precision needed for the decision.'},
    ]},
    {title:'Follow a system of particles',steps:[
      {text:'For a fixed collection of particles of constant mass, multiply each position by the corresponding mass, add, then divide by total mass M. The resulting center can lie in empty space. Differentiate to obtain the momentum of the collection.',math:String.raw`\mathbf R=\frac{\sum_i m_i\mathbf r_i}{M},\qquad M\dot{\mathbf R}=\sum_i\mathbf p_i=\mathbf P`},
      {text:'Internal interaction pairs give opposite impulses over the same time and cancel from the total. The change of total momentum is the external impulse. If that impulse vanishes along just one axis, the corresponding component is conserved.',math:String.raw`M\Delta\mathbf V_{\rm cm}=\Delta\mathbf P=\mathbf J_{\rm ext}`},
      {text:'For a continuous body replace each small mass by dm. On a slender strip with mass per length λ, use dm = λ(x) dx. Divide by the actual integrated mass, especially if the density varies.',math:String.raw`x_{\rm cm}=\frac{\int x\lambda(x)\,dx}{\int\lambda(x)\,dx}`},
      {text:'The center can keep moving uniformly while the parts spring apart or stick together. Internal forces cancel in total momentum. Their work need not cancel, because the parts can move through different displacements.'},
    ]},
    {title:'Which collision model closes the equations?',steps:[
      {text:'In a straight collision with negligible external impulse there is one momentum equation. Two unknown signed final velocities need one more condition. A latch can impose a common final velocity. An elastic impact preserves total kinetic energy as well as momentum.'},
      {text:'Choose positive along the line from body 1 toward body 2 at contact. With signed initial velocities u₁ > u₂ the gap is closing. The coefficient of restitution e compares relative separation and approach speeds. Write v for final velocities. The relation describes that line of impact.',math:String.raw`v_2-v_1=e(u_1-u_2)`},
      {text:'For an ordinary passive central impact, e lies from zero to one. The elastic case has e = 1. In a perfectly inelastic straight impact the bodies move together. The latter case has the greatest kinetic energy loss compatible with their shared total momentum.'},
      {text:'To see why, split the kinetic energy into center motion and relative motion. Expand the right side using the mass-weighted velocity and collect the two original kinetic energies.',math:String.raw`K=\tfrac12 M V_{\rm cm}^2+\tfrac12\frac{m_1m_2}{M}(v_1-v_2)^2`},
      {text:'In the plane, write two momentum equations. An elastic condition adds one scalar equation. Two unknown outgoing velocity vectors usually remain undetermined. For two smooth pucks the contact impulse acts along their common normal. If that normal is known and the pucks are closing, retain each tangential component and solve a one-dimensional elastic collision along the normal.'},
    ]},
    {title:'Resolve a glancing impact',steps:[
      {text:'Two smooth 1 kg pucks meet on a level air table. The first travels at (10, 0) m/s. The second is at rest. At contact the unit normal from the first center to the second is n = (3/5, 4/5). Assume negligible external impulse, restitution e = 1/3 and a short collision with fixed normal.'},
      {text:'The initial approach speed is 10(3/5) = 6 m/s. The separation speed along the same normal must be 2 m/s. Let J be the impulse magnitude. The two velocity changes point in opposite directions.',math:String.raw`\mathbf v_1=\mathbf u_1-\frac J{m_1}\mathbf n,\qquad\mathbf v_2=\mathbf u_2+\frac J{m_2}\mathbf n`},
      {text:'The normal component of relative velocity must change from −6 to +2 m/s. Each puck contributes to that change. Solve for J before projecting back onto the table axes.',math:String.raw`J\left(\frac1{m_1}+\frac1{m_2}\right)=8\,\mathrm{m/s},\qquad J=4\,\mathrm{N\,s}`},
      {text:'The outgoing velocities are (7.6, −3.2) and (2.4, 3.2) m/s. Transverse momenta cancel, and the total kinetic energy drops from 50 to 42 J. As a separate check, dot each velocity change with the tangent (−4/5, 3/5). Both projections vanish.'},
    ]},
    {title:'When mass leaves the carrier',steps:[
      {text:'A cart on a smooth track ejects grains horizontally to the rear at a fixed speed c relative to the cart. Following only the cart and remaining cargo changes which material belongs to the system. Instead follow the whole initial group for one short interval, including the grains that leave.'},
      {text:'Let m be the initial loaded mass and dm its small negative change. The ejected mass is −dm and its ground velocity is approximately v − c. With negligible external horizontal impulse, expand the balance and discard products of two differentials.',math:String.raw`mv=(m+dm)(v+dv)+(-dm)(v-c)`},
      {text:'The terms in v dm cancel. Integrating the remaining relation gives the change in cart speed. This model assumes continuous ejection and a constant relative speed.',math:String.raw`m\,dv=-c\,dm,\qquad v_f-v_i=c\ln\frac{m_i}{m_f}`},
      {text:'A load leaking vertically from a steadily moving cart has zero relative horizontal ejection speed. It carries away forward momentum without giving the remaining cart a horizontal kick.'},
    ]},
  ],
  worked:[
    {title:'Read a bumper pulse',prompt:'A 0.400 kg cart approaches a bumper at −6.00 m/s. The bumper pushes right in a triangular pulse lasting 12.0 ms with a peak of 600 N. A separate constant 10.0 N force points left throughout. Find the outgoing velocity and average net force.',steps:[
      {text:'Choose right as positive. The contact impulse equals half the triangle base times its height. Include the constant force for the entire 0.0120 s interval.',math:String.raw`J_{\rm net}=\left[\tfrac12(600)-10\right](0.0120)\,\mathrm{N\,s}=3.48\,\mathrm{N\,s}`},
      {text:'Initial momentum is −2.40 kg·m/s. Adding 3.48 N·s leaves +1.08 kg·m/s, giving an outgoing velocity of +2.70 m/s. Average net force is +290 N.'},
    ],check:'The cart reverses because the rightward impulse exceeds the magnitude of the incoming momentum. The 300 N average contact force alone would overpredict the rebound.'},
    {title:'Locate the balance point of a tapered strip',prompt:'A 0.90 m strip has mass per length λ₀(1 + x/L) from its light end x = 0 to x = L. Find the center of mass without measuring λ₀.',steps:[
      {text:'A short interval contributes λ(x) dx to mass. Integration gives the total mass and its first moment about the light end.',math:String.raw`\begin{aligned}M&=\lambda_0(L+L/2)\\\int_0^L x\,dm&=\lambda_0(L^2/2+L^2/3)\end{aligned}`},
      {text:'Divide the first moment by mass. The common scale cancels, leaving 5L/9 = 0.500 m from the light end.'},
    ],check:'The uniform part centers at L/2 and the increasing triangular part at 2L/3. Their combined center must lie between them and closer to L/2.'},
    {title:'Test a glancing impact for energy loss',prompt:'On a smooth air table, a 2 kg puck A moving at (3, 0) m/s hits a stationary 1 kg puck B. After contact A moves at (2, 1) m/s. Find B’s velocity and test whether the translational kinetic energy is conserved. Ignore spin and external horizontal impulse.',steps:[
      {text:'Initial momentum is (6, 0) kg·m/s. Subtract the final momentum of A component by component.',math:String.raw`\mathbf p_{B,f}=(6,0)-(4,2)=(2,-2)\,\mathrm{kg\,m/s}`},
      {text:'B moves at (2, −2) m/s, 45° below positive x. Its kinetic energy is 4 J. A carries 5 J, giving 9 J in total, equal to the initial energy.'},
      {text:'The data are consistent with an elastic impact. Momentum balance alone would also permit many outcomes that lose kinetic energy.'},
    ],check:'A gains +2 kg·m/s in the y direction. The other puck must carry precisely the opposite transverse momentum.'},
    {title:'Separate the effects of unloading and cable drag',prompt:'A hopper rolls right at 3.00 m/s on a level track and releases grains continuously at 1.00 kg/s for 4.00 s. Initial loaded mass is 10.0 kg. A cable pulls left with 2.00 N throughout. Compare vertical discharge with discharge directed backward at 4.00 m/s relative to the hopper. Find both final velocities. Neglect other horizontal forces and any further contact with the grains.',steps:[
      {text:'Use the ground frame, positive right. Let q be positive mass flow out and F the signed external pull. Measure backward horizontal ejection speed c relative to the hopper. For vertical discharge c = 0, so the grains leave with the hopper’s horizontal velocity. Follow the hopper and all grains initially aboard over a short dt. The exiting grains have horizontal ground velocity v − c to leading order.',math:String.raw`mv+F\,dt\simeq(m-q\,dt)(v+dv)+q\,dt(v-c)`},
      {text:'Expand the products. The outgoing grains carry the translation v, which cancels the same mass term from the vehicle. Divide by dt and take the limit. The remaining mass decreases with time.',math:String.raw`m\frac{dv}{dt}=F+qc,\qquad m=m_0-qt`},
      {text:'Integrating the reciprocal mass introduces the logarithm of the mass ratio. The multiplier F/q has units of speed.',math:String.raw`v_f-v_0=\left(\frac Fq+c\right)\ln\frac{m_0}{m_0-qT}`},
      {text:'The final mass is 6.00 kg. With c = 0 the velocity falls to 3 − 2 ln(10/6) = 1.97835 m/s. With c = 4.00 m/s the velocity rises to 3 + 2 ln(10/6) = 4.02165 m/s.'},
    ],check:'A backward discharge at exactly 2.00 m/s would cancel the cable pull throughout. The speed would stay constant even as momentum left the hopper with the grains.'},
  ],
  practice:[
    {kind:'number',label:'Upward contact impulse',unit:'N·s',value:1.299,abs:0.002,
      prompt:'A 0.250 kg ball arrives at the floor at 3.00 m/s downward and leaves at 2.00 m/s upward. Contact lasts 20.0 ms. What upward impulse did the floor supply? Use g = 9.80 m/s² and include gravity.',
      hint:'The momentum change gives the net impulse. Write the gravitational contribution with upward positive.',
      slips:[{value:1.25,feedback:'That is the net impulse. The floor must also overcome the downward gravitational impulse.'},{value:1.201,feedback:'Gravity acts downward and reduces the effect of the floor impulse. Which impulse must be larger?'}],
      solution:[
        {text:'Use a negative incoming velocity. The net impulse is 0.250 × [2 − (−3)] = 1.250 N·s.'},
        {text:'Weight contributes −0.049 N·s. Subtract this signed term from the net impulse.',math:String.raw`J_{\rm floor}=1.250-(-0.049)=1.299\,\mathrm{N\,s}`},
      ],check:'Over 20 ms the mean contact force is 64.95 N, exceeding the mean net force by the 2.45 N weight.'},
    {kind:'number',label:'Final velocity of the incoming cart',unit:'m/s',value:-2,abs:0.01,
      prompt:'A 1.0 kg cart traveling at +4.0 m/s makes an elastic head-on impact with a stationary 3.0 kg cart on a level frictionless track. Find the signed final velocity of the lighter cart.',
      hint:'In an elastic straight collision the separation speed equals the approach speed. Pair that condition with total momentum.',
      slips:[{value:1,feedback:'That would be the common speed after a sticking impact. Preserve the relative speed here.'},{value:2,feedback:'The two outgoing carts have equal speed magnitudes in this example. Check which one must reverse to preserve momentum.'}],
      solution:[
        {text:'For light and heavy final velocities v₁ and v₂ in m/s, use momentum and restitution.',math:String.raw`v_1+3v_2=4,\qquad v_2-v_1=4`},
        {text:'Substitution gives v₂ = +2.0 m/s and v₁ = −2.0 m/s. The lighter cart reverses.'},
      ],check:'The two final energies are 2 and 6 J. Their sum recovers the incoming 8 J.'},
    {kind:'choice',prompt:'Two smooth pucks move on a frictionless plane. You know both masses and both initial velocity vectors. The collision is elastic and there is no spin. Which extra observation would determine both outgoing velocity vectors for a genuine closing impact?',
      options:[
        {text:'The total mass',feedback:'It is already given by the two masses. The missing information concerns the impact geometry.'},
        {text:'The duration of contact alone',feedback:'A duration cannot determine impulse without information about the force.'},
        {text:'The total kinetic energy just before contact',feedback:'Initial masses and velocities already determine this quantity.'},
        {text:'The common normal at contact',feedback:'Smooth contact transfers impulse along that normal. Tangential velocities remain fixed, leaving a one-dimensional elastic impact to solve.'},
      ],correct:3,hint:'Count the unknown components. Which observation sets the direction of the impulse between smooth pucks?',
      solution:[
        {text:'Two final velocity vectors contain four unknown components. Momentum supplies two scalar equations and kinetic energy supplies one.'},
        {text:'The contact normal sets the impulse direction. Preserve each tangential component. Along the normal, conserve momentum and reverse the relative velocity for the elastic collision.'},
      ],check:'The qualification about a closing impact rules out the unchanged-velocity solution that also satisfies energy and momentum algebraically.'},
    {kind:'number',label:'Translational energy lost',unit:'J',value:3.6,abs:0.01,
      prompt:'Two carts of 1.80 kg and 0.60 kg approach at +2.00 and −2.00 m/s and latch together. External horizontal impulse and work are negligible. How much translational kinetic energy is lost? Give a positive amount.',
      hint:'Momentum fixes the common final velocity. The frame in which the pair has zero total momentum offers a second way to find the loss.',
      slips:[{value:4.8,feedback:'That is the entire incoming kinetic energy. The unequal masses give a moving center of mass even after they latch.'}],
      solution:[
        {text:'Total momentum is 2.40 kg·m/s and total mass is 2.40 kg. The common velocity is +1.00 m/s.'},
        {text:'Initial kinetic energy is 4.80 J. After latching 1.20 J remains, so the loss is 3.60 J.'},
      ],check:'The mass factor for relative motion is 0.45 kg. Half that times the square of the 4 m/s approach speed gives 3.60 J.'},
    {kind:'number',label:'Gain in speed',unit:'m/s',value:2*Math.log(1.5),abs:0.002,
      prompt:'A cart starts from rest on a level track. It ejects fine grains horizontally backward at 2.00 m/s relative to the cart as its loaded mass falls continuously from 6.00 to 4.00 kg. Neglect external horizontal forces. How much forward speed does it gain?',
      hint:'Over a small emission the cart accelerates in inverse proportion to its current loaded mass. Integrate over that changing mass.',
      slips:[{value:1,feedback:'This assigns the final, lightest mass to every increment of acceleration. Earlier increments involved a heavier cart.'}],
      solution:[
        {text:'The cart accelerates forward because the ejected grains gain rearward relative velocity. Integrate with the mass decreasing.',math:String.raw`\Delta v=-\int_{6}^{4}\frac{2}{m}\,dm\ \mathrm{m/s}=2\ln(6/4)\,\mathrm{m/s}`},
        {text:'The speed gain is about 0.811 m/s. The logarithm acts on a dimensionless mass ratio.'},
      ],check:'Using the initial mass throughout would give 0.667 m/s. Using the final mass throughout gives 1.00 m/s. The integral lies between those bounds.'},
  ],
  assignment:{
    title:'Reconcile an impact record with an external pull',
    brief:'Cart A, 0.500 kg, approaches at +3.00 m/s. Cart B, 0.750 kg, approaches at −0.400 m/s. A crushable bumper pushes B to the right with a triangular force pulse, rising linearly from zero to 325 N in 3.00 ms and falling linearly to zero at 8.00 ms. A separate constant 4.00 N pull acts leftward on A throughout this interval. Ignore all other horizontal forces. Allow permanent bumper shortening and track only cart translation.',
    deliverables:[
      'Report both final velocities and the measured ratio of separation speed to approach speed. Check the total impulse balance for the pair.',
      'Find the displacement of A during the pulse and the work done by the external pull. Integrate the two force segments or prove that a force at time t contributes to final displacement in proportion to the time remaining.',
      'Account for the change of translational kinetic energy. Estimate the part transferred to internal modes or dissipated at the bumper. Explain which claims would survive if the total contact impulse were known but the pulse shape had been lost.',
    ],
    review:[
      {text:'The contact impulse is 1.300 N·s to B and its negative to A. The pull supplies −0.032 N·s. Cart A leaves at +0.336 m/s and B at +1.3333 m/s. The separation ratio is 0.2933. Total momentum falls from 1.200 to 1.168 kg·m/s.'},
      {text:'Each increment of velocity persists through the remaining interval. Equivalently, integrate velocity by parts to obtain the following identity for a pulse of duration T.',math:String.raw`\Delta x_A=v_{A0}T+\frac{1}{m_A}\int_0^T(T-t)F_{A,\rm net}(t)\,dt`},
      {text:'The force-weighted mean time is the first moment of the force record divided by its impulse. Let A be the peak force, b the time of its peak and T the total duration. The rising segment is At/b and the falling segment is A(T − t)/(T − b). The factor A cancels.',math:String.raw`\bar t=\frac{\int_0^b t^2/b\,dt+\int_b^T t(T-t)/(T-b)\,dt}{T/2}=\frac{b+T}{3}`},
      {text:'The force-weighted time is 11/3 ms. Thus the contact contribution to the integral is −1.300 N·s times 4.3333 ms. The steady pull adds −4.00 N times T²/2. With times converted to seconds, A advances 0.012477 m.'},
      {text:'The external work is −0.04991 J. Initial translational energy is 2.310 J and final translational energy is 0.69489 J. The bumper accounts for 2.310 − 0.04991 − 0.69489 = 1.5652 J removed from translation. These data cannot separate heat from deformation or vibration.'},
      {text:'If the contact impulse and the 8.00 ms duration remain known, the pull impulse is still −0.032 N·s. Both final velocities and the translational energy change are then fixed. If the duration is also lost, the pull impulse is unknown. Without the timing of that impulse or a displacement measurement, the external work and the internal energy transfer cannot be separated.'},
    ],
  },
  readings:[
    {title:'OpenStax University Physics I, 9.7 Rocket Propulsion',url:'https://openstax.org/books/university-physics-volume-1/pages/9-7-rocket-propulsion',lookFor:'Follow the momentum of expelled mass in the observer’s frame before canceling common terms.'},
    {title:'OpenStax University Physics I, 9.2 Impulse and Collisions',url:'https://openstax.org/books/university-physics-volume-1/pages/9-2-impulse-and-collisions',lookFor:'Follow the area under a contact-force record and distinguish the peak from the average.'},
    {title:'OpenStax University Physics I, 9.5 Collisions in Multiple Dimensions',url:'https://openstax.org/books/university-physics-volume-1/pages/9-5-collisions-in-multiple-dimensions',lookFor:'Count independent component equations before choosing the collision model.'},
    {title:'OpenStax University Physics I, 9.6 Center of Mass',url:'https://openstax.org/books/university-physics-volume-1/pages/9-6-center-of-mass',lookFor:'Compare the discrete mass-weighted sum with the integral for a continuous body.'},
  ],
} satisfies Week
