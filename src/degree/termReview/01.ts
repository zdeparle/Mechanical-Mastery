import drawings from '../figures/term/01'
import type { DesignReview } from './design'
import { text as t, numerical as num, decide } from '../instruction'

export default {
  drawings,
  term: 1,
  title: 'Which weight will turn the sign?',
  lead: 'A flip sign drops into a latch at the end of a quarter turn. Too little energy leaves the message half turned. Too much makes the pawl bounce. Choose a weight that works across the whole drawing tolerance.',
  subjects: [
    {course:'calc2', week:'07', method:'Integrate a changing drive moment over the turn.'},
    {course:'physics1', week:'08', method:'Use signed rotational work to test whether the flap can reach a stop.'},
    {course:'computing', week:'10', method:'Bracket a stopping angle while excluding the release point.'},
    {course:'graphics', week:'04', method:'Combine two arc dimensions into a contact interval.'},
  ],
  givens: [
    'The simulated flap starts from rest at θ = 0. The weight descends as θ increases to π/2, then rises if the flap continues. The light weight has p = 0.120 N·m and the heavy one has p = 0.150 N·m. Their driving moments follow the cosine law below.',
    'Each assembly has constant rotational inertia. A constant moment f opposes forward travel. Both weights overcome breakaway friction. Ignore other losses. The latch takes the kinetic energy of the entire rotating assembly.',
    'Nominal contact is at π/2 rad. The stop and pawl each have an arc-position error of at most 0.50 mm in either direction at a 50.0 mm radius. Contact depends on their relative position. All combinations are possible.',
    'The latch requires 10 to 40 mJ inclusive at first contact. A flap that stops short fails.',
  ],
  model: String.raw`\tau_{\rm net}(\theta)=p\cos\theta-f`,
  first: {
    brief: 'A coast test gives f = 0.060 N·m. Screen both weights before the sign maker orders the batch.',
    tasks: [
      {...num('How far can first contact shift from the nominal angle in either direction? Give the exact positive maximum deviation allowed by the drawing.',
        'Angle deviation','mrad',20,0,
        'Move the stop and pawl in opposite directions. Convert the change in arc length at their common radius.',[
          t('Opposite error limits give the greatest change in relative position.',String.raw`|\Delta s|_{\max}=0.50+0.50=1.00\ \mathrm{mm}`),
          t('Divide arc length by radius. The angles at the two extremes are 1.55080 and 1.59080 rad.',String.raw`\delta=1/50=0.0200\ \mathrm{rad}=20.0\ \mathrm{mrad}`),
        ],'The two extreme contact angles are separated by twice this deviation.',[
          [10,'Moving just one feature misses the allowed error on its mate.'],
          [40,'This spans both extreme assemblies. The drawing asks for deviation from the nominal one.'],
        ]), context:'specified limit', limitFeedback: {
        below:'That angle leaves some permitted assemblies outside your range. Check the relative arc travel when the stop and pawl shift in opposite directions.',
        above:'That shift needs more relative arc travel than the drawing permits. Check whether you used the full contact interval instead of a deviation from nominal.',
      }},
      {...num('For the light weight, what is the least kinetic energy at first contact over the allowed geometry?',
        'Least contact energy','mJ',24.52822119229553,.012,
        'The flap can coast past the point where net torque vanishes. Inspect the slope of accumulated work near contact.',[
          t('During forward motion kinetic energy grows by the signed area under the moment curve.',String.raw`K(\theta)=\int_0^\theta(p\cos u-f)\,du=p\sin\theta-f\theta`),
          t('Net torque decreases through zero once. Work rises from zero and then decreases across the whole contact interval. The late stop gives the minimum.',String.raw`\theta_+=\pi/2+1/50`),
          t('Positive work at this last angle also rules out an earlier stall.',String.raw`K(\theta_+)=0.120\sin\theta_+-0.060\theta_+=0.0245282\ \mathrm J`),
        ],'Up to π/2 the weight drops and supplies energy. Beyond π/2 it starts taking energy back.',[
          [25.752220392306207,'That is the nominal assembly. Shift the stop to the end where more work has been dissipated.'],
          [26.928221192295528,'That is the early stop. The net moment is already negative by the time the pawl touches.'],
        ]), unitWords:'v1'},
      {...num('For the heavy weight, what is the greatest first-contact energy across the allowed assemblies?',
        'Greatest contact energy','mJ',56.922221392292876,.012,
        'Locate the earliest and latest possible latch angles. Check the sign of net torque at the earlier one.',[
          t('Even at the early stop, the drive moment is only about 0.003 N·m against 0.060 N·m of drag. The flap slows through the interval.',String.raw`\theta_-=\pi/2-1/50`),
          t('The early stop therefore receives the most energy.',String.raw`10^3[0.150\sin\theta_--0.060\theta_-]=56.9222\ \mathrm{mJ}`),
        ],'Changing the moment of inertia changes the speed associated with this energy. The work through a fixed angle still sets the energy.',[
          [54.52222139229288,'That is the least energy for this weight. A later stop lets the flap slow longer.'],
          [55.75222039230621,'The two features can move in opposite directions. The nominal angle misses that assembly.'],
        ]), unitWords:'v1'},
      decide('Which order would you sign for this batch?',[
        ['The heavy weight, to keep the net moment positive through contact.','Even the heavy assembly slows before contact. It still arrives with more than 54 mJ at the latest stop, enough to exceed the upper limit.'],
        ['The light weight, to keep every contact energy inside the limits.','The light weight gives 24.53–26.93 mJ. Both ends clear the limits and the work remains positive on the way.'],
        ['Neither weight, because each starts slowing before the pawl arrives.','Slowing reduces kinetic energy. A stop requires that the accumulated energy fall all the way to zero.'],
      ],1,'Compare the entire energy range for each weight with both limits.',[
        t('Use both contact angles with each drive moment. In order of increasing energy the results are',String.raw`\begin{aligned}K_{\rm light}&\approx 24.53\text{ to }26.93\ \mathrm{mJ}\\K_{\rm heavy}&\approx 54.52\text{ to }56.92\ \mathrm{mJ}\end{aligned}`),
        t('Order the light weight. The heavy one exceeds the upper limit on every allowed assembly.'),
      ],'A single out-of-range assembly would defeat an interchangeable order.'),
    ],
    defend: 'Explain why checking the two contact angles covers every part in between. Name a measurement that could defeat your conclusion.',
    review: [
      t('I would order the light weight. Net torque is negative from the earliest contact onward, so the early and late energies bound all assemblies. Even the late energy is positive, and net torque changes sign just once on the way.'),
      t('I would record drag against angle on a separate flap. A tight spot before the latch could remove extra work and invalidate the constant-drag bound.'),
    ],
  },
  revision: {
    brief: 'The sign maker changes the pivot liner. The measured opposing moment is now 0.080 N·m.',
    tasks: [
      num('With the pawl retracted, at what positive angle would the light assembly first come to rest again? Find the angle to within 0.001 rad.',
        'Stopping angle','rad',1.4957815682220996,.001,
        'Seek a sign change in accumulated work after the peak. The zero at release solves the equation but describes a different event.',[
          t('The angular speed peaks when net torque vanishes. A later zero of accumulated work marks the end of forward motion.',String.raw`W=0.120\sin\theta-0.080\theta`),
          t('Start at 1.49 and 1.50 rad, where W is +0.409 and −0.301 mJ. Bisect, replacing the endpoint with the same sign as the midpoint.'),
          t('After four halvings the interval width is 0.000625 rad. Continuing gives the stopping angle.',String.raw`\theta_{\rm stop}\approx1.495782\ \mathrm{rad}`),
        ],'Extending the forward-work integral past the stop gives a negative result. The released sign never travels there under its own power.',[
          [0,'Release is also a zero. Start a second bracket after the speed peak.'],
          [.8410686705679301,'This is where the torque changes sign. The flap still carries kinetic energy there.'],
        ]),
      {...num('For the heavy weight with this liner, find the least energy delivered to the pawl across the drawing tolerance.',
        'Least contact energy','mJ',22.706294856394944,.012,
        'Use the new loss per radian and the largest allowed travel. Check reachability before reporting energy.',[
          t('The heavy assembly accelerates initially and slows across the latch interval. The last contact angle still minimizes the work.',String.raw`\theta_+=\pi/2+(0.50+0.50)/50`),
          t('The result is positive, so this weight reaches every possible contact.',String.raw`K_{\min}=0.150\sin\theta_+-0.080\theta_+=22.7063\ \mathrm{mJ}`),
        ],'There is more than 12 mJ of margin above the lower latch limit.',[
          [25.906294856394936,'That is the maximum, obtained at the earliest contact.'],
          [24.336293856408258,'This treats the stop as exact. Include the extra travel allowed by the drawing.'],
        ]), unitWords:'v1'},
      decide('Which assembly should go to the next latch trial?',[
        ['The light assembly, since its pivot still breaks away under load.','Starting proves very little about the last part of the travel. This assembly runs out of energy before the earliest stop.'],
        ['Neither assembly, since the heavier one delivers too much energy.','The liner consumes more energy throughout the swing. Recalculate the heavy assembly with the new loss.'],
        ['The heavy assembly, since its energy fits at both stop limits.','It reaches the late stop with 22.71 mJ and the early stop with 25.91 mJ. The light assembly falls short.'],
      ],2,'Test reach first and then compare energy at the two extreme assemblies.',[
        t('The light assembly stops before the earliest possible contact.',String.raw`1.49578<\pi/2-0.020\approx1.55080`),
        t('The heavy assembly reaches both ends. Its contact energy lies strictly between these outward bounds.',String.raw`10<22.70<K_{\rm heavy}/\mathrm{mJ}<25.91<40`),
      ],'Moving just the pawl within its permitted tolerance cannot recover the light assembly.'),
    ],
    defend: 'Describe the condition under which your calculation should report a missed latch. What independent observation would make you revisit the choice?',
    review: [
      t('I would test the heavier weight. My calculation searches for a nonzero stopping angle after the work maximum. A stop before the assigned contact angle means a miss. Clipping negative work to zero would falsely report a contact.'),
      t('With the pawl out, I would measure the first stop of the light assembly. The model predicts about 1.496 rad. If the sign reaches even the earliest contact angle, check the drag record before relying on either energy range.'),
    ],
  },
  rubric: [
    'Did I combine both arc errors and justify testing only the endpoints of the contact interval?',
    'Did I distinguish the torque zero from the later work zero and keep the release point out of the search?',
    'Did I give an energy range for the selected weight and name a trace that could contradict it?',
  ],
  extension: 'The next drawing moves both contact features to a 40 mm radius with their arc errors unchanged. Determine the full interval of opposing moments for which each weight would meet both latch limits.',
  extensionNotes: [
    t('The relative arc error still ranges from −1.00 to +1.00 mm, now at a radius of 40 mm. Write the two limiting angles as a = π/2 − 0.025 and b = π/2 + 0.025, in radians. At a the energy must be at most 0.040 J. At b it must be at least 0.010 J.'),
    t('Use the available kinetic energy p sin θ − fθ. Isolate the same positive opposing moment in both tests.',String.raw`\frac{p\sin a-0.040}{a}\le f\le\frac{p\sin b-0.010}{b}`),
    t('In N·m, the light weight permits about 0.0517290 to 0.0689076 and the heavy one about 0.0711304 to 0.0877011. Use the unrounded bounds at either edge.'),
    t('For these intervals p exceeds f at release, and p cos a is already smaller than f. Energy has a single maximum before a and falls through the whole contact band. Its positive value at b also rules out an earlier stop.'),
  ],
} satisfies DesignReview
