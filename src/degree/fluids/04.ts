import figures from '../figures/fluids/04'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'04', title:'Describing motion in a flow field',
  question:'A probe reports the same speed all afternoon. Can a fluid particle passing the probe still be accelerating?',
  goals:['Distinguish a particle history from a field at fixed coordinates.','Compute the local and convective parts of acceleration.','Interpret velocity gradients as expansion, shear and rotation.'],
  needs:['The multivariable chain rule and partial derivatives.','Vectors and uniform circular motion.'],
  onPaper: {
    after:"Inspect a tiny marked square",
    title:"Does a steady diagonal mean the fluid has no spin?",
    ask:"A thin patch of ink moves in the planar field u = 2x + 3y and v = −x − 2y, with coordinates in meters and velocities in m/s. At this instant a tiny square’s diagonals point along (1, −1) and (1, 1). Find their signed angular rates and the local fluid spin, positive counterclockwise. Can one visible diagonal give a misleading impression of rotation?",
    steps:[
      {text:"Use the velocity difference between the ends of each diagonal. For a separation (a, b) the difference is (2a + 3b, −a − 2b). Take the dot product with the perpendicular (−b, a) and divide by the squared length to get the angular rate.",
        math:"\\dot\\theta=\\frac{-b\\,\\Delta u+a\\,\\Delta v}{a^2+b^2}"},
      {text:"A common length scale cancels. For (1, −1) the difference (−1, 1) points back along the line, so it shortens without turning. For (1, 1) the difference is (5, −3).",
        math:"\\dot\\theta_1=0,\\qquad\\dot\\theta_2=\\frac{-5-3}{2}=-4\\ \\mathrm{rad/s}"},
      {text:"The average angular rate of the perpendicular diagonals gives the local spin of −2 rad/s. Watching only the shortening line would hide this clockwise spin."},
    ],
    verify:"Half the vorticity gives (−1 − 3)/2 = −2 rad/s in the original axes. The divergence is 2 − 2 = 0. The patch can change shape without changing area.",
  },
  sections:[
    s('Describe what the observer follows',
      t('A Lagrangian description follows a marked parcel and records its position over time. An Eulerian description gives the velocity at each point and time. An ideal tracer moves with the local fluid velocity, so a velocity field supplies a differential equation for its trajectory.',String.raw`\frac{d\mathbf{x}_p}{dt}=\mathbf{u}(\mathbf{x}_p(t),t)`),
      t('A pathline traces one parcel through time. A streakline joins the parcels that have passed through one injection point. A streamline is everywhere tangent to the instantaneous velocity field. With steady flow the three trace the same geometric curves wherever trajectories are well defined.'),
      t('In two dimensions a streamline satisfies dy/dx = v/u where u is nonzero. Hold time fixed while integrating. At a stagnation point the tangent cannot be obtained by dividing two zero components.')),
    {title:'Which curve will the dye camera record?',steps:[
      {text:'A planar test field has u = 1 and v = t − 2x in SI units. From t = 0 a nozzle continuously releases tracers at the origin. Compare three records at x = 1 m. The camera takes a snapshot at t = 2 s.'},
      {text:'The first tracer has x = t. Along its path v = −t, so its earlier track at x = 1 m passes through y = −0.50 m.',
        math:'y(t)=\\int_0^t(-s)\\,ds=-t^2/2'},
      {text:'For a streamline through the nozzle, freeze time at 2 s. Integrating the slope from the nozzle gives y = 1 m at x = 1 m.',
        math:'\\frac{dy}{dx}=2-2x,\\qquad y=2x-x^2'},
      {text:'The visible streak at x = 1 m belongs to a later tracer. Its travel time is 1 s, so it left at t = 1 s. Its height in the photograph is 0.50 m.',
        math:'x=t-1,\\qquad y(2)=\\int_1^2[t-2(t-1)]\\,dt'}
    ]},
    s('Differentiate along the moving parcel',
      t('A parcel encounters a change because the field evolves at a fixed point and because the parcel moves to a new point. Applying the chain rule to its velocity gives local and convective acceleration.',String.raw`\mathbf{a}=\frac{D\mathbf{u}}{Dt}=\frac{\partial\mathbf{u}}{\partial t}+(\mathbf{u}\cdot\nabla)\mathbf{u}`),
      t('For planar flow the x component contains both u times the x derivative of u and v times the y derivative of u. Keep the coefficient on each directional derivative even if the component being differentiated is the other one.',String.raw`a_x=\partial_t u+u\,\partial_x u+v\,\partial_y u`),
      t('A steady nozzle can accelerate fluid because speed varies along the passage. A steady bend can accelerate fluid at constant speed because velocity changes direction. Both effects enter through the convective term.')),
    s('Inspect a tiny marked square',
      t('In a two-dimensional flow the fractional rate of area change of an infinitesimal material square is the divergence. The out-of-plane vorticity measures twice the mean local spin of its perpendicular line elements.',String.raw`\nabla\cdot\mathbf{u}=\partial_x u+\partial_y v,\qquad \omega_z=\partial_x v-\partial_y u`),
      t('The rate at which an initially right angle closes is the engineering shear rate ∂u/∂y + ∂v/∂x for the positive coordinate lines. A short line along +x rotates toward +y at rate ∂v/∂x. A short line along +y rotates counterclockwise at rate −∂u/∂y. Their difference is the closing rate of the angle and their average is the spin. The closing rate vanishes in solid-body rotation even though vorticity is nonzero.'),
      t('A field with zero divergence can stretch the square in one direction while shrinking it in the other. A field with zero vorticity can have curved streamlines. Ask whether the question concerns volume, distortion, spin or the path of the center.'))
  ],
  worked:[
    ex('Watch a stationary probe','On the centerline of a steady contraction the axial speed is u = 2 + 3x in SI units and transverse velocity vanishes there. Find the axial acceleration at x = 1 m.',[
      t('The local derivative is zero. The marker travels at 5 m/s through a gradient of 3 s⁻¹.'),
      t('The axial acceleration is 5 × 3 = 15 m/s².')],
      'The centerline profile alone does not give the transverse derivatives needed for a full continuity check.'),
    ex('Sketch a steady streamline','A planar field is u = 2x, v = −2y in SI units. Find the streamline through (1 m, 3 m) in the first quadrant.',[
      t('The tangent satisfies dy/dx = −y/x. Multiplying by x gives x dy/dx + y = 0. This is d(xy)/dx = 0, so xy is constant.'),
      t('The point fixes xy = 3 m². As x grows, y decreases toward zero.')],
      'Divergence is 2 − 2 = 0. Fluid stretches along x and compresses along y.'),
    ex('Distinguish spin from shear','A planar velocity field is u = −4y and v = 4x with positions in metres and velocities in m/s. Describe the local motion.',[
      t('Vorticity is 4 − (−4) = 8 s⁻¹. The corresponding spin is 4 rad/s counterclockwise.'),
      t('The cross derivatives sum to zero, and the two normal extension rates vanish. This is rigid rotation.')],
      'A parcel 0.50 m from the center still has inward acceleration 4² × 0.50 = 8 m/s².')
  ],
  practice:[
    num('A steady centerline speed in a straight contraction follows u = 2 + 2x in SI units. Transverse velocity is zero on this line. Find axial acceleration at x = 2 m.','Acceleration','m/s²',12,.01,'Evaluate speed and its spatial derivative at the point.',[
      t('Speed is 6 m/s. Multiplying by the gradient 2 s⁻¹ gives 12 m/s².')],
      'The local time derivative is zero.',[[0,'Steady flow can still have a changing velocity along a path.']]),
    num('The spatially uniform velocity is u = 1 + 3t m/s, with t in seconds. Other components vanish. Find the x acceleration at t = 4 s.','Acceleration','m/s²',3,.01,'Spatial derivatives vanish in a uniform field.',[
      t('The time derivative is 3 m/s². All convective terms vanish.')],
      'At 4 s the speed is 13 m/s and continues to grow at the same rate.'),
    num('In a planar flow u = 2y and v = 6x in SI units. Find the signed local spin about +z, taking counterclockwise as positive.','Spin','rad/s',2,.001,'Take half the difference of the cross derivatives in the order ∂v/∂x − ∂u/∂y.',[
      t('Vorticity is 6 − 2 = 4 s⁻¹. The local spin is 2 rad/s.')],
      'This field also distorts a material square.',[[4,'That is the vorticity. Local spin is half that value.']]),
    decide('A stationary dye nozzle injects continuously into an unsteady flow. A short-exposure photo shows the positions of all dyed parcels. What curve is recorded in the ideal tracer limit?',[
      ['A pathline of one parcel.','The photo includes parcels injected at different times.'],['A streakline from the nozzle.','All dyed parcels have passed through the same point.'],['An instantaneous streamline by definition.','Past velocities affect the positions of the dyed parcels.']],1,'Ask what the photographed parcels share.',[
      t('The observation selects parcels by their earlier passage through the nozzle. Unsteadiness can make this locus differ from a current velocity tangent.')],
      'Tracking one speck with a camera over time would instead give a pathline.')
  ],
  assignment:assignment('Reconstruct a changing flow','In a planar model u = 1 + 2t and v = x in SI units. A particle starts at the origin at t = 0. The field is valid for 0 ≤ t ≤ 1 s. Compare its trajectory with a streamline drawn at the end of the interval.',
    ['Integrate the two particle equations to obtain position at 1 s.','Find both components of material acceleration there.','Draw the instantaneous streamline through the final position. Does that streamline pass through the origin?'],
    [t('Integrating dx/dt = 1 + 2t gives x = t + t². Now dy/dt = x gives y = t²/2 + t³/3. The endpoint is (2, 5/6) m.'),
     t('The x acceleration is the local term 2 m/s². The y component is u∂v/∂x = 3 m/s² at t = 1 s. Differentiating the particle velocities gives the same pair.'),
     t('Freeze t at 1 s. Then dy/dx = x/3 and the streamline is y = x²/6 + 1/6 in SI coordinates. It misses the origin by 1/6 m at x = 0. At the endpoint the pathline has dy/dx = (dy/dt)/(dx/dt) = 2/3. The final streamline has slope x/3 = 2/3 there. Local tangency follows from the shared velocity even though the curves have different histories.')]),
  readings:[reading("Purdue ME 309 · Flow Visualization","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/FlowVisualization_Reading.pdf",'Relate tracer observations to the definitions of pathline, streamline and streakline.'),reading("MIT 8.09 · Fluid mechanics","https://live.ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/3bfed6897483f5c55bf615ed583af603_MIT8_09F14_Chapter_6.pdf",'Use the moving-particle derivative when interpreting acceleration in a field.')]
} satisfies Week
