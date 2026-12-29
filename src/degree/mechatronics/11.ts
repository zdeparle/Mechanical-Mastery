import figures from '../figures/mechatronics/11'
import type {Week} from '../types'

export default {
  figures,
  id:'11', title:'Motion commands and tracking budgets',
  question:'A reference reaches its final position on time. Can the actuator follow the path between updates?',
  goals:['Choose a triangular or trapezoidal rest-to-rest motion profile.','Convert a sampled reference into worst-case hold and delay errors.','Check the current and current-rate demands of a smooth trajectory.'],
  needs:['Displacement as area under speed','Motion with constant acceleration','Force and current proportionality'],
  workshop:'02-04',
  sections:[
    {title:'Budget distance for acceleration and braking',steps:[
        {text:'Let a stage move a positive distance D from rest to rest with symmetric acceleration magnitude A and speed ceiling V. Constant acceleration to V takes V divided by A seconds. The ramp covers one half the product of that time and speed.'},
        {text:'Both ramps together require V squared divided by A of travel. For a shorter move, solve the same area relation for a lower peak speed. With no cruise segment the velocity history forms a triangle.',math:String.raw`v_p=\min(V,\sqrt{AD}),\qquad t_a=v_p/A,\qquad t_c=(D-v_p^2/A)/v_p`},
        {text:'Total time is twice the acceleration interval plus cruise time. At the transition the cruise time is zero and both expressions agree. These formulas assume the full acceleration is available at every speed and in both directions.'},
      ]},
    {title:'Inspect the sampled reference',steps:[
        {text:'A zero-order hold keeps a command fixed between updates. Compare it with the underlying continuous reference at the same instant. At speed bounded by V the largest possible position mismatch over a full hold interval T is V times T.'},
        {text:'If the sample is already delayed by d at the instant it enters the hold, its age grows to almost d plus T before replacement. A controller sample with intermittent late arrivals requires an explicit worst-case hold time.',math:String.raw`|x_{\rm ref}(t)-x_{\rm held}(t)|\le V(T+d)`},
        {text:'A buffered trajectory evaluated on the drive’s own clock can reduce this particular delay. It still needs synchronized time, bounded interpolation error and a response to missing future points. Keep reference error separate from imperfect tracking of the applied command.'},
      ]},
    {title:'Check the transition that asks current to jump',steps:[
        {text:'Acceleration requires force. For a direct-drive stage with force constant Kf and moving mass m, an ideal feedforward current equals commanded force divided by that constant. Changing acceleration requires a current rate proportional to jerk, the time derivative of acceleration.'},
        {text:'A trapezoidal speed profile has step changes in acceleration. An ideal instantaneous current step would require unbounded inductive voltage. Real motion must tolerate tracking error or round the acceleration transitions over a finite interval.',math:String.raw`i_{\rm ff}=\frac{ma+F_{\rm load}}{K_f},\qquad \dot i_{\rm ff}=\frac{m j}{K_f}\quad (F_{\rm load}\ \text{constant})`},
        {text:'Extending a move can reduce speed, acceleration and jerk together. For the same normalized path shape stretched in time by a factor s, each additional time derivative introduces another factor of one over s.'},
      ]},
    {title:'What distance does a rounded acceleration ramp consume?',steps:[
      {text:'A 3 kg simulated stage travels 0.20 m from rest to rest. Use a force constant of 10 N/A, no load or friction, a current slew limit of 6 A/s and peak acceleration 2 m/s². Reach 0.40 m/s using linear acceleration ramps up and down with a constant-acceleration plateau between them.'},
      {text:'Current slew permits jerk of 20 m/s³. At this rate each ramp takes 0.10 s. The two triangles under acceleration together contribute a speed gain of 0.20 m/s.',
        math:'j=10(6)/3=20\\ \\mathrm{m/s^3},\\qquad t_{\\rm plateau}=(0.40-0.20)/2=0.10\\ \\mathrm s'},
      {text:'Acceleration is symmetric over 0.30 s. Speeds at mirrored times sum to 0.40 m/s, giving mean speed 0.20 m/s. Mirror the move for braking.',
        math:'d_{\\rm accel}=0.20(0.30)=0.060\\ \\mathrm m,\\qquad t_{\\rm cruise}=\\frac{0.20-2(0.060)}{0.40}=0.20\\ \\mathrm s'},
      {text:'Total time is 0.80 s. Simply rounding the corners while retaining the ideal cruise segment would change the distance.'}
    ]},
  ],
  worked:[
    {title:'Where does cruise disappear?',prompt:'A 0.12 m stroke allows 0.60 m/s and 2 m/s² in each direction. Check a symmetric minimum-time profile under only those limits, then repeat at 0.30 m.',
      steps:[
        {text:'At the speed ceiling, paired ramps would use 0.18 m. The 0.12 m move therefore peaks at the square root of 0.24, about 0.490 m/s.'},
        {text:'The short move lasts about 0.490 s with no cruise. For 0.30 m the ramps each take 0.30 s and leave 0.12 m for a 0.20 s cruise.'},
        {text:'The longer travel takes 0.80 s. This estimate excludes finite jerk and settling because neither was specified in the ideal timing problem.'},
      ],check:'The long move’s speed area is 0.18 m from the ramps plus 0.12 m from cruise, recovering 0.30 m.'},
    {title:'An arrival that falls between sample instants',prompt:'An ideal linear command advances 1.00 mm in 12 ms. A controller evaluates the path every 5 ms from zero, clamps the evaluation time to the requested end and holds each value until the next update. When is the final command first presented?',
      steps:[
        {text:'The updates strictly before the requested arrival occur at 0, 5 and 10 ms. There is no update at 12 ms. The requested end at 12 ms falls inside the third hold interval.'},
        {text:'Predict the four sampled positions in millimeters, rounded to three decimals.',program:{source:String.raw`samples = []
for ms in range(0, 16, 5):
    x = min(ms, 12)/12
    samples.append(round(x,3))
print(samples)`,output:'[0.0, 0.417, 0.833, 1.0]',explain:'The clamp keeps the last command at the exact endpoint. It cannot make the 15 ms update arrive at 12 ms.'}},
        {text:'At 12 ms the held reference still reads about 0.833 mm. The last 0.167 mm of command appears at 15 ms, three milliseconds after the desired time.'},
      ],check:'An exact final position at an eventual update does not establish that the controller delivered it at the required time.'},
    {
      title:"Can a conservative hold bound reject a usable reference?",
      prompt:"A simulated 40 mm move lasts T = 0.200 s. Its reference is x = 40(3u² − 2u³) mm with u = t/T. A sampler holds the current value for 40 ms between updates, including one update at the exact start and one at the end. There is no transmission delay. Must this held reference stay within 11.90 mm of the continuous one? Consider only the command error.",
      steps:[
        {text:"The reference is increasing. Its peak speed occurs at u = 0.5. A bound based on that speed alone exceeds the allowance.",math:"v=\\frac{240}{T}u(1-u)\\ \\mathrm{mm/s},\\qquad v_{\\max}\\Delta t=300(0.040)=12.00\\ \\mathrm{mm}"},
        {text:"The held value catches up at each update. The largest error approached within a sample interval is the position increment across it. The symmetric speed curve rises to the midpoint and then falls, so the central interval captures the most travel."},
        {text:"Across u = 0.4 to 0.6, the reference advances from 14.08 mm to 25.92 mm. This reference meets the hold requirement with 0.06 mm to spare.",math:"x(0.6T)-x(0.4T)=25.92-14.08=11.84\\ \\mathrm{mm}"},
      ],
      check:"The five increments in mm are 4.16, 9.92, 11.84, 9.92 and 4.16. They sum to 40 mm. The 12 mm bound would require traveling at peak speed for the whole central interval.",
    },
  ],
  practice:[
    {kind:'number',label:'Peak speed',unit:'m/s',value:0.4,abs:0.002,slips:[
        {value:0.6,feedback:'A full-speed pair of ramps would consume more than the available distance.'},
      ],prompt:'A 0.080 m symmetric rest-to-rest move allows 2 m/s² acceleration magnitude and a speed limit of 0.60 m/s. Find the peak speed of the minimum-time profile under ideal acceleration steps.',hint:'Compare the stroke with the distance required to reach the speed ceiling and brake.',
      solution:[
        {text:'The full-speed threshold is 0.36 divided by 2, or 0.18 m.'},
        {text:'The triangular peak is the square root of 2 times 0.080, giving 0.40 m/s.'},
      ],check:'Two 0.20 s ramps each cover 0.040 m and meet at the peak speed.'},
    {kind:'number',label:'Cruise time',unit:'s',value:0.5,abs:0.002,slips:[
        {value:1,feedback:'This allocates the entire stroke to constant speed.'},
      ],prompt:'A 0.50 m rest-to-rest move has a speed ceiling of 0.50 m/s and symmetric acceleration limit of 1 m/s². How long does the constant-speed portion last for the minimum-time trapezoidal profile?',hint:'Subtract both triangular ramp areas before dividing the remaining distance by speed.',
      solution:[
        {text:'The two ramps together cover 0.25 m.'},
        {text:'Cruise covers the remaining 0.25 m at 0.50 m/s, taking 0.50 s.'},
      ],check:'Total move time includes a further second for the two ramps.'},
    {kind:'choice',correct:1,options:[
        {text:'It halves.',feedback:'This is the change in peak speed.'},
        {text:'It falls to one eighth.',feedback:'Each of the three time derivatives contributes a factor of one half.'},
        {text:'It falls to one quarter.',feedback:'The second derivative, acceleration, scales that way.'},
      ],prompt:'A smooth path has a finite, nonzero peak jerk magnitude. Stretch the time scale by a factor of two, preserving normalized position and travel. How does that peak change?',hint:'Count the number of time derivatives between position and jerk.',
      solution:[
        {text:'Write the stretched position as the original function evaluated at half its old time argument.'},
        {text:'Differentiating three times multiplies the original third derivative by one eighth at corresponding positions in the move.'},
      ],check:'A constant external force contribution to current remains unchanged under time scaling.'},
    {kind:'number',label:'Hold and delay bound',unit:'μm',value:75,abs:0.05,slips:[
        {value:60,feedback:'This considers only the new hold interval after the delayed sample arrived.'},
      ],prompt:'A linear reference moves at up to 150 mm/s. Each sample is 0.10 ms old at the start of a hold interval lasting 0.40 ms. Find the conservative reference displacement bound just before update.',hint:'Combine initial delay and additional hold time.',
      solution:[
        {text:'The reference age can approach 0.50 ms.'},
        {text:'At 150 μm per millisecond the bound is 75 μm.'},
      ],check:'With zero initial delay the same hold duration would cost at most 60 μm.'},
  ],
  assignment:{title:'Challenge the acceleration command',brief:'A direct-drive stage must travel 0.24 m from rest to rest. Begin with a minimum-time profile under only the 0.60 m/s speed limit and symmetric acceleration limit of 2 m/s². Moving mass is 6 kg and force constant is 12 N/A. Ignore external force and friction. Current may change at most 100 A per second and its magnitude may reach 1.5 A. The position command is held for 0.50 ms after a 0.15 ms delivery delay. Its separate hold-error allocation is 0.25 mm.',
    deliverables:['Find ideal move time and feedforward current for the three constant-acceleration segments.','Determine the minimum time to transition between ramp current and cruise current, and explain its effect on the ideal path.','Check the hold budget and specify the largest permitted hold period at the same delay and speed.'],
    review:[
        {text:'The paired ramps occupy 0.18 m. Cruise lasts 0.10 s between 0.30 s ramps, giving 0.70 s total. Acceleration, cruise and braking demand positive 1, zero and negative 1 A respectively.'},
        {text:'Amplitude fits. Each 1 A change needs at least 10 ms, so the ideal jumps are infeasible. Recompute the motion with smooth acceleration transitions and check travel, peak speed and total time again.'},
        {text:'The 0.65 ms age bound at 0.60 m/s permits 0.39 mm of reference displacement, outside the 0.25 mm allocation.'},
        {text:'The total age allowance is 0.25/0.60 = 5/12 ms. Subtracting the 0.15 ms delivery delay leaves 4/15 ms for the hold. With whole microseconds, 266 μs fits and 267 μs does not. Any additional jitter must come from the same budget.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, point-to-point trajectories',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/9-1-and-9-2-point-to-point-trajectories-part-1-of-2/',lookFor:'Compare rest-to-rest polynomial and piecewise trajectory requirements.'},
    {title:'Northwestern, Modern Robotics, time scaling of point-to-point motion',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/9-1-and-9-2-point-to-point-trajectories-part-2-of-2/',lookFor:'Examine how changing a time law affects speed and acceleration along a fixed path.'},
    {title:'MIT 2.737, real-time control of an RC filter',url:'https://ocw.mit.edu/courses/2-737-mechatronics-fall-2014/resources/mit2_737f14_lab1/',lookFor:'Relate a held command to the timing of a sampled physical loop.'},
  ],
} satisfies Week
