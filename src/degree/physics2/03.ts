import {gradient} from '../entry/bridges/physics2'
import figures,{model} from '../figures/physics2/03'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[gradient],
  id: '03',
  title: 'Electric potential, work and field gradients',

  question:
    'A negatively charged bead moves toward a higher voltage. Does its electric potential energy increase, and what can the voltage map actually tell you about its speed?',
  goals: [
    'Distinguish electric potential from potential energy and work done by the field.',
    'Compute a voltage difference from a line integral and recover field components from a gradient.',
    'Use a potential map and energy conservation to test accessibility while identifying the limits of a static model.',
  ],
  needs: [
    'Evaluate a line integral and a gradient in Cartesian coordinates.',
    'Use conservation of mechanical energy.',
    'Add electric fields from fixed source charges.',
  ],
  sections: [
    {
      title: 'A volt is energy per charge',
      steps: [
        {
          text: 'Electric potential V assigns a scalar value to each point relative to a chosen reference. A difference of one volt is one joule per coulomb. A test charge q has potential energy qV in a prescribed external electrostatic field.',
        },
        {
          text: 'The work done by the field as the charge moves from A to B is the negative of its potential energy change. A slowly applied external force doing the opposite work can move the charge with negligible change in kinetic energy.',
          math: String.raw`\Delta U=q(V_B-V_A),\qquad W_{\rm field}=-\Delta U`,
        },
        {
          text: 'In a static conservative electric field the line integral is path independent. A displacement along the field lowers potential. Enter the sign of the test charge only when converting voltage to an energy or force.',
          math: String.raw`V_B-V_A=-\int_A^B\mathbf E\cdot d\mathbf r`,
        },
        {
          text: 'One electronvolt is the energy magnitude acquired by a particle with one elementary charge moving through a favorable one-volt difference. It is approximately 1.602 × 10⁻¹⁹ J. The energy unit itself has no sign attached to the particle.',
        },
      ],
    },
    {
      title: 'Compute a scalar map before differentiating',
      steps: [
        {
          text: 'For localized point charges in vacuum choose zero potential infinitely far away. Each source contributes kQ divided by distance, including the sign of Q. Integrate the same scalar expression for a continuous source.',
          math: String.raw`V(\mathbf r)=k\sum_i\frac{Q_i}{|\mathbf r-\mathbf r_i|},\qquad V(\mathbf r)=k\int\frac{dq}{|\mathbf r-\mathbf r'|}`,
        },
        {
          text: 'The potential of a point source is singular at its own location. In the interaction energy, a pair at separation r contributes kQ₁Q₂/r. Summing qV over all charges with each self-field excluded counts every pair twice, so halve that sum or count each distinct pair once.',
        },
        {
          text: 'For an ideal infinite line, the radial field goes as 1/r. Its integral to infinity diverges. Use a finite reference radius and a logarithm of a radius ratio.',
        },
        {
          text: 'Adding a common constant to all potential values changes no potential difference. It leaves the force and every mechanical prediction of the field unchanged.',
        },
      ],
    },
    {
      title: 'Read a field from a voltage map',
      steps: [
        {
          text: 'An infinitesimal displacement changes V by its gradient dotted with the displacement. Match this to the negative work per unit charge to obtain the field.',
          math: String.raw`\mathbf E=-\nabla V,\qquad E_x=-\frac{\partial V}{\partial x}`,
        },
        {
          text: 'To check a smooth proposed planar field, compare the two orders of taking one short step along x and one along y. The routes must give the same voltage change. Equivalently, the mixed derivatives of V must agree. On a rectangle this also suffices for a potential to exist.',
          math: String.raw`\frac{\partial E_x}{\partial y}=\frac{\partial E_y}{\partial x}`,
        },
        {
          text: 'For Eₓ = ky² and Eᵧ = 2kxy, both derivatives give 2ky. Integrating −Eₓ with respect to x gives V = −kxy² + g(y). The second component requires −∂V/∂y = 2kxy, so g′ = 0. A reference voltage fixes the remaining constant. Setting the entire function g to zero at the start could silently discard a y-directed field.',
        },
        {
          text: 'Along an equipotential surface the tangential derivative is zero, so any nonzero field is normal to that surface. A large voltage difference across a small normal distance suggests a strong average field.',
        },
        {
          text: 'If only an electrostatic force does work, the kinetic energy change is −qΔV. An endpoint requiring negative kinetic energy is inaccessible. Arrival requires nonnegative kinetic energy. A particle can reach an endpoint with zero speed at a turning point. Even a positive calculated endpoint kinetic energy cannot rule out a barrier earlier along the path or show that an unconstrained particle will follow it.',
        },
        {
          text: 'A changing magnetic flux can induce a circulating electric field. In that setting a single static scalar map is insufficient to account for all the work around a loop.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A bead moves up in voltage',
      prompt:
        'A bead of mass 2 mg and charge −10 nC starts at rest on a frictionless horizontal guide. Potential rises monotonically from 5 to 25 V along the guide, with a nonzero initial slope in the forward direction. Determine the final speed if the electric field is the only source of work.',
      steps: [
        {
          text: 'The potential difference is +20 V. The energy change is −10 × 10⁻⁹·20 = −2 × 10⁻⁷ J. The field transfers +2 × 10⁻⁷ J to kinetic energy.',
        },
        {
          text: 'Use 2 mg = 2 × 10⁻⁶ kg. Solve for speed from the work-energy relation.',
          math: String.raw`v=\sqrt{\frac{2(2\times10^{-7})}{2\times10^{-6}}}\approx0.4472\ \mathrm{m/s}`,
        },
      ],
      check:
        'The field points toward decreasing potential. A negative bead feels a force toward increasing potential, consistent with this motion.',
    },
    {
      title: 'The plane midway between opposite charges',
      prompt:
        'Two point charges +Q and −Q lie symmetrically on the x axis about the origin, with +Q on the left. In vacuum with zero potential at infinity, what happens on the plane x = 0?',
      steps: [
        {
          text: 'Every point of the plane is equally far from the charges. The two scalar contributions cancel, so V is zero throughout this plane.',
        },
        {
          text: 'The transverse field components cancel while both x components point to the right. If each source is distance a from the origin, the field at the origin is 2kQ/a² along +x.',
        },
      ],
      check:
        'The potential is constant along directions within the plane. Its normal derivative can still be nonzero.',
    },
    {
      title: 'Audit a local voltage fit',
      prompt:
        'A local electrostatic fit is V = 3x² − 4xy + 5 V with x and y numerical coordinates in meters. Find the field at (2, 1) m. Verify the potential drop from (0, 1) to (2, 1) m along a straight path.',
      steps: [
        {
          text: 'The field components are −6x + 4y and 4x in V/m. At the target point they are (−8, 8) V/m.',
        },
        {
          text: 'Along the path, dy = 0 and y = 1 m. Integrate the signed x component.',
          math: String.raw`\Delta V=-\int_0^2(-6x+4)\,dx=4\ \mathrm V`,
        },
        { text: 'The potential rises from 5 to 9 V. The signed voltage drop V(start) − V(end) is −4 V.' },
      ],
      check:
        'A constant field equal to its endpoint value would give the wrong difference. This field changes direction along the path.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Change in potential energy',
      unit: 'nJ',
      value: -36,
      abs: 0.0005,
      slips: [
        {
          value: 36,
          feedback: 'That is the work done by the field. Potential energy changes with the opposite sign.',
        },
      ],
      prompt:
        'A +3 nC test charge moves from 20 V to 8 V in a static field. Find final minus initial electric potential energy in nJ.',
      hint: 'Multiply the signed voltage change by the charge.',
      solution: [{ text: 'The potential change is −12 V. Multiplication by +3 nC gives −36 nJ.' }],
      check: 'A positive charge moving to lower potential releases electrical potential energy.',
    },
    {
      kind: 'choice',
      prompt:
        'A point lies in an electrostatic field between parallel planar equipotentials marked 15 V and 10 V. The potential varies only in the normal direction and has nonzero gradient there. Which way does the electric field point?',
      hint: 'Relate the field’s direction to steepest decrease in potential.',
      options: [
        {
          text: 'Normal to the surfaces toward lower potential.',
          feedback: 'The field is minus the potential gradient.',
        },
        {
          text: 'Tangent to the equipotential through the point.',
          feedback: 'The tangential derivative of voltage along a contour is zero.',
        },
        {
          text: 'In a direction set by the test charge’s sign.',
          feedback: 'The force changes with the probe sign. The source field is defined independently.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'A local normal displacement changes the potential most rapidly. The minus sign in E = −∇V points toward decreasing values.',
        },
      ],
      check: 'A charge moving strictly along an equipotential receives zero net electrostatic work.',
    },
    {
      kind: 'number',
      label: 'Field component',
      unit: 'V/m',
      value: -300,
      abs: 0.005,
      slips: [{ value: 300, feedback: 'Apply the negative sign in Eₓ = −dV/dx.' }],
      prompt:
        'A one-dimensional linear potential rises from 2 to 8 V over 20 mm along increasing x. Find the signed x component of the electric field.',
      hint: 'Express the distance in meters. The slope is constant throughout this interval.',
      solution: [
        { text: 'The potential slope is (8 − 2)/0.020 = +300 V/m. The electric field is −300 V/m.' },
      ],
      check: 'The negative of the field times +0.020 m gives the measured +6 V change.',
    },
    {
      kind: 'choice',
      prompt:
        'A particle with charge +1 nC and initial kinetic energy 5 nJ travels along an ideal guide starting at 0 V. The path rises to +8 V before ending at −2 V. No other force does work. Can it reach the endpoint?',
      hint: 'Check kinetic energy at the highest potential encountered along the route.',
      options: [
        {
          text: 'Yes, the endpoint is below the start.',
          feedback: 'Endpoint energy alone misses the internal barrier.',
        },
        {
          text: 'No, its kinetic energy cannot clear the crest.',
          feedback: 'It cannot reach even the crest under the stated force model.',
        },
        {
          text: 'Yes, the guide supplies the extra energy needed at the crest.',
          feedback:
            'The guide can redirect the velocity. Its normal force does no work, so it cannot supply the missing 3 nJ.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'At potential V the kinetic energy in nJ would be 5 − V with V in volts. Above +5 V this would be negative, so the prescribed path cannot be completed.',
        },
      ],
      check: 'The first point at +5 V is a zero-speed point if reached.',
    },
    {
      kind: 'number',
      label: 'Kinetic energy gain',
      unit: 'eV',
      value: 48,
      abs: 0.005,
      slips: [{ value: 24, feedback: 'The charge magnitude is two elementary charges.' }],
      prompt:
        'An ion of charge +2e moves through a drop of 24 V under electric forces alone. What kinetic energy does it gain in electronvolts?',
      hint: 'An elementary positive charge crossing a one-volt drop gains one electronvolt.',
      solution: [
        {
          text: 'The drop is 24 V and the charge number is two, so the kinetic energy gain is 2·24 = 48 eV.',
        },
      ],
      check: 'Multiplying by approximately 1.602 × 10⁻¹⁹ J/eV gives about 7.69 × 10⁻¹⁸ J.',
    },
  ],
  assignment: {
    title: 'Reconstruct the field in an annular gap',
    brief:
      'A long coaxial pair has an inner radius a = 2 mm and outer conductor inner radius b = 8 mm. The core is at 12 V and the outer wall at 0 V. Assume vacuum, negligible end effects and no free charge in the gap. Cylindrical symmetry gives radial field Eᵣ = K/r.',
    deliverables: [
      'Determine K and derive V(r) using the two known potentials.',
      'Find potential and field magnitude at r = 4 mm. Compare with the average field over the full radial gap.',
      'Calculate the signed work done by the field on a −2 nC particle moving radially from 4 mm to the outer wall. Identify whether a particle released from rest could make that trip.',
    ],
    review: [
      {
        text: 'Integrating from a to b gives −12 = −K ln(b/a), so K = 12/ln 4 V. With the outer wall as reference, V(r) = K ln(b/r).',
      },
      {
        text: 'At 4 mm the radius is the geometric mean of the boundaries. The potential is 6 V and the outward field magnitude is about 2.164 kV/m. The average along a radius is the integral of Eᵣ divided by the gap width. It equals 12 V/0.006 m = 2 kV/m. The inner segment from 2 to 4 mm accounts for 6 V, the same drop as the 4 mm outer segment.',
      },
      {
        text: 'The voltage change is −6 V and the field work is −qΔV = −12 nJ. A negative particle released at rest cannot travel outward to the wall under this force alone. Its force points inward.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax University Physics 2 · 7.1 Electric Potential Energy',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/electric-potential-energy/',
      lookFor: 'Distinguish work done by the electric field from the change in stored interaction energy.',
    },
    {
      title: 'OpenStax University Physics 2 · 7.3 Calculations of Electric Potential',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/calculations-of-electric-potential/',
      lookFor: 'Build electric potential by summing scalar source contributions with a chosen reference.',
    },
    {
      title: 'OpenStax University Physics 2 · 7.4 Determining Field from Potential',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/determining-field-from-potential/',
      lookFor: 'Check the sign of the potential gradient against a charge distribution.',
    },
  ],
} satisfies Week
