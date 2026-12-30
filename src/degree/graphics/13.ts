import figures from '../figures/graphics/13'
import {reported} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'13', title:'Planning an inspection',
  question:'A gauge reads 24.997 mm against an upper limit of 25.000 mm. Is that enough evidence to accept this part?',
  goals:['Define the measured quantity, setup and sampling locations before choosing an instrument.','Distinguish resolution, observed variation, a hard bound and expanded uncertainty.','Use an explicit interval decision rule and explain the limits of the decision.'],
  needs:['Tolerances and reference features','Arithmetic mean and interval endpoints'],workshop:'12-02',
  onPaper: {
    after:"Describe the measurement before the gauge",
    title:"Two opposing probes on a lobed collar",
    ask:"Can opposite radial readings establish that a collar fits a concentric ring of radius 10.020 mm? In one section the fixed-axis profile is r(θ) = 10.000 + 0.030 cos(3θ) mm. A pair of point probes reports only the sum of radii on opposite rays through this axis. Assume exact geometry, fixed centers and no compliance.",
    steps:[
      {text:"The opposite ray is half a turn away. Its phase in the three-lobe term advances by three half-turns, reversing the deviation.",
        math:"\\cos(3\\theta+3\\pi)=-\\cos(3\\theta)"},
      {text:"The two probe readings always add to the same span. Changing the angle cannot recover a component that the instrument cancels.",
        math:"r(\\theta)+r(\\theta+\\pi)=20.000\\ \\mathrm{mm}"},
      {text:"The ring limits radius at every angle. At θ = 0 the collar reaches 10.030 mm, exceeding that limit by 0.010 mm. Retain individual radial readings against the fixed axis."},
    ],
    verify:"At 60° the radius is only 9.970 mm. The excess at one location and the clearance opposite it explain the constant span. Parallel tangent jaws would measure a different quantity.",
  },
  sections:[
    s('Describe the measurement before the gauge',
      t('“Check the shaft” leaves several choices open. A two-point diameter at one station is a different quantity from a maximum mating envelope over the whole length. Name the cross section, direction, contact geometry, temperature and reference frame. State whether the requirement covers one reading or the entire feature.'),
      t('Make a sampling plan that could reveal plausible failure modes. For a turned shaft, use several axial stations and more than one direction. For a seating face, include both interior and edge locations. Record the part identifier and revision, instrument identity, check standard, operator and environmental conditions.'),
      t('Resolution is the smallest displayed increment under the stated setup. A display reading to 0.001 mm can still have a larger bias. A repeated measurement of a reference standard can reveal drift. Repeated readings of a single part left clamped do little to test reseating.')),
    s('Account for the sources of variation',
      t('For independent repeated observations under stable conditions, use the sample standard deviation s to estimate the standard uncertainty of their mean as s/√n. Repetition reduces that contribution. A shared calibration error or a common temperature offset persists across readings.'),
      t('When a result is the sum of independent terms with unit sensitivity coefficients, combine their standard uncertainties by root sum of squares. Use a declared coverage factor k to obtain an expanded uncertainty U. Dependence, scale factors or a nonlinear model require a more complete treatment.',String.raw`u_c=\sqrt{u_1^2+u_2^2+\cdots+u_m^2},\qquad U=k u_c`),
      t('An expanded uncertainty describes a coverage interval under stated assumptions. It is different from an absolute bound on every possible error. A value of k = 2 by itself does not guarantee an exact coverage probability.')),
    s('Declare the decision rule in advance',
      t('Use this conservative classroom rule for a corrected reading y with an agreed symmetric interval half-width h. Accept when the entire closed interval [y − h, y + h] lies inside the inclusive product limits [L, H]. Reject when the two intervals are disjoint. Otherwise hold for review.'),
      t('A reading can lie within the product limits and still be held. The range of corrected readings that can pass this rule is narrowed at both ends.',String.raw`L+h\le y\le H-h`),
      t('If h is a hard bound, containment guarantees the modeled quantity lies inside the limits. If h is an expanded uncertainty, this is a decision policy with residual risk. Select the actual rule by agreement with the responsible parties and document the risk.')),
    {title:'Pair the readings before combining uncertainty',steps:[
      {text:'An instrument reports two lengths of 46.012 and 20.006 mm. The same unknown additive zero error affects both readings equally. Independent repeatability contributions have standard uncertainties of 3 and 4 µm. The zero has standard uncertainty 6 µm and remains constant during this pair.'},
      {text:'The reported difference is 26.006 mm. Write its measurement error with the two occurrences of the same zero error b. Subtracting the readings cancels that term exactly.',
        math:'\\delta D=(b+e_1)-(b+e_2)=e_1-e_2'},
      {text:'The standard uncertainty in the difference is 5 µm. With four independent pairs and unchanged repeatability it falls to 2.5 µm. The cancellation requires a common additive error. A scale error or a zero that drifts between readings needs its own term.',
        math:'u_D=\\sqrt{3^2+4^2}\\ \\mu\\mathrm m'}
    ]}
  ],
  worked:[
    ex('An in-range reading near an edge','The limits are 24.950 to 25.000 mm and the corrected reading is 24.997 mm. Use a decision half-width of 0.006 mm.',[
      t('The interval is [24.991, 25.003] mm. It crosses the upper specification limit.'),
      t('The result is hold under the stated policy. The largest reading that can pass is 25.000 − 0.006 = 24.994 mm.')],
      'At exactly 24.994 mm the top endpoint touches an inclusive limit and the whole interval fits.'),
    ex('Correct the sign before combining errors','A reference block is certified as 20.000 mm. Under identical conditions a gauge reads 20.004 mm. A part then reads 20.026 mm. Assume a stable additive bias over this small range.',[
      t('The gauge reads high by 0.004 mm. Apply a correction of −0.004 mm.'),
      t('The corrected result is 20.026 + 20.000 − 20.004 = 20.022 mm. The correction already uses the certified block value. Include its uncertainty once, along with the relevant reading effects and any correlation.')],
      'Applying the same correction to the reference reading should restore 20.000 mm.'),
    ex('What does another set of readings buy?','The standard deviation for independent repeats is 6 μm. The shared reference contributes an independent standard uncertainty of 4 μm. Compare four and sixteen observations.',[
      t('For four, the uncertainty of the mean from repeats is 3 μm. Combining gives √(3² + 4²) = 5 μm.'),
      t('For sixteen, the repeat term is 1.5 μm. The combined result is √(1.5² + 4²) ≈ 4.27 μm.')],
      'Even infinitely many ideal repeats leave the shared 4 μm contribution.')
  ],
  practice:[
    reported(num('An inclusive size band is 9.970 to 10.030 mm. The agreed decision interval extends 0.008 mm either side of the corrected reading. Find the smallest reading that can be accepted by containment.','Smallest reading','mm',9.978,0,'Move inward from the low limit.',[t('The lower edge y − 0.008 must reach at least 9.970 mm. Therefore y ≥ 9.978 mm.')],'The upper end of the acceptance band is 10.022 mm.'), 'length limit'),
    decide('The size specification is [39.98, 40.02] mm. A corrected 40.03 mm result has decision interval [40.02, 40.04] mm. Under the lesson’s rule, what is the disposition?',[
      ['Accept','Most of the interval lies outside the band.'],['Reject as disjoint','There is one shared endpoint at the inclusive upper limit.'],['Hold for review','The intervals overlap but the result interval is not contained.']],2,'Include the endpoint shared by the two closed intervals.',[t('A value of 40.02 mm is still allowed. Higher values in the result interval are outside. The rule returns hold.')],'A lower result endpoint strictly above 40.02 mm would be disjoint.'),
    num('A gage gives a sample standard deviation of 11 μm over 16 independent readings of one stable dimension. Estimate the standard uncertainty of the mean due to repeatability alone.','Standard uncertainty','μm',2.75,.001,'Independent contributions add as variances. How does averaging affect the variance?',[
      t('Use the observed scatter to estimate the variance of a single reading as 121 μm². The mean of 16 independent readings has estimated variance 121/16 = 7.5625 μm².'),
      t('Take the square root to return to length. The standard uncertainty from repeatability is 2.75 μm.')],
      'Averaging reduces this component by a factor of four. A common calibration bias would survive the averaging.',[[.6875,'Divide the variance by 16. The standard deviation falls by the square root of 16.']]),
    num('Two independent standard uncertainty contributions are 3 and 4 μm, with unit sensitivity. Use a coverage factor of 2. Find the expanded uncertainty.','Expanded uncertainty','μm',10,.001,'Combine in quadrature before applying k.',[t('The standard result is √(9 + 16) = 5 μm. The expanded result is 2 × 5 = 10 μm.')],'The expansion is applied once to the combined value.',[[5,'This is the combined standard uncertainty before applying the coverage factor.']])
  ],
  assignment:assignment('Write an inspection traveler for a camera pin','The pin has local diameter limits [7.980, 8.000] mm. A reference check indicates a stable additive gauge bias of +0.003 mm. At one marked orientation, repeated local measurements at three axial stations give uncorrected means of 7.990, 7.996 and 8.000 mm. For each corrected station mean, the independent standard contributions are 0.002 mm from repeatability and 0.0015 mm from the reference. Use k = 2 and apply the containment rule at each station.',[
    'Record the measurement method, temperature condition, orientation scheme and a check for reseating. State what your local diameter readings cannot establish about the whole pin.',
    'Correct each mean and compute its decision interval. Classify each station and explain how you handle a pin with an unresolved station.',
    'Compute the smallest possible expanded uncertainty if repetition alone removes all repeatability error. Explain whether that limit justifies unbounded repetition.'
  ],[
    t('One plan uses a two-point micrometer on a temperature-stabilized pin and reference at 20 °C. Mark three stations and measure at two perpendicular orientations. Remove and reseat between trials. Record each station and direction separately. For the supplied direction the combined standard uncertainty at each station is √(0.002² + 0.0015²) = 0.0025 mm. Use U = 0.005 mm for the decision half-width. Subtract 0.003 mm from every raw mean.'),
    t('The intervals are [7.982, 7.992], [7.988, 7.998] and [7.992, 8.002] mm. The first two pass and the third is held. Preserve all three readings. Averaging stations would conceal a local oversize risk.'),
    t('The reference alone sets a lower limit U = 2 × 0.0015 = 0.003 mm. At this limit the last upper endpoint would be exactly 8.000 mm. With its corrected mean fixed, any positive repeatability contribution leaves that station unresolved. Recheck the setup and use a more capable measurement process if needed. Local diameters cannot establish straightness or the full mating envelope.')
  ]),
  readings:[reading('NIST Technical Note 1297 · Expanded uncertainty','https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-6-expanded-uncertainty','Find how the combined standard uncertainty and a coverage factor produce an expanded uncertainty.'),reading('NIST Technical Note 1297 · Coverage factors','https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-b-coverage-factors','Identify which assumptions affect the interpretation of a particular factor.')]
} satisfies Week
