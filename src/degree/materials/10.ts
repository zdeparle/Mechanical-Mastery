import figures from '../figures/materials/10'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'10', title:'Fatigue and the growth of a crack',
  question:'A component sees the same peak stress in every test. Why could changing the minimum stress substantially change the result?',
  goals:['Separate range, amplitude, mean and stress ratio.','Calculate cumulative usage from a stated coupon model.','Integrate a crack-growth law and identify where it should stop.'],
  needs:['The opening-mode stress intensity factor.','Definite integrals of powers and logarithms.'],workshop:'08-04',
  sections:[
    s('Read a cycle from two endpoints',
      t('Keep tension positive. The range is peak minus minimum. The amplitude is half that range. The mean centers the cycle. The stress ratio R divides the minimum by the maximum when the maximum is nonzero.',String.raw`\Delta\sigma=\sigma_{\max}-\sigma_{\min},\quad \sigma_a=\frac{\Delta\sigma}{2},\quad \sigma_m=\frac{\sigma_{\max}+\sigma_{\min}}2,\quad R=\frac{\sigma_{\min}}{\sigma_{\max}}`),
      t('Identical peaks can hide different ranges and means. A fully reversed test has R = −1. A zero-to-tension test has R = 0. Data plotted against amplitude at one ratio need justification before use at another. Surface state, environment and specimen geometry matter too.'),
      t('An S–N record connects a cyclic stress measure to a defined life endpoint. A test stopped without failure supplies a lower bound for that specimen’s life. Treating every such runout as an exact failure biases an analysis.')),
    s('Budget cycles with a stated rule',
      t('For repeated blocks a linear damage model sums the cycles n at each level divided by the corresponding constant-amplitude life N. A common classroom marker is D = 1. This is an empirical usage index.',String.raw`D=\sum_i\frac{n_i}{N_i}`),
      t('The sum is unchanged if the order of two blocks is reversed. Real histories can have sequence effects, residual stresses and overload retardation. A calculation that cannot represent order cannot prove order is irrelevant.'),
      t('If a crack is already measured, a full-life coupon curve can include an initiation period the component has already spent. Separate the definition of the starting state from the criterion for the end of the estimate.')),
    s('Accumulate growth as the driving range changes',
      t('For a tensile cycle with a fixed geometry factor, neglecting crack closure, the intensity range is YΔσ√(πa). In an intermediate growth regime a fitted Paris law may describe extension per cycle. Match the length, stress and cycle units used to determine C.',String.raw`\frac{da}{dN}=C(\Delta K)^m,\qquad \Delta K=Y\Delta\sigma\sqrt{\pi a}`),
      t('Integrate the inverse rate over crack depth to estimate cycles between measured endpoints. For constant Y and stress range, the integrand is proportional to a raised to −m/2. At m = 2, take the final depth divided by the initial depth. The integral is the natural logarithm of that dimensionless ratio. At m = 3 it gives twice the difference between the initial and final inverse square roots of depth.',String.raw`N=\frac{1}{C(Y\Delta\sigma\sqrt{\pi})^m}\int_{a_i}^{a_f}a^{-m/2}\,da`),
      t('Check proximity to the assumed fracture limit with K at peak load. Check the growth-fit range at both endpoints. Thresholds, crack closure, short cracks, changing geometry and rapid final growth require other evidence. A classroom life estimate cannot set an inspection interval by itself.')),
    {title:'How far does a growth fit actually reach?',steps:[
      {text:'A classroom fit uses dimensionless depth u = a/(1 mm) for a crack in cyclic tension. At fixed stress ratio and geometry, let ΔK = 5√u and Kₘₐₓ = 12√u, both in MPa·√m. The growth fit covers ΔK from 4 to 7.5 MPa·√m. A separate peak screen is 24 MPa·√m.'},
      {text:'How many cycles would take the crack from 1 to 3 mm? At the start both checks pass. Growth increases both measures. The upper fit boundary comes first.',
        math:'u_{\\rm fit}=(7.5/5)^2=2.25,\\qquad u_{\\rm peak}=(24/12)^2=4'},
      {text:'For exponent 2.5 the fitted rate is proportional to u raised to 5/4. Suppose the calibrated rate of u at u = 1 is 2 × 10⁻⁵ per cycle. Count cycles only to the first boundary.',
        math:'\\begin{aligned}N&=\\frac{1}{2\\times10^{-5}}\\int_1^{2.25}u^{-5/4}\\,du\\\\&=200000(1-2.25^{-1/4})\\approx36701\\ \\text{cycles}\\end{aligned}'},
      {text:'The peak intensity there is 18 MPa·√m. Growth can still occur beyond that depth. The growth data end at 2.25 mm, leaving the requested cycle count to 3 mm unresolved.'}
    ]}
  ],
  worked:[
    ex('Compare equal peaks','Cycle A spans 20 to 140 MPa. Cycle B spans 80 to 140 MPa. Compare amplitudes and means.',[
      t('A has range 120 MPa, amplitude 60 MPa and mean 80 MPa. B has range 60 MPa, amplitude 30 MPa and mean 110 MPa.'),
      t('At the same crack size and fixed Y, the nominal ΔK in A is twice that in B. Their K maxima match.')],
      'Growth rates need comparable R-dependent data. Matching peaks alone is insufficient.'),
    ex('Count a repeated block','A block contains 6000 cycles at a level with reference life 60,000 cycles and 20,000 at a level with reference life 400,000. Estimate linear usage per block.',[
      t('The first portion uses 0.100. The second adds 0.050. The total is 0.150 per block.'),
      t('Six full blocks sum to 0.900. The seventh block needs another 0.100 to reach the marker. If the 60,000-life level comes first, 6000 more cycles reach it. In reverse order the 20,000 long-life cycles contribute 0.050 and 3000 short-life cycles supply the rest.')],
      'A ratio of 1/0.15 is a block-equivalent estimate. It does not specify the actual cycle within a block.'),
    ex('Integrate a special case','For a fitted growth law da/dN = C(ΔK)ᵐ use m = 2 and C = 2.00 × 10⁻¹⁰ when a is in metres and ΔK in MPa·√m. Assume Y = 1 and Δσ = 100 MPa for growth from a = 1 mm to a = 4 mm, entirely within the fit. How many cycles does the model predict? Compare the two successive doublings in a.',[
      t('The rate is proportional to a. The inverse integral gives ln(4/1)/(2 × 10⁻¹⁰ × 100² × π).'),
      t('The result is about 220,636 cycles. Each doubling takes the same modeled number of cycles.')],
      'Multiplying the full length interval by the reciprocal initial rate would overestimate the life.')
  ],
  practice:[
    num('A stress record ranges from −30 MPa to +130 MPa. Find the alternating amplitude.','Amplitude','MPa',80,.05,'Halve the difference, keeping the sign on the minimum.',[
      t('The range is 130 − (−30) = 160 MPa. Its half is 80 MPa.')],
      'The mean is 50 MPa.',[[160,'That is the full range.']]),
    num('A block has 4000 cycles at a reference life of 100,000 and 8000 at a reference life of 200,000. Find the linear usage index.','Usage','',.08,.0001,'Sum two fractions using matching levels.',[
      t('The two fractions are 0.040 and 0.040, for D = 0.080.')],
      'The index is dimensionless.'),
    decide('For an existing crack in cyclic tension, compare the Paris growth model with the monotonic opening-mode fracture criterion. Which stress-intensity measure belongs in each?',[
      ['Range for growth and range for fracture.','Two load histories can have the same range and different peaks.'],['Peak for growth and peak for fracture.','A peak contains no information about cycle range.'],['Range for growth and peak for fracture.','The two models ask different questions.']],2,'Compare the variables in the two criteria.',[
      t('The Paris law here is fitted to ΔK. The monotonic fracture comparison uses KI at maximum load.')],
      'Account for closure or a changed stress ratio when required by the data.'),
    num('Use the Paris law with C = 1.00 × 10⁻¹¹ and m = 3, giving metres per cycle when ΔK is entered in MPa·√m. At ΔK = 8.00 MPa·√m, find the instantaneous rate.','Growth rate','m/cycle',5.12e-9,5e-12,'Cube the numerical intensity range before multiplying by C.',[
      t('Use the supplied intensity range in MPa·√m. Cubing 8 gives 512, so the instantaneous rate is 512 × 10⁻¹¹ m/cycle, or 5.12e-9 m/cycle.')],
      'That is 5.12 nm/cycle at this particular crack length.')
  ],
  assignment:assignment('Compare a growth fit to its endpoints','For a tensile teaching cycle, use stress minimum 20 MPa and maximum 100 MPa. Use the Paris law da/dN = C(ΔK)ᵐ with Y = 1, m = 3 and C = 1.00 × 10⁻¹¹ for growth in metres per cycle and intensity in MPa·√m. Ignore crack closure. A fit covers ΔK from 4 to 10 MPa·√m at this stress ratio. Model growth from 1 to 4 mm. Compare maximum K against a supplied 18 MPa·√m screening level.',
    ['Check both endpoints against the fitted range and the fracture screen.','Integrate the inverse rate and report cycles across the interval.','Compare with an estimate based on holding the initial rate fixed. Explain why neither calculation alone defines an inspection plan.'],
    [t('The stress range is 80 MPa. ΔK increases from 4.48 to 8.97 MPa·√m. Maximum K increases from 5.60 to 11.21 MPa·√m. Both quantities increase with √a, so checking the endpoints covers the interval. The complete ΔK interval lies within the growth fit and peak K remains below the separate screening level.'),
     t('The integral of a to the power −3/2 gives twice the difference of inverse square roots. The result is about 1.109 × 10⁶ cycles.',String.raw`N=\frac{2(a_i^{-1/2}-a_f^{-1/2})}{C(80\sqrt{\pi})^3}`),
     t('At 1 mm the rate is about 9.02 × 10⁻¹⁰ m/cycle. Holding it fixed gives about 3.33 × 10⁶ cycles, three times the integrated result. Growth accelerates. Real decisions need load variability, sizing uncertainty, detection probability and applicable fracture and inspection criteria.')]),
  readings:[reading("MIT OpenCourseWare · Fatigue","https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/f678e01017186c53d45845ad93c07938_MIT3_11F99_fatigue.pdf",'Compare the life endpoint on an S–N plot with the growth interval in a Paris-law estimate.'),reading("MIT OpenCourseWare · Mechanical behavior of materials","https://ocw.mit.edu/courses/3-032-mechanical-behavior-of-materials-fall-2007/pages/lecture-notes/",'Use the fatigue lectures to examine how loading history changes interpretation.')]
} satisfies Week
