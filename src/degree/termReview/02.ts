import drawings from '../figures/term/02'
import type { DesignReview } from './design'
import { text as t, numerical as num, decide } from '../instruction'

export default {
  drawings,
  term: 2,
  title: 'Which end of the tray goes on the right?',
  lead: 'A mineral sample tray rocks on a central pivot. Its two ends look alike, but the cable pulls to one side. Use a pair of chemical records to decide how to mount it.',
  subjects: [
    {course:'calc3', week:'10', method:'Integrate an areal density and its first moment.'},
    {course:'linear', week:'05', method:'Test whether two readings identify both coefficients of a spatial model.'},
    {course:'chemistry', week:'04', method:'Convert captured calcium to dry product by mole balance.'},
    {course:'statics', week:'06', method:'Combine a distributed weight and a fixed couple about the pivot.'},
  ],
  givens: [
    'In this simulated assay, a horizontal tray is 1.00 m long and 0.50 m wide. Its transverse pivot bisects the length. The empty tray balances. A cable fixed to the base adds −0.200 N·m, regardless of orientation. Positive moment lowers the right end.',
    'Coordinates u and v run from 0 to 1 along length and width. In a plan view with the marked end (u = 1) at the top, v increases from left to right. Both axes turn with the tray. When the mark faces right, u increases to the right. The areal calcium loading has the form below with constant a and b. A complete assay gives 4.00 mol of calcium. A second record isolates the marked half, u ≥ 0.5.',
    'Carbonate ions are in excess everywhere. Assume complete local precipitation. Only dry calcium carbonate remains, exactly where it forms. Use molar masses Ca 40, C 12 and O 16 g/mol.',
    'Use g = 9.81 m/s². At the level position, the magnitude of the combined moment of cable and deposit must be at most 0.050 N·m. Mount the marked end on the left or the right.',
  ],
  model: String.raw`n(u,v)=a+buv\quad(\mathrm{mol/m^2}),\qquad \mathrm{Ca}^{2+}+\mathrm{CO}_3^{2-}\to\mathrm{CaCO}_3`,
  first: {
    brief: 'The marked half of the tray contains 2.25 mol of the calcium inventory. Both records refer to the same loading.',
    tasks: [
      num('How much dry deposit should a tared scale report for the whole tray?',
        'Dry mass','g',400,.01,
        'Track the calcium ions through the reaction. Include the part of each formula unit supplied by the carbonate.',[
          t('Every mole of calcium gives one mole of product because carbonate is locally in excess.',String.raw`M_{\rm product}=40+12+3(16)=100\ \mathrm{g/mol}`),
          t('The half-tray record is already included in the total.',String.raw`m=(4.00\ \mathrm{mol})(100\ \mathrm{g/mol})=400\ \mathrm g`),
        ],'A scale can check the total even if it gives no information about which end is heavier.',[
          [160,'The scale also sees the carbonate incorporated in the solid.'],
          [625,'The 2.25 mol lie inside the full 4.00 mol. Adding the records double-counts one region.'],
        ]),
      decide('A second laboratory offers one additional measurement. Which can replace the marked-half record and still identify both a and b?',[
        ['Repeat the dry mass on an independent calibrated scale.','The dry mass rescales the same whole-tray integral. It improves a total without measuring a second spatial combination.'],
        ['Measure the calcium inventory over the unmarked half.','Subtract the unmarked inventory from the total to recover the marked inventory. Per unit area, the unmarked half and the whole tray weight the gradient differently.'],
        ['Measure the carbonate consumed over the complete tray.','The one-to-one mole balance makes total carbonate consumption another reading of total calcium.'],
      ],1,'Write each observation as a row acting on (a,b). Which row changes the relative weights?',[
        t('The mean of uv is 1/4 over the whole tray and 1/8 over the unmarked half. Multiply each region’s average loading by its area to find its inventory.',String.raw`\begin{bmatrix}N\\N_{u<1/2}\end{bmatrix}=\begin{bmatrix}1/2&1/8\\1/4&1/32\end{bmatrix}\begin{bmatrix}a\\b\end{bmatrix}`),
        t('The determinant is −1/64 in the chosen units. A second total would give a multiple of the first row and a zero determinant.'),
      ],'Repeating the same integral with a better instrument cannot recover the missing spatial information.'),
      num('How far is the dry deposit’s center of mass from the pivot along the length? Use a positive sign toward the marked end.',
        'Signed offset','mm',41.666666666666664,.025,
        'Integrate over v first. Fit both calcium records before taking a first moment about u = 0.5.',[
          t('Each area element is 0.50 du dv in square metres. The mean of uv in the marked half is (3/4)(1/2).',String.raw`0.50(a+b/4)=4,\qquad 0.25(a+3b/8)=2.25`),
          t('Subtract the two area averages. This gives b = 8 and a = 6 in mol/m². The constant term contributes no moment about the middle.',String.raw`\int_0^1\!\int_0^1 (u-\tfrac12)uv\,dv\,du=\tfrac1{24}`),
          t('The product molar mass cancels from the centroid. Multiply the fractional offset by the actual length.',String.raw`\bar x=(1.00\ \mathrm m)\frac{0.50(8/24)}{4}=0.041667\ \mathrm m`),
        ],'More than half the deposit lies on the marked side, consistent with a positive offset for this linear length profile.',[
          [31.25,'Placing each half’s entire mass at that half’s geometric center loses the variation within each half.'],
          [541.6666666666666,'That coordinate starts at u = 0. The pivot is 500 mm along the tray.'],
        ]),
      decide('Which mounting meets the moment limit on the first tray?',[
        ['Marked end left, so the heavier side helps the cable hold level.','Both moments would lower the left end. Their magnitudes add to 0.3635 N·m.'],
        ['Either way, since the empty tray balances on the central pivot.','The deposit shifts the line of action away from the pivot. Turning the tray reverses its moment alone.'],
        ['Marked end right, so the deposit opposes the fixed cable couple.','The right-down moment cancels most of the left-down cable couple. The remaining magnitude is 0.0365 N·m.'],
      ],2,'Keep the cable sign fixed in the room. Reverse only the deposit contribution when turning the tray.',[
        t('The magnitude of the deposit moment is its weight times the horizontal offset. Keep the exact offset of 1/24 m.',String.raw`M_d=(0.400)(9.81)/24=0.1635\ \mathrm{N\,m}`),
        t('Marked right gives −0.0365 N·m and marked left gives −0.3635 N·m. Only the right mounting meets the limit.'),
      ],'The small residual still tends to lower the left side. Perfect balance is unnecessary.'),
    ],
    defend: 'Justify the mounting to someone who has seen only the scale reading. Identify a separate observation that would test your loading model.',
    review: [
      t('I would mount the mark on the right. The full 400 g sets the weight under the specified gravity. The extra 0.25 mol above an even split identifies the gradient, putting that weight 41.67 mm toward the mark. It leaves just 0.0365 N·m of cable moment uncompensated.'),
      t('I would assay the quarter nearest the mark (u ≥ 0.75) separately. The fitted profile predicts 1.1875 mol there. A mismatch could leave the total correct while changing the moment.'),
    ],
  },
  revision: {
    brief: 'For a new tray from the same process, the marked-half assay reads 1.75 mol. The full assay still gives 4.00 mol.',
    tasks: [
      {...num('The laboratory can test the corner u ≥ 0.5 and v ≥ 0.5 independently. What calcium inventory does the revised model predict in that corner?',
        'Corner inventory','mol',.6875,.0006,
        'Recover the new field from both area averages. Over a rectangle the mean of uv factors into the two coordinate means.',[
          t('Divide the two inventories by their respective areas. The slope now has the opposite sign.',String.raw`a+b/4=8,\qquad a+3b/8=7\quad\Longrightarrow\quad a=10,\ b=-8`),
          t('The corner has area 0.125 m². Both coordinate means are 3/4.',String.raw`N_c=0.125[10-8(3/4)^2]=0.6875\ \mathrm{mol}`),
        ],'The smallest loading is still positive at the marked corner, where n = 2 mol/m².',[
          [.875,'This divides the marked half evenly across the width. The uv term also changes across that width.'],
          [1,'A quarter of total inventory would fit a uniform tray. The half assay rules that out.'],
        ]), unitWords:'v1'},
      num('A technician mounts the new tray with its marked end on the right. Find the signed combined moment about the central pivot.',
        'Combined moment','N·m',-.3635,.00012,
        'Use the direction of increasing u to sign the first moment. Add the cable couple in the room frame.',[
          t('With b = −8 mol/m², the offset toward the right is negative. Only the term proportional to uv contributes.',String.raw`\bar x=\frac{0.50(-8)}{24(4)}\ \mathrm m=-\frac1{24}\ \mathrm m`),
          t('The deposit and the cable both tend to lower the left end.',String.raw`M=-0.200+(0.400)(9.81)(-1/24)=-0.3635\ \mathrm{N\,m}`),
        ],'The magnitude should exceed the cable moment alone.',[
          [-.1635,'That is the deposit contribution. The fixed cable still acts.'],
          [-.0365,'That residual belongs to the opposite orientation of this new tray.'],
        ]),
      decide('Which mounting instruction belongs on the new tray’s record?',[
        ['Place the mark left, so the denser unmarked half lowers the right.','With the mark left, the deposit’s center lies to the right of the pivot. Its moment opposes the cable, leaving a residual of −0.0365 N·m.'],
        ['Place the mark right, keeping the original cable reference.','This keeps the new lighter half on the right. The cable and the deposit then reinforce each other.'],
        ['Reject both orientations, since the load gradient changed sign.','The changed gradient reverses the offset. Rotating the tray half a turn in its own plane restores the needed direction.'],
      ],0,'Carry the paint mark with the tray and leave the cable attached to the base.',[
        t('Turning the tray reverses the deposit moment. The cable does not turn with it.',String.raw`M_{\rm mark\ left}=-0.200+0.1635=-0.0365\ \mathrm{N\,m}`),
        t('Mount the mark on the left. The residual magnitude clears the limit by 0.0135 N·m.'),
      ],'A mounting rule based only on weight would treat the two trays identically.'),
    ],
    defend: 'Explain what you can reuse from the first inspection. Give a result that would make you set this tray aside.',
    review: [
      t('The point of support, cable couple and 3.924 N total weight carry over. The first moment changes sign. Mark left is the only mounting I would send forward.'),
      t('Before relying on the two-parameter model, I would compare its 0.6875 mol corner prediction with a separate assay. A disagreement beyond assay precision calls for a denser map or a direct moment measurement.'),
    ],
  },
  rubric: [
    'Did I count both reactants in the dry mass while counting the marked region only once?',
    'Did I show how the half assay supplies a second independent equation and use the physical area in the first moment?',
    'Did I reverse the tray contribution alone and give a check beyond the original two readings?',
  ],
  extension: 'Return to the first tray with 2.25 mol on the marked half. Remove the assumption n = a + buv. Can two nonnegative loadings have identical total and marked-half inventories yet lead to different mounting decisions? Try concentrating each half’s deposit into a narrow band.',
  extensionNotes: [
    t('Use the first assay. Place 1.75 mol in a 20 mm wide band centered 0.400 m to the left of the pivot. Let both bands run across the full width with uniform loading in each. The marked end faces right for this calculation.'),
    t('Put 2.25 mol on the marked side. Try two centers, 0.400 m and 2/9 m to the right. Both bands stay clear of the pivot. Each contributes its total weight times its signed center coordinate.',String.raw`M=(0.100)(9.81)\left(2.25x-1.75(0.400)\right)\ \mathrm{N\,m}`),
    t('With x in metres the deposits give +0.1962 and −0.1962 N·m. The cable always adds −0.200 N·m. The first tray needs the mark on the right and the second needs it on the left. Both then miss perfect balance by only 0.0038 N·m.'),
    t('The inventories fix how much is on each side. A separate measurement of the first moment would tell us where it acts.'),
  ],
} satisfies DesignReview
