import figures from '../figures/fracture/05'
import type {Week} from '../types'

export default {
  figures,
  id:'05', title:'Fatigue initiation and stress–life data',
  question:'How should a fatigue coupon curve be used when a component sees a tensile mean stress and an actual notch?',
  goals:['Recover mean, amplitude and stress ratio from a signed load cycle.','Interpolate finite-life data on logarithmic axes and respect the endpoint definition.','Use an explicit notch and mean-stress convention while avoiding duplicate corrections.'],
  needs:['Stress reversal at a material point','Powers and logarithms','Ultimate strength and yield strength'],
  workshop:'08-04',
  sections:[
    {title:'Label the cycle and its endpoint',steps:[
        {text:'Under repeated loading, highly stressed surface regions can undergo localized cyclic plasticity even when nominal component stresses stay elastic. Slip localization, inclusions, surface damage and residual stresses can alter where a crack starts. The time to a small detectable crack can be a different quantity from total life to fracture.'},
        {text:'Start with signed stress at one material point over a repeatable cycle. Define mean stress, amplitude and the ratio R when the maximum is nonzero. The stress range is twice the amplitude.',math:String.raw`\sigma_m=\frac{\sigma_{\max}+\sigma_{\min}}{2},\qquad \sigma_a=\frac{\sigma_{\max}-\sigma_{\min}}2,\qquad R=\frac{\sigma_{\min}}{\sigma_{\max}}`},
        {text:'A fully reversed cycle has zero mean and R = −1. A cycle from zero to a positive peak has R = 0 and a positive mean equal to its amplitude. A constant tensile offset can preserve range while changing mean stress and the fatigue response.'},
      ]},
    {title:'Fit the part of the curve you can defend',steps:[
        {text:'An S–N curve associates stress with cycles to a defined endpoint at stated loading ratio, environment, surface condition and specimen preparation. Identify whether the ordinate is amplitude, range or maximum stress and whether the horizontal axis counts cycles or reversals.'},
        {text:'On a finite interval approximated by a straight line in log stress versus log cycles, interpolate using a power law. Subtract the two endpoint equations on log axes. The change ln(S₂/S₁) equals b ln(N₂/N₁), so the slope b is negative when longer life corresponds to lower amplitude. Inverting the fit amplifies fractional amplitude changes by a factor 1/b to first order.',math:String.raw`S=S_1\left(\frac{N}{N_1}\right)^b,\qquad b=\frac{\ln(S_2/S_1)}{\ln(N_2/N_1)},\qquad N=N_1\left(\frac{S}{S_1}\right)^{1/b}`},
        {text:'An interrupted specimen that has not failed is a runout. Keep its observed exposure as a lower bound on life. A runout at a particular stress cannot prove infinite life, and the line fitted between two higher stresses need not extrapolate through it.'},
      ]},
    {title:'Account for a notch and a tensile bias',steps:[
        {text:'For this week use an illustrative fatigue notch sensitivity q between zero and one. It maps a theoretical elastic concentration Kₜ to a fatigue factor Kf on nominal amplitude. Use the supplied mean-stress convention separately.',math:String.raw`K_f=1+q(K_t-1)`},
        {text:'Suppose the target curve is fully reversed, the effective tensile mean is supplied, and the exercise specifies a linear Goodman correction with ultimate strength Sᵤ. On the linear interaction diagram the ratios Kf σₐ,nominal/Sₑq and σₘ,eff/Sᵤ sum to one. Rearranging gives the equivalent fully reversed amplitude below. Require a positive denominator.',math:String.raw`S_{\rm eq}=\frac{K_f\sigma_{a,\rm nominal}}{1-\sigma_{m,\rm eff}/S_u}`},
        {text:'A curve already obtained on the production notch at the operating stress ratio may incorporate both effects. Repeating them changes its interpretation. Check peak elastic stress using the appropriate geometric or local stress model and consider strain life if the local response yields.'},
      ]},
  ],
  worked:[
    {title:'Compare two cycles of the same range',prompt:'Two unnotched specimens have stress limits of −160 to +160 MPa and −40 to +280 MPa respectively. Compare their equivalent amplitudes using the stated tensile-mean correction with Sᵤ = 600 MPa.',
      steps:[
        {text:'Both specimens are unnotched in this comparison, so use Kf = 1. Both amplitudes equal 160 MPa. Mean stresses are 0 and 120 MPa.'},
        {text:'The first equivalent amplitude is 160 MPa. For the second it is 160/(1 − 120/600) = 200 MPa.'},
        {text:'A decreasing fully reversed S–N curve therefore predicts a shorter life for the second cycle under this model.'},
      ],check:'The second ratio is −40/280 ≈ −0.143. Its peak stress is larger even though the ranges match.'},
    {title:'Interpolate a finite-life curve',prompt:'Two fully reversed data points give 400 MPa at 10000 cycles and 200 MPa at one million cycles to the same endpoint. Estimate the life at 250 MPa. Assume log stress varies linearly with log life between the two points.',
      steps:[
        {text:'The exponent is ln(200/400)/ln(1000000/10000) ≈ −0.150515.'},
        {text:'Inverting gives 10000(250/400)^(1/b) ≈ 227062 cycles.'},
        {text:'Predict the sensitivity to a 10% increase in the equivalent amplitude with the same slope.',program:{source:String.raw`from math import log
b = log(0.5) / log(100)
ratio = 1.1**(1/b)
print(round(ratio, 3))`,output:'0.531',explain:'A 10% amplitude increase reduces the estimated life to a little over half. The negative inverse slope controls this amplification.'}},
      ],check:'The geometric midpoint stress √(400 × 200) ≈ 282.84 MPa corresponds to 100000 cycles. A lower stress of 250 MPa should predict more cycles.'},
    {
      title:"How far can the entire tension cycle scale?",
      prompt:"A notched test strip runs at a fixed minimum-to-maximum nominal stress ratio of 0.20. At the chosen initiation life, a smooth fully reversed reference has amplitude 210 MPa. For this exercise multiply nominal amplitude by Kf = 1.50 and nominal mean by Kt = 1.80. Use a linear Goodman screen with ultimate strength 630 MPa. What nominal maximum lies on the line? Check the elastic peak against 450 MPa yield.",
      steps:[
        {text:"Call the unknown maximum x in MPa. As x changes, holding the stress ratio fixed makes the mean change with the amplitude.",math:"\\sigma_a=(x-0.20x)/2=0.40x,\\qquad \\sigma_m=(x+0.20x)/2=0.60x"},
        {text:"Apply the two specified factors to their respective terms. Both contributions use the same load scale.",math:"\\frac{0.60x}{210}+\\frac{1.08x}{630}=1\\quad\\Rightarrow\\quad x=218.75\\ \\mathrm{MPa}"},
        {text:"For the local elastic peak use the geometric factor on the full maximum. The fatigue amplitude factor is an empirical correction for initiation.",math:"\\sigma_{\\max,\\mathrm{local}}=1.80(218.75)=393.75\\ \\mathrm{MPa}<450\\ \\mathrm{MPa}"},
      ],
      check:"The corrected alternating term uses 131.25 MPa. The mean term uses 236.25 MPa. They occupy 62.5% and 37.5% of the two intercepts. A fixed preload would change the scaling.",
    },
  ],
  practice:[
    {kind:'number',label:'Stress amplitude',unit:'MPa',value:165,abs:0.05,slips:[
        {value:330,feedback:'This is the full stress range. Amplitude is half the range.'},
      ],prompt:'A surface point experiences −90 MPa at the minimum and +240 MPa at the maximum. Find the stress amplitude.',hint:'Preserve the sign of the negative minimum in the subtraction.',
      solution:[
        {text:'The difference is 240 − (−90) = 330 MPa.'},
        {text:'Half of that range is 165 MPa.'},
      ],check:'The mean is 75 MPa and 75 ± 165 MPa reproduces both extrema.'},
    {kind:'number',label:'Fatigue notch factor',unit:'',value:1.9,abs:0.002,slips:[
        {value:1.5,feedback:'Multiplying q by Kₜ directly fails to return one at zero sensitivity.'},
      ],prompt:'A geometric stress concentration is 2.5 and the supplied fatigue notch sensitivity is 0.60. Find Kf under the linear sensitivity model.',hint:'Interpolate between a fatigue factor of one and the geometric concentration.',
      solution:[
        {text:'The concentration above the smooth reference is 2.5 − 1 = 1.5.'},
        {text:'Apply 60% of this excess and add one to get 1.90.'},
      ],check:'The result lies between unity and the full theoretical concentration.'},
    {kind:'choice',correct:2,options:[
        {text:'Record failure at two million cycles.',feedback:'The end of observation does not establish that failure occurred.'},
        {text:'Remove the specimen from the data set.',feedback:'Its survival through the observed interval is useful information.'},
        {text:'Mark two million cycles as right-censored.',feedback:'The life exceeds the recorded exposure, with the failure time unknown.'},
      ],prompt:'A test ends as scheduled after two million cycles. A specimen is still intact. How should it enter a life-data set?',hint:'Decide what is known about the actual failure time.',
      solution:[
        {text:'Retain stress, stress ratio, environment and the reason the test ended.'},
        {text:'Use a method that includes survival contributions for censored records. Investigate whether stopping was related to emerging damage.'},
      ],check:'An intact specimen bounds its own life. It does not establish an endurance limit for the population.'},
    {kind:'number',label:'Equivalent reversed amplitude',unit:'MPa',value:225,abs:0.05,slips:[
        {value:180,feedback:'This is the corrected amplitude before accounting for the tensile mean.'},
      ],prompt:'A component has nominal stress amplitude 120 MPa and fatigue factor Kf = 1.5. Its effective tensile mean is supplied as 120 MPa. With Sᵤ = 600 MPa, find the equivalent fully reversed amplitude by the stated Goodman model.',hint:'Apply the notch correction to nominal amplitude once. The mean has already been supplied at the intended effective level.',
      solution:[
        {text:'The effective amplitude is 1.5(120) = 180 MPa.'},
        {text:'Divide by 1 − 120/600 = 0.80 to obtain 225 MPa.'},
      ],check:'A zero effective mean would return 180 MPa.'},
  ],
  assignment:{title:'Compare two surface treatments without counting an effect twice',brief:'An unnotched fully reversed reference gives 400 MPa at 10000 cycles and 200 MPa at one million cycles to a specified crack-initiation criterion. For an actual part, nominal stress amplitude is 120 MPa, Sᵤ = 600 MPa and measured effective tensile mean is 120 MPa. An untreated notch uses Kf = 1.6. A revised detail uses Kf = 1.5 at the same effective mean. Apply the stated correction and interpolate on log–log axes. Assume local elastic behavior and matching material data.',
    deliverables:['Estimate equivalent amplitudes and lives for both designs. Compare them with 350000 required cycles.','A supplier instead offers a curve for the revised geometry under the exact nominal loading ratio. State which factors need rechecking before using it.','Explain what additional evidence is needed to make a reliability statement or infer remaining cycles on a part with an existing crack.'],
    review:[
        {text:'The equivalent amplitudes are 192/0.80 = 240 MPa and 180/0.80 = 225 MPa. The fitted exponent is about −0.150515.'},
        {text:'The estimates are about 297804 and 457246 cycles. Only the revised detail clears 350000 on the stated deterministic model. At the required 350,000 cycles the interpolated reference amplitude is about 234.24 MPa, between 240 and 225 MPa. This independent stress comparison gives the same ranking. The 6.25% amplitude reduction raises the life estimate by about 53.5%.'},
        {text:'Check the supplier’s stress definition, treatment, residual stresses, geometry, stress ratio and endpoint. A matching nominal component curve may already include notch and mean effects.'},
        {text:'Scatter, sampling, confidence and survival assumptions are missing from a reliability claim. A part with an existing crack needs its actual defect state and a crack-growth assessment. Initiation life cannot simply be restarted.'},
      ]},
  readings:[
    {title:'MIT 2.002, high-cycle fatigue',url:'https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/resources/lec21_notes/',lookFor:'Compare loading histories and stress conventions for a high-cycle estimate.'},
    {title:'MIT 3.35, the total life approach',url:'https://ocw.mit.edu/courses/3-35-fracture-and-fatigue-fall-2003/resources/total_life/',lookFor:'Identify the difference between total-life measurements and crack-growth data.'},
    {title:'MIT 3.11, fatigue',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_fatigue-1/',lookFor:'Locate mean-stress and notch effects in a stress–life design approach.'},
  ],
} satisfies Week
