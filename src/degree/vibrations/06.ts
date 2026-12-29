import figures from '../figures/vibrations/06'
import type {Week} from '../types'

export default {
  figures,
  id:'06', title:'Rotating unbalance and balancing',
  question:'A rotor’s vibration grows as it speeds up. How can a trial mass separate the unbalance vector from the response of the support?',
  goals:['Derive the force proportional to speed squared from a rotating mass offset.','Predict vibration amplitude under rotating unbalance and distinguish it from direct constant-force excitation.','Use complex trial-response data to estimate a correction in one balancing plane.'],
  needs:['Harmonic response of a mass and spring','Complex multiplication and phase','Mass moments about a shaft axis'],
  workshop:'07-01',
  onPaper: {
    after:"Use an influence coefficient instead of guessing a phase",
    title:"One correction plane and two disagreeing probes",
    ask:"In a simulated steady rotor test the baseline synchronous displacements at two probes are −4 + 4i and −2 − 2i μm. Their measured linear influence coefficients are 1 and 2i μm per g·mm in the same phase convention. With all trial masses removed, a single complex correction C in g·mm is available at any angle and magnitude. Can it cancel both readings? Find the correction minimizing the sum of squared residual amplitudes.",
    steps:[
      {text:"Set each probe’s predicted reading to zero separately. Each demands a different correction, so no exact common solution exists.",
        math:"C_1=4-4i,\\qquad C_2=(2+2i)/(2i)=1-i"},
      {text:"Rewrite each residual as the influence coefficient times the difference from its preferred correction. Probe 2 gives four times the squared response for a given correction error.",
        math:"J=|C-C_1|^2+4|C-C_2|^2"},
      {text:"Minimize in real and imaginary coordinates separately. Each is an ordinary weighted mean because the real and imaginary squares add.",
        math:"5C=C_1+4C_2,\\qquad C=(1.6-1.6i)\\ \\mathrm{g\\,mm}"},
      {text:"The predicted residuals are −2.4 + 2.4i and 1.2 + 1.2i μm. Their squared amplitudes sum to 14.4 μm². The best single-plane compromise leaves motion at both probes."},
    ],
    verify:"Canceling only probe 2 leaves a squared sum of 18 μm² and canceling only probe 1 leaves 72 μm². A change ΔC from the optimum raises the sum by 5|ΔC|² in the stated units, confirming the minimum in every direction.",
  },
  sections:[
    {title:'Express eccentricity as a rotating first moment',steps:[
        {text:'A mass mₑ whose center is offset a distance e from the spin axis requires inward force mₑeΩ² at steady angular speed Ω. The rotating reaction on its support has the same magnitude. A single fixed measurement direction sees one sinusoidal component per revolution.'},
        {text:'The unbalance U = mₑe is a first mass moment. For multiple eccentricities in one plane, add the contributions as vectors using their angular positions about the shaft. In SI units one gram millimeter is 10⁻⁶ kg·m.',math:String.raw`\mathbf U=\sum_j m_j e_j(\cos\theta_j,\sin\theta_j),\qquad F_0=|\mathbf U|\Omega^2`},
        {text:'A rigid rotor can have its mass center on the axis while equal and opposite unbalances in different axial planes create a rotating couple. Correcting this generally needs two independent correction planes and a model of both force and moment. A flexible rotor may require a modal approach.'},
      ]},
    {title:'Account for the speed-dependent input',steps:[
        {text:'At common nonzero angular speed Ω, the rotating force amplitude is Ω² times the magnitude of the vector sum of unbalances. The rotating couple about a reference station has magnitude Ω² times the magnitude of their first axial moment. Include the corrections in both sums. With z measured along the axis, balance requires',math:String.raw`\sum_j \mathbf U_j=\mathbf 0,\qquad \sum_j z_j\mathbf U_j=\mathbf 0.`},
        {text:'For instance, opposite vectors of 4 g·mm separated by 0.30 m already give zero resultant. Their first moment has magnitude 1.2 g·mm·m. Two correction planes 0.20 m apart can supply the opposite first moment with opposite vectors of 6 g·mm each. The vector at the larger z must oppose the original vector at the larger z.'},
        {text:'Use a one-direction support model with total translating mass M including all moving rotor mass, stiffness k and viscous coefficient c. Let r = Ω/ωₙ and ζ = c/(2Mωₙ). Substitute the unbalance force in the standard direct-force response.',math:String.raw`|X|=\frac{|U|}{M}\frac{r^2}{\sqrt{(1-r^2)^2+(2\zeta r)^2}}`},
        {text:'At low speed the displacement grows approximately as Ω². At high speed it tends to |U|/M in this idealization. The increasing input force offsets the decay of the force-to-motion transfer function. Additional modes can invalidate this single-mode limit.'},
        {text:'For 0 < ζ < 1/√2 the peak of this unbalance response occurs above the undamped natural frequency. Let u = r². The squared normalized response is u²/[1 + (4ζ² − 2)u + u²]. Its derivative has the sign of 2u[1 − (1 − 2ζ²)u], giving the peak condition below.',math:String.raw`r_{\rm peak}=\frac1{\sqrt{1-2\zeta^2}}`},
        {text:'A component at once per revolution is consistent with unbalance. Other synchronous sources include shaft runout and periodic process forces. Confirm phase behavior and sensitivity to a known change before assigning cause.'},
      ]},
    {title:'Use an influence coefficient instead of guessing a phase',steps:[
        {text:'Consider a simulated balance test at one repeatable operating speed. Record the complex synchronous displacement V₀ relative to a fixed angle reference. Add a known trial unbalance Uₜ in one plane and record Vₜ with the same reference, units and measurement direction.'},
        {text:'Assume a linear change in response for this plane and speed. Subtract the complex readings to estimate the complex transfer coefficient H. The correction below is the total unbalance to add relative to the original configuration after removing the trial.',math:String.raw`H=\frac{V_t-V_0}{U_t},\qquad U_c=-\frac{V_0}{H}`},
        {text:'In a simulated trial use micrometers for readings and g·mm for unbalances. Take V₀ = −5 + 5i and a trial of 4i. A reading of −9 − 3i with the trial gives',math:String.raw`H=\frac{-4-8i}{4i}=-2+i,\qquad U_c=\frac{5-5i}{-2+i}=-3+i.`},
        {text:'Check the result by multiplication. The predicted change from the correction is 5 − 5i μm, which cancels the original reading. Leaving the trial in place would add its response again.'},
        {text:'A tiny trial difference makes the estimate sensitive to measurement error. If the original unbalance, fixture stiffness or speed changes between records, the two observations no longer isolate a single transfer coefficient. A low residual at one sensor can hide a large response elsewhere.'},
      ]},
  ],
  worked:[
    {title:'Check the unbalance scale',prompt:'A simulated motor rotor has a 12 g point offset at radius 25 mm. Total translating mass is 6 kg. At one operating speed the frequency ratio is two and damping ratio is 0.15. Find the predicted support displacement amplitude.',
      steps:[
        {text:'The unbalance is 300 g·mm = 0.000300 kg·m. Dividing by the total mass gives a length scale of 0.000050 m or 50 μm.'},
        {text:'The normalized amplitude is 4/√(9 + 0.60²) = 1.307. The displacement amplitude is about 65.4 μm.'},
        {text:'At r = 1 with the same mass, support and damping ratio, the displacement would be 50/0.30 ≈ 166.7 μm.'},
      ],check:'Using a fixed force while changing spin speed would miss the r² numerator and give a different trend.'},
    {title:'Resolve a pure couple',prompt:'Two 20 g·mm unbalances at opposite angular positions act in planes 0.30 m apart on a rigid rotor turning at 500 rad/s. Find the resultant unbalance force and the magnitude of the rotating couple.',
      steps:[
        {text:'Each unbalance produces a rotating force of 20 × 10⁻⁶(500²) = 5 N. The directions are opposite at every instant.'},
        {text:'The force resultant vanishes. The two planes are separated along the shaft, perpendicular to the radial forces, so the couple magnitude is 5(0.30) = 1.50 N·m.'},
        {text:'A single additional offset in one plane would introduce net force as well as changing the couple.'},
      ],check:'Static centering alone would miss this loading because the two first moments cancel when projected onto one plane.'},
    {
      title:"Divide a correction between two available angles",
      prompt:"In a single-plane rotor model the required correction is 60.0 g·mm at +20° from a phase mark. Available positions lie at 0° and +60°, both at radius 30.0 mm. Simulate nonnegative, continuously adjustable masses. What pair gives the desired vector? If a single mass supplying 60.0 g·mm is instead placed at 0°, would the residual force amplitude stay within 1.50 N at 300 rad/s?",
      steps:[
        {text:"Match the transverse component first. Only the mass at 60° contributes to it. All angles share the same positive sense.",math:"m_{60}=\\frac{60\\sin20^\\circ}{30\\sin60^\\circ}\\approx0.790\\ \\mathrm g"},
        {text:"The mass at zero supplies the remaining horizontal component. Keep unrounded values when combining the components.",math:"m_0=\\frac{60\\cos20^\\circ}{30}-m_{60}\\cos60^\\circ\\approx1.484\\ \\mathrm g"},
        {text:"A single 2.00 g mass at 0° supplies the right magnitude but misses the angle. The difference between equal vectors 20° apart is a chord of length 2U sin 10°.",math:"F_{\\rm res}=120\\sin10^\\circ(10^{-6})(300)^2\\ \\mathrm N\\approx1.88\\ \\mathrm N"},
        {text:"The one-position alternative exceeds the allowance. The factor 10⁻⁶ converts g·mm to kg·m."},
      ],
      check:"The two masses sum to about 2.274 g. Their directions differ, so the magnitude of the vector sum is smaller than the sum of their individual magnitudes. As the requested angle tends to zero, the 60° contribution disappears.",
    },
  ],
  practice:[
    {kind:'number',label:'Unbalance force amplitude',unit:'N',value:8,abs:0.01,slips:[
        {value:8000,feedback:'The unbalance requires two factors of one thousandth, one for mass and one for radius.'},
      ],prompt:'A rotor has a net unbalance of 50 g·mm and turns steadily at 400 rad/s. Find the peak force in one fixed radial direction.',hint:'Convert both grams and millimeters to SI before multiplying by angular speed squared.',
      solution:[
        {text:'The unbalance is 50 × 10⁻⁶ kg·m.'},
        {text:'Multiplication by 400² gives 8.0 N.'},
      ],check:'At half this speed the force would be 2.0 N.'},
    {kind:'number',unitWords:'v1',label:'High-speed displacement limit',unit:'μm',value:25,abs:0.02,slips:[
        {value:0,feedback:'The force grows as speed squared. The constant-force high-frequency conclusion does not carry over.'},
      ],prompt:'An ideal single-mode support has total translating mass 8 kg and unbalance 200 g·mm. Find the limiting displacement amplitude in micrometers as speed ratio becomes large.',hint:'Divide numerator and denominator of the dimensionless response by r².',
      solution:[
        {text:'The normalized fraction tends to one, leaving |U|/M.'},
        {text:'The limit is 200 × 10⁻⁶/8 m = 25 μm.'},
      ],check:'This limit belongs to a linear one-mode, constant-speed model. A real rotor can approach other modes.'},
    {kind:'choice',correct:2,options:[
        {text:'The original rotor has zero unbalance.',feedback:'The observation may be insensitive to this correction plane or direction.'},
        {text:'The largest possible correction should be applied.',feedback:'Dividing by an uncertain near-zero influence coefficient produces an unreliable result.'},
        {text:'The test does not determine a reliable correction.',feedback:'The experiment needs a distinguishable response at a consistent reference and condition.'},
      ],prompt:'A simulated one-plane trial gives almost no change in the measured complex synchronous displacement, within the repeatability of the sensor. What can the test establish?',hint:'Inspect the denominator of the proposed correction when the trial response is indistinguishable from noise.',
      solution:[
        {text:'A difference comparable to measurement scatter can have an essentially unknown phase.'},
        {text:'A large range of correction vectors is then compatible with the same record. A different observation or independent test is needed.'},
      ],check:'The initial measured amplitude alone cannot distinguish structural gain from unbalance magnitude.'},
    {kind:'number',label:'Correction mass',unit:'g',value:1.5,abs:0.003,slips:[
        {value:1350,feedback:'Multiplying by radius again gives a second moment. Divide the first moment by radius.'},
      ],prompt:'A simulated correction vector has magnitude 45 g·mm. The selected radius is 30 mm. Find the required point mass magnitude.',hint:'Use the first mass moment and keep radius units common.',
      solution:[
        {text:'The correction magnitude is mass times radius.'},
        {text:'The required mass is 45/30 = 1.50 g.'},
      ],check:'The angular direction is an additional requirement. This calculation sets only the mass.'},
  ],
  assignment:{title:'Reconstruct a single-plane balance trial',brief:'At one simulated speed, the synchronous displacement is V₀ = 30 + 40i μm. With a trial unbalance of 20 g·mm at the zero reference angle the reading becomes 40 + 20i μm. Positive phase is counterclockwise. Assume one linear correction plane and unchanged operating conditions. The trial is removed. Available corrections have magnitude 45 g·mm on a 15° angular grid.',
    deliverables:['Recover the complex influence coefficient. Compute the exact total correction vector, its magnitude and phase.','Evaluate the two adjacent available angles by complex addition. Test a 5 μm residual-amplitude requirement.','Explain why a single low predicted residual is insufficient to conclude that all bearing vibration has been corrected.'],
    review:[
        {text:'The response change is 10 − 20i μm, so H = 0.5 − i μm per g·mm. Multiply −(30 + 40i)/(0.5 − i) by (0.5 + i)/(0.5 + i). The denominator becomes 1.25 and the numerator becomes 25 − 50i, giving Uc = 20 − 40i g·mm. Magnitude is 44.72 g·mm at −63.435°.'},
        {text:'At −60° the 45 g·mm correction predicts residual displacement about 2.279 − 1.986i μm, magnitude 3.023 μm. At −75° the residual is about −7.643 + 6.620i μm, of magnitude 10.11 μm. Only −60° meets the simulated target.'},
        {text:'The prediction concerns one sensor, speed and component. Another bearing or orthogonal direction could respond to a couple or a different mode. A new measurement across the relevant conditions is needed to test the model.'},
      ]},
  readings:[
    {title:'Texas A&M, rotor balancing tutorial',url:'https://rotorlab.tamu.edu/me459/Rotor%20Balancing/2016%20TPS%20Tut%20ROTOR%20BALANCING%20Pavelek.pdf',lookFor:'Track the measured change in amplitude and phase produced by a known trial vector.'},
    {title:'Michigan State ME 461, harmonically excited vibration',url:'https://www.egr.msu.edu/classes/me461/feeny/forcedCompWfigs.pdf',lookFor:'Compare the square-speed forcing of rotating unbalance with constant-amplitude forcing.'},
  ],
} satisfies Week
