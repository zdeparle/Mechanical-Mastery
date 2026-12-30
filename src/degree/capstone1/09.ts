import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case09'

export default withDrive({
  id:'09', title:'Coordinate a drive, sensor and motion profile',
  question:'Why does a 600 mm image need more than 600 mm of travel, and where should the first exposure occur?',
  goals:['Fit acceleration ramps outside the field of interest.','Refer translating inertia and resistance to a drive torque.','Locate the optical midpoint of each exposure in the position record.'],
  needs:['Work and power in translation and rotation.','Constant acceleration and sampled position.'],workshop:'02-04',
  onPaper: {
    after:"Time the center of the exposure",
    title:"The brighter half of an exposure",
    ask:"Where should the first trigger occur for a target center at X = 50 μm? The head travels at +60 mm/s throughout. Exposure opens 0.15 ms after the trigger and lasts 0.40 ms. The light level is constant in each half and three times as high in the second half. Use a linear detector and the light-weighted mean position. Also check the 25 μm travel limit.",
    steps:[
      {text:"Measure time from opening. Each half contributes at its own midpoint. Equal durations make the light contributions proportional to the two levels.",
        math:"\\bar t=\\frac{1(0.10)+3(0.30)}{1+3}=0.25\\ \\mathrm{ms}"},
      {text:"Add the opening delay. The head moves 60 μm per ms, so it must start the timing sequence 24 μm before the target.",
        math:"X_{\\rm trig}=50-60(0.15+0.25)=26\\ \\mathrm{\\mu m}"},
      {text:"Exposure travel spans both halves regardless of brightness. It reaches 24 μm and passes. Its equality to the trigger advance here is a coincidence.",
        math:"60(0.40)=24\\ \\mathrm{\\mu m}"},
    ],
    verify:"The exposure runs from 35 to 59 μm. Weighting the two half centers gives (41 + 3 × 53)/4 = 50 μm. Using the unweighted midpoint to schedule the trigger would place the image 3 μm too far forward.",
  },
  sections:[
    s('Reserve distance to reach cruise',
      t('Use a symmetric trapezoidal speed history. Begin at rest before X = 0. Reach cruise exactly at the field edge, traverse 600 mm at constant speed, then decelerate to rest beyond the last edge. Let a denote the positive magnitude of either ramp acceleration.'),
      t('Integrate the triangular portion of the velocity trace. Each ramp takes v/a and its area is half the product of that time and cruise speed.',String.raw`t_r=\frac{v}{a},\qquad s_r=\frac{v^2}{2a},\qquad S=L+2s_r,\qquad T_m=2t_r+\frac{L}{v}`),
      t('At 0.050 m/s and 0.25 m/s² each ramp takes 0.20 s and needs 5 mm. A 610 mm commanded move leaves no additional distance for runout or fault stopping. Record those as separate space claims. A smoothed acceleration profile also needs its own integral.')),
    s('Check force and torque on the same side',
      t('For a horizontal carriage moving forward against resistance F, draw a free body. The belt must provide ma + F during positive acceleration. With a pulley of effective radius r, the angular acceleration is a/r if there is no slip.'),
      t('Take the motor and pulley on one shaft. Let η describe forward power delivery to the translating load, with rotating inertia J on the input side. This idealized motoring model gives the required torque.',String.raw`T_{\mathrm{in}}=\frac{(ma+F)r}{\eta}+J\frac{a}{r}`),
      t('Check torque at the corresponding shaft speed and over the duty cycle. During braking, energy may flow back and resistance may do much of the work. Rebuild the signed balance for that direction before using a drive rating.')),
    s('Time the center of the exposure',
      t('Let δ be delay from a trigger to opening and τ the integration time. With uniform sensitivity and constant velocity the image centroid corresponds to the midpoint. Number lines from i = 0. During the delay and half the exposure the head advances v(δ + τ/2). Subtract that distance from the desired center to locate the trigger.',String.raw`x_{\mathrm{trig},i}=(i+\tfrac12)p-v(\delta+\tau/2)`),
      t('If the first trigger falls before cruise begins, the constant-speed correction is invalid there. Shift the start of cruise upstream or integrate the actual trace. The image travel during exposure is vτ, a different quantity from the midpoint correction.'),
      t('Position triggering addresses nominal spatial spacing. Quantization of the scale, timestamp variation, missing edges and physical slip still affect where the sheet appears in the stored file.')),
    {title:'The mean spacing can be right while a line is late',steps:[
      {text:'An alternative scale reports a count every 6 µm of travel. The requested pitch is 100 µm. For this calculation the first target is exactly on a count and motion is uniform. Ignore exposure timing to isolate the trigger rule.'},
      {text:'In three pitches the ideal distance is 300 µm, or 50 counts. Always waiting 17 counts moves 306 µm instead. Rounding each absolute target to its nearest count gives a different schedule.',
        math:'\\operatorname{round}(100i/6)=0,17,33,50\\quad(i=0,1,2,3)'},
      {text:'The intervals are 102, 96 and 102 µm. The four signed position errors are 0, +2, −2 and 0 µm. There is no cumulative drift over the group, but the 96 µm interval governs the shortest trigger spacing. Check the sensor’s recovery time there and tell the reviewer exactly how the nominal grid is reconstructed.'}
    ]}
  ],
  worked:[
    ex('Check the first line','With p = 0.100 mm, v = 50 mm/s, δ = 0.10 ms and τ = 0.40 ms, locate the first trigger and the exposure boundaries.',[
      t('The desired center is 50 µm. Trigger advance is 50 × (0.10 + 0.20) = 15 µm. Trigger at X = 35 µm.'),
      t('Opening follows 5 µm later. Exposure spans 40 to 60 µm and centers on 50 µm.')],
      'The entire interval is inside cruise.'),
    ex('Add rotor inertia','A 5 kg moving load accelerates at 0.25 m/s² against 4 N. Use r = 0.020 m, η = 0.84 and J = 0.0008 kg·m² on the shaft.',[
      t('Translation requires 5.25 N, or 5.25 × 0.020/0.84 = 0.125 N·m at the input.'),
      t('Shaft acceleration is 12.5 rad/s². The inertial torque adds 0.010 N·m for 0.135 N·m total.')],
      'The shaft inertia was counted once on the input side.'),
    ex('Test an encoder choice','Trigger edges are on a 10 µm grid from X = 0. The desired trigger position is 35 µm, before the shutter opens. Find the best possible placement error without interpolation.',[
      t('The adjacent edges are 30 and 40 µm. Both lie 5 µm away.'),
      t('At a 100 µm pitch the same fractional phase repeats. Always choosing the lower edge gives a −5 µm offset and retains 100 µm spacing. Alternating lower and upper edges instead produces 110 and 90 µm intervals.')],
      'A 5 µm phase error is different from a 10 µm pitch error on every row.')
  ],
  practice:[
    num('A carriage accelerates uniformly from rest to 0.050 m/s at 0.25 m/s². What distance is needed to reach cruise at the field edge?','One ramp','mm',5,.001,'Use average speed during the ramp.',[
      t('The ramp lasts 0.20 s at a mean speed of 0.025 m/s. Its length is 0.005 m, or 5 mm.')],'A symmetric stop uses another 5 mm.',[[10,'This is the sum of both ramps.']]),
    num('A 4 kg horizontal load accelerates at 0.25 m/s² against 3 N through a 20 mm radius pulley at 80% forward efficiency. Ignore rotary inertia. Find input torque.','Input torque','N·m',.1,.0001,'Add resistance before multiplying by radius.',[
      t('The load needs 4 × 0.25 + 3 = 4 N. With the input and pulley at the same speed, the input torque is 4 × 0.020/0.80 = 0.10 N·m.')],'Input torque exceeds the ideal 0.08 N·m.'),
    decide('A delayed first trigger would have to occur inside the acceleration ramp to meet its target. Which response preserves the constant-speed derivation?',[
      ['Reserve extra travel to start cruise sooner.','The entire trigger-to-exposure path can then lie in cruise.'],['Apply the same cruise advance everywhere.','The integral of speed changes on the ramp.'],['Double the number of requested exposures.','A count alone cannot correct the timing model.']],0,'Identify the interval on which speed must be constant.',[
      t('Extra run-in lets the earliest command occur at the modeled velocity.')],'Recheck stroke and timing with the added distance.'),
    num('The total midpoint timing error is bounded by 0.12 ms at 50 mm/s. What is the corresponding position bound?','Timing contribution','μm',6,.001,'Use millimetres per second with milliseconds.',[
      t('50 × 0.12 = 6 µm.')],'This belongs to the residual timing budget after fixed-delay compensation.')
  ],
  assignment:assignment('Release a motion schedule for analysis','For the 600 mm field use 50 mm/s cruise, ramps of 0.25 m/s², 0.100 mm pitch and 0.40 ms exposures. Opening delay is 0.20 ms. The scale has 5 µm increments from the field origin. A file check then takes 4 s after parking.',
    ['Give the two endpoint positions, total stroke and automatic pass time.','Specify the first and last trigger coordinates and the count spacing.','Check exposure travel. Identify a consequence of replacing the ramps with a jerk-limited profile.'],[
      t('Start at −5 mm and finish at 605 mm. Stroke is 610 mm. Travel takes 12.4 s and the automatic pass 16.4 s.'),
      t('The exposure advance is 20 µm. Trigger at 0.030 and 599.930 mm, with 5,999 intervals of 20 counts each. The first trigger is count 6 and the last is count 119,986. Opening follows each by 10 µm, so the first and last illuminated intervals are 0.040–0.060 and 599.940–599.960 mm. Both lie in cruise.'),
      t('Exposure travel is 20 µm. Finite jerk changes the area under each ramp for given acceleration limits. Reintegrate to ensure cruise begins early enough and the parking location still fits.')]),
  readings:[reading("MIT · Elements of mechanical design","https://www.ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/pages/lecture-notes/",'Compare the load-side free body with the torque seen by a drive.'),reading("MIT 2.007 · Design and manufacturing notes","https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/pages/lecture-notes/",'Relate motion generation to transmission choices and physical layout.')]
} satisfies Week,study)
