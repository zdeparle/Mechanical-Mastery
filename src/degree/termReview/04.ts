import drawings from '../figures/term/04'
import type { DesignReview } from './design'
import { text as t, numerical as num, decide } from '../instruction'

export default {
  drawings,
  term: 4,
  title: 'When should the flywheel take over?',
  lead: 'A teaching press uses a spinning wheel to compress a sealed air pocket. A speed pickup tells the drive when to disconnect. Choose the lower trigger voltage that gives enough travel on at least 99% of strokes.',
  subjects: [
    {course:'dynamics', week:'11', method:'Convert the energy of a coasting rotor into piston work.'},
    {course:'thermo', week:'05', method:'Integrate the pressure difference between the two sides of the piston.'},
    {course:'numerical', week:'04', method:'Bracket and refine a root on the compression branch.'},
    {course:'circuits', week:'02', method:'Recover open-circuit voltage from a loaded pickup.'},
    {course:'statistics', week:'04', method:'Use a tail quantile to test the fraction of successful strokes.'},
  ],
  givens: [
    'The simulated press starts each stroke with the flywheel already spinning. After disconnection, its 0.0200 kg·m² inertia supplies all shaft work. A lossless linkage moves a piston of negligible mass. Volume falls continuously as the shaft turns forward. Ignore other energy stores and mechanical travel limits.',
    'At disconnection the trapped ideal gas is at 100 kPa absolute. It compresses reversibly and adiabatically with constant heat-capacity ratio 1.40. A constant 100 kPa atmosphere pushes on an equal area of the other face. Neglect the rod area.',
    'A stroke succeeds if initial volume divided by minimum volume reaches at least 2.00 before or at the first stop. Consider only the forward stroke.',
    'The pickup generates 0.100 V per rad/s on open circuit. Its 1.00 kΩ source resistance feeds a 1.00 kΩ input. Available voltages at that input are 1.30 and 1.50 V. Assume negligible pickup torque during compression.',
    'The loaded pickup conversion gives the mean release speed at each trigger. Release speeds are positive and have a standard deviation of 0.500 rad/s. A normal fit near the first percentile puts it 2.32635 standard deviations below the mean. Use that factor as given.',
  ],
  model: String.raw`r=V_0/V,\qquad p(V)V^{1.40}=p_0V_0^{1.40}`,
  first: {
    brief: 'The starting volume is 0.200 L. Test the two settings against the required fraction of successful strokes.',
    tasks: [
      {...num('At the 1.30 V input setting, find the first percentile of release speed.',
        'Lower-tail speed','rad/s',24.836825,.001,
        'Undo the divider first. The scatter is already specified in angular-speed units.',[
          t('Equal resistances halve the voltage delivered to the instrument.',String.raw`\bar\omega=\frac{1.30}{0.100}\frac{1.00+1.00}{1.00}=26.0\ \mathrm{rad/s}`),
          t('A short stroke occurs on a slow release, so inspect the lower tail.',String.raw`\omega_{.01}=26.0-2.32635(0.500)=24.836825\ \mathrm{rad/s}`),
        ],'This is a percentile of individual releases. Dividing the standard deviation by a sample-size factor would describe a different quantity.',[
          [11.836825,'This treats the input reading as an unloaded generator voltage. The equal load halves what the input sees.'],
          [26,'This is the mean speed. The slowest releases set the short-stroke risk.'],
        ]), unitWords:'v1'},
      num('How much energy must the flywheel give up to reach exactly half the starting volume?',
        'Shaft work required','J',5.97539553864471,.002,
        'Count the work delivered to the gas and the work delivered by the outside air. Both act on the same swept volume.',[
          t('Compression raises gas pressure above the exterior pressure. Integrate the excess with a positive volume decrement.',String.raw`W(r)=\int_{V_0/r}^{V_0}[p(V)-p_0]\,dV`),
          t('Use the reversible gas relation for the first term and a constant pressure for the second.',String.raw`W=p_0V_0\left[\frac{r^{0.40}-1}{0.40}-(1-1/r)\right]`),
          t('A kPa·L equals one joule. At r = 2 the exterior supplies 10.000 J of the 15.9754 J received by the gas.',String.raw`W(2)=20[(2^{0.4}-1)/0.4-0.5]=5.97540\ \mathrm J`),
        ],'At the start the two pressures match. Both the work and its first derivative with respect to ratio vanish at r = 1.',[
          [15.97539553864471,'That is all the compression work on the gas. The exterior pressure supplies part of it.'],
          [25.97539553864471,'The exterior pushes the piston in the direction of compression. It reduces the demand on the flywheel.'],
        ]),
      num('For the 1.30 V trigger, find the stopping volume ratio r for a stroke at the first percentile of release speed. Keep the unrounded speed.',
        'Stopping ratio','ratio',2.02355116827109,.00055,
        'Find a sign change of required shaft work minus starting kinetic energy. Restrict the search to r greater than one.',[
          t('The two equal resistances and the lower-tail allowance give a release speed of 24.836825 rad/s. The wheel stops when it has supplied all its energy.',String.raw`K=\tfrac12(0.0200)(24.836825)^2=6.16868\ \mathrm J`),
          t('For r above one the pressure difference is positive, so there is only one compression root. Start with [1, 3] and retain the half that straddles K.',String.raw`20[(r^{0.4}-1)/0.4-(1-1/r)]-K=0`),
          t('The neighboring ratios 2.023 and 2.024 require 6.16415 and 6.17237 J. Continuing bisection gives r ≈ 2.02355.'),
        ],'The gas stops at a little less than half the initial volume. A ratio greater than two means deeper compression.',[
          [2.0952363931054974,'This is the stopping ratio at the mean speed. Use the lower tail of the speed distribution.'],
          [1.3375514906411117,'This root assigns all the gas work to the wheel. The atmospheric face is also doing positive work.'],
        ]),
      decide('Which trigger voltage should the press use at 0.200 L?',[
        ['1.50 V, because the first-percentile speed still needs a second tail allowance.','The first percentile is already the specified 99% coverage check. A further allowance would change the design rule.'],
        ['Neither setting, because even the faster wheel stores less than the gas receives.','The air on the outside face supplies part of the compression energy. Compare shaft work with wheel energy.'],
        ['1.30 V, because its first-percentile stroke already reaches the target ratio.','The first percentile carries 6.169 J against 5.975 J required. Greater forward speeds can only increase the stopping ratio.'],
      ],2,'The design asks for the smaller adequate trigger. Prove that larger positive speeds cannot give a shorter stroke in this model.',[
        t('For positive speed, stored energy increases with speed. Shaft work increases with compression above r = 1. This maps the first percentile of speed to the first percentile of stopping ratio.'),
        t('The 1.30 V ratio of about 2.02355 clears 2.00 at that percentile. The higher setting also clears it, so select the lower one.'),
      ],'An assumed speed distribution predicts a fraction of successful strokes. It cannot promise success on every release.'),
    ],
    defend: 'Explain to the test engineer why ignoring the outer face or using mean speed could give a misleading recommendation. Identify a check outside this calculation.',
    review: [
      t('I would test 1.30 V first. The outside air supplies 10.00 J at the target. The wheel must supply the other 5.975 J. At the first percentile it carries 6.169 J. A check at the mean alone would leave the slow tail untested.'),
      t('I would check repeated releases with an independent encoder. If the mean actually drifted to 25.5 rad/s at the same scatter, the first percentile would be about 24.34 rad/s, below the required 24.445 rad/s.'),
    ],
  },
  revision: {
    brief: 'A spacer increases the starting volume to 0.240 L. Initial pressure, exterior pressure and pickup calibration are unchanged.',
    tasks: [
      {...num('What actual release speed just reaches the required volume ratio with the spacer? Give the boundary speed, before any allowance for speed scatter.',
        'Boundary speed','rad/s',26.777741963006612,.001,
        'Use the energy equality for one stroke. The probability requirement comes later when choosing a trigger.',[
          t('At a fixed ratio, both pressure-work terms scale with starting volume.',String.raw`W_2=24[(2^{0.4}-1)/0.4-0.5]=7.17047\ \mathrm J`),
          t('Take the positive speed root. Larger speeds meet the stroke condition.',String.raw`\omega_*=\sqrt{2W_2/0.0200}\approx26.77774\ \mathrm{rad/s}`),
        ],'The starting volume rose by 20%. The boundary speed scales by the square root of 1.20.',[
          [24.444622186985647,'That speed reaches the target with the original volume. More volume now moves through the same pressure ratio.'],
          [27.94091696300661,'This adds a percentile allowance to a single-stroke boundary. Save it for a minimum mean-speed calculation.'],
        ]), unitWords:'v1'},
      num('With the spacer, what stopping ratio does the first-percentile release achieve at the 1.50 V setting?',
        'Revised stopping ratio','ratio',2.115723216158454,.00055,
        'Restore the open-circuit voltage, take the slow tail and bracket the work root using the new volume.',[
          t('The mean is 30.0 rad/s. At the first percentile the wheel has the following energy.',String.raw`K=0.0100[30-2.32635(0.500)]^2=8.31562\ \mathrm J`),
          t('Subtract that energy from the new work curve and bisect on the increasing branch.',String.raw`24[(r^{0.4}-1)/0.4-(1-1/r)]-K=0`),
          t('At 2.115 and 2.116 the required work is 8.30843 and 8.31838 J respectively. The root is about 2.11572.'),
        ],'This speed exceeds the boundary for one stroke, so the stopping ratio must exceed two.',[
          [2.282182364652269,'The old work curve understates the work of compressing the larger volume.'],
          [2.184373299326758,'The 1.50 V mean is 30 rad/s. Slow releases carry less energy than that.'],
        ]),
      decide('Which setting meets the stroke requirement with the spacer?',[
        ['Use 1.50 V. Only its first percentile clears the larger chamber’s boundary.','The 28.837 rad/s lower-tail speed exceeds 26.778 rad/s. The lower trigger delivers only 24.837 rad/s at the same percentile.'],
        ['Use 1.30 V. Keeping the pressure ratio preserves the work requirement.','The same ratio now sweeps a larger volume. At the low setting, even the mean-speed stroke now falls short.'],
        ['Hold both. Each trigger must cover the slowest physically possible stroke.','The target is at least 99% success. Rejecting every setting with a possible miss imposes a different requirement.'],
      ],0,'Compare both first-percentile speeds with the single-stroke threshold using the same units.',[
        t('At 1.30 V the first percentile now stops at r ≈ 1.89736. At 1.50 V it stops at r ≈ 2.11572.',String.raw`24.836825<26.77774<28.836825\quad(\mathrm{rad/s})`),
        t('Specify 1.50 V for the larger chamber. The speed distribution at each setting is unchanged. The volume altered the work required.'),
      ],'A trigger that clears the boundary by only a small margin may need a loss model before testing hardware.'),
    ],
    defend: 'Identify a measurement that separates a pressure-model error from a release-speed error. State what would invalidate the new selection.',
    review: [
      t('I would specify 1.50 V. The lower setting has insufficient energy for the larger volume. The higher one has about 1.145 J above the target work at the modeled first percentile.'),
      t('I would record release speed independently and both face pressures against volume. Integrate the pressure difference through half volume. If that work plus repeatable losses exceeds the wheel’s energy at the measured first percentile, the new setting falls short. The predicted energy there is about 8.316 J.'),
    ],
  },
  rubric: [
    'Did I separate open-circuit voltage, loaded voltage and the lower percentile of release speed?',
    'Did I integrate net piston pressure and show a sign-changing bracket on the physical compression branch?',
    'Did I distinguish a single-stroke energy boundary from the 99% trigger decision?',
  ],
  extension: 'Suppose the linkage dissipates a total of 0.80 J by the time the gas reaches half its starting volume. Assume cumulative loss increases continuously with compression. With the spacer and unchanged scatter, find the minimum mean speed and loaded voltage for a continuously adjustable trigger. Which available settings still qualify?',
  extensionNotes: [
    t('The spacer gives an initial pressure–volume product of 24 J. Subtract the work supplied by the atmosphere, then add the linkage loss.',String.raw`W=24\left(\frac{2^{0.4}-1}{0.4}-0.5\right)+0.80\approx 7.97047\ \mathrm J`),
    t('At the lower percentile the flywheel must still carry this much energy. Equate 0.0100 times the squared speed to W and add the lower-tail allowance to get the boundary mean.',String.raw`\bar\omega_{\min}=\sqrt{W/0.0100}+2.32635(0.500)\approx29.3952\ \mathrm{rad/s}`),
    t('The loaded pickup gives 0.0500 V per rad/s. Use the unrounded mean in this expression. At 1.46976 V the wheel falls just short. At 1.46977 V it clears the target. Of the two available settings, only 1.50 V qualifies.',String.raw`V_{\min}=0.0500\left[\sqrt{W/0.0100}+2.32635(0.500)\right]\ \mathrm V\approx 1.469760203\ \mathrm V`),
  ],
} satisfies DesignReview
