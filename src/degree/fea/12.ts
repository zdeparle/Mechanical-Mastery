import figures from '../figures/fea/12'
import type {Week} from '../types'

export default {
  figures,
  id:'12', title:'Mass matrices, modes and buckling',
  question:'Two analyses return eigenvalues for the same structure. Which describe vibration and which describe a loss of stability?',
  goals:['Construct the consistent mass of a two-node axial element and compare a lumped model.','Interpret mode shapes, rigid modes and frequency units.','Use a geometric stiffness model to estimate an ideal buckling load and state its limits.'],
  needs:['Kinetic and strain energy','Generalized matrix eigenproblems','Elastic column buckling'],
  workshop:'06-04',
  sections:[
    {title:'Use interpolation in kinetic energy',steps:[
        {text:'For a slender bar vibrating axially, interpolate its velocity with the same shape functions as displacement. Substitute into the kinetic energy integral. The cross term links the neighboring nodal velocities because both influence material throughout the element.',math:String.raw`T=\tfrac12\int_0^L \rho A\dot u_h^2\,dx=\tfrac12\dot{\mathbf u}^TM\dot{\mathbf u}`},
        {text:'With total element mass m = ρAL, the consistent matrix has off-diagonal terms. Row-sum lumping for this linear element moves each row total onto the diagonal. Both give the correct kinetic energy for uniform translation.',math:String.raw`M_c=\frac{m}{6}\begin{bmatrix}2&1\\1&2\end{bmatrix},\qquad M_l=\frac{m}{2}\begin{bmatrix}1&0\\0&1\end{bmatrix}`},
        {text:'At a fixed end the velocity vanishes. Form the element mass before restricting to the free coordinates. Lumping only the reduced matrix can silently change the intended mass distribution. More elaborate elements with rotations require attention to units and the choice of lumping method.'},
      ]},
    {title:'Read a normal mode',steps:[
        {text:'For an undamped linear structure without forcing, assume sinusoidal motion in a fixed shape. Acceleration reverses its sign and scales with angular frequency squared. A nonzero shape requires the following generalized eigenproblem.',math:String.raw`K\phi=\omega^2 M\phi,\qquad f=\frac{\sqrt{\lambda}}{2\pi},\qquad \lambda=\omega^2`},
        {text:'An eigenvector has arbitrary scale and sign. A displacement reported for a normalized mode is a relative shape. Physical amplitudes require initial conditions or forcing and a dynamic response model.'},
        {text:'A free planar rigid body has two translations and a rotation at zero frequency. A supported assembly with an unexpected near-zero frequency may have a disconnected piece or an unrestrained mechanism. Inspect the shape, units and constraint model before discarding it.'},
      ]},
    {title:'How do you solve a mode when the mass matrix couples the nodes?',steps:[
      {text:'Suppose a supported model has two translations in meters. Its stiffness and mass matrices are symmetric. Both rows of the vibration equation must hold for one nonzero shape.',
        math:'K=10^4\\begin{bmatrix}6&-1\\\\-1&4\\end{bmatrix}\\ \\mathrm{N/m},\\qquad M=\\begin{bmatrix}2&1\\\\1&3\\end{bmatrix}\\ \\mathrm{kg}'},
      {text:'Set x equal to ω² divided by 10⁴ s⁻². After removing the stiffness scale the off-diagonal entries become −1 − x. They change with frequency too.',
        math:'\\begin{aligned}0&=(6-2x)(4-3x)-(-1-x)^2\\\\&=(x-1)(5x-23)\\end{aligned}'},
      {text:'At x = 1 the first row reads 4φ₁ − 2φ₂ = 0. Setting φ₁ = 1 gives φ₂ = 2. Substitution into the second row gives −2 + 2 = 0. The frequency is 100/(2π) ≈ 15.92 Hz.'},
      {text:'The other root gives 34.13 Hz and a shape proportional to (7, −4). The shapes have an ordinary dot product of −1, yet multiplying the first shape by M gives (4, 7), perpendicular to the second. This mass-weighted check uses both rows without fixing a physical amplitude.'}
    ]},
    {title:'Replace inertia by the effect of compression',steps:[
        {text:'For small lateral motion of a straight column, compressive load P decreases the incremental lateral stiffness. With the destabilizing geometric matrix G defined as positive in the load term, a simple conservative model has tangent stiffness K − PG.'},
        {text:'A nonzero lateral perturbation can occur at a singular tangent. The lowest relevant positive load is estimated from a generalized eigenproblem or an admissible trial shape. In a solver that uses a reference load pattern, the reported eigenvalue may instead be a dimensionless multiplier of that pattern.',math:String.raw`K\phi=P G\phi,\qquad P_{\rm trial}=\frac{\phi^TK\phi}{\phi^TG\phi}`},
        {text:'This ideal linearized bifurcation estimate assumes the underlying equilibrium and stiffness model are appropriate. Imperfections, residual stress, inelasticity and contact changes can alter the load-displacement behavior. The normalized buckling shape is useful for constructing a sensitivity study, with amplitude chosen from physical tolerances.'},
      ]},
  ],
  worked:[
    {title:'Compare a single axial element with a continuum',prompt:'A uniform 2 m rod is fixed at one end and traction free at the other. Its axial wave speed √(E/ρ) is 5000 m/s. Compare one consistent element, one lumped element and the exact first longitudinal frequency.',
      steps:[
        {text:'The free stiffness is EA/L. The consistent free mass is m/3. Thus ω = √3(5000/2) rad/s and f ≈ 689.16 Hz.'},
        {text:'Lumping puts m/2 at the free node and yields f = √2(5000/2)/(2π) ≈ 562.70 Hz.'},
        {text:'The fundamental fixed-free wave fits a quarter wavelength over the rod, so f = 5000/(4 × 2) = 625 Hz.'},
      ],check:'Both representations preserve total translational mass before restraint. Their different kinetic energy for a nonuniform velocity produces a frequency difference.'},
    {title:'Check a pinned column with one cubic beam',prompt:'A uniform pinned column of length L has only the two end slopes free in a one-element Euler–Bernoulli model. The rotational elastic matrix is EI/L times rows (4,2) and (2,4). The geometric matrix is L/30 times rows (4,−1) and (−1,4). Test the shape (1,−1).',
      steps:[
        {text:'The elastic matrix applied to this shape gives 2EI/L times the shape. The geometric matrix gives 5L/30 times it.'},
        {text:'Their ratio gives a predicted critical force of 12EI/L². For equal slopes (1,1) the elastic rows return 6EI/L times the shape and the geometric rows return 3L/30 times it. The resulting 60EI/L² exceeds the opposite-slope value, so the latter is the first mode in this two-coordinate model.'},
        {text:'The exact pinned benchmark is π²EI/L², so this single-element estimate is about 21.6% high.'},
      ],check:'A single cubic with opposite end slopes cannot reproduce the exact sinusoidal mode. Refine before using the result in a strength review.'},
    {
      title:"The lowest vibration mode changes before buckling",
      prompt:"A simplified compressed frame has two uncoupled lateral coordinates with unit masses of 1 kg. Their tangent stiffnesses in N/m are 10000 − 0.500P and 22500 − 2.00P, with P the compressive load in newtons. Assume linear dependence up to the first loss of positive stiffness. Which coordinate gives the lowest frequency at 0 and 10.0 kN? Estimate the ideal critical load. Could following only the original lowest mode miss it?",
      steps:[
        {text:"The squared angular frequencies equal the stiffnesses divided by their masses. At zero load the first coordinate has the lower frequency, 100/(2π) ≈ 15.92 Hz."},
        {text:"The second stiffness falls four times as fast. Solving for equal stiffness identifies the crossing, while both remain positive.",math:"10000-0.500P=22500-2P\\quad\\Rightarrow\\quad P\\approx8.333\\ \\mathrm{kN}"},
        {text:"At 10.0 kN the two stiffnesses are 5000 and 2500 N/m. The first frequency is about 11.25 Hz and the second is about 7.96 Hz. The lower branch now corresponds to the second coordinate."},
        {text:"The first coordinate would lose stiffness at 20.0 kN in isolation. The second reaches zero at 11.25 kN, which governs this model."},
      ],
      check:"At 11.25 kN the first stiffness still equals 4375 N/m. Following that coordinate alone would miss the critical load. At the exact crossing, any linear combination of the two coordinates is also a mode.",
    },
  ],
  practice:[
    {kind:'number',label:'Consistent free mass',unit:'kg',value:4,abs:0.005,slips:[
        {value:6,feedback:'Half the total mass is the row-sum lumped value for this element.'},
      ],prompt:'A two-node uniform axial element has mass 12 kg and its left end is fixed. Find the free diagonal entry of its consistent mass matrix.',hint:'Integrate the square of the free-node shape rather than the shape alone.',
      solution:[
        {text:'The free shape is x/L. Its squared average along the length is one third.'},
        {text:'The free consistent coefficient is 12/3 = 4 kg.'},
      ],check:'If both ends moved identically, the off-diagonal terms would contribute to recovering the full 12 kg.'},
    {kind:'number',unitWords:'v1',label:'First frequency',unit:'Hz',value:31.83099,abs:0.005,slips:[
        {value:200,feedback:'This is angular frequency in rad/s. Divide by the angle in a complete cycle.'},
      ],prompt:'An undamped generalized vibration eigenvalue is 40000 s⁻². Find the corresponding frequency in hertz.',hint:'The eigenvalue is the square of angular frequency.',
      solution:[
        {text:'The positive square root is 200 rad/s.'},
        {text:'Dividing by 2π gives about 31.831 Hz.'},
      ],check:'A period of about 0.0314 s is consistent with this frequency.'},
    {kind:'choice',correct:1,options:[
        {text:'The only missing information is the mode sign.',feedback:'An arbitrary nonzero scale also preserves the eigenproblem.'},
        {text:'The driven amplitude depends on the damped response.',feedback:'A mass or displacement normalization states the computational convention for the mode.'},
        {text:'A normalized unit peak means a one-metre response.',feedback:'Even in SI units, a chosen normalization cannot determine a forced motion amplitude.'},
      ],prompt:'A modal result shows a normalized displacement of 1 at a sensor. Why does it fail to establish the motion under a rotating imbalance?',hint:'Multiply the eigenvector by any nonzero scalar and inspect the eigenproblem.',
      solution:[
        {text:'The eigenproblem is homogeneous. Both φ and 10φ describe the same relative motion.'},
        {text:'Actual motion depends on force distribution, forcing frequency, damping and participation of other modes.'},
      ],check:'A mode shape can still guide sensor placement or reveal a weak connection.'},
    {kind:'number',label:'Ideal bifurcation load',unit:'kN',value:54,abs:0.02,slips:[
        {value:4.5,feedback:'The reported eigenvalue scales a load pattern and is dimensionless in this setup.'},
      ],prompt:'A linear buckling calculation uses a 12 kN reference compression with no initial load. The first relevant positive multiplier is 4.5. Find the ideal critical force in kN.',hint:'Identify which quantity in this calculation has force units.',
      solution:[
        {text:'Scale the reference force by the multiplier.'},
        {text:'The result is 4.5(12) = 54 kN.'},
      ],check:'If the same reference pattern doubled, the multiplier would halve in this proportional linear problem.'},
  ],
  assignment:{title:'Test a two-element longitudinal mode calculation',brief:'A uniform rod of length 1 m has EA = 1000000 N and total mass 4 kg. Fix the left end and leave the right end free. Divide it into two equal axial elements. Compare consistent and row-sum lumped mass with the continuum benchmark f₁ = √(EA/(m/L))/(4L).',
    deliverables:['Assemble both reduced mass matrices and the reduced stiffness. Use coordinates at the midpoint and free end.','Solve each two-by-two generalized eigenproblem for the lower frequency. Compare with the benchmark.','For unit free-end amplitude report the sign and approximate magnitude of midpoint motion. Identify a physical test that would require more than the first mode.'],
    review:[
        {text:'The reduced stiffness is 2000000 times rows (2,−1) and (−1,1) N/m. Consistent mass is 1/3 times rows (4,1) and (1,2) kg. Lumped mass has diagonal entries 2 and 1 kg.'},
        {text:'Write x = λ(1 kg)/(2000000 N/m) and divide the two dynamic stiffness rows by 2000000 N/m. Setting the determinant to zero gives 1 − 10x/3 + 7x²/9 = 0 for consistent mass and 1 − 4x + 2x² = 0 for lumped mass. Keep each smaller root and convert angular frequency to cycles per second. Consistent mass gives about 128.23 Hz, lumped mass about 121.81 Hz and the continuum gives 125 Hz.'},
        {text:'In each first mode the midpoint moves in the same direction at about 0.707 times the tip. The second row gives the midpoint-to-tip ratio (1 − 2x/3)/(1 + x/3) for consistent mass and 1 − x for lumped mass. Substituting the corresponding smaller roots yields 1/√2 in both cases.'},
        {text:'A short axial impact contains frequencies beyond the first mode. Resolve higher modes, check time sampling and represent the contact duration before predicting peak strain.'},
      ]},
  readings:[
    {title:'Duke CEE 541, structural element matrices',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/StructuralElements.pdf',lookFor:'Relate kinetic energy interpolation to consistent element mass matrices.'},
    {title:'Abaqus, eigenvalue buckling prediction',url:'https://docs.software.vt.edu/abaqusv2025/English/SIMACAEANLRefMap/simaanl-c-eigenbuckling.htm',lookFor:'Check how a base state, perturbation pattern and load multiplier enter a buckling result.'},
    {title:'MIT 1.050, elastic stability and buckling',url:'https://ocw.mit.edu/courses/1-050-engineering-mechanics-i-fall-2007/resources/lec34_buckling/',lookFor:'Compare the discretized column eigenvalue with the pinned continuum benchmark.'},
  ],
} satisfies Week
