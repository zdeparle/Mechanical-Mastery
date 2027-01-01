import figures from '../figures/fracture/06'
import type {Week} from '../types'

export default {
  figures,
  id:'06', title:'Strain life and variable amplitude duty',
  question:'A startup yields a notch locally while thousands of smaller cycles follow. Which strain ranges should be counted and how much exposure does each consume?',
  goals:['Partition stabilized strain amplitude into elastic and plastic contributions.','Extract a nested cycle from a closed repeating history.','Accumulate a damage estimate from matched constant-amplitude data and identify sequence effects it misses.'],
  needs:['Elastic and plastic strain','Reversals and full cycles','Negative exponents and sums'],
  workshop:'08-04',
  sections:[
    {title:'Start with a local stabilized loop',steps:[
        {text:'When a local region yields during cycling, nominal stress can miss the deformation that controls initiation. In a controlled cyclic test, a stabilized stress–strain loop gives the total strain range between reversals and the associated stress range. Its width contains a plastic contribution.'},
        {text:'Define amplitudes as half ranges. For a uniaxial loop with elastic unloading modulus E, subtract the elastic amplitude from total strain amplitude to estimate plastic strain amplitude.',math:String.raw`\varepsilon_a=\frac{\Delta\varepsilon}{2},\qquad \varepsilon_{a,e}=\frac{\Delta\sigma}{2E},\qquad \varepsilon_{a,p}=\varepsilon_a-\varepsilon_{a,e}`},
        {text:'Use matched local data. Dividing an elastic stress concentration estimate by E after predicted yielding can give a misleading local strain. A cyclic material model, measurement or justified notch approximation may be needed.'},
      ]},
    {title:'Map strain amplitude to reversals',steps:[
        {text:'A common fully reversed strain–life representation combines a strength term and a ductility term. Nf is cycles to the stated test endpoint and 2Nf counts reversals. The four fitted constants are material and test specific.',math:String.raw`\varepsilon_a=\frac{\sigma_f'}{E}(2N_f)^b+\varepsilon_f'(2N_f)^c`},
        {text:'Typically both exponents are negative and c is more negative than b. At short life the plastic term can dominate. For positive fitted prefactors and negative exponents, the predicted amplitude decreases strictly with life. Find two permitted lives whose predictions bracket the measured strain. Try their geometric mean to split the interval equally on a log scale. If predicted strain is high, keep the longer-life half. Otherwise keep the shorter-life half.'},
        {text:'When actual mean stress differs from the test, use a supported correction or appropriate data. Do not assume a strain-controlled test has the same mean stress history as a load-controlled part. Cyclic relaxation may change the stress over time.'},
      ]},
    {title:'Which half of the strain–life interval should you keep?',steps:[
      {text:'A stabilized, fully reversed coupon loop spans 0.60% total strain. Its amplitude is 0.0030. In a synthetic calibration let m count reversals to a specified indication. Both terms apply between 4000 and 16,000 reversals.',
        math:'\\varepsilon_a(m)=0.006m^{-0.15}+0.14m^{-0.55}'},
      {text:'At the low count the fit predicts 0.003191. At the high count it gives 0.002087. Both terms decrease, so one and only one solution lies inside. To halve the interval in log count, take its geometric mean.'},
      {text:'At 8000 reversals the predicted amplitude is 0.002557, below the target. Keep the shorter-life interval. Its next midpoint is about 5657 reversals and still gives too little strain. At the following midpoint of about 4757 the prediction rises to 0.003014.'},
      {text:'Continuing gives about 4826 reversals, or 2413 cycles. The two contributions are 0.001681 and 0.001319. Their sum recovers the amplitude. Substituting 2413 into the reversal formula would count only half the intended exposure.'}
    ]},
    {title:'Reduce the duty record without losing important excursions',steps:[
        {text:'For a simple closed repeating history, keep turning points and identify a nested range fully enclosed by the excursions on either side. Count the closed inner loop once, remove its two turning points and examine the remaining sequence. Keep both range and mean for each cycle.'},
        {text:'General rainflow counting must also handle the ends of a finite record. State the treatment of residual half cycles, the sampling bandwidth and any filtering. Do not discard small cycles solely because their peak is lower than the largest excursion.'},
        {text:'For a first comparison use the Palmgren–Miner sum, with nᵢ observed cycles and Nᵢ the constant-amplitude cycles to the same endpoint under the corresponding conditions. The conventional reference D = 1 is an empirical index.',math:String.raw`D=\sum_i\frac{n_i}{N_i},\qquad \text{equivalent repeated blocks at }D=1=\frac{1}{D_{\rm block}}`},
        {text:'The sum assigns the same damage to any permutation of a given cycle histogram. A large overload can modify residual stresses or subsequent growth. Sequence independence is an assumption to test against representative duty data.'},
      ]},
  ],
  worked:[
    {title:'Compute a strain–life point',prompt:'Take σ′f/E = 0.005, ε′f = 0.30, b = −0.10 and c = −0.50 for a fully reversed calibration. Find total strain amplitude at 5000 cycles.',
      steps:[
        {text:'The test reaches 10000 reversals. The elastic amplitude is 0.005(10000)^−0.1 ≈ 0.001991.'},
        {text:'The plastic amplitude is 0.30/√10000 = 0.003000.'},
        {text:'Adding them gives about 0.004991 strain amplitude, or 0.4991%. Total strain range is nearly 1%.'},
      ],check:'The plastic contribution exceeds the elastic one at this life. Using only the elastic term would understate amplitude substantially.'},
    {title:'Count an enclosed cycle',prompt:'One closed stress block repeats through −100, +100, +20, +60 and −100 MPa. Count the two distinct cycles and find their damage if the outer cycle alone lasts 20000 cycles and the inner alone lasts 500000 cycles at their respective means.',
      steps:[
        {text:'The excursion from +20 to +60 is enclosed by the preceding fall from +100 and the subsequent fall to −100. Its amplitude is 20 MPa and mean 40 MPa.'},
        {text:'Removing the inner pair leaves −100 to +100 and back. The outer cycle has amplitude 100 MPa and zero mean.'},
        {text:'Damage per block is 1/20000 + 1/500000 = 0.000052. The reference index reaches one at about 19231 equivalent blocks.'},
      ],check:'The inner range is 40 MPa. Treating that range as an amplitude would require a different and potentially much shorter life datum.'},
    {
      title:"Which displacement belongs to the strain loop?",
      prompt:"A fully reversed coupon test gives a stabilized crosshead travel range of 0.108 mm and a force range of 6.00 kN, with coincident extrema. Fixture compliance is 0.004 mm/kN in series with a uniform 12 mm gauge length of area 12 mm² and E = 200 GPa. Ignore other motion. Estimate cycles to initiation if the fitted plastic strain amplitude equals 0.18 divided by the square root of twice the cycle count.",
      steps:[
        {text:"Subtract elastic fixture travel from the full displacement range. Divide the remaining range by twice the gauge length to get total strain amplitude.",math:"\\varepsilon_a=\\frac{0.108-0.004(6)}{2(12)}=0.00350"},
        {text:"Remove the specimen’s own elastic strain amplitude as a separate term. Force amplitude is half the recorded range.",math:"\\varepsilon_{a,e}=\\frac{3000/12}{200000}=0.00125,\\qquad \\varepsilon_{a,p}=0.00225"},
        {text:"The fitted strain uses reversals. Solve for twice the cycle count before reporting cycles.",math:"2N=\\left(\\frac{0.18}{0.00225}\\right)^2=6400,\\qquad N=3200\\ \\mathrm{cycles}"},
      ],
      check:"Rebuild the measured range. Fixture motion contributes 0.024 mm, specimen elasticity 0.030 mm and plastic strain 0.054 mm. Assigning fixture motion to the coupon would cut the inferred life to about 1534 cycles.",
    },
  ],
  practice:[
    {kind:'number',label:'Plastic strain amplitude',unit:'%',value:0.3,abs:0.001,slips:[
        {value:0.6,feedback:'This is the plastic strain range. The requested amplitude is one half as large.'},
      ],prompt:'A stabilized loop has total strain range 1.0% and stress range 800 MPa. With E = 200 GPa, find the plastic strain amplitude as a percentage.',hint:'Halve both ranges before subtracting the elastic strain amplitude from total amplitude.',
      solution:[
        {text:'Total amplitude is 0.005. Elastic amplitude is 400/200000 = 0.002.'},
        {text:'The difference is 0.003, or 0.30%.'},
      ],check:'The elastic and plastic amplitudes sum to the original 0.50% amplitude.'},
    {kind:'number',label:'Cycles to endpoint',unit:'load cycles',value:3200,abs:1,slips:[
        {value:6400,feedback:'That value is the number of reversals. Each complete cycle has two.'},
      ],prompt:'A different coupon obeys the plastic strain calibration εₐ,ₚ = 0.20(2Nf)^−0.5. At an amplitude of 0.0025, how many cycles Nf does the calibration predict before failure?',hint:'Solve for the number of reversals first.',
      solution:[
        {text:'Rearranging gives √(2Nf) = 0.20/0.0025 = 80.'},
        {text:'Squaring gives 2Nf = 6400 reversals. Two reversals make one full cycle, so Nf = 3200 cycles.'},
      ],check:'The strain amplitude is dimensionless. Substituting 3200 cycles gives 0.0025, or 0.25%.'},
    {kind:'choice',correct:1,options:[
        {text:'The sum predicts greater damage when overloads occur first.',feedback:'The equation has no sequence-dependent state to represent that effect.'},
        {text:'The predicted damage sum stays the same.',feedback:'Reordering the same terms preserves the sum. Actual material response can retain history.'},
        {text:'The sum can no longer be evaluated for the second history.',feedback:'Both histories supply all required histogram counts and corresponding life data.'},
      ],prompt:'Two tests use the same cycle counts, ranges and means in different orders. Under a linear damage sum with fixed life data, what changes?',hint:'Consider whether the order of terms changes their arithmetic sum.',
      solution:[
        {text:'Each counted cycle contributes a fixed reciprocal life.'},
        {text:'An observed order effect indicates missing physics such as residual stress changes or crack closure.'},
      ],check:'Use paired spectrum tests to examine that assumption before interpreting D as an exact endpoint.'},
    {kind:'number',label:'Damage per duty block',unit:'',value:0.035,abs:0.00005,slips:[
        {value:0.025,feedback:'This counts the shorter-life events alone. The other 500 events also contribute.'},
      ],prompt:'A closed duty block contains 100 cycles at a level with life 4000 cycles and 500 cycles at a level with life 50000 cycles. Compute the linear damage index per block.',hint:'Divide each count by its matching life before adding.',
      solution:[
        {text:'The two terms are 100/4000 = 0.025 and 500/50000 = 0.010.'},
        {text:'One complete block consumes a damage fraction of 0.035.'},
      ],check:'Repeating this exact histogram 28 times would give D = 0.98 and 29 times would give 1.015.'},
  ],
  assignment:{title:'Separate a rare startup from high-volume production',brief:'A machine sees 12 local startup cycles and 10000 production cycles per shift. Fully reversed calibration gives total amplitude 0.005(2N)^−0.1 + 0.30(2N)^−0.5. Startups reach amplitude 0.00499054. Production reaches 0.00155594. Both lie within the calibration range and use the same initiation endpoint. Assume stabilized fully reversed local cycles, a repeating duty and a linear damage sum. Treat the proposed production change as a direct change in damage per cycle.',
    deliverables:['Solve both life estimates by trial or bisection. Show the elastic and plastic contributions for each.','Estimate shift damage and equivalent shifts at D = 1. Compare the benefit of halving startups with reducing production damage per cycle by 20%.','Propose a test for an effect the linear sum omits. Specify two controlled histories and the measurement that would distinguish them.'],
    review:[
        {text:'Trial lives of about 5000 and 500000 cycles give elastic contributions 0.001991 and 0.001256, and plastic contributions 0.0030 and 0.00030. Their sums match the supplied amplitudes within rounding.'},
        {text:'The damage terms are about 0.0024 and 0.0200 per shift. Total 0.0224 gives roughly 44.64 equivalent shifts at the index boundary. Frequent production cycles dominate this particular duty.'},
        {text:'Halving startups gives 0.0212 per shift, or about 47.17 equivalent shifts. It saves 0.0012 of damage per shift, compared with 0.0040 for the proposed change to production. Reducing production damage by 20% gives 0.0184, or about 54.35 equivalent shifts. Neither figure is a guaranteed service interval.'},
        {text:'For example, compare one block with all twelve startups followed by 10,000 production cycles against four repeats of three startups and 2,500 production cycles. Verify that the stabilized local ranges and means agree across the two histories. Keep temperature and surface preparation fixed and measure cycles to the same crack-initiation criterion.'},
      ]},
  readings:[
    {title:'MIT 2.002, low-cycle fatigue',url:'https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/resources/lec22_ex_prob/',lookFor:'Work from local strain amplitude to the reversals used by the low-cycle model.'},
    {title:'MIT 3.35, the total life approach',url:'https://ocw.mit.edu/courses/3-35-fracture-and-fatigue-fall-2003/resources/total_life/',lookFor:'Compare the elastic and plastic contributions to estimated fatigue life.'},
    {title:'UCLA Garrick Institute, rainflow counting and loading records',url:'https://www.risksciences.ucla.edu/nhr3/nga-cyclecount-db',lookFor:'Examine the treatment of turning points and different cycle-counting conventions.'},
  ],
} satisfies Week
