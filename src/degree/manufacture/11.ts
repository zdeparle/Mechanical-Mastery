import figures from '../figures/manufacture/11'
import type {Week} from '../types'

export default {
  figures,
  id:'11', title:'Datums, fixtures and measurement error',
  question:'A bore moves by 12 micrometers when a part is reseated. Which measurement could identify the cause?',
  goals:['Count independent constraints in a locating fixture.','Separate shared calibration bias from independent repeatability.','Apply an explicit bounded-error decision rule and defend an inconclusive result.'],
  needs:['Six rigid-body motions','Arithmetic mean and variance','A measurement interval compared with limits'],
  workshop:'08-04',
  sections:[
    {title:'Locate a body before trying to hold it',steps:[
        {text:'A rigid body in space has three independent translations and three rotations. For a maintained, frictionless point contact, the small displacement normal to its support is zero. A normal n at position r turns a translation u and rotation vector ω into one scalar constraint.',math:String.raw`\mathbf n\cdot(\mathbf u+\boldsymbol\omega\times\mathbf r)=0`},
        {text:'Three noncollinear pads under a planar base can locate height, pitch and roll. Put two locators along the perpendicular side, separated along the line where that side meets the base. Their average displacement locates the side at the midpoint and their difference detects yaw. Two contacts one above the other at the same station would miss yaw. A final stop locates travel along that side. This is a 3-2-1 arrangement.'},
        {text:'Clamping should maintain seating as service forces change. Point contacts can push but cannot pull. The constraint count assumes contact stays closed. In a coordinate check, one row per contact has coefficients n on translation and r × n on rotation. Six independent rows are needed to constrain all six small motions. Six poorly placed contacts can leave a free rotation, while excess contacts can force a warped surface into a misleading shape.'},
      ]},
    {title:'Distinguish repeatability from accuracy',steps:[
        {text:'Measure a stable check artifact with the same setup. A positive average reading error suggests a positive bias, so subtract that estimated bias from a part reading. Check the range of sizes, temperatures and contact forces over which the estimate applies.'},
        {text:'Repeated measurements on one unchanged setup probe short-term repeatability. Repeat after reseating, changing operator and changing day to quantify other sources. Randomize the order and use the same parts for every operator to avoid confusing part variation with operator variation.'},
        {text:'For independent random repeat errors with standard deviation s and a shared calibration uncertainty u₀ independent of those errors, a mean of n readings retains a common floor. These are standard uncertainties, which do not impose hard bounds.',math:String.raw`u_{\bar x}=\sqrt{u_0^2+s^2/n}`},
      ]},
    {title:'Use a decision rule suited to the uncertainty',steps:[
        {text:'Suppose instead that an explicit contract bounds the remaining absolute error by E. The true dimension lies within a closed interval centered at corrected reading x. For an inclusive tolerance from L to U, accept by this rule only if the entire interval fits.',math:String.raw`x-E\ge L,\qquad x+E\le U`},
        {text:'An interval definitely outside the tolerance supports rejection. Partial overlap leaves the result inconclusive under this rule. Improve the measurement, review the reference or segregate the part for another check. The procedure is specified here for the exercise.'},
        {text:'One measured diameter may still miss a tapered or oval bore. Define the sampling direction, axial stations, surface condition and contact method separately from the numerical decision rule.'},
      ]},
    {title:'The number of seatings matters',steps:[
      {text:'A simulated inspection has 12 readings available. Each time the part is removed and reseated it picks up an independent offset with standard deviation 6 µm. Repeated gauge readings on that seating have independent 3 µm noise. Take the same number of readings per seating, and assume the two sources are independent and have zero mean.'},
      {text:'Let n count seatings and r count readings per seating. The sample mean contains n distinct offsets and nr distinct noise terms. Repeating a reading in one seating cannot average away that seating’s offset.',
        math:'u^2=\\frac{6^2}{n}+\\frac{3^2}{nr},\\qquad nr=12'},
      {text:'One seating gives 6.06 µm of standard uncertainty to two decimals. Four seatings with three readings each give 3.12 µm. The latter design still leaves repeated readings within each seating, so the two sources of variation can be estimated separately.'}
    ]},
  ],
  worked:[
    {title:'The height error becomes a location error',prompt:'A 12 μm contaminant raises one end of an otherwise ideal side reference over a 120 mm locator baseline. In that plane a feature lies on the line through both locators, 300 mm from the unchanged pivot. Estimate its shift normal to that line under the small rotation.',
      steps:[
        {text:'The 0.012 mm differential displacement divided by 120 mm gives a rotation of about 0.0001 rad.'},
        {text:'At 300 mm that becomes approximately 0.030 mm, or 30 μm. The feature moves farther than the contaminant thickness because it lies beyond the locator pair.'},
        {text:'Inspect the reference face and repeat seating with independent measurements of both the contact and feature before revising the machining offset.'},
      ],check:'At the original 120 mm baseline, the model recovers exactly the 12 μm differential displacement to first order.'},
    {title:'Separate the gauge from the nest',prompt:'A check artifact is certified at 25.000 mm. Four unchanged readings are 25.003, 25.005, 25.004 and 25.004 mm. A part then reads 25.021 mm. The allowed range is 25.000 to 25.020 mm. Assume the estimated bias applies and remaining error is bounded by 4 μm.',
      steps:[
        {text:'Work in integer micrometers. Subtract the artifact bias and compare both ends of the remaining interval with the tolerance.'},
        {text:'Predict the corrected part reading and its two limits.',program:{source:String.raw`readings = [25003, 25005, 25004, 25004]
bias = sum(readings)/len(readings) - 25000
x = 25021 - bias
print(x, x-4, x+4)`,output:'25017.0 25013.0 25021.0',explain:'A positive calibration bias shifts the corrected value downward. The separate 4 μm bound still permits a value outside the drawing limit.'}},
        {text:'The corrected center lies inside the tolerance. The upper endpoint lies 1 μm above the allowed limit, so the specified rule leaves the part unresolved.'},
      ],check:'Subtracting the same estimated bias repeatedly cannot shrink the residual error bound. Seek an independent check near this measurement level.'},
    {
      title:"Reverse the reference to expose the bias",
      prompt:"A comparator reports the signed rise across an 80 mm reference bar. Reversing the bar swaps the ends while preserving the instrument offset. Two readings are +12 μm and −4 μm. Each also has a separate unknown error bounded by ±1 μm. Under a whole-interval rule, can you accept an absolute slope limit of 110 μrad? Assume small angles.",
      steps:[
        {text:"Call the true rise in the first orientation d and the fixed offset b. Reversing the bar changes the sign of d alone. Write the two readings in micrometers.",math:"12=b+d+e_1,\\qquad -4=b-d+e_2"},
        {text:"Half the difference removes the common bias. Half the sum estimates it. The two separate reading errors can oppose each other, so dividing by two still leaves a 1 μm bound on rise.",math:"\\hat d=8\\ \\mathrm{\\mu m},\\qquad \\hat b=4\\ \\mathrm{\\mu m},\\qquad 7\\le d\\le9\\ \\mathrm{\\mu m}"},
        {text:"Divide the possible rises by the span in the same units. The interval straddles the limit. Neither acceptance nor rejection is established.",math:"10^6\\frac{[7,9]}{80000}=[87.5,112.5]\\ \\mathrm{\\mu rad}"},
      ],
      check:"The limit corresponds to a rise of 8.8 μm. A 9 μm rise with 4 μm bias fits the original readings if the errors are −1 and +1 μm. An 8 μm rise fits them with zero errors.",
    },
  ],
  practice:[
    {kind:'number',label:'Rotation-induced shift',unit:'μm',value:24,abs:0.01,slips:[
        {value:8,feedback:'Only the displaced locator has that shift. The feature is farther from the pivot.'},
      ],prompt:'One side locator shifts laterally by 8 μm relative to another 100 mm away. A feature lies on the line through the original locators, 300 mm from the unchanged pivot. Estimate the magnitude of its lateral error using small rotation.',hint:'The feature and locator distances form a lever ratio.',
      solution:[
        {text:'The locator pair defines an angular change of 0.008 mm divided by 100 mm.'},
        {text:'Multiplying by 300 mm gives 0.024 mm, equal to 24 μm.'},
      ],check:'Halving the feature distance would halve this rotational contribution.'},
    {kind:'choice',correct:1,options:[
        {text:'Repeat readings on the last seating of the part.',feedback:'This estimates within-seating scatter again and leaves the new variability unsampled.'},
        {text:'Repeat readings within several independent reseatings.',feedback:'Within-seat scatter and differences between seat means can now be estimated separately.'},
        {text:'Use a different production part for each seating.',feedback:'Part-to-part differences would be mixed with changes in seating.'},
      ],prompt:'Repeated readings of one seated part agree within 1 μm. Removing and replacing the same part creates a spread of 18 μm. The check artifact remains stable. Which study best isolates the new source?',hint:'Contrast measurements within and between seatings while controlling the part and instrument.',
      solution:[
        {text:'The new spread appears after a change in the boundary conditions. Repeated groups on the same part provide a direct comparison.'},
        {text:'Keep the gauge, temperature and approach convention common. Follow up with locator inspection or an alternative nest to test a contact explanation.'},
      ],check:'A stable check artifact alone cannot prove that the part contacts the nest consistently.'},
    {kind:'number',label:'Standard uncertainty of mean',unit:'μm',value:5,abs:0.01,slips:[
        {value:7,feedback:'Adding standard uncertainties directly would assume a different dependence structure.'},
        {value:3,feedback:'The common calibration term survives averaging.'},
      ],prompt:'Nine independent repeats have individual standard deviation 9 μm. A common calibration contribution has independent standard uncertainty 4 μm. Find the combined standard uncertainty of the mean.',hint:'Only the independent repeat contribution shrinks with repeat count.',
      solution:[
        {text:'The standard deviation of the mean from repeatability is 9 divided by the square root of nine, or 3 μm.'},
        {text:'Combining 3 and 4 μm in quadrature gives 5 μm.'},
      ],check:'Even infinitely many repeats leave the 4 μm common contribution under this model.'},
    {kind:'number',label:'Largest accepted corrected reading',unit:'mm',value:12.016,abs:0,context:'length limit',slips:[
        {value:12.024,feedback:'This moves the measurement threshold outward and would allow true values above the limit.'},
      ],prompt:'A dimension must lie within 11.990 to 12.020 mm inclusive. The remaining error after correction is bounded by 4 μm. Under the whole-interval rule, how high can the corrected reading be?',hint:'The upper limit has to accommodate the unfavorable remaining error.',
      solution:[
        {text:'The upper endpoint of the measurement interval is the corrected value plus 0.004 mm.'},
        {text:'Setting that endpoint to 12.020 mm gives a maximum corrected reading of 12.016 mm.'},
      ],check:'The lower endpoint there is 12.012 mm, safely above the lower specification.'},
  ],
  assignment:{title:'Separate seat variation from a bias using paired readings',brief:'Record all deviations in μm from a 40.000 mm reference. A check standard at zero reads 3, 4 and 5. Three independent seatings of one carrier give repeated pairs of 11 and 13, 21 and 23, and 12 and 14. The drawing permits deviations from 0 to 20. Use the mean standard bias as a correction. For each seating mean separately assume all remaining reading errors are bounded by 3 μm. Do not assume that seating offsets are independent noise.',
    deliverables:['Calculate the corrected pair means and their intervals.','Compare repeat ranges and reseat range. Give a disposition for each result and for the part as a whole.','Design a second study that can separate locator geometry from instrument repeatability.'],
    review:[
        {text:'The check artifact indicates positive 4 μm bias. Corrected seating means are 8, 18 and 9 μm with intervals of 5 to 11, 15 to 21 and 6 to 12 μm.'},
        {text:'Each pair spans 2 μm. The corrected means span 10 μm. The first and third clear the numerical rule individually and the second remains inconclusive.'},
        {text:'The first and second intervals are disjoint, so a single fixed dimension plus the assumed reading bound cannot explain all three seatings. Withhold an unconditional acceptance and investigate the model.'},
        {text:'Compare repeated seating on a second nest with the same part and gauge. Record contact locations and temperature. Averaging all six raw readings would conceal the discrepancy.'},
      ]},
  readings:[
    {title:'MIT, kinematic couplings and exact constraint',url:'https://pergatory.mit.edu/kinematiccouplings/html/about.html',lookFor:'Identify the independence condition behind an exact-constraint support.'},
    {title:'NIST, gauge repeatability and reproducibility',url:'https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc41.htm',lookFor:'Separate short-term repeatability, reproducibility and other effects in the measurement study.'},
    {title:'NIST, check standards',url:'https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc12.htm',lookFor:'Determine when a check artifact represents the production measurement process.'},
    {title:'NIST Technical Note 1297, combined standard uncertainty',url:'https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty',lookFor:'Compare the propagated standard uncertainty with a separately supplied error bound.'},
  ],
} satisfies Week
