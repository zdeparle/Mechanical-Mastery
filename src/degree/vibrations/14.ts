import figures from '../figures/vibrations/14'
import type {Week} from '../types'

export default {
  figures,
  id:'14', title:'Diagnose a drive across its speed range',
  question:'A drive has two vibration complaints at different shaft speeds. Can a damper between two supports resolve both?',
  goals:['Map shaft orders into modal frequencies and test whether each forcing pattern actually excites that mode.','Project candidate damper locations into modal coordinates.','Verify continuous steady-speed limits and propose a separate test for a speed ramp.'],
  needs:['Complex harmonic response','Modal mass, load and observation factors','Relative velocity and dissipation'],
  workshop:'07-04',
  sections:[
    {title:'Translate a speed range into candidate crossings',steps:[
        {text:'For a shaft turning at n rpm, a disturbance of order h has frequency hn/60 in hertz. If a mode has natural frequency fⱼ in hertz, the predicted coincidence occurs at the speed below. Use the same shaft reference for each order.',math:String.raw`n_{\rm cross}=\frac{60 f_j}{h}`},
        {text:'The calculation identifies a candidate crossing. Estimating its amplitude requires additional information. Check whether the order exists, whether the speed range contains the crossing and whether the physical load projects onto that mode. A force at a node may have almost no effect on the corresponding mode.'},
        {text:'Consider one independent mode with modal mass 2 kg, frequency 100 rad/s and damping ratio 0.20. Let the monitored shape entry be one. A constant modal force of 10 N peak gives the following amplitude at exact coincidence in steady operation.',math:String.raw`|q|=\frac{|Q|}{2\zeta M\omega_n^2}=\frac{10}{2(0.20)(2)(100)^2}=1.25\ \mathrm{mm}`},
        {text:'Over a drive range from 90 to 110 rad/s, also test the interior displacement peak at 100√(1 − 2 × 0.20²) ≈ 95.92 rad/s. The amplitude there is 1.25/√(1 − 0.20²) ≈ 1.276 mm. A 1.26 mm limit passes at coincidence and fails within the band. Check band endpoints whenever the peak falls outside the range.'},
        {text:'At the same shaft order, a constant-amplitude force and a rotating unbalance reach a given natural frequency at the same speed. Different orders move that crossing to different shaft speeds. Their peaks obey different frequency laws. Estimate or measure how each input changes with speed before searching for a maximum.'},
      ]},
    {title:'Use measured channels as a diagnostic',steps:[
        {text:'For two identical supports with shapes (1, 1) and (1, −1), the average displacement reports common motion. Half the difference reports opposite motion. The actual relative travel between supports is the full difference. A factor of two separates this travel from its modal coordinate.'},
        {text:'For a force vector with complex amplitudes F₁ and F₂, the modal loads for these particular shapes are F₁ + F₂ and F₁ − F₂. Opposite signs matter. A large common drive can produce very little motion between supports.',math:String.raw`Q_+=F_1+F_2,\quad Q_-=F_1-F_2,\quad q_+=\frac{x_1+x_2}{2},\quad q_-=\frac{x_1-x_2}{2}`},
        {text:'Record both sensor channels with a shared time and phase reference. Subtracting their separately reported peak magnitudes cannot reconstruct the relative motion. A reversal in sensor orientation changes the apparent mode classification.'},
      ]},
    {title:'Place damping where the target mode moves',steps:[
        {text:'A viscous element with rate of extension lᵀẋ dissipates c(lᵀẋ)². Its contribution to modal damping depends on the squared difference in shape across its ends. In a mode with modal mass Mⱼ,',math:String.raw`\Delta c_j=c(\mathbf l^{\mathsf T}\boldsymbol\phi_j)^2,\qquad\Delta\zeta_j=\frac{\Delta c_j}{2M_j\omega_j}`},
        {text:'An inter-support damper on the symmetric pair sees no motion in the common mode and twice the modal velocity in the opposite mode. Two equal ground dampers dissipate energy in both modes. In this symmetric system either arrangement preserves independent modal damping.'},
        {text:'A single off-center damper generally couples modes. Its off-diagonal contribution for shapes i and j is c(lᵀφᵢ)(lᵀφⱼ). Contributions from equal ground dampers cancel in this entry because the opposite mode changes sign between them. Compute the off-diagonal terms before relying on independent increments. Added mass and connection stiffness can also move the natural frequencies and modify the mode shapes.'},
        {text:'Once the steady solutions pass the required band, evaluate passage through the critical speeds using the actual acceleration schedule. A short crossing may limit buildup. It can also leave a residual response after the forcing moves on.'},
      ]},
  ],
  worked:[
    {title:'Rule out a misleading crossing',prompt:'A symmetric structure has a 30 Hz common mode and a 45 Hz opposite mode. An ideal pair of equal and opposite forces acts at twice the shaft frequency. The machine operates from 600 to 1600 rpm. Which modal coincidence can produce a direct response in this model?',
      steps:[
        {text:'Second order reaches 30 Hz at 900 rpm and 45 Hz at 1350 rpm. Both lie inside the operating range.'},
        {text:'The equal and opposite force vector (F, −F) has zero projection on (1, 1). It has projection 2F on (1, −1).'},
        {text:'Only the 1350 rpm crossing directly excites its matching mode in the symmetric model. An average sensor would miss that opposite response.'},
      ],check:'If a strong average response does appear at 900 rpm, investigate force asymmetry, sensor phase, a different order or a departure from the assumed modes.'},
    {title:'Price a damper by its modal effect',prompt:'A 40 Hz opposite mode has shape (1, −1) and modal mass 8 kg. A proposed damper between the two points has coefficient 20 N·s/m. Calculate the damping ratio increment for this mode and for a common mode with equal amplitudes.',
      steps:[
        {text:'The relative velocity in the opposite mode is twice the modal speed. The modal damping coefficient increment is 4(20) = 80 N·s/m.'},
        {text:'The ratio increment is 80/[2(8)(2π × 40)] = 0.01989. A mode initially at 0.02 would reach about 0.0399 in this uncoupled model.'},
        {text:'The common mode has no relative velocity across the element. Its direct damping increment is zero.'},
      ],check:'Multiplying the physical damping coefficient by the velocity ratio only once would miss the squared contribution to dissipated power.'},
    {
      title:"Can timing alone explain an apparent rocking mode?",
      prompt:"At 1500 rpm a symmetric machine shows a second-order line near its opposite-motion mode. Both probes read 0.800 mm peak. Their difference signal has amplitude 0.1255 mm. A timing test between probes finds a 0.500 ms lag in one channel. Could pure common motion explain the difference to the displayed precision? What relative delay would first create a 0.100 mm difference under that hypothesis?",
      steps:[
        {text:"Second order means two cycles per revolution. With identical sinusoidal displacements, a channel delay changes only the relative phase.",math:"f=2(1500)/60=50\\ \\mathrm{Hz},\\quad\\Delta\\phi=2\\pi(50)(0.000500)=0.05\\pi"},
        {text:"Subtract the complex amplitudes. The difference has the length of a chord between two equal phasors. Use the full probe difference, before dividing by two to obtain a modal coordinate.",math:"|X_1-X_2|=2(0.800)|\\sin(\\Delta\\phi/2)|\\approx0.1255\\ \\mathrm{mm}"},
        {text:"The delay can explain the whole apparent difference. Solve on the first increasing branch for the smallest positive delay reaching 0.100 mm.",math:"\\tau_*=\\frac{\\arcsin(0.100/1.600)}{\\pi(50)}\\approx0.398\\ \\mathrm{ms}"},
      ],
      check:"At zero delay common motion cancels in subtraction. Reprocess synchronized records before attributing the line to rocking. A residual difference could then motivate tests of gain mismatch or actual opposite motion.",
    },
  ],
  practice:[
    {kind:'number',label:'Crossing speed',unit:'rpm',value:1440,abs:0.2,slips:[
        {value:4320,feedback:'That is the once-per-turn crossing. The stated excitation repeats three times per turn.'},
      ],prompt:'A disturbance occurs three times per shaft revolution. What shaft speed places this order at a 72 Hz mode?',hint:'Divide the observed frequency by the order to recover revolutions per second.',
      solution:[
        {text:'The shaft rotates at 72/3 = 24 revolutions per second.'},
        {text:'Multiplying by 60 gives 1440 rpm.'},
      ],check:'This identifies a frequency match. Force direction and modal participation still matter.'},
    {kind:'number',label:'Modal force',unit:'N',value:2,abs:0.005,slips:[
        {value:16,feedback:'That is the force projection for the common mode with shape (1, 1).'},
      ],prompt:'A pair of same-phase loads has real peak components (9, 7) N. The opposite mode is scaled as (1, −1). Determine its signed modal force.',hint:'Project both force components with the signs of the chosen mode.',
      solution:[
        {text:'The contribution of the first load is +9 N and of the second is −7 N.'},
        {text:'The net modal force is +2.0 N.'},
      ],check:'Equal loads would cancel exactly in this projection.'},
    {kind:'choice',correct:2,options:[
        {text:'The damper coefficient is zero.',feedback:'A positive damper dissipates no power if both ends have the same velocity.'},
        {text:'Large positive damping adds energy in this mode.',feedback:'Positive viscous damping cannot add energy. Its loss is proportional to the square of relative velocity.'},
        {text:'The two attachment points move together.',feedback:'The damper can be effective elsewhere while receiving almost no relative velocity here.'},
      ],prompt:'An ideal viscous damper connects two masses in a symmetric pair. There is no reduction in common-mode resonance. What could account for this with a functioning damper?',hint:'Consider the relative motion across the damper in the target mode.',
      solution:[
        {text:'The common-mode shape gives equal velocities at the two attachment points.'},
        {text:'The damper force and dissipated power from this mode vanish. A different attachment pattern is needed for direct damping.'},
      ],check:'A relative displacement or velocity measurement across the actual damper would test this explanation.'},
    {kind:'number',label:'Relative travel amplitude',unit:'mm',value:1.2,abs:0.002,slips:[
        {value:0,feedback:'The individual magnitudes agree, but the two phases differ. Their complex difference is nonzero.'},
      ],prompt:'At one drive order, measured complex displacement amplitudes are X₁ = 0.30 + 0.60i mm and X₂ = 0.30 − 0.60i mm. Find the peak relative motion between the two points.',hint:'Subtract the complex amplitudes at this order before taking a magnitude.',
      solution:[
        {text:'The equal real parts cancel. The imaginary parts give X₁ − X₂ = 1.20i mm.'},
        {text:'The magnitude of this difference is 1.20 mm.'},
      ],check:'The average motion amplitude is only 0.30 mm. Each channel combination describes a different physical requirement.'},
  ],
  assignment:{title:'Choose a damping arrangement for a two-support drive',brief:'Two translating supports each have mass 5 kg. The common and opposite mode shapes are (1, 1) and (1, −1), with natural frequencies 20 and 50 Hz and initial modal damping ratios 0.020 and 0.030. Assume classical damping and settled operation over 900 to 1800 rpm. Peak harmonic force vectors are (8, 8) N at first order and (5, −5) N at second order, independent of speed. Limit average displacement amplitude to 2.00 mm and full relative travel amplitude to 0.250 mm.',
    deliverables:['Identify active modal crossings. Compute forced amplitudes at coincidence and the true maxima over the steady operating band.','Compare two equal ground dampers each of coefficient 4π N·s/m, an inter-support damper of coefficient 8π N·s/m, and both arrangements together. Assume no added inertia or stiffness.','Choose a passing arrangement. Specify a speed, phase and travel measurement plan that could reveal a missing load or mode and explain why a ramp test is still required.'],
    review:[
        {text:'Both modal masses are 10 kg. The common mode sees 16 N at first order, crossing at 1200 rpm. The opposite mode sees 10 N at second order, crossing at 1500 rpm. At coincidence the modal amplitude is the modal force divided by 2ζMωₙ². The average reads the entire common coordinate, while full relative travel is twice the opposite coordinate. The resulting amplitudes are 2.5330 and 0.33774 mm respectively.'},
        {text:'With fixed force magnitudes the displacement peak occurs at r = √(1 − 2ζ²). The respective band maxima are about 2.5335 mm at 1199.52 rpm and 0.33789 mm at 1498.65 rpm. Both fail.'},
        {text:'Equal ground dampers add 8π N·s/m to each modal coefficient. The ratios become 0.030 and 0.034. The average passes, while relative motion still peaks near 0.2982 mm. The inter-support damper alone adds 32π N·s/m to the opposite coefficient. That ratio reaches 0.046, giving a relative peak near 0.2205 mm. The unchanged 2.5335 mm common peak still fails.'},
        {text:'Together the ratios become 0.030 and 0.050. The new average peak is 1.6894 mm at 1198.92 rpm and the relative peak is 0.20290 mm at 1496.25 rpm. Both modeled steady limits pass.'},
        {text:'Record both channels with matched polarity and a common shaft reference. Check average and difference spectra at first and second order on a fine speed grid. Unexpected patterns can expose asymmetry or another excitation. Repeat with the actual speed ramp and record later ring-down to test transient travel and damper stroke.'},
      ]},
  readings:[
    {title:'MIT 2.003SC, vibration analysis by mode superposition',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/vibration-analysis-by-mode-superposition/',lookFor:'Identify the participation of each mode in both the applied force and observed motion.'},
    {title:'Duke CEE 541, classical and nonclassical damping',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/ComplexModes.pdf',lookFor:'Test whether the proposed physical damping changes preserve uncoupled modal calculations.'},
    {title:'MIT 2.003SC, vibration reduction and coupled systems',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/reducing-problem-vibration-and-intro-to-multi-dof-vibration/',lookFor:'Compare changing a resonance with reducing the force transmitted to another component.'},
  ],
} satisfies Week
