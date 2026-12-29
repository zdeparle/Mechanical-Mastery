import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  title:'Which alloy belongs on the drawing?',
  weeks:['01','03','04','06'],
  setup:'Two alloy lots have identical chemistry but different strengths. Which measurements would separate the effects of grain size and second-phase content in a third lot?',
  main:{
    brief:'Use a fictional, fully dense binary alloy in equilibrium at one temperature. The α phase contains 4.00% solute by mass and the β phase 24.00%. Their densities are 7.60 and 5.20 g/cm³ respectively. A supplied local calibration law gives tensile yield stress in MPa for mean grain diameter d in metres and β volume fraction f between zero and one. Treat the 150 MPa coefficient as known. Two calibration lots both contain 8.00% solute by mass. At d = 16 µm and 64 µm they yield at 310 MPa and 268 MPa respectively. A candidate containing 10.00% solute by mass has d = 36 µm. The drawing requests at least 298 MPa. Use exact classroom data, additive phase volumes and the same processing history apart from the stated differences.',
    math:String.raw`\sigma_y=\sigma_0+\frac{k}{\sqrt d}+(150\ \mathrm{MPa})f`,
    tasks:[
      num('What volume percentage of the candidate is β phase?','Candidate β volume','%',38.51351351351351,.03,
        'Begin with 100 g of alloy. Balance solute mass between the phases, then convert their masses to volumes with their separate densities.',
        [t('The β mass fraction is (10 − 4)/(24 − 4) = 0.30. Its 30 g occupies more volume per gram than the remaining α.',String.raw`f=\frac{30/5.20}{30/5.20+70/7.60}=0.385135`)],
        'Because β has the lower density, its volume share must exceed its mass share.',
        [[30,'The tie line gives a mass fraction because the composition axis is by mass. The strength law uses volume.'],[61.4864865,'This is the volume percentage of the denser phase.']]),
      num('Find the calibrated grain-size coefficient k in MPa times the square root of a metre.','Grain coefficient','MPa·√m',.336,.0004,
        'Subtract the calibration equations. Identical chemistry at the same equilibrium temperature cancels the phase contribution.',
        [t('The inverse square roots of the grain diameters are 250 and 125 in inverse square-root metres. The 42 MPa strength change therefore gives k = 42/125 = 0.336 MPa·√m.')],
        'Multiplying this coefficient by the larger inverse root should reproduce an 84 MPa grain contribution.',
        [[336,'This coefficient belongs to a diameter entered in micrometres. The square-root length changes the scale by a factor of 1000.']]),
      num('What yield stress does the calibration predict for the candidate?','Candidate prediction','MPa',299.62942519984773,.06,
        'Compute the β volume fraction in a calibration lot too. You can work with differences from that lot without first finding the intercept.',
        [t('At 8.00% solute the β mass fraction is 0.20, so the volume fraction is 0.267606. Moving from 16 to 36 µm drops the grain contribution by 28 MPa.',String.raw`\sigma_y=310-28+150(0.385135-0.267606)=299.63\ \mathrm{MPa}`)],
        'The candidate should be stronger than a 36 µm lot of the original composition, yet weaker than the finest original lot.',
        [[297,'Using mass fractions for both lots gives this result. Check whether a phase change of ten mass percentage points changes volume by the same amount.']]),
      decide('Which recommendation follows for a preliminary drawing review?',[
        ['Reject on grain diameter alone.','The common calibration also includes a phase contribution. The candidate changes both inputs.'],
        ['Carry the candidate forward for an independent strength check.','It clears the numerical screen by a narrow margin. Both calibration lots share one phase fraction.'],
        ['Accept the phase coefficient as independently proven by the two lots.','The two lots establish a grain slope and a combined intercept at a single composition.']
      ],1,'Consider which input was actually varied by the two calibration records and which coefficient was supplied.',
        [t('The predicted margin is only 1.63 MPa. Two grain sizes at one chemistry cannot verify the strength increment assigned to a change of phase fraction.')],
        'Changing the phase coefficient and compensating the intercept can leave both calibration predictions unchanged.')
    ],
    defend:'Which independent coupon pair would test the assumed phase contribution? Explain why fitting the calibration lots perfectly leaves this question unresolved.',
    review:[
      t('The common 8% chemistry fixes f. A fit to the two data points measures the grain slope and a combined intercept of 226 MPa.'),
      t('Using the supplied phase coefficient yields an underlying intercept of 185.86 MPa. That separation depends on the assumed coefficient.'),
      t('Prepare both chemistries at a common measured grain diameter and compare strengths under the same test conditions. The model predicts a difference of 17.63 MPa. Check phase content and morphology before assigning a disagreement to one cause.')
    ]
  },
  transfer:{
    brief:'A second candidate lot has the same declared 10.00% chemistry and 36 µm grains. An image record reports a β area fraction of 31.5%. For this consistency test, assume the sections represent the entire lot exactly, so the area fraction equals the volume fraction. Keep the original densities and tie line.',
    tasks:[
      num('What bulk solute percentage by mass does the image record imply?','Inferred solute content','%',8.786674459380478,.012,
        'Start with a cubic centimetre. Convert the two phase volumes to masses and weigh the solute content of each.',
        [t('The β mass is 0.315 × 5.20 = 1.638 g and the α mass is 0.685 × 7.60 = 5.206 g. Their solute masses must be added before normalization.',String.raw`100\frac{0.24(1.638)+0.04(5.206)}{1.638+5.206}=8.787\%`)],
        'The implied mass fraction of β is below its volume fraction, so the composition lies below a direct area-weighted average.'),
      decide('How should the review treat this second lot?',[
        ['Use the declared chemistry because equilibrium fixes the phase content uniquely.','That unique prediction conflicts with a second datum also assumed exact.'],
        ['Average the two implied compositions.','Averaging conceals the inconsistency and supplies no explanation for it.'],
        ['Resolve the discrepancy before applying the original recommendation.','No single equilibrium composition under the stated assumptions satisfies both records.']
      ],2,'Ask whether the two records could describe the same specimen under the stated density and sampling assumptions.',
        [t('The image implies 8.787% solute, well below the declaration. Using its volume fraction alone would predict about 289.11 MPa and reverse the screening decision.')],
        'Putting the inferred composition back through the phase balance must return the observed 31.5% volume fraction.')
    ],
    defend:'If real sections covered only a small region, what could you conclude from the discrepancy, and what evidence would separate sampling bias from a mislabeled lot?',
    review:[
      t('Local segregation or preferential section selection can break the equality between the sampled fraction and the bulk average. The arithmetic conflict alone cannot identify the cause.'),
      t('Map sections across the lot and compare a representative chemical assay with traceable lot identification. Reconcile the two before transferring a strength prediction.')
    ]
  },
  rubric:[
    'Did I keep mass and volume fractions distinct in both directions of the phase calculation?',
    'Did I name the coefficient that the two original lots cannot determine on their own?',
    'Did I explain how sampling and chemistry evidence could change the recommendation without choosing an unsupported cause?'
  ]
} satisfies StudyCase
