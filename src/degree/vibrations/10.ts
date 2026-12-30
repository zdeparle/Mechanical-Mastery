import figures from '../figures/vibrations/10'
import type {Week} from '../types'

export default {
  figures,
  id:'10', title:'Modal forcing and sensor placement',
  question:'An accelerometer shows no peak at a predicted mode. Did the force miss the mode, did the sensor miss it, or is the model wrong?',
  goals:['Project a physical forcing pattern into modal coordinates.','Reconstruct a specified sensor output from complex modal responses.','Test whether a classical damping approximation permits independent single-mode calculations.'],
  needs:['Mass orthogonality','Complex harmonic amplitudes','Matrix products and transposes'],
  workshop:'04-02',
  onPaper: {
    after:"Check how damping enters",
    title:"Select two dampers without coupling the modes",
    ask:"Two slides with masses 2 and 3 kg move along parallel axes positive to the right. Their undamped shapes are (1, 1) and (3, −2), at 12 and 30 rad/s respectively. Slide 1 has a 4 N·s/m viscous damper to ground. Choose a damper b from slide 2 to ground and a damper d between slides. Both must be passive. Make the modal equations independent and give mode 2 a damping ratio of 0.075. What ratio does mode 1 acquire? Assume linear viscous elements with no other damping.",
    steps:[
      {text:"Write the two physical velocities in terms of modal rates u and v. The cross-link sees only their difference, so it cannot cancel coupling created by the ground dampers.",
        math:"\\dot x_1=u+3v,\\qquad\\dot x_2=u-2v,\\qquad\\dot x_1-\\dot x_2=5v"},
      {text:"Add the three dissipated powers. Independent modes require the coefficient of uv to vanish. It equals 24 − 4b, so choose b = 6 N·s/m.",
        math:"P=4(u+3v)^2+b(u-2v)^2+25dv^2"},
      {text:"The second modal mass is 2(3²) + 3(2²) = 30 kg. The two ground dampers contribute 60 N·s/m to this mode. Match the target using the link.",
        math:"60+25d=2(30)(30)(0.075)=135\\quad\\Rightarrow\\quad d=3\\ \\mathrm{N\\,s/m}"},
      {text:"In the first mode both slides move together. Only the ground dampers act, with total coefficient 10 N·s/m on a modal mass of 5 kg.",
        math:"\\zeta_1=\\frac{10}{2(5)(12)}=\\frac1{12}\\approx0.0833"},
    ],
    verify:"With u = v = 1 m/s, the slide velocities are +4 and −1 m/s. The dampers dissipate 64 + 6 + 75 = 145 W. The decoupled prediction is 10 + 135 = 145 W as well.",
  },
  sections:[
    {title:'Map a physical load into a modal force',steps:[
        {text:'Let the physical displacement be the sum of the undamped shapes φⱼ times their modal coordinates qⱼ. Premultiply the forced matrix equation by each shape transpose. Mass and stiffness decouple for a mass-orthogonal set. The force in each resulting equation is an ordinary virtual-work projection.',math:String.raw`Q_j(t)=\boldsymbol\phi_j^{\mathsf T}\mathbf F(t),\qquad M_j=\boldsymbol\phi_j^{\mathsf T}\mathbf M\boldsymbol\phi_j`},
        {text:'There is no extra mass factor in a direct applied force projection. Base acceleration is different. If all supports translate with displacement y and r describes the corresponding rigid translation, the equivalent force in relative coordinates is −Mrÿ. The modal excitation then includes the mass matrix. Take masses 2 and 5 kg, a common translation r = (1, 1) and a shape (5, −2). Base acceleration gives zero modal force because 5(2) − 2(5) = 0. Equal direct forces of 1 N each give 3 N in the same normalization.'},
        {text:'A zero modal force means no forced response in that mode for a decoupled linear system with zero initial modal motion. It does not imply the mode is absent from the structure. Another load pattern or an initial condition can reveal it.'},
      ]},
    {title:'Check how damping enters',steps:[
        {text:'The modal damping matrix has entries φᵢᵀCφⱼ. If its off-diagonal entries vanish in the chosen modal basis, the equations remain independent. A sufficient form is Rayleigh damping, with C a linear combination of M and K.',math:String.raw`\mathbf C=a\mathbf M+b\mathbf K,\qquad 2\zeta_j\omega_j=a+b\omega_j^2`},
        {text:'The mass-proportional coefficient a has units of inverse seconds. The stiffness-proportional coefficient b has units of seconds. Two measured ratios at distinct nonzero frequencies can determine them. In a passive model require a + bωⱼ² ≥ 0 for each retained mode. Fitting two positive ratios alone can give a negative coefficient and predict unphysical growth outside the fitted range.'},
        {text:'A viscous link between points p and r dissipates power c times their relative speed squared. In a motion restricted to shape φ that speed is (φₚ − φᵣ)q̇. The corresponding contributions to modal damping coefficient and damping ratio are',math:String.raw`\Delta C_j=c(\phi_p-\phi_r)^2,\qquad \Delta\zeta_j=\frac{\Delta C_j}{2M_j\omega_j}.`},
        {text:'With shape entries −2 and +1, c = 4 N·s/m, modal mass 10 kg and frequency 30 rad/s, the projected coefficient is 36 N·s/m and the ratio increases by 0.060. If both points move together the same link contributes zero.'},
        {text:'With another mode present, check for coupling. A second shape with entries 3 and 1 gives a cross coefficient of 4(−2 − 1)(3 − 1) = −24 N·s/m. The single ratio increment alone then misses a damping force from the other modal velocity.'},
        {text:'A local damper on one carriage can couple the undamped modes. If the transformed damping has important off-diagonal terms, solve the full coupled dynamic stiffness matrix for harmonic motion. Assigning independent damping ratios would then be an approximation requiring validation.'},
      ]},
    {title:'Include the observation in the prediction',steps:[
        {text:'For a harmonic force with complex peak vector F, assume independent modal damping and positive modal frequencies. Divide each projected load by the corresponding complex modal stiffness.',math:String.raw`q_j=\frac{\boldsymbol\phi_j^{\mathsf T}\mathbf F}{M_j(\omega_j^2-\Omega^2+i2\zeta_j\omega_j\Omega)}`},
        {text:'For a displacement sensor the output is a coordinate or a weighted combination of coordinates. For an acceleration measurement of the same absolute motion, multiply the harmonic displacement by −Ω². If model coordinates are relative to a moving support, first recover absolute motion. Represent it by a vector l so that output is lᵀx. Each modal term has both a force projection and an observation factor.',math:String.raw`Y=\sum_j(\mathbf l^{\mathsf T}\boldsymbol\phi_j)q_j`},
        {text:'A mode can disappear from this response because lᵀφⱼ vanishes. Several nonzero contributions can also cancel at a particular frequency. Sum complex quantities before taking the magnitude. This preserves the sign and phase needed to distinguish a sensor node from a cancellation.'},
      ]},
  ],
  worked:[
    {title:'Choose a force pattern',prompt:'A symmetric pair has shape vectors (1, 1) and (1, −1). Two actuators deliver 3 N each in phase. Find the modal forces. Then reverse the second actuator.',
      steps:[
        {text:'With force vector (3, 3) N the projections are 6 N in the common mode and zero in the differential mode.'},
        {text:'With force vector (3, −3) N the projections become zero and 6 N. Both actuators have the same magnitudes as before.'},
        {text:'A sensor reporting the sum of the two displacements would miss the differential mode in the second test. A difference sensor would detect it.'},
      ],check:'For a horizontal pair the second load has zero net force but can still store energy in a coupling spring.'},
    {title:'Fit an illustrative damping matrix',prompt:'A structure has measured damping ratios 0.04 at 10 rad/s and 0.03 at 20 rad/s. Determine Rayleigh coefficients a and b reproducing those two points.',
      steps:[
        {text:'The modal relations are a + 100b = 0.80 and a + 400b = 1.20 in inverse seconds.'},
        {text:'Subtract to get b = 0.40/300 = 0.001333 s. Then a = 0.6667 s⁻¹.'},
        {text:'At 100 rad/s the model predicts ζ = (0.6667 + 0.001333 × 10000)/200 ≈ 0.070. The fit has not been measured there.'},
      ],check:'The same coefficients make the damping matrix diagonal in a mass-orthogonal mode basis. A new localized damping element need not preserve that property.'},
    {
      title:"A quiet driving point with both modes active",
      prompt:"Two identical 1.00 kg slides have shapes (1, 1) and (1, −1) at 20 and 40 rad/s, respectively. Only slide one receives a harmonic force of 1.00 N peak. Use the undamped harmonic particular solution away from the poles. Is there a frequency between them where slide one is still? Determine the signed motion at slide two relative to the force phase.",
      steps:[
        {text:"Both modal forces have amplitude 1 N, and each mode has mass 2 kg under these normalizations. The forced coordinate has unit participation in each displayed shape.",math:"q_1=\\frac{1}{2(400-\\Omega^2)},\\qquad q_2=\\frac{1}{2(1600-\\Omega^2)}"},
        {text:"The first displacement is the sum. Between the poles, the two denominators have opposite signs. Setting the sum to zero locates the cancellation.",math:"(1600-\\Omega^2)+(400-\\Omega^2)=0,\\qquad\\Omega=\\sqrt{1000}\\approx31.62\\ \\mathrm{rad/s}"},
        {text:"At that frequency q₁ = −1/1200 m and q₂ = +1/1200 m. Slide two takes their difference, so its signed amplitude is −1.667 mm, opposite in phase to the force."},
      ],
      check:"The implied stiffness matrix has diagonal 1000 N/m and coupling entries −600 N/m. At the cancellation, the first equation reduces to −600X₂ = 1 N and the second leaves X₁ = 0. A single sensor on slide one would miss the motion of slide two.",
    },
  ],
  practice:[
    {kind:'number',label:'Second modal force',unit:'N',value:-2,abs:0.002,slips:[
        {value:8,feedback:'Adding the absolute contributions loses the opposite sign of the second shape component.'},
      ],prompt:'A harmonic force vector has real peak amplitudes (3, 10) N with both forces in phase. A mode has shape (1, −0.5) with this exact scale. Find the signed peak modal force.',hint:'Use the ordinary dot product of the mode and the applied force.',
      solution:[
        {text:'Multiply the second component by −0.5, giving −5 N.'},
        {text:'Add the first contribution of 3 N to obtain −2 N.'},
      ],check:'Reversing the mode sign would also reverse the modal coordinate, leaving the physical contribution unchanged.'},
    {kind:'choice',correct:1,options:[
        {text:'Yes. A missing peak proves zero modal force.',feedback:'The sensor combination itself can eliminate a mode regardless of the input.'},
        {text:'No. The average is blind to this mode.',feedback:'Equal positive weights cancel the two shape components.'},
        {text:'Yes. A stronger force will reveal this mode in the average.',feedback:'The observation factor stays zero at all amplitudes within the linear model.'},
      ],prompt:'Two equal masses have an opposite-motion mode (1, −1). A pair of calibrated sensors reports their average displacement. Can that average confirm whether this mode was excited?',hint:'Project the sensor weights onto the given mode.',
      solution:[
        {text:'The output weights are (0.5, 0.5). Their product with (1, −1) vanishes.'},
        {text:'Record the channels separately or use their difference to test the opposite motion.'},
      ],check:'A small calibration mismatch can leave a residual in an actual averaged measurement.'},
    {kind:'number',label:'Damping ratio',unit:'',value:0.035,abs:0.0002,slips:[
        {value:1.4,feedback:'This is the modal damping coefficient per unit modal mass in inverse seconds. Normalize by twice the frequency.'},
      ],prompt:'A Rayleigh model uses a = 0.60 s⁻¹ and b = 0.0020 s. Find the damping ratio at angular frequency 20 rad/s.',hint:'Divide the sum of the two modal damping contributions by twice the modal angular frequency.',
      solution:[
        {text:'The sum a + bω² is 0.60 + 0.002(400) = 1.40 s⁻¹.'},
        {text:'Dividing by 40 s⁻¹ gives ζ = 0.035.'},
      ],check:'Use the natural frequency of each mode. Different modes can share a damping ratio. At 15 rad/s the same coefficients give (0.60 + 0.002 × 15²)/30 = 0.035, just as at 20 rad/s.'},
    {kind:'number',label:'Observed amplitude',unit:'mm',value:5,abs:0.005,slips:[
        {value:9.9301,feedback:'Adding magnitudes assumes the modal contributions have the same phase. Here their real parts oppose.'},
      ],prompt:'At one forcing frequency, two modal contributions to the same displacement sensor are 6 + 2i mm and −3 + 2i mm. Find the observed peak amplitude.',hint:'Add real parts and imaginary parts separately before computing the magnitude.',
      solution:[
        {text:'The combined complex amplitude is 3 + 4i mm.'},
        {text:'Its magnitude is 5.00 mm.'},
      ],check:'Changing the sign of either contribution would generally change the observed amplitude even though neither individual magnitude changed.'},
  ],
  assignment:{title:'Design a test that can see both modes',brief:'A two-carriage system has mass matrix diag(1, 2) kg. The exact shapes are φ₁ = (1, 1) and φ₂ = (1, −0.5), with natural angular frequencies 10 and 20 rad/s. Assume classical damping with ratios 0.025 and 0.020. A harmonic actuator drives the first carriage at 20 rad/s with peak 0.030 N. Ignore transients.',
    deliverables:['Calculate the two modal masses, modal forces and complex displacement coordinates.','Reconstruct both physical displacement amplitudes. Compare the mass-weighted average (x₁ + 2x₂)/3 with a relative sensor x₁ − x₂.','Propose a second direct force pattern that excites only mode one. Explain what changes if a single physical damper is added from the first carriage to ground.'],
    review:[
        {text:'Modal masses are 3 and 1.5 kg. Both modal forces are 0.030 N. In millimeters q₁ = 10/(−300 + 10i) ≈ −0.03330 − 0.00111i and q₂ = 20/(16i) = −1.250i.'},
        {text:'The physical complex responses are q₁ + q₂ and q₁ − 0.5q₂. Their magnitudes are 1.252 and 0.625 mm. In the mass-weighted average the second-mode coefficient is [1 + 2(−0.5)]/3 = 0. The average equals q₁ alone, about 0.0333 mm in magnitude. The difference equals 1.5q₂ and has amplitude 1.875 mm.'},
        {text:'A force proportional to (1, 2) gives zero projection on the second shape. Check that the excitation channels share the intended phase and calibration.'},
        {text:'A damper with coefficient c at coordinate one contributes c to each entry of the two-by-two modal damping matrix for these shapes. It couples the modal equations. The simple independent estimates then need reassessment.'},
      ]},
  readings:[
    {title:'Duke CEE 541, real vibration modes',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/RealModes.pdf',lookFor:'Track the different roles of mass weighting and direct force projection.'},
    {title:'Duke CEE 541, classical and nonclassical damping',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/ComplexModes.pdf',lookFor:'Identify when a real undamped basis decouples the damping terms.'},
    {title:'MIT 2.003SC, vibration analysis by mode superposition',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/vibration-analysis-by-mode-superposition/',lookFor:'Reconstruct observed displacement from a sum of signed modal components.'},
  ],
} satisfies Week
