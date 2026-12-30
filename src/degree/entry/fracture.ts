import figuresE2 from '../figures/returns/fracture/E2'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Separate stress range, amplitude and mean',
    repair: {
      title: 'Recover the two ends of a load cycle',
      why: 'The fatigue calculation in Materials uses different stress measures for different models. A failure review needs both endpoints and a sign convention before selecting one.',
      url: '/courses/materials/10',
      steps: [
        text('Take tension as positive. A coupon cycles between −30 and +90 MPa. The range is 90 − (−30) = 120 MPa.'),
        text('The alternating amplitude is half that range, 60 MPa. The mean is the midpoint, 30 MPa.'),
        text('Adding and subtracting the amplitude from the mean restores +90 and −30 MPa. This also checks the compression sign.')
      ]
    },
    checks: [
      numerical("A flexure cycles between two stress extrema. The midpoint of those extrema is +14 MPa and the minimum is −58 MPa, with tension positive. What is the alternating stress amplitude?",
        "Stress amplitude", "MPa", 72, 0.001,
        "Locate the midpoint and the lower extreme on a signed stress axis.", [
          text("The amplitude is the distance from the midpoint to either extreme. Starting at −58 MPa takes 58 MPa to reach zero and another 14 MPa to reach the midpoint."),
          text("The amplitude is 14 − (−58) = 72 MPa. Adding it to the midpoint gives a maximum of +86 MPa."),
        ],
        "The full range from −58 to +86 MPa is 144 MPa. Its half is the amplitude.",
        [[44, "Subtracting the two magnitudes puts the minimum and the midpoint on the same side of zero."], [144, "That is the full distance between extrema. The alternating component spans half that distance from the midpoint."]]),
      decide('A residual offset adds 25 MPa to every point of an elastic stress cycle. Assume linear superposition with no relaxation. Of the mean, range and amplitude, which change?',
        [['Only the range increases.', 'Adding the same offset to both extremes cancels in their difference.'],
         ['The mean and amplitude both increase.', 'The midpoint moves but the distances from it to the peaks stay fixed.'],
         ['Only the mean increases.', 'The mean gains 25 MPa while the range and amplitude stay fixed.']],
        2, 'Write both shifted endpoints before forming their sum and difference.',
        [text('Averaging the shifted endpoints adds 25 MPa to the original mean.'),
         text('Subtracting them removes that increment. The range and its half remain unchanged.')],
        'A cycle from 0 to 100 MPa becomes one from 25 to 125 MPa. Both have amplitude 50 MPa.')
    ]
  },
  {
    drawings:figuresE2,
    skill: 'Keep area and load in the same test condition',
    repair: {
      title: 'Identify which cross section the stress describes',
      why: 'A failure review must distinguish nominal demand from local stress. Mechanical Design checks a load case against its stated area and assumptions.',
      url: '/courses/machine/02',
      steps: [
        text('An axial tie has gross area 120 mm². At one section a slot removes 20 mm². A centered 8 kN pull gives 66.7 MPa averaged on the gross area and 80 MPa on the net area.'),
        text('Both calculations use the same transmitted load. Neither determines a local stress peak at the ends of the slot.'),
        text('Check that the area definition matches the stress quantity used by a comparison model.')
      ]
    },
    checks: [
      decide('A report lists peak force from test A and smallest measured section from a different specimen B. It divides the two and calls the result the measured peak nominal stress of specimen A. Which conclusion is justified?',
        [['The reported ratio combines two specimens.', 'The calculation may describe a hypothetical combination. It cannot establish specimen A’s actual nominal stress without its section.'],
         ['The ratio gives the local peak at A’s flaw.', 'A nominal force-to-area ratio cannot locate or quantify the local peak at a flaw.'],
         ['The ratio is a measured stress for specimen B.', 'Specimen B’s actual transmitted force has not been supplied.']],
        0, 'Trace the origin of each number in the ratio.',
        [text('The numerator and denominator belong to different tests. Neither specimen has a complete force and area pair in the stated evidence.'),
         text('Label the combination as a scenario or obtain a section measurement for A.')],
        'Even a verified minimum area across the batch would support only a bound under the associated load assumption.'),
      numerical('An axial coupon has original width 24 mm and thickness 5 mm. A through slot removes 6 mm of width on the section under review. The measured tensile load is 9 kN. Using original dimensions, find the nominal average stress on the remaining section.',
        'Net-section stress', 'MPa', 100, 0.001, 'Subtract the removed width before multiplying by thickness.',
        [text('The remaining area is (24 − 6) × 5 = 90 mm².'),text('The average is 9000/90 = 100 N/mm², or 100 MPa.')],
        'The gross-section average would be 75 MPa. Reducing the area raises the nominal stress, without resolving the stress near the slot.',
        [[75, '75 MPa uses the original gross area before the slot is removed.'], [300, '30 mm² is the removed area. The remaining material carries the force.']])
    ]
  },
  {
    skill: 'Identify the denominator in a conditional failure rate',
    repair: {
      title: 'Restrict the count to the population in the question',
      why: 'Joint distributions in Statistics distinguish the fraction of returned items from a particular lot and the fraction of that lot that returned. A reliability review needs the second denominator for a lot comparison.',
      url: '/courses/statistics/05',
      steps: [
        text('Suppose lot A has 40 units and lot B has 160, all tracked for the same duration. There are four returns from each lot.'),
        text('Lot A provides half of all returns. Its own return fraction is 4/40 = 10%, compared with 4/160 = 2.5% in B.'),
        text('Those observed fractions describe this follow-up. They do not by themselves establish a causal difference between processes.')
      ]
    },
    checks: [
      numerical('A cohort contains 120 units with finish P and 80 with finish Q. All complete the same observation period or fail within it. Six units with P and four with Q fail. Among the failed units, what percentage had finish P?',
        'Share of failures', '%', 60, 0.001, 'The phrase “among the failed units” fixes the denominator.',
        [text('The failure group contains 6 + 4 = 10 units.'),text('Six had finish P, so the requested share is 6/10 = 60%.')],
        'Both finishes have the same observed 5% failure fraction within their own groups. The larger group supplies more failures.',
        [[5, '5% is the observed failure fraction among P units. The conditioning direction has changed.'], [3, '3% is the share of the entire cohort that both failed and had finish P.']]),
      decide('A review contains photographs of 30 failed shafts, 24 from supplier A. No shipment counts or service exposures are available. What is established by these data?',
        [['Supplier A has an 80% in-service failure probability.', 'The number of A shafts in service is unknown.'],
         ['Supplier A supplied 80% of this failure sample.', 'The sample contains 24 identified A shafts out of 30 failures.'],
         ['Supplier A has a higher failure rate than the other suppliers.', 'Relative exposure could reverse that ranking.']],
        1, 'Distinguish the sample of failures from the population of all shafts in service.',
        [text('The observed sample fraction is 24/30 = 0.80.'),text('No rate comparison follows without an exposure denominator and an account of how the sample was selected.')],
        'If supplier A supplied most shafts in service, it could contribute more failures even with a lower rate.')
    ]
  }
] satisfies Entry[]
