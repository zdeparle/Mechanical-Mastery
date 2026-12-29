import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case24'

export default withDrive({
  id:'10', title:'Challenge the design under combined loads',
  question:'Extra cable drag and a warm frame each pass in isolation. Why does the far edge slip out of registration when they occur together?',
  goals:['Design a two-factor challenge with a repeated reference.','Estimate conditional effects and a difference of differences.','Separate evidence of interaction from a claim about its physical cause.'],
  needs:['Differences of sample means.','Linear thermal expansion and force-dependent compliance.'],workshop:'05-03',
  onPaper: {
    after:"Measure the departure from addition",
    title:"Can the middle of the range be worse?",
    ask:"Can five passing scanner readings conceal a violation between them? Scale temperature a and cable load b from 0 to 1. Signed errors at (0,0), (0,1), (1,0), (1,1) are 32, 40, 52, 72 μm. At (0.5,1) the error is 80 μm. Use exact simulated values. Fit the bilinear corner model plus a term c·a(1 − a) common to every load. Test the 80 μm absolute limit over the square under that model.",
    steps:[
      {text:"The extra term vanishes at both temperature endpoints. The change in load effect is (72 − 52) − (40 − 32) = 12 μm, which fixes the interaction.",
        math:"e=32+20a+8b+12ab+c\\,a(1-a)\\quad\\text{in micrometers}"},
      {text:"At the midpoint temperature and full load the corner model gives 56 μm. The missing 24 μm determines the curvature coefficient.",
        math:"56+c/4=80\\quad\\Rightarrow\\quad c=96"},
      {text:"All errors are positive and the load slope is 8 + 12a, so full load governs. Complete the square along that edge.",
        math:"\\begin{aligned}e(a,1)&=40+128a-96a^2\\\\&=\\frac{248}{3}-96\\left(a-\\frac23\\right)^2\\end{aligned}"},
      {text:"The model predicts a peak of about 82.67 μm at a = 2/3. The five readings fit the model exactly. Reserve another condition near this peak to challenge it."},
    ],
    verify:"At a = 3/4 and full load the two endpoint errors interpolate to 64 μm. Curvature adds 18 μm, giving 82 μm even away from the predicted maximum. This is a model prediction awaiting a test.",
  },
  sections:[
    s('Name the possible coupling',
      t('A warmer guide may move the scale relative to the sheet. A cable force can rotate the head. If temperature also changes preload, the same cable force may produce a different shift in the warmer state. Use signed error at a fixed fiducial as the response.'),
      t('Compare two thermal states and two simulated cable loads. Label the four signed responses y00, y01, y10 and y11, with the first index for temperature and the second for load. Use a fixed chart orientation, approach direction and calibration.'),
      t('A simple additive model predicts that the load effect will be the same at either temperature. A product term permits the effect to change. Code cool and light as zero, warm and heavy as one. At (0,0) the intercept is y₀₀. Changing just the temperature adds βA = y₁₀ − y₀₀. Changing just the load adds βB = y₀₁ − y₀₀. The final coefficient captures what both isolated changes miss.',String.raw`y=\beta_0+\beta_A a+\beta_B b+\beta_{AB}ab`)),
    s('Measure the departure from addition',
      t('At the cooler state the load effect is y01 − y00. At the warmer state it is y11 − y10. Subtract the first effect from the second to isolate the interaction coefficient on this coding.',String.raw`I=(y_{11}-y_{10})-(y_{01}-y_{00})`),
      t('The average load effect across equally weighted temperature states is the mean of those two within-state changes. Report both conditional effects if one number hides an important dependency. Other coding conventions can attach a factor of two or four to a named effect.'),
      t('With one observation per cell the four-parameter model fits exactly. There is no independent estimate of repeat scatter. Replicate complete setups and retain the signed responses before taking absolute values for a limit check.')),
    s('Challenge drift and the combined corner',
      t('If every cold run precedes every warm run, a gradual detector drift can masquerade as heating. Repeat a cold reference after the warm block, reverse the block order in another replicate and vary load within each block. Verify that the thermal state actually returned.'),
      t('For independent permissible error bounds bᵢⱼ, a conservative bound on error in the interaction contrast is their sum. A common additive zero cancels exactly. Direction-dependent drift generally does not.',String.raw`b_I\le b_{11}+b_{10}+b_{01}+b_{00}`),
      t('Evaluate the combined corner against the registration requirement even if the contrast is unresolved. Deciding performance at a tested condition and identifying a physical interaction are separate tasks.')),
    {title:'A return to the first setting',steps:[
      {text:'A quick simulated check alternates between two combined conditions A and B. Four equally spaced readings in the order A, B, B, A are 34, 57, 60 and 43 µm. Suppose that the background changes linearly with time, identically for both conditions, and that a switch leaves no residual effect.'},
      {text:'Both conditions have the same mean observation time. Subtract their averages to cancel the linear change.',
        math:'\\Delta=\\frac{57+60}{2}-\\frac{34+43}{2}=20\\ \\mathrm{\\mu m}'},
      {text:'The first two readings alone suggest 23 µm. The A readings show a rise of 9 µm over three intervals, which explains the difference. Curved drift could still mimic an effect. Also, these two combined conditions cannot separate temperature, load and their interaction. Retain the full four-condition experiment.'}
    ]}
  ],
  worked:[
    ex('Find the missing displacement','Cool-light and cool-heavy residuals are 20 and 35 µm. Warm-light and warm-heavy are 40 and 68 µm. Predict the combined result from an additive model using the first three cells.',[
      t('The isolated load effect is 15 µm. Add that to the warm-light value to obtain 55 µm.'),
      t('The observed 68 µm is 13 µm above the additive prediction. The warm load effect is 28 µm.')],
      'The difference of the load effects is also 13 µm.'),
    ex('Bound a contrast','The estimated interaction is +13 µm with separate comparison bounds of ±4 µm on each of four cell readings. Can the sign be established by worst-case addition?',[
      t('The interaction bound is 16 µm. Possible contrasts range from −3 to +29 µm.'),
      t('Zero lies inside the interval. To establish a positive sign for the same central value with equal separate bounds, each would have to be strictly below 13/4 = 3.25 µm. Equality would still allow zero. The central value motivates a better test but does not settle the sign.')],
      'If the whole error were one shared additive offset, it would cancel.'),
    ex('Estimate the thermal scale','A modeled differential expansion coefficient is 12 parts per million per kelvin over 0.60 m. The temperature change is 4 K. Estimate the relative movement magnitude.',[
      t('The differential strain is 48 parts per million.'),
      t('Length change is 0.60 × 48 × 10⁻⁶ m = 28.8 µm.')],
      'Establish the fixed end and sign before adding this term to a measured residual.')
  ],
  practice:[
    num('At a fixed fiducial the signed errors for cool-light, cool-heavy, warm-light and warm-heavy are 30, 50, 42 and 74 µm. Find warm load effect minus cool load effect.','Interaction contrast','μm',12,.001,'Subtract within thermal states first.',[
      t('Warm load effect is 32 µm and cool load effect is 20 µm. Their difference is +12 µm.')],'The additive prediction would be 62 µm at warm-heavy.'),
    num('Load increases error by 20 µm when cool and 32 µm when warm. Under equal weighting, find the average load effect.','Average effect','μm',26,.001,'Take the mean of the two conditional effects.',[
      t('(20 + 32)/2 = 26 µm.')],'Neither individual condition has that exact response.'),
    decide('All warm runs occur during the second half of the day, and a reference shifts steadily with time. What should the team do before attributing the difference to temperature?',[
      ['Retest a stable reference in reordered blocks.','This makes time and temperature less confounded.'],['Fit a separate line through each single observation.','More parameters do not distinguish the sources.'],['Use the remaining record after removing early cold runs.','That removes the controlled comparison.']],0,'Identify a second variable changing in step with temperature.',[
      t('Plan condition changes and independent references that can separate drift from the intended factor.')],'Record actual thermal equilibrium at each block.'),
    num('An edge reports +74 µm with a ±7 µm comparison bound. By how much does the upper magnitude exceed an 80 µm limit?','Guarded excess','μm',1,.001,'Compare the adverse endpoint with the limit.',[
      t('74 + 7 − 80 = 1 µm.')],'The interval overlaps the limit, so the point is unresolved.')
  ],
  assignment:assignment('Investigate a combined failure','A second B2 series reports +22, +34, +43 and +87 µm in cool-light, cool-heavy, warm-light and warm-heavy conditions. The comparison bound is 4 µm per condition. The signed reference is fixed. Each cell was observed once.',
    ['Compute conditional effects, the interaction contrast and its conservative interval.','Classify every corner against R2.','Propose a repeat that distinguishes a changing mount compliance from independent scale drift.'],[
      t('The load effects are +12 µm cool and +44 µm warm. The thermal shifts are +21 µm with the light load and +53 µm with the heavy load. Both contrasts therefore give the same interaction. An additive model would predict 22 + 12 + 21 = 55 µm at warm-heavy. The contrast is +32 µm with a ±16 µm bound from the stated comparison errors. The contrast interval is +16 to +48 µm, excluding zero for those readings. The additive prediction would have left 25 µm of nominal registration allowance. The actual corner crosses the limit in the opposite direction. Repeat variation is still unknown.'),
      t('The first three guarded magnitudes are 26, 38 and 47 µm. At warm-heavy the lower magnitude is 83 µm. That point fails the 80 µm criterion.'),
      t('Repeat complete blocks with changed order. Observe an independent scale and a separate angular reference at two heights under each load. If measured rotation changes with the load response while the scale stays stable, mount compliance becomes a stronger explanation.')]),
  readings:[reading("NASA · System design processes","https://www.nasa.gov/reference/4-0-system-design-processes/",'Trace a coupled response to the interfaces that may produce it.'),reading("NIST · Controlling measurement processes","https://www.itl.nist.gov/div898/handbook/mpc/section2/mpc21.htm",'Choose a repeated reference observation to detect time dependence.')]
} satisfies Week,study)
