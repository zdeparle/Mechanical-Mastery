import { filterCuts } from '../art/vibration-response'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const single={profile:0,delay:5,frequency:82,force:2,mass:.3,stiffness:80,damping:.02}
const split={...single,profile:1,delay:6.08}
const corrected={...single,profile:2,delay:6.08}
const changed={...corrected,mass:.24}
const retuned={...changed,delay:5.44}
const episode:Episode={
  illustrations:filterCuts,
  id:'07-04',title:'A second command to quiet the corner',poster:[0,.6],
  checks:[
    {set:single,expect:{duration:80,damped:82.17082011,resonance:82.15437773,residual:.400080024,steady:.622392338}},
    {set:split,expect:{first:50,residual:.01218486,steady:.002815627},tolerance:.000001},
    {set:corrected,expect:{duration:86.08,first:51.56933362,residual:.000488697,steady:.019736497},tolerance:.000001},
    {set:changed,expect:{residual:.070630589,damped:91.86976977}},
    {set:retuned,expect:{residual:.000278124,steady:.020726241},tolerance:.000001},
    {set:{...corrected,frequency:95},expect:{steady:.017928129,residual:.000488697},tolerance:.000001},
  ],
  scenes:[
    {
      title:'The second nudge',
      description:'A heavier 0.30 kg head rings after a sudden 0.40 mm change in commanded position. The visible ripple represents sideways displacement at a fixed print speed.',
      shots:[detail(0,'corner',single),machine(3,single,.45,1)],
      lines:[
        'Turn the printed corner back into the light.',
        'The heavier nozzle still leaves a row of ripples.',
        'Instead of asking the head to move all at once, we can ask twice.',
        'When would the second command quiet the first swing?',
      ],decision:ask('predict','Would you space two smaller steps a half cycle or a full cycle apart to cancel the ringing?',single),
    },
    {
      title:'Let the first swing do the moving',
      description:'The first command moves the equilibrium position partway. The head passes it and momentarily stops at its first overshoot. The next command can place the new equilibrium at that turning point.',
      shots:[detail(0,'delayed',single)],
      lines:[
        'Picture the new commanded position as the center of a spring.',
        'Move that center partway. The head accelerates, passes it and overshoots.',
        'Half a cycle later the head pauses at the top of its swing.',
        'Move the spring center right there.',
        'With zero speed and zero spring force, the head can stay still.',
      ],
    },
    {
      title:'Set the delay',
      description:'The damped frequency for this head is about 82.17 Hz. The period is the time per cycle. The programmable delay uses 0.01 ms steps.',
      shots:[trace(0,0,single,false,[0]),diagram(2,single,0,.3)],
      lines:[
        say('This head rings at 82.17 hertz.', 'This head rings at eighty two point one seven hertz.'),
        'Take the reciprocal for the period in seconds.',
        'Halve the result and convert it to milliseconds.',
        'What delay would you enter on the controller?',
      ],decision:ask('calculate','Find the half-period delay to the nearest 0.01 ms. Try it with two equal steps.',single,'diagram'),
    },
    {
      title:'The small adjustment that matters',
      description:'Two equal steps 6.08 ms apart leave about 0.0122 mm of residual vibration. Damping has weakened the first swing. Putting about 51.57% of the move first leaves a bound below 0.0005 mm.',
      shots:[trace(0,0,split),diagram(2,split,0,.35),pair(4,'residual','Equal steps',split,'Compensated',corrected,'diagram')],
      lines:[
        say('The nearest delay is 6.08 milliseconds.', 'The nearest delay is six point zero eight milliseconds.'),
        'Equal steps leave a little vibration because the first swing loses energy.',
        'Make the first step slightly larger and the second slightly smaller.',
        'Together they must still give the full displacement.',
        say('Here about 51.6% goes into the first step.', 'Here about fifty one point six percent goes into the first step.'),
        'That nearly erases the ripple in our single-mode model.',
      ],
    },
    {
      title:'A different test for the same filter',
      description:'A separate periodic force command has 2 N amplitude and 82 Hz frequency. Unfiltered, the steady amplitude is 0.622 mm. The compensated pair gives 0.0197 mm. The equal pair gives 0.00282 mm.',
      shots:[trace(0,1,single),detail(2,'periodic',corrected),pair(4,'steady','Equal steps',split,'Compensated',corrected,'diagram')],
      lines:[
        'Now run a separate test. Command a force that repeats near resonance.',
        'Each cycle can add energy in step with the head.',
        say('At 82 hertz the steady motion exceeds 0.60 mm in amplitude.', 'At eighty two hertz the steady motion exceeds zero point six millimeters in amplitude.'),
        'Delayed copies of this repeating force nearly cancel.',
        'Here the equal split actually gives the smaller steady response.',
        'Which split would you choose if both corner error and steady shaking mattered?',
        'We’d need separate limits on both readings to make that choice.',
      ],
    },
    {
      title:'Read the wall again',
      description:'The compensated command takes 86.08 ms instead of 80 ms. Changing to a 0.24 kg head at the old delay raises the residual bound to 0.0706 mm. A new delay is required.',
      shots:[detail(0,'quiet',corrected),pair(2,'residual','Tuned head',corrected,'Lighter head',changed),diagram(4,changed,1,1)],
      lines:[
        'Under the same light, the tuned corner is much quieter.',
        'We paid for it by adding the delay to our original command time.',
        'Fit a lighter head. Its period changes and the ripples return.',
        'Check the new period before adjusting the delay.',
        'Can you quiet the corner and still meet a limit on steady motion?',
      ],decision:ask('design','Retune the delay for 0.24 kg. Keep the corner residual below 0.001 mm and the steady amplitude below 0.025 mm.',changed,'diagram'),
    },
    {
      title:'A fresh delay for the new head',
      description:'The new half-period rounds to 5.44 ms. The residual bound falls to 0.00028 mm while the 82 Hz steady amplitude rises to 0.0207 mm. Both fit the specified limits.',
      shots:[pair(0,'residual','Old delay',changed,'New delay',retuned),trace(2,1,retuned),machine(4,retuned)],
      lines:[
        say('Our new half period rounds to 5.44 milliseconds.', 'Our new half period rounds to five point four four milliseconds.'),
        'That brings the corner error back down.',
        'The steady motion increases, but it still fits the limit.',
        say('Here the corner bound is 0.00028 mm and the steady amplitude is 0.0207 mm.', 'Here the corner bound is zero point zero zero zero two eight millimeters and the steady amplitude is zero point zero two zero seven millimeters.'),
        'A second vibration mode could spoil the cancellation.',
        'And a shake coming from the table bypasses our command filter entirely.',
      ],
    },
  ],
}
export default episode
