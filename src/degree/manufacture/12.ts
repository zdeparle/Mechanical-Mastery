import figures from '../figures/manufacture/12'
import type {Week} from '../types'

export default {
  figures,
  id:'12', title:'Statistical control and process capability',
  question:'The latest four bores are all inside tolerance. Why might the process still need investigation?',
  goals:['Build a control check from rational subgroups and a separate baseline.','Distinguish process stability from short-term potential and actual centering.','Decide when a capability number would overstate the evidence.'],
  needs:['Sample means and ranges','Standard deviation of a mean','Limits of a closed interval'],
  workshop:'08-04',
  sections:[
    {title:'Use time order before pooling a distribution',steps:[
        {text:'A rational subgroup collects successive pieces produced closely enough to represent short-term variation. A series of subgroups spread across a shift can reveal a change between periods. Mixing machines or widely separated times inside every subgroup can hide that change.'},
        {text:'For each group compute the mean and range. A stable historical study supplies the grand mean and average range. Use fixed-size subgroups with independent observations from one approximately normal short-term distribution under baseline conditions. Successive groups must also be independent for the usual signal probabilities. Serial correlation can change the spread of group means even when the individual histogram looks unchanged.'},
        {text:'Check the range against its limits before interpreting the mean chart. An unstable spread undermines the estimated scale. Freeze the approved baseline during monitoring. Refitting it after every new group can pull the reference toward the shift.',math:String.raw`D_3\bar R\le R_i\le D_4\bar R,\qquad \bar{\bar x}-A_2\bar R\le\bar x_i\le\bar{\bar x}+A_2\bar R`},
      ]},
    {title:'Keep control limits separate from specifications',steps:[
        {text:'For independent observations with standard deviation σ, the standard deviation of a group mean is σ divided by the square root of the group size. A three-standard-error band for the mean is narrower than a three-standard-deviation band for individuals.'},
        {text:'Specifications describe acceptable parts. Control limits describe the expected behavior of a statistic from a reference process. A small, persistent shift can trigger a statistical signal before the first part violates the drawing.'},
        {text:'Investigate a signal against tool changes, temperature, material and inspection history. A rare fluctuation is possible under a stable process. Repeated tests and additional run rules change the chance of at least one false signal.'},
      ]},
    {title:'Read the distance to the nearer specification',steps:[
        {text:'Under a stable, adequately sampled model estimate short-term σ from within-group variation. For normally distributed readings in a subgroup of size n, the expected range is d₂σ. Divide the average range by d₂ to estimate σ. Substitution into the three-standard-error band gives A₂ = 3/(d₂√n), so for four pieces and d₂ = 2.059 the factor is about 0.729. Define L and U as the individual lower and upper specifications.'},
        {text:'Potential capability compares the full specification width with six standard deviations. The centering-sensitive index counts the smaller distance from the mean to either specification in units of three standard deviations.',math:String.raw`C_p=\frac{U-L}{6\sigma},\qquad C_{pk}=\min\left(\frac{U-\mu}{3\sigma},\frac{\mu-L}{3\sigma}\right)`},
        {text:'At the midpoint the indices agree. Moving the mean to a limit drives the second index to zero. A mean outside the interval yields a negative value. A fitted index still needs uncertainty and distribution checks before supporting a forecast of nonconforming production.'},
      ]},
    {title:'What a symmetric histogram can conceal',steps:[
      {text:'Two fixtures make equal numbers of parts. Relative to target, the first fixture has mean −6 µm and the second +6 µm. Each has standard deviation 2 µm. Treat these as stable population values within each fixture. The specification is ±12 µm.'},
      {text:'The pooled mean is zero. To obtain the mean squared deviation from target, add each fixture’s variance to the square of its own mean error and then average the results.',
        math:'\\sigma_{\\rm pool}^2=\\tfrac12(4+36)+\\tfrac12(4+36)=40\\ (\\mu\\mathrm m)^2'},
      {text:'The near-side capability index for each fixture is 6 divided by 6, or 1. Pairing the pooled mean with a single fixture’s within-process deviation would falsely give 2. Plot the fixtures separately. Their centers suggest opposite corrections. A common offset would move one farther from target.'}
    ]},
  ],
  worked:[
    {title:'A signal without a failed part',prompt:'A stable baseline in micrometers of deviation has mean 10 and average four-piece range 8. Use A₂ of 0.729, D₃ of 0 and D₄ of 2.282. A fresh subgroup reads 14, 16, 18 and 20. Individual limits are 0 to 30. Is there a signal?',
      steps:[
        {text:'The range of 6 lies between 0 and 18.256 μm. The new short-term spread passes this single check.'},
        {text:'The upper limit for the subgroup mean is 10 plus 0.729 times 8, or 15.832 μm. The observed mean is 17 μm.'},
        {text:'All individual pieces are in specification, yet the subgroup mean exceeds the baseline limit. Investigate a shift without declaring these four pieces defective.'},
      ],check:'An additional reading of 30 μm could meet the individual drawing exactly and still be extraordinarily unlikely under this baseline.'},
    {title:'An unchanged spread after recentering',prompt:'A process has signed errors in μm with specifications of −24 and +24. Within-process standard deviation is 4 μm. Compare a stable mean of +9 with a recentered mean of zero. Hold spread fixed.',
      steps:[
        {text:'The full tolerance width stays 48 μm. Six standard deviations occupy 24 μm, so potential capability is 2 in both cases.'},
        {text:'Predict the centering-sensitive index before and after the change.',program:{source:String.raw`def cpk(mean):
    return min(24-mean, mean+24)/(3*4)
print(cpk(9), cpk(0))`,output:'1.25 2.0',explain:'Taking the smaller distance selects the vulnerable side. Recenter the process and both distances become equal.'}},
        {text:'The original upper margin is 15 μm, giving 1.25. Centering leaves 24 μm on each side and raises the index to 2.'},
      ],check:'No variation was removed. The improvement comes entirely from redistributing tolerance between the two tails.'},
    {
      title:"How much spread belongs to the gauge?",
      prompt:"A stable grinding process has a measured mean error of +4 μm and a measured within-subgroup standard deviation of 6.0 μm. A separate study gives a repeatability standard deviation of 3.6 μm. Model gauge errors as mutually independent, independent of part size, additive and zero mean. Treat these moments as known. Does the underlying process meet Cpk ≥ 1.33 for limits of ±25 μm?",
      steps:[
        {text:"The recorded variance contains variation among parts and variation on repeated readings. Remove the latter in squared units.",math:"\\sigma_p^2=6.0^2-3.6^2=23.04\\ \\mathrm{\\mu m^2},\\qquad \\sigma_p=4.8\\ \\mathrm{\\mu m}"},
        {text:"The upper specification lies closer to the mean. With that distance and the inferred part variation, the process clears the index target.",math:"C_{pk}=\\frac{25-4}{3(4.8)}\\approx1.46"},
        {text:"The same calculation on recorded readings gives 1.17. The distinction matters for screening parts with this gauge. An unknown bias would also change the distance to the nearer limit.",math:"C_{pk,\\mathrm{readings}}=\\frac{21}{3(6.0)}\\approx1.17"},
      ],
      check:"Recombine the two standard deviations by root sum of squares to recover 6.0 μm. The part spread alone can be at most 5.26 μm for this mean and target.",
    },
  ],
  practice:[
    {kind:'number',label:'Upper limit for subgroup mean',unit:'μm',value:5.4,abs:0.005,slips:[
        {value:10.2,feedback:'This is the upper three-standard-deviation line for individual observations.'},
      ],prompt:'A known stable process has center 3 μm and individual standard deviation 2.4 μm. Subgroups contain nine independent parts. Find the upper three-standard-error control limit for the mean.',hint:'Use the standard deviation of the statistic you plot.',
      solution:[
        {text:'The mean of nine independent readings has standard deviation 2.4 divided by three, or 0.8 μm.'},
        {text:'Adding three such standard errors to 3 μm gives 5.4 μm.'},
      ],check:'For a subgroup of one the same method would return 10.2 μm.'},
    {kind:'number',label:'Within-process capability index',unit:'',value:1.2,abs:0.002,slips:[
        {value:1.53333,feedback:'This is potential capability based on total width and ignores the actual center.'},
      ],prompt:'A stable diameter error has an estimated mean of +16 μm and within-process standard deviation of 10 μm. Individual limits are −40 and +52 μm. Compute Cpk.',hint:'Compute both distances from the mean before dividing by three standard deviations.',
      solution:[
        {text:'The upper distance is 52 − 16 = 36 μm and the lower distance is 16 − (−40) = 56 μm.'},
        {text:'Divide the smaller distance by three standard deviations. The index is 36/30 = 1.20.'},
      ],check:'The upper side controls even though the lower specification is closer to zero.'},
    {kind:'choice',correct:0,options:[
        {text:'Source-specific stability and tail estimates.',feedback:'The future mix and the recent change both matter to the forecast.'},
        {text:'Pooled readings at finer resolution and extra bins.',feedback:'Rescaling the axis cannot establish time order or next month’s production mix.'},
        {text:'A larger pooled sample from the earlier records.',feedback:'More observations reduce sampling noise about the past mixture without resolving a process change.'},
      ],prompt:'A six-month histogram combines two machines with distinct means and a recent uncorrected tool shift. A report uses the pooled mean and a normal curve to promise next month’s defect fraction. What is missing?',hint:'Would tomorrow’s parts be drawn from the same distribution as all six months combined?',
      solution:[
        {text:'Separate machine histories and identify the change point. Investigate the special cause and define the population for prediction.'},
        {text:'Use fresh stable observations for the relevant mix and assess tail assumptions. Report uncertainty with any estimated fraction.'},
      ],check:'If the two machine means diverge further, even the shape of the pooled histogram can change without a within-machine spread change.'},
    {kind:'number',label:'Estimated within-process deviation',unit:'μm',value:5,abs:0.005,slips:[
        {value:10.295,feedback:'The range is a distance between two extremes, with a different scale than standard deviation.'},
      ],prompt:'Four-piece subgroups have a stable average range of 10.295 μm. The range constant d₂ for this exercise is 2.059. Estimate the individual short-term standard deviation.',hint:'The expected range is d₂ times the standard deviation.',
      solution:[
        {text:'For this group size use average range divided by 2.059.'},
        {text:'The estimate is 5.00 μm for an individual part.'},
      ],check:'A mean of four independent parts would then have standard deviation about 2.5 μm.'},
  ],
  assignment:{title:'Audit the next four production groups',brief:'A previously qualified four-part baseline has deviation mean 12 μm and average range 6 μm. Use A₂ of 0.729, D₃ of 0, D₄ of 2.282 and d₂ of 2.059. New groups in order are (9, 12, 13, 14), (10, 12, 14, 16), (15, 16, 18, 19) and (5, 11, 15, 21) in μm. Specifications are 0 through 30 μm inclusive. Use only the single-point control rules given.',
    deliverables:['Tabulate each group mean and range and compare with the frozen limits.','Calculate baseline Cp and Cpk using the range estimate and identify the nearer specification.','Write a response to each signal and explain why pooling all four groups into a fresh capability claim is premature.'],
    review:[
        {text:'Range limits are 0 and 13.692 μm. Mean limits are 7.626 and 16.374 μm. Group means are 12, 13, 17 and 13. Ranges are 5, 6, 4 and 16.'},
        {text:'The third mean signals a possible upward shift. The fourth range signals spread even though its mean passes. Every listed individual reading remains within the drawing.'},
        {text:'The baseline standard deviation estimate is 6/2.059 ≈ 2.914 μm. The specification width is 30 μm, and the center is 12 μm from the lower limit versus 18 μm from the upper one. Cp is about 1.716 and Cpk about 1.373, controlled by the lower limit.'},
        {text:'Check time-stamped changes before group three and individual outliers or mixed conditions in group four. Restore a defensible stable baseline before predicting future production.'},
      ]},
  readings:[
    {title:'MIT 2.008, statistical process control',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec12_pdf/',lookFor:'Compare a change in subgroup means with a change in within-group spread.'},
    {title:'NIST, control charts for subgroup means',url:'https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc321.htm',lookFor:'Locate the distribution assumptions and constants behind the range and mean limits.'},
    {title:'NIST, process capability',url:'https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm',lookFor:'Inspect the centering term, sampling requirements and limitations of capability estimates.'},
  ],
} satisfies Week
