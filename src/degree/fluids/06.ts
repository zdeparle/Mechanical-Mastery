import figures from '../figures/fluids/06'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'06', title:'Linear and angular momentum balances',
  question:'A pipe bends through a right angle at constant speed. How much load reaches its bracket if the water also enters under pressure?',
  goals:['Write vector momentum balances with explicit pressure forces.','Distinguish the force on fluid from the reaction on hardware.','Compute a shaft torque from the transport of angular momentum.'],
  needs:['Mass flow through an oriented section.','Free-body diagrams, cross products and moments about an axis.'],workshop:'10-02',
  sections:[
    s('Draw the free body before drawing the velocity change',
      t('Use a fixed control volume in an inertial frame. External forces on the fluid include pressure tractions at cut planes, forces from wetted walls and body forces such as gravity. Pressure pushes inward at every cut. Its contribution over a uniform plane is −pA n with n outward.'),
      t('A system changes momentum under external force. For steady ports with uniform velocities the momentum leaving each second must be supplied by incoming momentum and external forces. The general fixed-volume form also retains storage.',String.raw`\sum\mathbf F=\frac{d}{dt}\int_{CV}\rho\mathbf u\,dV+\int_{CS}\rho\mathbf u(\mathbf u\cdot\mathbf n)\,dA`),
      t('For hardware exposed to a uniform atmosphere, gauge pressures give a net loading convention. The inferred wall reaction then includes the cancellation of the ambient contribution. To recover the actual pressure traction on the wetted interior alone, retain absolute pressures and treat the exterior atmosphere separately. A free jet at atmospheric pressure then contributes no gauge pressure force. It still carries momentum.')),
    s('Keep the directions until the end',
      t('For one inlet and one outlet with equal mass rate, the steady plug-flow result is a vector difference. If a wall force W is the only unknown, subtract the known forces from the momentum change.',String.raw`\mathbf W=\dot m(\mathbf V_2-\mathbf V_1)-\sum\mathbf F_{\rm known}`),
      t('Negate the force exerted by the wall on the fluid to find the force exerted by the fluid on the wall. Then account separately for the weight of the metal, its supports and any other hardware loads.'),
      t('For flow normal to the section with uniform density and nonuniform axial speed, replace the momentum term ρAU² by βρAU² where β = ∫u²dA/(AU²). A parabolic profile in a circular tube gives β = 4/3. A mass-flow average alone misses this extra transport.')),
    {title:'How much of a jet reaches a retreating vane?',steps:[
      {text:'A horizontal water jet at 10 m/s catches a single vane moving downstream at a constant 4 m/s. The jet area is 400 mm² and density is 1000 kg/m³. In the vane frame the jet splits equally and turns 120° either way without speed loss. Ignore gravity and pressure differences.'},
      {text:'Move the control boundary with the vane. Each second only 6 m of incoming jet reaches it. Relative outlet speed is also 6 m/s.',
        math:'\\dot m=1000(400\\times10^{-6})(10-4)=2.4\\ \\mathrm{kg/s}'},
      {text:'Both branches have relative axial velocity −3 m/s. Add back the vane speed to express the outlet momentum in the ground frame. The transverse components cancel.',
        math:'u_{\\rm out}=4+6\\cos120^\\circ=1\\ \\mathrm{m/s},\\qquad F_{\\rm jet\\,on\\,vane}=2.4(10-1)=21.6\\ \\mathrm N'},
      {text:'The vane receives 86.4 W. As a check, the outlet speed squared in the ground frame is 1² + (3√3)² = 28 m²/s². The jet loses that same 86.4 W of kinetic power.'}
    ]},
    s('Balance angular momentum about the shaft',
      t('Take moments about a fixed axis. A unit mass at radius r with tangential velocity Vθ carries signed axial angular momentum rVθ. An ideal steady rotor calculation uses absolute velocities and neglects other external axial torques.',String.raw`\sum M_z=\dot m(r_2V_{\theta,2}-r_1V_{\theta,1}),\qquad P_{\rm shaft}=M_z\Omega`),
      t('A radial velocity carries mass across the rotor boundary but contributes no moment about the shaft by itself. Compare rVθ at outlet and inlet. Positive swirl at both sections can still give a negative torque on the fluid if rVθ decreases through the rotor. Use the sign of torque times signed angular speed to identify power direction.'),
      t('A torque calculated on the fluid has the opposite sign from the fluid torque on the blades. Define the positive rotation direction before interpreting a negative result as a turbine delivering shaft work.'))
  ],
  worked:[
    ex('Stop a free jet','A 12 m/s horizontal water jet delivers 3 kg/s normally onto a stationary plate. The sheet leaves symmetrically along the plate. Neglect gravity and pressure differences. Find the force of the jet on the plate.',[
      t('In the incoming direction the outlet momentum is zero. Force on the fluid is 3(0 − 12) = −36 N.'),
      t('The plate feels +36 N in the incoming direction. Transverse contributions cancel by symmetry.')],
      'Reversing all the flow at unchanged speed would double this force.'),
    ex('Include pressure in an elbow','Water enters along +x at 2 m/s and leaves along +y at 2 m/s. Both sections have area 0.010 m² and mass flow is 20 kg/s. Gauge pressures are 30 kPa in and 20 kPa out. The bend is horizontal. Assume steady uniform port velocities and a common exterior atmosphere. Ignore weight in this plane. Find the net force on the elbow under the gauge-pressure convention.',[
      t('Momentum change per second is (−40, 40) N. Pressure forces are (300, −200) N because both push into the fluid.'),
      t('Wall force on fluid is (−340, 240) N. Fluid force on the elbow is (340, −240) N.')],
      'Adding pressure and wall forces on the fluid recovers the vector momentum change.'),
    ex('Check an ideal rotor','A pump transfers 5 kg/s from a zero-swirl inlet to an outlet of radius 0.12 m at tangential speed 8 m/s. The rotor spins at 100 rad/s in the same sense as the outlet swirl. Find ideal torque and power delivered to the fluid.',[
      t('The angular momentum increase per unit mass is 0.12 × 8 = 0.96 m²/s.'),
      t('Torque is 5 × 0.96 = 4.8 N·m. The shaft supplies 4.8 × 100 = 480 W in the idealization.')],
      'Any measured motor input must also account for the losses between the supply and this rotor.')
  ],
  practice:[
    num('A steady free jet at 15 m/s strikes a fixed plate normally at 2 kg/s. The discharge leaves parallel to the plate with zero net momentum flux along it. Neglect gravity and pressure differences. Find the force magnitude on the plate.','Force','N',30,.01,'Compute lost normal momentum per unit time.',[
      t('The incoming momentum flux is 2 × 15 = 30 N. The outgoing normal flux is zero.')],
      'The plate force points in the initial jet direction.',[[60,'A factor of two would require full reversal at the inlet speed.']]),
    num('A steady free jet turns from +x to +y in a stationary vane at unchanged speed 5 m/s and mass flow 2 kg/s. Neglect pressure differences and weight. Find the signed x component of the vane force on the fluid.','Force on fluid','N',-10,.01,'In the x direction the outlet velocity vanishes.',[
      t('The x momentum balance gives 2(0 − 5) = −10 N.')],
      'The fluid pushes the vane toward +x.',[[10,'That is the reaction on the vane. The requested force acts on the fluid.'],[0,'Speed is constant while the velocity vector turns.']]),
    decide('An outlet has outward normal +y and uniform gauge pressure 80 kPa. In a gauge-pressure balance, which way does the pressure traction act on the control volume?',[
      ['Along +y.','The outward normal is opposite the compressive pressure traction.'],['Along −y.','Pressure pushes into the control volume.'],['It is zero.','Only an outlet at the chosen zero gauge pressure would have a zero pressure contribution.']],1,'Imagine the fluid just beyond the cut pressing inward.',[
      t('The pressure force on a uniform section is −pA n. A positive p and n along +y give a negative y component.')],
      'Use a separate arrow for outgoing momentum flux.'),
    num('A rotor carries 4 kg/s from zero inlet swirl to an outlet at radius 0.25 m and positive tangential velocity 12 m/s. With no other external axial moment, find the positive torque delivered to the fluid.','Torque','N·m',12,.01,'Multiply flow rate by the change in rVθ.',[
      t('Each kilogram gains 0.25 × 12 = 3 m²/s of axial angular momentum per unit mass. Torque is 4 × 3 = 12 N·m.')],
      'The rotor experiences a resisting fluid torque of equal magnitude.')
  ],
  assignment:assignment('Resolve a bracket load','A steady reducing elbow carries water of density 1000 kg/m³ in a horizontal plane. It enters along +x through 0.012 m² at 3 m/s and leaves along +y through 0.006 m². Gauge pressures are 70 and 48 kPa respectively. Assume uniform profiles, neglect in-plane body forces and use gauge pressure for all tractions, including the equivalent wall reaction. Report loads relative to the common exterior atmosphere. The bracket is the sole in-plane restraint on the elbow.',
    ['Compute mass rate and exit speed. Draw the two pressure-force vectors.','Report wall-on-fluid, fluid-on-elbow and bracket-on-elbow vectors.','Find the bracket load magnitude and compare it with an estimate that ignores both pressure terms.'],
    [t('The volume rate is 0.036 m³/s, giving 36 kg/s and 6 m/s at exit. Pressures contribute (840, −288) N.'),
     t('The momentum change is (−108, 216) N. Wall-on-fluid force is (−948, 504) N. Fluid on the elbow is (948, −504) N, balanced by a bracket force of (−948, 504) N.'),
     t('The bracket magnitude is about 1073.65 N. Neglecting the pressures gives only √(108² + 216²) ≈ 241.5 N. A separate moment balance would be needed to size individual fasteners.')]),
  readings:[reading("Purdue ME 309 · Momentum in an inertial frame","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/LinearMomentum_InertialFOR_Reading.pdf",'Follow the distinction between surface forces, storage and momentum flux in an inertial frame.'),reading("Purdue ME 309 · Fluid Machinery · Introduction, Types of Pumps","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/Pumps_Introduction_Reading.pdf",'Identify the inlet and outlet of a rotating fluid machine before labeling swirl.'),reading("Purdue ME 309 · Conservation of Mass","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/ConservationOfMass_Reading.pdf",'Check the mass balance before assigning momentum rates.')]
} satisfies Week
