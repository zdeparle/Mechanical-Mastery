import figures from '../figures/vibrations/09'
import type {Week} from '../types'

export default {
  figures,
  id:'09', title:'Coupled coordinates and normal modes',
  question:'Two masses start from rest with only one displaced. Why can the second mass move through a larger distance than its starting offset?',
  goals:['Build mass and stiffness matrices from individual energy terms.','Solve a generalized eigenvalue problem and check mass orthogonality.','Project a physical release onto modes and reconstruct each measured coordinate.'],
  needs:['Matrix multiplication and eigenvalues','Kinetic and potential energy','Undamped free motion'],
  workshop:'04-02',
  sections:[
    {title:'Build a matrix from the connection pattern',steps:[
        {text:'Take two masses on horizontal guides with coordinates x₁ and x₂ positive rightward. Springs k₁ and k₂ connect the respective masses to fixed ground. A coupling spring k𝑐 joins them. Its extension is x₂ − x₁. A common translation does not strain this spring.',math:String.raw`V=\tfrac12k_1x_1^2+\tfrac12k_2x_2^2+\tfrac12 k_c(x_2-x_1)^2`},
        {text:'Differentiate the potential with respect to each coordinate to find the restoring terms on the left side. With independent translating masses, the kinetic energy supplies a diagonal mass matrix.',math:String.raw`\mathbf M=\begin{bmatrix}m_1&0\\0&m_2\end{bmatrix},\quad \mathbf K=\begin{bmatrix}k_1+k_c&-k_c\\-k_c&k_2+k_c\end{bmatrix},\qquad \mathbf M\ddot{\mathbf x}+\mathbf K\mathbf x=0`},
        {text:'The coupling adds to both diagonals and contributes negative off-diagonal entries in these coordinates. The stiffness matrix must be symmetric for this conservative model. Shared rigid-body motion or non-independent velocity contributions can introduce off-diagonal mass entries in other coordinates.'},
      ]},
    {title:'Find shapes that preserve their proportions',steps:[
        {text:'Try x = φ cos ωt, with one fixed shape vector φ. Substitution gives the generalized eigenvalue equation. A nonzero shape requires the determinant to vanish. Solve for λ = ω² before taking a square root.',math:String.raw`(\mathbf K-\lambda\mathbf M)\boldsymbol\phi=0,\qquad\det(\mathbf K-\lambda\mathbf M)=0`},
        {text:'Each shape gives displacement ratios and relative signs. Scaling an eigenvector by any nonzero constant leaves the physical mode unchanged if its coordinate is inversely rescaled. Positive eigenvalues give oscillatory modes. A zero eigenvalue can indicate an unrestrained rigid motion. A negative eigenvalue signals instability in this undamped linear model.'},
        {text:'For symmetric M and K with positive definite M, premultiply the equation for mode j by the transpose of mode i. Exchange i and j and subtract. For distinct eigenvalues the mass-weighted dot product must vanish.',math:String.raw`(\lambda_j-\lambda_i)\boldsymbol\phi_i^{\mathsf T}\mathbf M\boldsymbol\phi_j=0`},
        {text:'This also implies stiffness orthogonality for distinct modes. Ordinary Euclidean orthogonality is generally insufficient when masses differ. Within a repeated eigenspace one may choose a mass-orthogonal basis.'},
      ]},
    {title:'Turn an initial state into modal amplitudes',steps:[
        {text:'Expand x as a sum of shapes multiplied by time-dependent scalar coordinates qⱼ. Premultiply by the mass-weighted transpose of one mode to isolate its contribution. Define modal mass Mⱼ for the chosen normalization.',math:String.raw`M_j=\boldsymbol\phi_j^{\mathsf T}\mathbf M\boldsymbol\phi_j,\quad q_j(0)=\frac{\boldsymbol\phi_j^{\mathsf T}\mathbf M\mathbf x(0)}{M_j},\quad \dot q_j(0)=\frac{\boldsymbol\phi_j^{\mathsf T}\mathbf M\dot{\mathbf x}(0)}{M_j}`},
        {text:'Each oscillatory mode evolves as an independent free oscillator. For a positive angular frequency, its motion is qⱼ(0) cos(ωⱼt) + [q̇ⱼ(0)/ωⱼ] sin(ωⱼt). The sine term drops out for a release with zero velocity. For a zero-frequency rigid mode use constant velocity motion rather than division by zero frequency.'},
        {text:'Take masses 1 and 3 kg with grounding springs 120 and 360 N/m and coupling stiffness 120 N/m. Both grounding springs have the same stiffness per unit mass. Hence common motion is a mode. Mass orthogonality supplies a second candidate. Check both by multiplication.',math:String.raw`K=\begin{bmatrix}240&-120\\-120&480\end{bmatrix},\quad M=\begin{bmatrix}1&0\\0&3\end{bmatrix},\quad \phi_1=\begin{bmatrix}1\\1\end{bmatrix},\quad \phi_2=\begin{bmatrix}3\\-1\end{bmatrix}`},
        {text:'The products Kφ₁ and Kφ₂ are (120, 360) and (840, −840). Comparing with Mφ gives squared frequencies 120 and 280 s⁻². The modal masses are 4 and 12 kg. For a release from rest at (−1, 3) mm, projection gives',math:String.raw`q_1=\frac{-1+9}{4}=2\ \mathrm{mm},\qquad q_2=\frac{-3-9}{12}=-1\ \mathrm{mm}.`},
        {text:'These coordinates reconstruct the two starting positions. In meters the initial spring energy is 0.00264 J. Orthogonality removes the cross terms, so the sum of modal energies must agree.',math:String.raw`\frac12\mathbf x^{\mathsf T}K\mathbf x=\sum_j\frac12 M_j\omega_j^2q_j^2=0.00096+0.00168\quad(\mathrm J)`},
        {text:'An individual coordinate can show beats or an apparent loss of amplitude even without damping. Energy can shift between the physical masses and springs as the modal phases change. In the undamped linear model each independent modal energy stays constant.'},
      ]},
  ],
  worked:[
    {title:'Use symmetry before expanding a determinant',prompt:'Two identical 2 kg masses each have a spring of 200 N/m to ground. A 300 N/m spring joins them. Find the two mode shapes and natural angular frequencies.',
      steps:[
        {text:'The in-phase shape (1, 1) gives no coupling extension. Each mass moves against its own 200 N/m spring, giving ω₁ = √(200/2) = 10 rad/s.'},
        {text:'For the opposite shape (1, −1), the coupling spring extends by twice one mass displacement in magnitude. Each mass sees an effective 200 + 2(300) = 800 N/m, so ω₂ = 20 rad/s.'},
        {text:'The mass-weighted inner product is (1, 1) · (2, −2) = 0. Both diagonal terms of the actual K are 500 N/m, with off-diagonals −300 N/m.'},
      ],check:'As coupling stiffness tends to zero, the two identical uncoupled oscillators have equal frequencies. The chosen symmetric shapes remain useful but are no longer unique.'},
    {title:'Find the free translation mode',prompt:'Two 1 kg carriages are connected to each other by a 50 N/m spring with no grounding springs. Compute the eigenvalues and interpret a launch with both speeds +0.30 m/s and the spring initially relaxed.',
      steps:[
        {text:'The stiffness matrix has diagonal entries 50 and off-diagonals −50 in N/m. Its row sums vanish.'},
        {text:'The shape (1, 1) has eigenvalue zero. The opposite shape (1, −1) has eigenvalue 100 s⁻², or angular frequency 10 rad/s.'},
        {text:'Equal launch velocities excite only the rigid mode. Both carriages continue at 0.30 m/s, keeping the spring relaxed.'},
      ],check:'A numerical solver returning zero frequency here has identified a physical freedom. Adding an artificial support would change the posed problem.'},
    {
      title:"Reconstruct the three springs from two modes",
      prompt:"Two slides of 1.00 and 2.00 kg move along a common axis, each grounded by a separate spring and linked by a third. A test gives undamped frequencies 9 and 18 rad/s. The lower mode moves the slides in the ratio (1, 2). Assuming no other stiffness, are positive spring constants consistent with the test? Recover them using the appropriate orthogonality relation for unequal masses.",
      steps:[
        {text:"Normalize the second mode to (1, b). Orthogonality uses the mass matrix. The heavier second slide contributes a factor of two as well as its first-mode displacement of two.",math:"1(1)(1)+2(2)b=0\\quad\\Rightarrow\\quad b=-1/4"},
        {text:"Write the first row of Kφ = ω²Mφ for each shape. The connector stiffness c multiplies the first displacement minus the second. Use N/m for all stiffnesses.",math:"k_1-c=81,\\qquad k_1+1.25c=324"},
        {text:"Subtract the equations to obtain c = 108 N/m and k₁ = 189 N/m. The second row of the lower mode then determines the final ground spring.",math:"2k_2+108(2-1)=81(2)(2)\\quad\\Rightarrow\\quad k_2=108\\ \\mathrm{N/m}"},
      ],
      check:"All three stiffnesses are positive. The unused second row for the higher mode gives −108 + 216(−1/4) = −162, matching 324 × 2 × (−1/4). An ordinary perpendicular mode would fail that check.",
    },
  ],
  practice:[
    {kind:'number',label:'Off-diagonal stiffness',unit:'N/m',value:-350,abs:0.1,slips:[
        {value:350,feedback:'The coupling makes the first mass want to follow the second. Its off-diagonal restoring term has a negative sign.'},
      ],prompt:'Two right-positive translating coordinates are joined by a 350 N/m spring. Each also has a separate grounding spring. Find K₁₂ in the restoring matrix for Mẍ + Kx = 0.',hint:'Write the force required to hold mass one at zero while moving mass two right.',
      solution:[
        {text:'The first row includes 350(x₁ − x₂).'},
        {text:'The coefficient of x₂ is −350 N/m. Ground springs affect only diagonal entries.'},
      ],check:'K₂₁ has the same value in this conservative system.'},
    {kind:'number',label:'Higher angular frequency',unit:'rad/s',value:30,abs:0.01,slips:[
        {value:22.3607,feedback:'Using the diagonal stiffness alone misses motion of the other endpoint of the coupling spring.'},
      ],prompt:'Two 1 kg carriages each have a 100 N/m grounding spring and share a 400 N/m coupling spring. Determine the higher natural angular frequency.',hint:'In the opposite mode the coupling stretches by twice the displacement magnitude of one carriage.',
      solution:[
        {text:'The opposite mode gives each carriage an effective 100 + 2(400) = 900 N/m.'},
        {text:'The positive square root of 900/1 gives 30 rad/s.'},
      ],check:'The lower in-phase frequency stays at 10 rad/s because the coupling does not stretch in that motion.'},
    {kind:'choice',correct:2,options:[
        {text:'No. Their ordinary dot product is one.',feedback:'The physical inner product includes the mass matrix, so this ordinary dot product is insufficient.'},
        {text:'Yes. Opposite signs guarantee orthogonality.',feedback:'Signs allow cancellation but their weighted magnitudes must also agree.'},
        {text:'Yes. Their mass-weighted dot product is zero.',feedback:'The first contribution is 2 and the second is −2 in the chosen coordinates.'},
      ],prompt:'Two proposed modes of an undamped symmetric system with distinct eigenvalues are (1, 1) and (2, −1). The mass matrix is diagonal with entries 1 and 2 kg. Do they pass the orthogonality test?',hint:'Weight the second component by the second mass before adding component products.',
      solution:[
        {text:'Multiply the second vector by the mass matrix to get (2, −2).'},
        {text:'Dotting with the first vector gives zero. To verify the full eigenpairs one must still check Kφ = λMφ.'},
      ],check:'This is a necessary orthogonality check for distinct modes under the stated symmetry assumptions.'},
    {kind:'number',label:'First modal coordinate',unit:'mm',value:2,abs:0.003,slips:[
        {value:3,feedback:'This is half their difference, the amplitude of the opposite mode.'},
      ],prompt:'An undamped pair with identical masses has shapes (1, 1) and (1, −1). Its initial physical displacement is (5, −1) mm. Find the initial coordinate of the first mode with these exact shape scales.',hint:'Average the two physical displacements to isolate the common motion.',
      solution:[
        {text:'Write q₁ + q₂ = 5 and q₁ − q₂ = −1 in mm.'},
        {text:'Adding gives 2q₁ = 4 mm, so q₁ = 2 mm.'},
      ],check:'The second initial modal coordinate is 3 mm. Together the two coordinates give (2 + 3, 2 − 3) mm, as required. Finding peak modal amplitudes would also require initial velocity data.'},
  ],
  assignment:{title:'Reconstruct a coupled release',brief:'Two horizontal carriages have masses 1 and 2 kg. Their respective grounding springs are 100 and 200 N/m and the connecting spring is 200 N/m. There is no damping. Release the carriages at (3, 0) mm with both velocities zero. Use shapes with first component one.',
    deliverables:['Form M and K, find the squared frequencies and both shapes, and check their mass orthogonality.','Determine both modal masses and initial amplitudes. Write the complete physical response and compute both positions at t = π/10 s.','Compute the initial energy directly and again as a sum of modal energies. Explain the second carriage movement despite its initial rest.'],
    review:[
        {text:'The mass matrix has diagonal (1, 2). The stiffness matrix has rows (300, −200) and (−200, 400) in N/m. The determinant equation 2λ² − 1000λ + 80000 = 0 gives 100 and 400 s⁻².'},
        {text:'The corresponding shapes are (1, 1) and (1, −0.5). Their mass product is 1 − 1 = 0. Modal masses are 3 and 1.5 kg. For each mode the initial mass-weighted numerator is 1 × 3 + 2 × 0 = 3 kg·mm because the first shape components are both one. Dividing by the respective modal masses gives 1 and 2 mm.'},
        {text:'The response in millimeters is x₁ = cos(10t) + 2 cos(20t) and x₂ = cos(10t) − cos(20t). At π/10 s the positions are +1 and −2 mm. Initially the two contributions to x₂ cancel, then their phases separate. The coupling spring supplies the initial acceleration. With x₁ positive and x₂ zero, the force on carriage 2 is 200(x₁ − x₂) = +0.60 N, giving +0.30 m/s².'},
        {text:'The initial physical strain energy is 0.5(100 + 200)(0.003²) = 1.35 mJ. Modal energies are 0.15 and 1.20 mJ. Their sum agrees and remains fixed.'},
      ]},
  readings:[
    {title:'MIT 2.003J, free response of coupled systems',url:'https://ocw.mit.edu/courses/2-003j-dynamics-and-control-i-spring-2007/resources/lec22/',lookFor:'Build the characteristic determinant and interpret independent shape vectors.'},
    {title:'Duke CEE 541, real vibration modes',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/RealModes.pdf',lookFor:'Follow the mass-weighted projection of an initial state into real modes.'},
    {title:'MIT 2.003SC, vibration of multi-degree-of-freedom systems',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/vibration-of-multi-degree-of-freedom-systems/',lookFor:'Check how symmetry can identify a mode before solving the determinant.'},
  ],
} satisfies Week
