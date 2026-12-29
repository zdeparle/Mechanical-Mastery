import figures from '../figures/aero/13'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'13', title:'Longitudinal trim and static stability',
  question:'A glider on a balance shows zero pitching moment. If its nose is raised slightly, which way will the aerodynamic moment act?',
  goals:['Distinguish a zero moment from a restoring slope.','Transfer a moment curve between two chordwise reference points.','Estimate a stick-fixed neutral point and the effect of a change in loading.'],
  needs:['Pitching moment signs and reference transfer.','Small perturbations about an equilibrium.'],workshop:'04-01',
  onPaper: {
    after: 'Solve for trim separately',
    title: 'Finding a trim point with a movable mass',
    ask: 'Can moving the center of gravity achieve both trim and restoring pitch response? A fixed-control tunnel model has nose-up moment coefficient Cm = −0.015 + (h − 0.30)CN about a center of gravity at chord fraction h measured aft. The normal-force coefficient CN has positive slope with incidence throughout the test range. Require trim at 0.20 ≤ CN ≤ 0.70 and a strictly negative moment slope with incidence.',
    steps: [
      {
        text: 'The normal-force slope is positive. A negative moment slope requires h < 0.30, with the center of gravity ahead of the neutral point.',
        math: '\\frac{dC_m}{d\\alpha}=(h-0.30)\\frac{dC_N}{d\\alpha}<0',
      },
      {
        text: 'Every permitted value of CN is positive. With h below 0.30, both terms in the moment are negative throughout the interval. None can give zero moment. At h = 0.30 the moment stays at −0.015.',
      },
    ],
    verify:
      'At h = 0.35 the moment does vanish at CN = 0.30, but the slope is positive. A rise in incidence produces a nose-up increment. The fixed-control model needs another change before it can meet both requirements.',
  },
  sections:[
    s('Name the axis and the conditions held fixed',
      t('Use a teaching model of a rigid glider in a low-speed tunnel. Measure h aft along a reference chord in chord lengths from the leading edge. Take positive pitching moment as nose-up and normal force as positive toward the upper surface. Keep the controls fixed.'),
      t('At the center of gravity, weight produces no moment. With no thrust moment, a zero aerodynamic pitching moment is necessary for pitch trim. A full steady glide also requires force balance. A tunnel support can supply forces absent in free motion.'),
      t('At a fixed setting write the local linear model around the trim angle. If a small positive change in incidence produces a negative pitching moment, the initial aerodynamic tendency is restoring.',String.raw`C_m(\alpha_t)=0,\qquad \Delta M\simeq qSc\, C_{m_\alpha}\Delta\alpha,\qquad C_{m_\alpha}<0`)),
    s('Locate the neutral point',
      t('Transfer a measured moment from a reference hr to another point h on the same chord. Use the same moment scaling and retain the normal coefficient. Only at small angle with small axial contribution is CN approximately CL.',String.raw`C_m(h)=C_m(h_r)+(h-h_r)C_N`),
      t('Differentiate at the same operating conditions. At the neutral point hn the slope vanishes. Suppose CN increases with α. Then the signed distance hn − h, called the static margin, is positive for a restoring slope.',String.raw`h_n=h_r-\frac{C_{m_\alpha}(h_r)}{C_{N_\alpha}},\qquad C_{m_\alpha}(h)=-(h_n-h)C_{N_\alpha}`),
      t('The ratio of slopes is unchanged if both use degrees or both use radians. For an actual moment increment, multiply the slope by an angle in its matching unit. If the normal slope is near zero, a neutral point inferred by division becomes unreliable.')),
    s('Solve for trim separately',
      t('Eliminate angle on a linear branch. Let Cm0 be the moment coefficient where normal force is zero. A positive static margin gives a negative slope on the moment versus normal force plot.',String.raw`C_m=C_{m0}-(h_n-h)C_N,\qquad C_{N,t}=\frac{C_{m0}}{h_n-h}`),
      t('For a positive moment intercept and positive static margin, an aft shift increases the normal force needed for trim and reduces the restoring tendency. At zero margin division fails. In this linear model a nonzero intercept then gives no trim and a zero intercept gives zero moment throughout the fitted branch. A control adjustment can move the intercept. It may also change the slope and the accessible range.'),
      t('A negative static slope describes the direction of the initial moment. Dynamic return requires inertia, rate-dependent moments and coupling to the rest of the motion. The static test alone cannot establish whether oscillations decay.')),
    {title:'How far can the trim adjustment drift?',steps:[
      {text:'On a tunnel model the normal coefficient increases with incidence. For each fixed setting, nose-up moment about the center of gravity follows Cm = a − 0.080 CN on 0.30 ≤ CN ≤ 0.90. An adjustment sets the nominal intercept a₀ with a possible error of ±0.004. Require pitch trim somewhere in 0.48 ≤ CN ≤ 0.68 for every allowed error.'},
      {text:'At trim, CN = a/0.080 increases with the intercept. The lowest actual intercept must clear the lower bound and the highest must stay within the upper bound.',
        math:'a_0-0.004\\ge0.080(0.48),\\qquad a_0+0.004\\le0.080(0.68)'},
      {text:'These two tests leave an interval of nominal settings. Its midpoint gives a useful check.',
        math:'0.0424\\le a_0\\le0.0504,\\qquad a_0=0.0464\\ \\Rightarrow\\ 0.53\\le C_{N,t}\\le0.63'},
      {text:'All these roots lie within the fitted branch. The slope remains restoring at every setting. A static balance cannot establish how fast an oscillation decays.'}
    ]}
  ],
  worked:[
    ex('Find the neutral point from two readings','At h = 0.22 a balance gives Cm = 0.036 at CN = 0.20 and Cm = −0.018 at CN = 0.80. Estimate the neutral point and trim on that linear segment.',[
      t('The slope ΔCm/ΔCN is −0.054/0.60 = −0.090. Thus hn = 0.22 + 0.090 = 0.31.'),
      t('The intercept at CN = 0 is 0.054. The fitted trim value is 0.054/0.09 = 0.60.')],
      'The readings bracket zero, so the trim prediction interpolates. The 0.054 intercept is an extrapolated model parameter here. The balance was never read at zero normal force.'),
    ex('Shift the moment center','At h = 0.24 a measurement gives Cm = −0.012 with CN = 0.60. Find the moment coefficient referenced to h = 0.28.',[
      t('The reference moves aft by 0.04 chord. Add 0.04 × 0.60 = 0.024.'),
      t('The resulting moment coefficient is +0.012.')],
      'The dimensional force has not changed. The new moment center has crossed the line of action.'),
    ex('Convert a slope to torque','A fixed model has q = 100 Pa, S = 0.20 m², c = 0.25 m and Cmα = −0.45 per radian. Estimate the moment following a 2° incidence increase from trim.',[
      t('Moment scale is 100 × 0.20 × 0.25 = 5 N·m. Angle increment is 2π/180 rad.'),
      t('The moment is approximately 5 × (−0.45) × 2π/180 = −0.07854 N·m.')],
      'Negative moment tends to lower the nose. There is no predicted return time in this calculation.')
  ],
  practice:[
    num('The stick-fixed neutral point is at 0.34 chord and center of gravity at 0.26 chord. Find the signed static margin as a fraction of chord.','Static margin','',.08,.0001,'Subtract the center-of-gravity fraction from the neutral point fraction.',[
      t('The margin is 0.34 − 0.26 = 0.08, or 8% of chord.')],
      'At positive normal-force slope this gives a restoring moment.',[[-.08,'The neutral point lies aft of the center of gravity.']]),
    num('A linear branch has Cm = 0.035 − 0.070 CN over CN = 0.10 to 0.80. Find CN at pitch trim.','Trim coefficient','',.5,.0001,'Set the pitching moment to zero.',[
      t('The root is CN = 0.035/0.070 = 0.50.')],
      'The root lies within the stated branch.'),
    decide('With controls fixed, nose-up pitching moment crosses zero with positive slope as angle of attack increases. All other steady balance conditions can be met. What follows locally?',[
      ['Trim and restoring static response.','The positive slope amplifies a positive perturbation.'],['Trim with a destabilizing static slope.','The moment vanishes at that angle but a small increase produces a nose-up tendency.'],['A positive slope rules out trim.','The slope describes perturbations around the root. It does not remove the root.']],1,'Evaluate the moment and its derivative separately.',[
      t('A crossing is a moment equilibrium. A restoring slope would be negative in the convention used here.')],
      'Dynamic behavior requires additional information beyond the static curve.'),
    num('Cm at 0.20 chord is −0.050 when CN = 0.60. Shift the reference aft to 0.25 chord. Find the new coefficient.','Shifted moment','',-.02,.0001,'Add the aft shift multiplied by the normal coefficient.',[
      t('The change is +0.05 × 0.60 = +0.030. The shifted moment coefficient is −0.020.')],
      'A positive normal force contributes less nose-down moment about the new point.',[[-.08,'The reference moves toward the positive normal force resultant.']])
  ],
  assignment:assignment('Assess a change in model loading','A tunnel model has fixed controls. Over 0.20 ≤ CN ≤ 0.90 its moment relation about h = 0.23 is Cm = 0.045 − 0.10 CN. A layout change moves the center of gravity from 0.23 to 0.28 chord with no aerodynamic change. The design requires static margin at least 0.06 and trim at 0.40 ≤ CN ≤ 0.75. Ignore other moments and take the fitted law as exact.',
    ['Recover the neutral point. Test both configurations against both requirements.','Find the complete range of h satisfying the two requirements in this model.','Check a proposed h = 0.26 with uncertainty ±0.015. State what a tunnel reference transfer cannot demonstrate.'],
    [t('Assuming CN varies with incidence, the moment slope with respect to CN is −0.10 at h = 0.23, giving a neutral point at 0.33 chord. At h = 0.23 the margin is 0.10 and trim is at 0.45, meeting both. At h = 0.28 the margin is 0.05 and trim is 0.90. Both requirements fail.'),
     t('For positive margin, 0.40 ≤ 0.045/(0.33 − h) ≤ 0.75 requires 0.060 ≤ 0.33 − h ≤ 0.1125. The static margin bound agrees. Feasible h runs from 0.2175 to 0.2700 inclusive.'),
     t('The proposed interval is 0.245 to 0.275. At h = 0.275 the margin is 0.055 and trim needs CN ≈ 0.8182. Both miss their targets despite a passing nominal h. With symmetric ±0.015 uncertainty, a nominal choice must lie between 0.2325 and 0.2550 for the entire tolerance interval to fit. The nominal fit therefore cannot guarantee compliance across the stated variation. A moment transfer cannot verify damping or full force equilibrium.')]),
  readings:[reading("MIT 16.333 · Stability and the neutral point","https://ocw.mit.edu/courses/16-333-aircraft-stability-and-control-fall-2004/99dac83da0ad7eb8906ebac40e9e6ae1_lecture_2.pdf",'Identify the neutral point as a derivative condition and check the sign of the static margin.'),reading("Embry-Riddle · Examples in flight dynamics and stability","https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/worked-examples-flight-dynamics-stability-control/",'Compare a zero-moment calculation with an analysis of a perturbation.')]
} satisfies Week
