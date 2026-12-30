import figures from '../figures/linear/14'
import type { Week } from '../types'

export default {
  figures,
  id: '14',
  title: 'Coupled modes and mechanism constraints',

  question:
    'A frame has as many bar and support constraints as displacement coordinates. A vibration model still returns a zero frequency. Which calculation can distinguish a rigid drift, an internal mechanism and a modeling error?',
  goals: [
    'Build a first-order compatibility matrix from pin locations and directions of extension.',
    'Relate the nullspace, equilibrium and elastic energy to constraints and possible zero modes.',
    'Solve a two-mass generalized eigenproblem and distinguish rigid motion from an elastic vibration.',
  ],
  needs: [
    'Find rank, nullity and the nullspace of a transpose.',
    'Use projections onto unit directions.',
    'Diagonalize a symmetric matrix and classify a quadratic form.',
    'Differentiate sine and cosine twice with respect to time.',
  ],
  onPaper: {
    after: 'Find free vibrations with a mass matrix',
    title: 'Two carts a quarter cycle after release',
    ask: 'Where are two free carts a quarter of a relative vibration period after release? Their masses are 3 and 5 kg. They share an ideal spring, with no external horizontal force or damping. The common shape is (1, 1) and the oscillatory shape is (5, −3). Release the carts at rest, displaced (7, −1) mm from equilibrium.',
    steps: [
      {
        text: 'Resolve the displacement into the two shapes. Subtract the second coordinate equation from the first to obtain 8b = 8 mm. Therefore b = 1 mm and a = 2 mm.',
        math: 'a\\begin{bmatrix}1\\\\1\\end{bmatrix}+b\\begin{bmatrix}5\\\\-3\\end{bmatrix}=\\begin{bmatrix}7\\\\-1\\end{bmatrix}\\ \\mathrm{mm}',
      },
      {
        text: 'The common translation has no restoring force and starts with zero speed. Its amplitude stays fixed. The oscillatory amplitude follows a cosine that vanishes at a quarter period.',
        math: '\\mathbf x(T/4)=(2,2)\\ \\mathrm{mm}',
      },
    ],
    verify:
      'The mass-center displacement starts at [3 × 7 + 5 × (−1)]/8 = 2 mm and must stay there. Using the ordinary mean of 3 mm would violate this constraint.',
  },
  sections: [
    {
      title: 'Turn pin locations into extension equations',
      steps: [
        {
          text: 'Take a planar truss with ideal frictionless pins and bars that act only along their axes. Each free joint has horizontal and vertical displacement coordinates. Stack these small displacements in q, using the same length unit throughout.',
        },
        {
          text: 'Bar ij has initial length L greater than zero and unit direction n from i to j. Let d be the initial vector from i to j and let Δ = uⱼ − uᵢ. The squared length after a fraction t of the prescribed motion is L² + 2t dᵀΔ + t²‖Δ‖². Differentiate the square root at t = 0. The resulting first-order extension is the projection onto the initial bar direction.',
          math: String.raw`n=\frac{x_j-x_i}{L},\qquad e_{ij}=n^T(u_j-u_i)`,
        },
        {
          text: 'The corresponding row of C has −nᵀ at pin i, nᵀ at pin j and zeros elsewhere. With all rows assembled, e = Cq. An inextensible-bar model imposes e = 0. Eliminate prescribed support coordinates or append independent support equations.',
        },
        {
          text: 'A free planar body with at least two distinct points has three independent rigid infinitesimal motions, two translations and one rotation. At a point (x, y) their combination has displacement (a − θy, b + θx) for small rotation θ in radians. To classify a computed null vector, restore the restrained coordinates and test whether one triple (a, b, θ) fits every joint. Extra admissible zero-extension patterns can indicate an internal infinitesimal mechanism. A first-order test alone cannot prove finite travel.',
        },
      ],
    },
    {
      title: 'Use energy to check compatibility and equilibrium',
      steps: [
        {
          text: 'Now allow axial elasticity in unstressed bars. For independent extensional stiffnesses dᵢ > 0 collect D on the diagonal. Axial tensions are t = De. The energy accounting fixes the transpose in the stiffness formula.',
          math: String.raw`U=\tfrac12 e^TDe=\tfrac12 q^TC^TDCq,\qquad K=C^TDC`,
        },
        {
          text: 'Use only free coordinates for this expression after imposing zero support displacements. A positive axial force means tension. Static balance with applied free-coordinate load f requires Cᵀt = f because the internal forces are −Cᵀt.',
        },
        {
          text: 'Positive D makes zero energy equivalent to Cq = 0. Hence K and C have the same right nullspace. A load that does work on a free zero mode cannot be balanced by axial forces in this model.',
        },
        {
          text: 'A vector in the left nullspace of C describes bar forces that equilibrate all free coordinates without applied loads. Such a pattern need not arise from the modeled unstressed elastic displacements. Prestress, contact and bending constraints change the analysis.',
        },
      ],
    },
    {
      title: 'Find free vibrations with a mass matrix',
      steps: [
        {
          text: 'For a translating mass, net force equals mass times acceleration. In a set of translational coordinates the mass matrix M maps the acceleration vector to the required net forces. For separate carts with one coordinate each, M has each cart’s mass on its diagonal. If the only incremental force is −Kq, then M times acceleration equals −Kq.',
        },
        {
          text: 'For an undamped, unforced linearization about equilibrium, let M be symmetric positive definite and K symmetric positive semidefinite. For a positive trial frequency use q(t) = φ cos(ωt). The acceleration is −ω²φ cos(ωt). Substitute in Newton’s equation and match the coefficient of the cosine.',
          math: String.raw`M\ddot q+Kq=0,\qquad K\phi=\omega^2M\phi`,
        },
        {
          text: 'A positive generalized eigenvalue is angular frequency squared. Divide its square root by 2π for cycles per second. A zero eigenvalue allows constant displacement or uniform drift along a free direction. It describes no restoring oscillation.',
        },
        {
          text: 'For diagonal positive masses, set z = M¹ᐟ²φ. Multiplying by the inverse square root gives a real symmetric problem.',
          math: String.raw`M^{-1/2}KM^{-1/2}z=\omega^2z,\qquad \phi=M^{-1/2}z`,
        },
        {
          text: 'Perpendicular eigenvectors z correspond to mass-orthogonal physical shapes, with φᵢᵀMφⱼ = 0 for distinct frequencies. Scaling any shape changes the modal amplitude required to describe the same motion. For a release from rest, write the initial displacement as a sum of independent mode shapes. Multiply each positive-frequency term by cos(ωt), keeping its own frequency. A zero-frequency term stays fixed in this release. The sum matches the initial displacement and has zero initial derivative. It satisfies the equation because each term does. A nonzero initial velocity would also need sine or drift terms.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Three bars, six displacement coordinates',
      prompt:
        'Pin A = (0, 0) m, B = (3, 0) m and C = (0, 4) m into a triangle with inextensible bars AB, AC and BC. Restrain both displacements of A and the vertical displacement of B. Is first-order motion possible?',
      steps: [
        {
          text: 'The remaining coordinates are horizontal motion b of B and horizontal and vertical motions c, d of C. The first two bars require b = 0 and d = 0.',
        },
        {
          text: 'The direction from B to C is (−3, 4)/5. Its extension is [−3(c − b) + 4d]/5. Substituting the first two constraints now forces c = 0.',
        },
        {
          text: 'All three remaining coordinates vanish. Without supports the three independent bar equations would leave exactly the three planar rigid motions.',
        },
      ],
      check:
        'Replace the vertical restraint at B with a horizontal restraint. It duplicates the first-order condition imposed by AB and fixed A. An infinitesimal rigid rotation about A becomes possible.',
    },
    {
      title: 'A single free joint between two bars',
      prompt:
        'A joint is connected to fixed anchors by elastic bars along the unit directions (1, 0) and (3/5, 4/5), oriented from the anchors to the joint. Each bar has axial stiffness 25 N/mm. Find the stiffness matrix and energy for q = (1, −1) mm.',
      steps: [
        {
          text: 'With anchors fixed, the two directions form the rows of C. Sum their weighted outer products.',
          math: String.raw`K=25C^TC=\begin{bmatrix}34&12\\12&16\end{bmatrix}\ \mathrm{N/mm}`,
        },
        {
          text: 'The extension vector is (1, −1/5) mm. The second bar is compressed. Total energy is (25/2)(1 + 1/25) = 13 N·mm.',
        },
      ],
      check: 'Kq = (22, −4) N. Half its dot product with the displacement is again 13 N·mm.',
    },
    {
      title: 'One relative vibration and one drift',
      prompt:
        'Two free sliders of masses 2 and 3 kg share one axial spring of stiffness 120 N/m. Find the generalized eigenvalues and one shape for each.',
      steps: [
        {
          text: 'The spring works on the difference of the two displacements. Thus K has 120 on the diagonal and −120 off it. M has diagonal entries 2 and 3.',
        },
        {
          text: 'Use λ = ω² with numerical SI values. The characteristic determinant factors as follows.',
          math: String.raw`(120-2\lambda)(120-3\lambda)-120^2=6\lambda(\lambda-100)`,
        },
        {
          text: 'Equal motion (1, 1) has λ = 0. A relative mode (3, −2) has λ = 100 s⁻², giving 10 rad/s or about 1.592 Hz.',
        },
      ],
      check:
        'The mass-weighted dot product is 2·3 + 3·(−2) = 0. In the relative mode the center of mass remains fixed.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Signed first-order extension',
      unit: 'mm',
      value: -0.4,
      abs: 0.0005,
      slips: [
        { value: 0.8, feedback: 'Subtract the motion of the first joint before taking the projection.' },
        {
          value: 0.4,
          feedback:
            'Positive extension requires relative motion along the direction from the first joint to the second.',
        },
      ],
      prompt:
        'A bar points from i to j along (3, 4)/5. Pin i moves (2, 0) mm and pin j moves (1, 0.25) mm. Compute the first-order extension, positive for lengthening.',
      hint: 'Project the relative displacement uⱼ − uᵢ onto the original bar direction.',
      solution: [
        { text: 'Subtract the motion of pin i. The vector from i to j changes by (−1, 0.25) mm. Moving both pins together would leave this difference unchanged.' },
        {
          text: 'Project that change along the original bar. The leftward relative motion shortens the bar more than the upward motion lengthens it.',
          math: String.raw`\delta=\frac{3(-1)+4(0.25)}{5}\,\mathrm{mm}=-0.4\,\mathrm{mm}`,
        },
      ],
      check:
        'Reversing the bar labels reverses both the unit vector and relative displacement. The extension stays negative.',
    },
    {
      kind: 'choice',
      prompt:
        'A supported frame has eight free translation coordinates and no remaining rigid motion. Its bar-extension matrix has nine rows and rank seven. How many independent zero-extension motions and self-equilibrated bar force patterns remain?',
      hint: 'Compute the dimensions of both nullspaces.',
      options: [
        {
          text: 'One motion and two force patterns.',
          feedback: 'Right nullity is 8 − 7 and left nullity is 9 − 7.',
        },
        {
          text: 'No motion and one force pattern.',
          feedback: 'The rank exposes redundancy among the rows.',
        },
        {
          text: 'Two motions and one force pattern.',
          feedback: 'Motion variables belong to the eight-column input space.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The one-dimensional right nullspace is an internal infinitesimal mechanism under the given support assumption. The left nullspace consists of bar force patterns balancing all free joints.',
        },
      ],
      check: 'A finite-amplitude mechanism would require further geometric analysis.',
    },
    {
      kind: 'number',
      label: 'Angular frequency',
      unit: 'rad/s',
      value: 5,
      abs: 0.0005,
      slips: [{ value: 25, feedback: 'The generalized eigenvalue is the squared angular frequency.' }],
      prompt:
        'In SI units a nonzero vibration shape satisfies Kφ = 25 Mφ. Find its positive undamped angular frequency.',
      hint: 'Substitute a cosine into the free vibration equation.',
      solution: [
        {
          text: 'The second derivative contributes −ω². Matching coefficients gives ω² = 25 s⁻² and ω = 5 rad/s.',
        },
      ],
      check: 'The corresponding period is 2π/5 s. A frequency in hertz would require division by 2π.',
    },
    {
      kind: 'choice',
      prompt:
        'Two sliders on a frictionless straight track are connected only to each other by an ideal linear spring of stiffness 6 N/mm. They can move along the track without end stops. With rightward positive, C = [−1, 1] and the applied forces are (−12, 12) N. Which static prediction does the linear model support?',
      hint: 'First find the spring tension that balances each slider. Then ask what a common shift does to the extension.',
      options: [
        {
          text: 'The extension is 2 mm and the slider midpoint must stay fixed.',
          feedback: 'Static equilibrium supplies no equation for the midpoint. A specified initial state and a dynamical argument could supply extra information.',
        },
        {
          text: 'The extension is 2 mm and the midpoint can lie anywhere.',
          feedback: 'The forces fix the displacement difference. Both sliders can translate together without changing the spring load.',
        },
        {
          text: 'The extension is 4 mm and the midpoint can lie anywhere.',
          feedback: 'Cut the spring and isolate one slider. Its end force is 12 N. Adding both magnitudes would double the tension.',
        },
      ],
      correct: 1,
      solution: [
        { text: 'Balance gives Cᵀt = (−12, 12) N, so t = 12 N. The spring needs 12/6 = 2 mm of extension.' },
        { text: 'Every displacement pair (s, s + 2) mm satisfies that requirement. The free mode (1, 1) does no work against the two applied forces.' },
      ],
      check: 'Compare (−1, 1) mm and (4, 6) mm. They place the midpoint 5 mm apart while producing identical forces.'
    },
    {
      kind: 'number',
      label: 'Second shape component',
      unit: '',
      value: -0.5,
      abs: 0.0005,
      slips: [{ value: -1, feedback: 'Ordinary perpendicularity neglects the unequal masses.' }],
      prompt:
        'Two sliders have diagonal masses 2 kg and 4 kg and a rigid mode (1, 1). A distinct elastic mode is mass-orthogonal to it. With first component normalized to one, find the second component.',
      hint: 'Use the mass matrix inside the dot product of the shapes.',
      solution: [
        { text: 'Weight the modal components by their masses before taking the dot product with (1, 1). This gives 2 + 4c = 0 and hence c = −1/2 = −0.5.' },
      ],
      check: 'The heavier slider moves half as far in the opposite direction, preserving the center of mass.',
    },
  ],
  assignment: {
    title: 'Audit a two-cart acceptance test',
    brief:
      'Two identical 2 kg carts move horizontally on ideal guides. Each connects to a fixed wall with its own 50 N/m spring. A 75 N/m spring connects the carts. Assume an undamped linear model. The test releases the carts from displacements (6, 2) mm at zero velocity.',
    deliverables: [
      'Assemble K from three spring extensions. Find both angular frequencies and shapes.',
      'Write both displacement histories with t in seconds. Predict the state at t = π/5 s.',
      'Repeat the modal classification after both wall springs are removed. Explain which instrument signal can reveal the change.',
    ],
    review: [
      {
        text: 'Take both displacements positive to the right from equilibrium. The left, middle and right spring extensions are q₁, q₂ − q₁ and −q₂. Twice the stored energy is 50q₁² + 75(q₂ − q₁)² + 50q₂² in joules for displacements in meters. Expanding gives stiffness rows (125, −75) and (−75, 125) N/m. Shapes (1, 1) and (1, −1) have stiffnesses 50 and 200 N/m. With mass 2 kg each the angular frequencies are 5 and 10 rad/s.',
      },
      {
        text: 'The initial state is 4(1, 1) + 2(1, −1) mm. Zero starting velocities remove the sine terms. With t in seconds, the displacements in millimeters are q₁ = 4 cos(5t) + 2 cos(10t) and q₂ = 4 cos(5t) − 2 cos(10t). At π/5 s the state is (−2, −6) mm and both velocities vanish.',
      },
      {
        text: 'After removing the wall springs only the relative extension costs energy. The stiffness eigenvalues become 0 and 150 N/m. Dividing by the 2 kg mass gives equal translation at zero frequency and relative motion at √75 rad/s. With the given initial velocities the mean displacement stays at 4 mm. Tracking the average position relative to the laboratory directly tests the loss of restoring force.',
      },
      {
        text: 'An instrument measuring only cart separation rejects common motion. It could detect the altered relative frequency but cannot by itself confirm that the mean coordinate is free.',
      },
    ],
  },
  readings: [
    {
      title: 'MIT 3.11 · Trusses and axial member forces',
      url: 'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/c41082eb8e8022644f8de9a9f6f91c2c_MIT3_11F99_truss.pdf',
      lookFor:
        'Compare the axial force direction used in a truss equilibrium calculation with the projection used to measure extension.',
    },
    {
      title: 'MIT ES.1803 · Matrix methods and coupled springs, Example 17.9',
      url: 'https://ocw.mit.edu/courses/es-1803-differential-equations-spring-2024/mites_1803_s24_topic17.pdf#page=8',
      lookFor: 'Follow the reduction of coupled spring equations to eigenvalues and independent mode shapes.',
    },
    {
      title: 'MIT 18.06SC · The Four Fundamental Subspaces',
      url: 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/the-four-fundamental-subspaces/',
      lookFor: 'Locate zero-extension motions and balanced forces on the two sides of the compatibility map.',
    },
  ],
} satisfies Week
