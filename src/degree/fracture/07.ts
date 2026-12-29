import figures from '../figures/fracture/07'
import type {Week} from '../types'

export default {
  figures,
  id:'07', title:'Crack growth and remaining cycles',
  question:'A crack has already been measured. How many cycles does a calibrated growth model predict before a specified size is reached?',
  goals:['Separate maximum intensity from its cyclic range.','Integrate a Paris-type law over a specified crack interval with matched units.','Test growth predictions against calibration bounds and uncertainty in starting size.'],
  needs:['Stress intensity and load ratio','Power-law integration','Cycles and reversals'],
  workshop:'02-04',
  onPaper: {
    after:"Invert rate to count cycles",
    title:"A short high-range block",
    ask:"A simulated crack takes 88,000 low-range cycles to grow between two fixed depths. How many cycles would repeating three low cycles and one high cycle take? At any given depth the high intensity range is twice the low range. Use da/dN = C(ΔK)³ with the same C, a common stress ratio, an open crack, no history effects and continuous growth within each block. Both duties remain inside calibration and below other limits.",
    steps:[
      {text:"Let f(a) be the positive low-range growth rate at depth a. Count progress in equivalent low cycles instead of adding crack increments measured at different depths.",
        math:"\\begin{aligned}L(a)&=\\int_{a_0}^{a}\\frac{d\\alpha}{f(\\alpha)}\\\\\\frac{dL}{dN}&=\\frac{da/dN}{f(a)}\\end{aligned}"},
      {text:"A low cycle advances this count by one. A high cycle advances it by eight at every depth. Each four-cycle block therefore contributes eleven equivalent low cycles.",
        math:"\\frac{C(2\\Delta K)^3}{C(\\Delta K)^3}=8"},
      {text:"The endpoint lands exactly at a block boundary. There is no fractional final block to resolve.",
        math:"88000/11=8000\\ \\text{blocks},\\qquad N=32000\\ \\text{cycles}"},
    ],
    verify:"The history contains 24,000 low cycles and 8000 high cycles, worth 24,000 + 64,000 = 88,000 low cycles. Averaging the intensity ranges first would give 88,000/1.25³ = 45,056 cycles and miss the cubic weighting.",
  },
  sections:[
    {title:'Start at the observed defect',steps:[
        {text:'A propagation calculation begins with an existing crack length a₀. The growth variable might be depth from a surface, half-length of a central crack or another calibrated dimension. Keep the same convention when interpreting measurements and the geometry factor.'},
        {text:'For proportional tensile loading with fixed crack geometry over a single cycle, compute maximum and minimum intensities from the respective stresses. Their difference is the cyclic range. Use peak intensity for the separate fracture criterion.',math:String.raw`K_{\max}=Y(a)\sigma_{\max}\sqrt{\pi a},\qquad \Delta K=Y(a)(\sigma_{\max}-\sigma_{\min})\sqrt{\pi a}`},
        {text:'These formulas use an open-crack elastic description. Compressive parts of the cycle, residual stress and closure can change the effective driving range. Use data corresponding to the actual stress ratio, environment, frequency, material and geometry where applicable.'},
      ]},
    {title:'Invert rate to count cycles',steps:[
        {text:'Over a calibrated intermediate growth regime, a Paris-type fit uses da/dN = C(ΔK)ᵐ. If a is in metres and ΔK in MPa·√m, the numerical coefficient must produce metres per cycle for those inputs. If ΔK stays in MPa·√m but da/dN is reported in mm/cycle, multiply the metre-based C by 1,000. If ΔK changes to MPa·√mm too, divide that new coefficient by (√1,000)ᵐ to offset the change in the input.'},
        {text:'Use dN = da divided by the local rate. Integrate from the measured dimension to a specified end dimension. This is a sum of small lengths divided by local rates. An arithmetic average of endpoint rates need not give the correct time.',math:String.raw`N=\int_{a_0}^{a_f}\frac{da}{C[\Delta K(a)]^m}`},
        {text:'For m = 3, constant stress range and constant Y, substitute a square-root dependence and integrate a to the power −3/2. The antiderivative of a to the power −3/2 is −2/√a. Its negative sign reverses the order of the endpoint terms, so a larger terminal crack gives a positive cycle count.',math:String.raw`N=\frac{2(a_0^{-1/2}-a_f^{-1/2})}{C(Y\Delta\sigma\sqrt{\pi})^3}`},
        {text:'A numerical calculation can instead integrate the reciprocal rate using small increments of crack length. Predict whether the second equal-length increment below costs more or fewer cycles than the first.',program:{source:String.raw`from math import pi, sqrt
def life(a, b):
    c = 1e-11*(100*sqrt(pi))**3
    return round(2*(1/sqrt(a)-1/sqrt(b))/c)
print(life(0.001, 0.002), life(0.002, 0.003))`,output:'332671 147379',explain:'The second millimetre grows faster. The crack starts it at a larger stress intensity range.'}},
      ]},
    {title:'Which growth exponent gives equal cycles for equal size ratios?',steps:[
      {text:'Use an illustrative open-crack fit with m = 2, Y = 1.10, tensile stress range 110 MPa and stress ratio 0.10. In the specified regime, da/dN in m/cycle equals 2 × 10⁻¹⁰ times the square of ΔK entered in MPa·√m.'},
      {text:'For depths from 0.90 to 3.60 mm the intensity range rises from 6.43 to 12.87 MPa·√m. This lies within a stipulated fit from 6 to 13 at that ratio. Peak intensity reaches 14.30 MPa·√m, below a separate exercise cutoff of 15.'},
      {text:'Squaring the square root of depth gives a rate proportional to depth. Divide by a before integrating.',
        math:'\\begin{aligned}\\frac{da}{dN}&=Ha,\\quad H=2\\times10^{-10}\\pi(1.10\\times110)^2\\\\N&=\\frac{\\ln(a_f/a_0)}{H}\\end{aligned}'},
      {text:'Here H ≈ 9.1992 × 10⁻⁶ per cycle. Each doubling takes about 75,349 cycles. The second covers twice the distance at twice the corresponding rates. A log of the ratio also keeps the argument dimensionless.'}
    ]},
    {title:'Select an endpoint before integrating',steps:[
        {text:'An endpoint may be an inspection threshold, a geometric limit, a limit on nominal section stress, a calibrated maximum growth rate or an intensity criterion. Check which occurs first. Data from an intermediate regime cannot by themselves predict through final rapid fracture.'},
        {text:'Small cracks and growth near threshold can deviate from a long-crack power law. At high peak intensity, growth may accelerate beyond the calibrated curve. A change of stress ratio or an overload may alter later closure and invalidate a simple sequence-independent prediction.'},
        {text:'A useful result includes the measured starting interval, the terminal condition, model range and sensitivity. Do not interpret an illustrative deterministic count as a guaranteed replacement interval.'},
      ]},
  ],
  worked:[
    {title:'Compute a local growth rate',prompt:'An open edge crack has depth 2 mm, Y = 1.12 and a tensile stress cycle from 30 to 150 MPa. Take C = 10⁻¹¹ and m = 3 with ΔK in MPa·√m and extension in m/cycle. Evaluate the initial rate.',
      steps:[
        {text:'Range is 150 − 30 = 120 MPa. The intensity range is 1.12(120)√(π × 0.002) ≈ 10.653 MPa·√m.'},
        {text:'Rate is 10⁻¹¹(10.653)³ ≈ 1.209 × 10⁻⁸ m/cycle, or about 0.0121 μm/cycle.'},
        {text:'Peak intensity is about 13.32 MPa·√m. It is larger than the range because minimum tension stays positive.'},
      ],check:'Doubling the crack depth at the same load would multiply this fitted rate by (√2)³ ≈ 2.83 while the fit remains applicable.'},
    {title:'Compare constant and changing rates',prompt:'Continue the preceding 2 mm crack to 6 mm using the same Y, C, m and stress range. Assume the fit applies from 9 to 20 MPa·√m and that no other endpoint intervenes.',
      steps:[
        {text:'The final range is about 18.45 MPa·√m. Both endpoints are inside the stated interval and the range increases monotonically.'},
        {text:'Substitute 0.002 and 0.006 m into the integrated expression to obtain about 139821 cycles.'},
        {text:'Dividing 0.004 m by the initial rate alone gives roughly 331000 cycles. That estimate ignores the increase in driving force as the crack advances.'},
      ],check:'Using the higher final rate throughout would give about 63700 cycles. The integrated estimate lies between these two constant-rate bounds.'},
    {
      title:"When does a constant-range test lose control?",
      prompt:"A simulation aims to hold the opening intensity range at 14 MPa·√m as an edge crack grows from 3 to 9 mm. Take Y = 1.15 and an open crack at a fixed positive stress ratio. The available tensile stress range is 80 to 160 MPa. At the target, use da/dN = 10⁻¹¹(ΔK)³ in m/cycle with ΔK in MPa·√m. Assume continuous growth within calibration and no competing limit. How long can the target be held?",
      steps:[
        {text:"As the crack grows, the stress range must decrease. At the initial depth it is about 125.40 MPa, inside the available interval.",math:"\\Delta\\sigma(a)=\\frac{14}{1.15\\sqrt{\\pi a}}\\qquad (a\\ \\mathrm{in\\ m})"},
        {text:"The lower command limit is reached before 9 mm. Invert the intensity relation at 80 MPa and retain the unrounded depth.",math:"a_*=\\frac{1}{\\pi}\\left(\\frac{14}{1.15(80)}\\right)^2\\ \\mathrm m\\approx7.371\\ \\mathrm{mm}"},
        {text:"While control holds, growth proceeds at a constant 2.744 × 10⁻⁸ m per cycle. The model reaches the lower command limit at about 159,296 cycles.",math:"N_*=\\frac{a_*-0.003}{10^{-11}(14)^3}"},
      ],
      check:"At 9 mm, holding the target would require 72.40 MPa. At 80 MPa the intensity range would rise. If the same growth law still applied, the constant-rate extrapolation would overstate the remaining interval.",
    },
  ],
  practice:[
    {kind:'number',label:'Growth per cycle',unit:'μm/cycle',value:0.08,abs:0.0002,slips:[
        {value:0.00008,feedback:'This numerical value is in mm/cycle. The requested length is micrometres.'},
      ],prompt:'A Paris fit uses C = 10⁻¹¹, exponent 3, intensity range in MPa·√m and growth in m/cycle. At a range of 20 MPa·√m within calibration, find growth in μm/cycle.',hint:'Compute the rate in metres first and then use the micrometre conversion.',
      solution:[
        {text:'The rate is 10⁻¹¹(20³) = 8 × 10⁻⁸ m/cycle.'},
        {text:'Multiplying by one million gives 0.080 μm/cycle.'},
      ],check:'At a constant rate this would add 80 μm over 1000 cycles. A growing crack need not maintain that rate.'},
    {kind:'number',label:'Intensity range',unit:'MPa·√m',value:11.209982,abs:0.01,slips:[
        {value:13.452,feedback:'This is peak intensity from 120 MPa. The growth fit asks for the cyclic range.'},
      ],prompt:'A central through crack is 8 mm tip to tip in a wide sheet with Y = 1. Stress varies from 20 to 120 MPa in tension. Find ΔK.',hint:'Use half-length and the difference of the peak and minimum tensile stresses.',
      solution:[
        {text:'The crack half-length is 0.004 m and stress range is 100 MPa.'},
        {text:'Thus ΔK = 100√(π × 0.004) ≈ 11.210 MPa·√m.'},
      ],check:'Minimum intensity is about 2.242 MPa·√m, accounting for the difference from the peak.'},
    {kind:'choice',correct:1,options:[
        {text:'Quantitative estimates throughout the extended interval.',feedback:'Algebraic continuation does not demonstrate that the growth mechanism follows the same curve.'},
        {text:'Conditional estimates only from 8 to 20 MPa·√m.',feedback:'The fitted intermediate regime can be evaluated over its stated domain if other conditions match.'},
        {text:'Zero growth whenever the range drops below 8 MPa·√m.',feedback:'The lower end of a calibration interval is not necessarily a physical threshold.'},
      ],prompt:'A growth fit covers ΔK from 8 to 20 MPa·√m. A proposed calculation at the same stress ratio and material conditions extends from 6 to 27 MPa·√m. What does this fit support?',hint:'Compare the driving-force interval at both crack sizes with the calibration domain.',
      solution:[
        {text:'Locate the crack sizes corresponding to 8 and 20 MPa·√m under the given loading.'},
        {text:'Evaluate only the supported interval with this law and obtain data or a justified model for the two missing regimes.'},
      ],check:'Check peak intensity and net-section demand independently throughout the proposed interval.'},
    {kind:'number',label:'Cycles for the interval',unit:'load cycles',value:567904,abs:15,slips:[
        {value:1135808,feedback:'The terminal inverse-square-root term is half the starting value. Keep both terms in the difference.'},
      ],prompt:'Use Y = 1, tensile stress range 100 MPa, m = 3 and C = 10⁻¹¹ for growth in m/cycle with ΔK in MPa·√m. Find cycles from a = 1 to 4 mm assuming the fit covers that interval.',hint:'Convert both crack dimensions to metres before using their inverse square roots.',
      solution:[
        {text:'The numerator is 2(1/√0.001 − 1/√0.004) ≈ 31.623 in inverse square root metres.'},
        {text:'The denominator is 10⁻¹¹(100√π)³. Dividing yields about 567904 cycles.'},
      ],check:'The intensity range doubles over the interval and the terminal rate is eight times the initial rate.'},
  ],
  assignment:{title:'Quantify the value of sizing accuracy',brief:'A crack-depth estimate lies between 2 and 3 mm. Analyze propagation to a separate 8 mm reporting threshold using Y = 1.2, stress ratio R = 0.20, stress range 100 MPa and the same m = 3, C = 10⁻¹¹ metre-based fit. Assume calibration for ΔK from 9 to 22 MPa·√m and a separate illustrative peak criterion of 30 MPa·√m. Consider a second duty with 110 MPa range at unchanged R.',
    deliverables:['Check intensity range and peak intensity over the entire domain of both duties.','Compute the range of cycle counts for the two possible initial sizes at the original duty. Compare predicted cycles over 2 to 4 mm and 4 to 8 mm.','Recalculate at 110 MPa by scaling. Identify which variables deserve verification before turning the estimate into an inspection plan.'],
    review:[
        {text:'With fixed Y and positive stress range, ΔK rises monotonically with size. The original intensity ranges span about 9.512 to 19.024 MPa·√m, and the increased duty spans 10.463 to 20.926. Divide by 1 − R = 0.8 to get maximum peak intensities of about 23.78 and 26.16 MPa·√m. Both screens hold within the stated model.'},
        {text:'At 100 MPa the cycle estimate spans about 147101 cycles from 3 mm to 232389 cycles from 2 mm. The first 2 mm increment from 2 to 4 mm takes about 136131 cycles. The remaining 4 mm takes about 96,259 cycles. Doubling both crack bounds multiplies the reciprocal-square-root difference by 1/√2. This explains why twice the extension takes fewer cycles in the second interval.'},
        {text:'At unchanged size limits, scale by (100/110)³ ≈ 0.7513. The new estimates are about 110519 to 174598 cycles.'},
        {text:'Verify flaw size and detection capability, geometry-factor variation, loading ratio and local environment. The 8 mm reporting threshold is a chosen endpoint and does not itself establish a qualified inspection interval.'},
      ]},
  readings:[
    {title:'MIT 3.35, fatigue crack growth',url:'https://ocw.mit.edu/courses/3-35-fracture-and-fatigue-fall-2003/resources/fatigue_crack_growth/',lookFor:'Identify the intermediate growth regime and the mechanisms affecting its limits.'},
    {title:'MIT 2.002, defect-tolerant fatigue and maintenance',url:'https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/resources/lec20_notes/',lookFor:'Connect a calibrated growth calculation to defect-tolerant design.'},
    {title:'MIT 3.11, fatigue',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_fatigue-1/',lookFor:'Compare initiation and propagation definitions of fatigue exposure.'},
  ],
} satisfies Week
