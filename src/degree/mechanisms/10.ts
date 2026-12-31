import figures from '../figures/mechanisms/10'
import type {Week} from '../types'

export default {
  figures,
  id:'10', title:'Rotating fatigue and shoulder effects',
  question:'A gear load is steady in the housing. Why can every rotation still count as a complete fatigue cycle at a shaft shoulder?',
  goals:['Recover the stress history of a material point on a rotating shaft.','Apply separate elastic and fatigue concentration factors to a stated screening model.','Compare first-yield and target-life load multipliers and test a design change.'],
  needs:['Bending and torsion of a round shaft','Mean and alternating stress','Von Mises stress and a linear mean-stress correction'],
  workshop:'08-04',
  sections:[
    {title:'Follow the material point',steps:[
        {text:'Imagine a horizontal shaft rotating in stationary bearings under a fixed downward gear load. The bending moment vector at an interior section stays fixed in space. Mark a point on the surface. In one turn it passes from the extreme tensile fiber to the neutral axis, into maximum compression and back.'},
        {text:'For a round shaft with fully rotating bending under a stationary moment M, the surface stress measured with the material point varies sinusoidally. With steady transmitted torque T, the torsional shear in material axes is steady.',math:String.raw`\sigma(t)=\frac{32M}{\pi d^3}\cos(\omega t+\psi),\qquad \tau(t)=\frac{16T}{\pi d^3}`},
        {text:'There is one fully reversed bending cycle per revolution under this load model. A moment that rotates with the shaft could produce a steady bending stress at the same material point. Time-varying torque and multiple rotating force directions require the actual histories.'},
      ]},
    {title:'Separate a geometric peak from a fatigue adjustment',steps:[
        {text:'At a shoulder, a theoretical elastic concentration factor Kₜ compares a local peak stress with nominal stress based on a specified reference diameter. Bending and torsion have different geometric factors. Use dimensions and stress definitions consistent with the chart or model.'},
        {text:'A fatigue factor Kf describes the observed effect of a notch on alternating strength under specified test conditions. An empirical notch sensitivity q between zero and one gives the interpolation below.',math:String.raw`K_f=1+q(K_t-1)`},
        {text:'For an elastic peak check use the supplied theoretical bending and torsional factors Kₜ and Kₜₛ. For the fatigue exercise use Kf on alternating bending and a specified elastic Kₜₛ on steady torque. This is an explicit screening convention. Local yielding, residual stress or different fatigue data can require a different mean-stress treatment.'},
        {text:'Changing the small diameter or shoulder radius can alter Kₜ as well as the nominal section modulus. Holding factors fixed isolates diameter scaling but must be revisited when choosing a detailed geometry.'},
      ]},
    {title:'State a criterion and its scope',steps:[
        {text:'For the particular loading above, let B and S denote positive nominal bending amplitude and steady shear magnitude. One illustrative elastic first-yield check combines simultaneous local peak stresses at a critical material point.',math:String.raw`\sigma_{v,\max}=\sqrt{(K_t B)^2+3(K_{ts} S)^2},\qquad n_y=\frac{S_y}{\sigma_{v,\max}}`},
        {text:'For the target-life screen, use a supplied corrected fully reversed strength Sₙ and ultimate tensile strength Sᵤ. A common engineering approximation combines an alternating bending equivalent and a steady torsion equivalent in a Goodman-type relation.',math:String.raw`u=\frac{K_f B}{S_N}+\frac{\sqrt{3}\,K_{ts}S}{S_u},\qquad n_{\rm life}=\frac1u`},
        {text:'The two factors describe proportional scaling of the stated loads with fixed data. The fatigue expression is a model for this screening exercise with limited applicability to other stress paths. Nonproportional cycling, local plasticity, fretting or significant corrosion can call for measured data and more detailed criteria.'},
        {text:'Check whether the supplied alternating strength already represents the notch under study. Multiplying nominal alternating stress by Kf and also dividing a smooth-specimen strength by that same Kf would count the notch twice. Apply the same check to any surface correction. A numerical margin cannot compensate for counting a correction twice or ignoring a new failure location.'},
      ]},
  ],
  worked:[
    {title:'Turn operating hours into bending cycles',prompt:'A shaft turns at 900 rpm during 6 hours of operation per day. The bearing frame carries a steady transverse load. Find the number of bending cycles at one marked surface fiber over 250 operating days. Assume no additional cyclic component during shutdown.',
      steps:[
        {text:'At one cycle per turn the rate is 900 × 60 = 54000 cycles per operating hour.'},
        {text:'Total time is 1500 hours. The point experiences 81 million bending cycles.'},
        {text:'At the two opposite sides of the shaft the stress histories differ in phase by half a turn. That does not give two cycles per turn at either point.'},
      ],check:'A stress–life strength specified at one million cycles would need justification before using it for this much longer duty.'},
    {title:'Compare two shoulder screens',prompt:'A fully reversed nominal bending stress with amplitude 60 MPa accompanies steady shear of 25 MPa. Use Kₜ = 2.0, q = 0.70 and Kₜₛ = 1.4, with Sᵧ = 320 MPa, Sₙ = 150 MPa and Sᵤ = 500 MPa. Using the stated screening method, compare the yield and target-life multipliers when both loads scale together.',
      steps:[
        {text:'The effective alternating factor is 1.70. The bending term in fatigue is 102 MPa, while the local elastic bending peak used for yield is 120 MPa. Local steady shear is 35 MPa.'},
        {text:'The peak equivalent stress is √(120² + 3 × 35²) = 134.44 MPa, giving nᵧ ≈ 2.38.'},
        {text:'The fatigue utilization is 102/150 + √3(35)/500 = 0.8012. Its proportional load multiplier is about 1.25.'},
      ],check:'The smaller multiplier belongs to the target-life check. The yield margin alone would give a different impression of the allowable load increase.'},
    {
      title:"Which stress grows when the service load increases?",
      prompt:"A shoulder on a rotating shaft carries fully reversed nominal bending of amplitude 35 MPa under the reference service load. A separate assembly operation leaves 60 MPa of local tensile mean stress at the critical fiber. It stays fixed as the bending load changes. Use elastic concentration Kₜ = 2.20 and notch sensitivity 0.60, with target-life strength 120 MPa, ultimate strength 400 MPa and yield strength 300 MPa. Ignore shear. Find the largest service-load multiplier satisfying a Goodman fatigue screen and a local elastic first-yield screen.",
      steps:[
        {text:"Call the service multiplier λ. The bending amplitude scales with it. The assembly stress is already local and stays at 60 MPa. Apply the fatigue notch factor only to the alternating bending term.",math:"K_f=1+0.60(2.20-1)=1.72,\\qquad \\sigma_{a,f}=1.72(35)\\lambda=60.2\\lambda\\quad(\\mathrm{MPa})"},
        {text:"The mean stress occupies a fixed fraction of the fatigue diagram. Solve for the amplitude that fits the remaining fraction.",math:"\\frac{60.2\\lambda}{120}+\\frac{60}{400}\\le1\\quad\\Rightarrow\\quad\\lambda\\le\\frac{102}{60.2}\\approx1.694"},
        {text:"For the local elastic peak use the full geometric concentration. The tensile peak has the larger absolute magnitude because the mean is positive.",math:"60+2.20(35)\\lambda\\le300\\quad\\Rightarrow\\quad\\lambda\\le240/77\\approx3.117"},
        {text:"The target-life screen governs at about 1.694 times the reference service load. Taking the reciprocal of the initial fatigue sum would give about 1.535, which would also scale the assembly stress."},
      ],
      check:"At the fatigue boundary the adjusted amplitude is 102 MPa. Its fraction 102/120 plus 60/400 is exactly one. The elastic tensile peak is then about 190.5 MPa, still below yield.",
    },
  ],
  practice:[
    {kind:'number',label:'Bending amplitude',unit:'MPa',value:85,abs:0.02,slips:[
        {value:20,feedback:'This is the mean stress. The amplitude is half the full range.'},
      ],prompt:'A strain-derived normal stress at one marked point ranges from −65 to +105 MPa over a turn. Find the alternating stress magnitude.',hint:'Take half the difference between the maximum and the minimum, retaining the negative sign on the minimum.',
      solution:[
        {text:'The stress range is 105 − (−65) = 170 MPa.'},
        {text:'The amplitude is 85 MPa.'},
      ],check:'Adding and subtracting 85 MPa from a mean of 20 MPa recovers the recorded extremes.'},
    {kind:'number',label:'Fatigue concentration factor',unit:'',value:1.6,abs:0.002,slips:[
        {value:1.35,feedback:'Only the excess over unity is scaled by notch sensitivity.'},
      ],prompt:'A bending shoulder has theoretical Kₜ = 1.8 and empirical notch sensitivity 0.75. Estimate Kf from the linear sensitivity interpolation.',hint:'Interpolate the increment above the smooth-section value of one.',
      solution:[
        {text:'The geometric increment is 1.8 − 1 = 0.8.'},
        {text:'Add 0.75(0.8) to one. The result is 1.60.'},
      ],check:'At zero sensitivity the formula returns one. At full sensitivity it returns the theoretical factor.'},
    {kind:'choice',correct:1,options:[
        {text:'Fully reversed bending once per shaft revolution.',feedback:'This would apply to a moment fixed in the housing while the material rotates past it.'},
        {text:'A constant bending stress in the material frame.',feedback:'The relative angle and fiber distance from the neutral axis stay fixed.'},
        {text:'Zero normal stress everywhere.',feedback:'A constant moment still bends the section and creates nonzero stress away from the neutral axis.'},
      ],prompt:'The bending moment at a shaft section rotates together with the shaft at exactly its spin speed and with fixed relative direction and magnitude. No other loads act. What does a material point see in steady operation?',hint:'Consider the angle between the bending plane and the marked surface fiber.',
      solution:[
        {text:'Both the moment vector and the marked material point undergo the same rotation.'},
        {text:'Their relative phase is constant. This idealized moment contributes a mean stress with no alternating part.'},
      ],check:'A second force fixed in the housing could add an alternating component to the same point.'},
    {kind:'number',label:'Proportional load multiplier',unit:'',value:1.25,abs:0,context:'specified limit',
      limitFeedback:{
        below:'This load multiplier leaves the stress point inside the Goodman line. Increase both components together.',
        above:'At this load multiplier the scaled stresses exceed the Goodman boundary for the target life.',
      },
      slips:[
        {value:0.8,feedback:'The sum of the two ratios is the utilization. The load multiplier is its reciprocal.'},
      ],prompt:'The adjusted alternating equivalent is 96 MPa and adjusted mean equivalent is 100 MPa in the stated Goodman model. Use Sₙ = 160 MPa and Sᵤ = 500 MPa. Find the multiplier if both stress terms increase proportionally.',hint:'Find the utilization first and solve for the common scale needed to reach unity.',
      solution:[
        {text:'The utilization is 96/160 + 100/500 = 0.80.'},
        {text:'A multiplier of 1/0.80 = 1.25 brings the scaled utilization to one.'},
      ],check:'If the mean stayed fixed while only the amplitude grew, a different multiplier would follow.'},
  ],
  assignment:{title:'Compare diameter and shoulder changes',brief:'A solid circular shaft rotates under a fixed bending moment of 125 N·m and steady torque of 90 N·m. Use candidate diameters 24, 26, 28 and 30 mm. For the initial comparison hold Kₜ = 1.8, q = 0.75 and Kₜₛ = 1.5. Take illustrative Sᵧ = 360 MPa, Sₙ = 160 MPa and Sᵤ = 560 MPa. The project requires both proportional multipliers to be at least 1.50.',
    deliverables:['Tabulate the nominal bending and shear stresses, peak equivalent stress and two load multipliers for all diameters.','Pick the smallest listed diameter that passes the stated model. Find the continuous diameter bound from the governing criterion if all factors stay fixed.','For the 28 mm option a revised shoulder is independently estimated to give Kf = 1.40 with Kₜ = 1.53 and unchanged torsional factor. Recheck it and identify evidence needed to rely on that refinement.'],
    review:[
        {text:'The original Kf is 1.60. Nominal bending stresses in MPa are 92.10, 72.44, 58.00 and 47.16. The respective steady shear magnitudes are 33.16, 26.08, 20.88 and 16.98 MPa.'},
        {text:'Elastic peak equivalents are 186.83, 146.95, 117.66 and 95.66 MPa. The yield multipliers are 1.93, 2.45, 3.06 and 3.76. At the target life, the proportional load multipliers from the fatigue screen are 0.930, 1.183, 1.477 and 1.817.'},
        {text:'The 30 mm choice is the first passing diameter. With constant factors both multipliers scale as d³. Using the unrounded fatigue multiplier at 28 mm gives d ≥ 28[1.50/nlife(28)]^(1/3), about 28.14231 mm. At 28.14 mm the multiplier is only 1.49963. A diameter specified in 0.01 mm steps must reach at least 28.15 mm under these assumptions. The yield check already passes at 28 mm.'},
        {text:'At 28 mm with the revised factors the fatigue utilization falls to about 0.6044, giving n ≈ 1.65. For the revised elastic check, combine 1.53 × 58.00 MPa in bending with 1.5 × 20.88 MPa in shear. The equivalent peak is about 104.01 MPa and nᵧ ≈ 3.46. Thus both revised checks pass the illustrative 1.50 threshold at 28 mm. Confirm the revised fillet geometry, achievable finish, stress basis and applicable material data before relying on the improvement.'},
      ]},
  readings:[
    {title:'MIT 2.72, fatigue and modeling methods',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec04/',lookFor:'Separate the fatigue strength adjustment from the estimate of theoretical elastic concentration.'},
    {title:'Union College MER 419, shaft design',url:'https://rbb.union.edu/courses/mer419/content/data/Lectures/MER419%20L04%20Shaft%20Design.pdf',lookFor:'Compare the loads fixed in the housing with the stress history of a rotating point.'},
    {title:'MIT 3.11, fatigue',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_fatigue-1/',lookFor:'Read the axes and assumptions of a mean and alternating stress diagram.'},
  ],
} satisfies Week
