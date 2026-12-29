import figures from '../figures/aero/04'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'04', title:'Potential flow and superposition',
  question:'Can a model satisfy the wall condition on a cylinder exactly and still predict the wrong drag?',
  goals:['Recover the velocity field from a potential or a streamfunction.','Build a cylinder solution by superposition and check the boundary conditions.','Identify the physical assumptions responsible for zero pressure drag.'],
  needs:['Partial derivatives, polar coordinates and line integrals.','Continuity and Bernoulli along a streamline.'],workshop:'10-03',
  sections:[
    s('Describe one velocity field two ways',
      t('In a region with zero vorticity a velocity potential can be defined locally so velocity equals its gradient. In a simply connected region the potential can be chosen single-valued throughout. With constant density and no volume sources continuity requires this potential to be harmonic.',String.raw`u=\phi_x,\qquad v=\phi_y,\qquad \phi_{xx}+\phi_{yy}=0`),
      t('For a two-dimensional incompressible velocity field choose a streamfunction with u = ψy and v = −ψx. Mixed derivatives cancel in continuity. A curve of constant ψ is tangent to the local flow wherever the speed is nonzero.',String.raw`\frac{d\psi}{ds}=-v\frac{dx}{ds}+u\frac{dy}{ds}=0\quad\text{along a streamline}`),
      t('Along an oriented cut from A to B, take the normal pointing right as you walk from A to B. The signed flow per span is the integral of u dy − v dx, equal to ψ(B) − ψ(A). For uniform rightward flow and an upward cut this gives a positive result. A stationary impermeable boundary is a streamline. There is no requirement yet that the tangential velocity vanish.')),
    s('Hide a singularity inside a cylinder',
      t('A uniform stream of speed U in the positive x direction has potential Ur cos θ. Add a doublet of potential B cos θ/r at the origin. The sum is harmonic away from the origin, which will lie inside the excluded solid.'),
      t('Measure θ counterclockwise from positive x. Differentiate the potential in the physical radial and tangential directions. The tangential derivative includes 1/r because an angular increment dθ spans a distance r dθ.',String.raw`\phi=(Ur+B/r)\cos\theta,\quad u_r=(U-B/r^2)\cos\theta,\quad u_\theta=-(U+B/r^2)\sin\theta`),
      t('Require ur = 0 at every point on r = a. This fixes B = Ua². At large radius the doublet contribution to velocity decays as 1/r², leaving the prescribed uniform stream. The solution meets both boundary conditions for the inviscid problem.')),
    s('Integrate pressure after adding velocities',
      t('At the surface the speed is the magnitude of −2U sin θ. Assuming steady incompressible flow, no circulation, no losses and negligible elevation differences, use the same upstream stagnation pressure for every streamline.',String.raw`C_p(a,\theta)=1-4\sin^2\theta`),
      t('At θ and π − θ the pressure is equal while the streamwise components of the surface normal are opposite. The pressure forces cancel in pairs. Symmetry about the horizontal axis cancels lift. With no shear the model predicts zero total force.'),
      t('A real cylinder develops a viscous boundary layer, a wake and often a large pressure deficit behind the body. The potential solution remains a useful outer-flow comparison. For instance, at the top of the cylinder the uniform stream and doublet each supply speed U to the right. Together they give 4U² in the kinetic term. Summing their separate squared speeds would give only 2U².')),
    {title:'What force could three perfect cylinder taps miss?',steps:[
      {text:'For a cylinder of radius 0.080 m in a rightward stream, let θ run counterclockwise from the downstream radius. Take dynamic pressure 250 Pa. Consider a synthetic change only on the rear half, from −π/2 to π/2. The rest of the pressure stays fixed.'},
      {text:'This pressure change vanishes at the front, top and rear taps. Between them it lowers the pressure on the upper rear arc and raises it on the lower rear arc.',
        math:'\\Delta C_p=-0.60\\sin\\theta\\cos\\theta\\quad\\text{on the rear half}'},
      {text:'Pressure acts inward. The downstream force integrand contains sin θ times cos² θ and cancels by symmetry. Its upward counterpart adds on both halves.',
        math:'\\Delta L\'=0.60(250)(0.080)\\int_{-\\pi/2}^{\\pi/2}\\sin^2\\theta\\cos\\theta\\,d\\theta'},
      {text:'Substitution of u = sin θ gives 2/3 for the integral. The lift change is 8 N/m despite identical readings. Paired taps on the rear flanks would distinguish these two distributions.'}
    ]}
  ],
  worked:[
    ex('Recover a stagnation field','Take φ = k(x² − y²)/2 with k = 3 s⁻¹. Find velocity at (0.40, 0.20) m and verify continuity.',[
      t('Differentiation gives u = kx = 1.20 m/s and v = −ky = −0.60 m/s.'),
      t('The divergence is k − k = 0. A consistent streamfunction is ψ = kxy plus a constant.')],
      'At the origin both velocity components vanish. The coordinate axes are streamlines.'),
    ex('Check the off-surface velocity','A cylinder has radius a = 0.10 m in a 12 m/s stream. Evaluate the velocity at r = 2a and θ = 90°.',[
      t('The radial term contains cos 90° and vanishes. The tangential component is −12(1 + 1/4) = −15 m/s.'),
      t('At the top the positive tangential unit vector points left. The actual velocity is 15 m/s to the right.')],
      'The speed lies between 12 m/s far away and 24 m/s at the surface.'),
    ex('Estimate a tap pressure','Freestream dynamic pressure is 150 Pa. Find the gauge pressure relative to freestream on the ideal cylinder at θ = 30° and 90°.',[
      t('At 30°, sin²θ = 1/4 so Cp = 0. The pressure equals freestream static pressure.'),
      t('At 90°, Cp = −3 and the gauge pressure is −450 Pa.')],
      'The stagnation point gives +150 Pa. None of these are absolute pressures.')
  ],
  practice:[
    num('A two-dimensional streamfunction is ψ = 2xy, with coordinates in meters and the factor 2 in s⁻¹. Using u = ∂ψ/∂y, find u at x = 2 m and y = 3 m.','Horizontal speed','m/s',4,.001,'Hold x fixed while differentiating with respect to y.',[
      t('Differentiation yields 2x. At x = 2 m this is 4 m/s.')],
      'The horizontal speed is constant along this vertical line.',[[6,'That is the magnitude of the other component here.']]),
    decide('Which condition fixes doublet strength for ideal potential flow past a stationary circular cylinder in a uniform stream?',[
      ['Zero tangential velocity everywhere.','That would impose no slip, which this solution does not enforce.'],['Zero radial speed at the wall.','The wall admits no through-flow.'],['Zero radial velocity everywhere in the fluid.','The upstream uniform stream has a radial component at most locations.']],1,'Use the component normal to the solid boundary.',[
      t('At r = a require U − B/a² = 0. This gives B = Ua².')],
      'The tangential velocity remains finite and nonzero over most of the surface.'),
    num('In the noncirculating cylinder solution, free-stream speed is 12 m/s. Find the magnitude of velocity at the surface point θ = 90°.','Outer speed','m/s',24,.001,'At the wall the normal component vanishes and the tangential component doubles at the top.',[
      t('The magnitude of −2 × 12 × sin 90° is 24 m/s.')],
      'This is a slip velocity from the outer inviscid model.',[[0,'The ideal model enforces impermeability, leaving tangential slip.']]),
    num('At one point the ideal local speed is twice the freestream speed. Assume the same stagnation pressure and density. Find Cp.','Pressure coefficient','',-3,.0001,'Use the square of the speed ratio.',[
      t('The coefficient is 1 − 2² = −3.')],
      'A static pressure lower than freestream is consistent with the speed increase.',[[-1,'The kinetic energy term is quadratic.']])
  ],
  assignment:assignment('Diagnose an asymmetric pressure record','A cylinder of radius a = 0.050 m has three ideal pressure readings at θ = 180°, 90° and 0° in air with dynamic pressure 200 Pa. The freestream travels toward positive x. In a synthetic test the fore and side readings match theory. The rear reading is Cp = −0.60. For a sensitivity estimate impose a constant change of −1.60 in Cp over the open rear arc −90° < θ < 90°. Leave the front and the two side stations unchanged.',
    ['Predict the three ideal pressures relative to freestream.','Integrate the change in streamwise pressure force per unit span over the rear arc. Use diameter as the drag reference length.','Explain why the result is a sensitivity estimate and identify the missing measurements.'],
    [t('The front and rear stagnation points give +200 Pa and the side gives −600 Pa. The measured rear pressure is −120 Pa, a 320 Pa reduction.'),
     t('The outward normal has x component cos θ, and pressure acts inward. The force change per span is therefore −(−320 Pa)a times the integral of cos θ from −π/2 to π/2. It equals 32 N/m. Dividing by 200 × 0.10 gives a drag coefficient increment of 1.60.'),
     t('The assumed pressure change is based on one downstream tap. It jumps at the sides and cannot reproduce the full measured profile. Sample both rear quadrants, resolve the wake and compare against a force balance before using the estimate as drag.')]),
  readings:[reading("Embry-Riddle · Flow field representations","https://eaglepubs.erau.edu/compsimforaero/chapter/b-2/",'Relate streamlines to a planar incompressible velocity field.'),reading("Embry-Riddle · Potential flow examples","https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/worked-examples-potential-flows/",'Check how elementary flows combine to make an impermeable boundary.'),reading("Virginia Tech AOE 3054 · Flow past a cylinder","https://borgoltz.aoe.vt.edu/aoe3054/manual/expt3/text.html",'Contrast a pressure survey on a real cylinder with a symmetric prediction.')]
} satisfies Week
