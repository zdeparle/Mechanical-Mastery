import figures from '../figures/mechatronics/10'
import type {Week} from '../types'

export default {
  figures,
  id:'10', title:'Implement a sampled servo with limits',
  question:'A position loop passes a continuous simulation. Which difference in the firmware can still create a current step?',
  goals:['Translate a PI law into an explicit read, compute, limit and update sequence.','Keep actuator limits, rate limits and anti-windup logic on the same applied command.','Initialize controller state at mode transfer and test quantization effects with a trace.'],
  needs:['Negative position feedback','Discrete integration','Clipping and piecewise functions'],
  workshop:'05-03',
  onPaper: {
    after: 'Test the arithmetic and the handoff',
    title: 'Small current increments in a controller',
    ask: 'When can an output trace first expose a rounding error? At the start of each tick, report the integral state to the nearest 0.1 A. Then add 0.04 A to the state. Start at zero. Compare full internal precision with firmware that rounds each increment to 0.1 A before accumulation. No other command terms or limits are active.',
    steps: [
      {
        text: 'Call the full-precision controller P and the one that rounds increments Q. The stored state in P changes after tick one. Every attempted addition in Q becomes zero.',
      },
      {
        text: 'List the states before the output operation. Both implementations still issue the same first two commands.',
        math: '\\begin{array}{c|ccc}\\text{Tick}&1&2&3\\\\\\hline\\text{State of P (A)}&0&0.04&0.08\\\\\\text{Output of P (A)}&0&0&0.1\\\\\\text{Output of Q (A)}&0&0&0\\end{array}',
      },
      {
        text: 'The first visible mismatch is on tick three. A test that stops after the first two outputs would pass both versions.',
      },
    ],
    verify:
      'Reverse the increment to −0.04 A. The correct third output becomes −0.1 A and the faulty path still emits zero. Logging both the state and the command distinguishes lost precision from an output delay.',
  },
  sections:[
    {title:'Specify the update order',steps:[
        {text:'Use a position error in millimeters and an actuator request in amperes. Let Kₚ have units of amperes per millimeter and Kᵢ have units of amperes per millimeter per second. Store the integral contribution z in amperes so its size can be compared directly with the drive limit.'},
        {text:'At update k, snapshot a valid position and reference from a common time basis. Form the error, add feedforward f if present, then use the previously stored state to compute the current request q. Compute the actual command before updating z.',math:String.raw`e_k=r_k-y_k,\qquad q_k=f_k+K_p e_k+z_k,\qquad \Delta z=K_i T_s e_k`},
        {text:'This convention applies the current error’s integral contribution on the following update. A program that updates the sum first generates a different sequence. Pin the sample period, sign, initial values and update order in every replay test.'},
      ]},
    {title:'Represent the actuator that will actually act',steps:[
        {text:'A drive may bound both absolute current I and its allowed change at rate S. If the previous command was feasible, intersect its permitted slew interval with the absolute limits. Project the requested command into that intersection.',math:String.raw`l=\max(-I,u_{k-1}-ST_s),\quad h=\min(I,u_{k-1}+ST_s),\quad u_k=\min(h,\max(l,q_k))`},
        {text:'For one simple clamping rule, freeze the integral increment if it would push farther into an active limit. Otherwise apply it. At exact equality this stated rule allows the increment, so a later sample may become limited.',math:String.raw`z_{k+1}=\begin{cases}z_k&(q_k-u_k)\Delta z>0\\z_k+\Delta z&\text{otherwise}\end{cases}`},
        {text:'A downstream drive may impose an additional voltage or thermal limit. A software limiter alone cannot reveal it. Log the delivered current and limiting flags. A tracking anti-windup scheme can instead feed a weighted applied-minus-requested difference into the state update.'},
      ]},
    {title:'Can the integrator move while the output is limited?',steps:[
      {text:'A simulated current command starts at +0.60 A. Limits are ±2 A and ±0.30 A per update. Take feedforward 1.40 A, stored contribution 0.30 A, error −0.20 mm, Kₚ = 1 A/mm and KᵢTₛ = 0.25 A/mm.'},
      {text:'The command reaches a slew limit even though the request fits inside the amplitude range. The error proposes a negative increment.',
        math:'q=1.40-0.20+0.30=1.50,\\quad u=0.90,\\quad \\Delta z=-0.05\\quad(\\mathrm A)'},
      {text:'Under clamping, the increment reduces the excess. The stored state becomes 0.25 A. A tracking implementation that adds half of applied minus requested current produces a different state.',
        math:'z_{\\rm track}^+=0.30-0.05+0.5(0.90-1.50)=-0.05\\ \\mathrm A'},
      {text:'Hold the same error and feedforward for one more sample. The two requests are 1.45 and 1.15 A. With the new upper limit 1.20 A, the applied currents now differ too. Save the state as well as the output in a replay.'}
    ]},
    {title:'Test the arithmetic and the handoff',steps:[
        {text:'A manual current command can be nonzero at transfer to automatic mode. For a matching initial request, choose z so the sum of feedforward, proportional term and stored state equals the prior applied current. Check that this state lies within its storage range.'},
        {text:'Test quantized values at both signs, especially near zero. If firmware rounds every small increment to a whole output count, a persistent error may produce no integral action. Accumulate with finer internal resolution and round only at a defined boundary.'},
        {text:'Check intermediate products and sums for overflow before applying output limits. A wrapped intermediate can produce a large command of the opposite sign while the final number still lies inside the allowed interval.'},
      ]},
  ],
  worked:[
    {title:'The first automatic output',prompt:'A manual command holds 1.20 A. At transfer the position error is positive 0.30 mm, Kₚ is 2 A per millimeter and feedforward is 0.10 A. The actuator admits the previous command. What state avoids a request discontinuity?',
      steps:[
        {text:'Feedback contributes 0.60 A and feedforward contributes 0.10 A.'},
        {text:'Set the stored contribution to 1.20 minus 0.70, or 0.50 A. With the stated update order the first request is exactly 1.20 A.'},
        {text:'The next controller update may change the command because the error is nonzero. Matching at transfer only controls the initial discontinuity.'},
      ],check:'Clearing the state would request 0.70 A, a 0.50 A downward step. A separate slew limit could hide part of this discontinuity in the applied command.'},
    {title:'Watch a clamp across a reversal',prompt:'Use Kₚ of 1 A per millimeter and an integral gain times period of 0.5 A per millimeter. Start z at 0 A with no feedforward. Current is clipped to ±2 A and has no slew limit. Errors are 3, 1 and −1 mm. Apply the stated clamping rule.',
      steps:[
        {text:'The first request exceeds the positive ceiling. The positive increment would worsen the excess and is discarded.'},
        {text:'Predict each applied command and the stored contribution after each update.',program:{source:String.raw`z = 0
trace = []
for e in [3, 1, -1]:
    request = e + z
    applied = max(-2, min(2, request))
    dz = 0.5*e
    if (request-applied)*dz <= 0:
        z += dz
    trace.append((applied, z))
print(trace)`,output:'[(2, 0), (1, 0.5), (-0.5, 0.0)]',explain:'Each pair holds the command computed from the old state and the state carried into the next sample.'}},
        {text:'On the second sample the request is 1 A, allowing a 0.5 A state increase. On the third the previous state offsets half of the negative proportional term, then returns to zero.'},
      ],check:'Updating the state first on the second sample would send 1.5 A instead. The trace detects the difference even though both implementations use the same gains.'},
    {
      title:"Which limiter belongs in the integrator update?",
      prompt:"Replay a current controller with stored contribution z initially 0.50 A. Use numerical values in mm for error e and in A for currents, with gains on e in A/mm. Form request q = e + z. Software clips q at ±3 A. A downstream drive clips again at ±1.20 A for the first three samples, then removes its extra limit. Update z only after issuing current, using z⁺ = z + 0.40e + 0.50(u − q). For errors 1, 1, 1, 0 mm, compare the fourth currents when u tracks software output or delivered current.",
      steps:[
        {text:"Both runs start by requesting 1.50 A. The drive delivers 1.20 A. Software sees no clipping at its own limit, so tracking its output alone leaves the correction term at zero."},
        {text:"With local feedback, the successive stored contributions are 0.90, 1.30 and 1.70 A. The third request is 2.30 A, still below the software ceiling."},
        {text:"Using delivered current instead gives a recurrence while the error is 1 mm and the lower ceiling binds.",math:"z^+=z+0.40+0.50(1.20-1-z)=0.50z+0.50"},
        {text:"The resulting states are 0.75, 0.875 and 0.9375 A. At zero error on sample four, the delivered currents are 1.70 and 0.9375 A. Identical early current traces can conceal different internal histories."},
      ],
      check:"While the same error and limit persist, the second recurrence halves the distance to 1 A at every step. Starting 0.50 A below that value gives a remaining gap of 0.0625 A after three updates.",
    },
  ],
  practice:[
    {kind:'number',unitWords:'v1',label:'Integral increment',unit:'mA',value:12,abs:0.01,slips:[
        {value:6,feedback:'This is the numerical rate in amperes per second, before applying duration.'},
      ],prompt:'Kᵢ is 30 A per millimeter per second, error is positive 0.20 mm and period is 2 ms. No limit binds. Find the integral increment in milliamperes.',hint:'Convert the sample period to seconds before combining it with the continuous gain.',
      solution:[
        {text:'The error produces a rate of 6 A per second.'},
        {text:'Multiplying by 0.002 s gives 0.012 A, or 12 mA.'},
      ],check:'Five identical unconstrained increments would add 60 mA.'},
    {kind:'number',label:'Applied current',unit:'A',value:1.25,abs:0.002,slips:[
        {value:2,feedback:'The amplitude ceiling is looser than the permitted change this cycle.'},
      ],prompt:'The previous command was 1.00 A. The requested current is 2.80 A. Absolute limit is 2 A and the slew limit is 50 A per second. With a 5 ms period find the next command.',hint:'Intersect the permissible change with the absolute output interval.',
      solution:[
        {text:'One update permits at most 0.25 A of change. The slew interval runs from 0.75 to 1.25 A.'},
        {text:'The request exceeds its upper endpoint, so the applied current is 1.25 A.'},
      ],check:'At a fixed 2.80 A request several updates are needed even to reach the 2 A ceiling.'},
    {kind:'choice',correct:2,options:[
        {text:'Freeze the integral at its present value.',feedback:'This can trap a large positive integral contribution after the error changes sign.'},
        {text:'Increase the integral contribution.',feedback:'The current error calls for a negative increment.'},
        {text:'Accept the negative integral increment.',feedback:'The excess is positive and the increment negative, so their product is negative.'},
      ],prompt:'A positive integral contribution keeps a request above its upper limit just as position error turns negative. Kᵢ is positive. Under directional conditional integration, what should happen at this update?',hint:'Determine the sign of the request excess and the sign of the proposed increment.',
      solution:[
        {text:'The controller requests more positive current than the drive can apply.'},
        {text:'The negative error contributes a negative state update. Accepting that change helps restore an attainable request.'},
      ],check:'The applied command may remain at the limit for several further updates even while the state is recovering.'},
    {kind:'number',label:'Initial stored contribution',unit:'A',value:-0.4,abs:0.002,slips:[
        {value:0.4,feedback:'The other contributions already exceed the desired current.'},
      ],prompt:'Manual current is 0.30 A. At transfer feedforward is 0.20 A, Kₚ is 2.5 A per millimeter and error is positive 0.20 mm. What z matches the manual command without clipping?',hint:'Subtract all other request contributions from the desired initial output.',
      solution:[
        {text:'The proportional contribution is positive 0.50 A. Together with feedforward it totals 0.70 A.'},
        {text:'Set the stored contribution to z = 0.30 − 0.70 = −0.40 A. The first request then matches the manual command.'},
      ],check:'The signed sum of all three terms equals the manual current exactly.'},
  ],
  assignment:{title:'Review an eight-sample firmware trace',brief:'The recorded error sequence in mm is 2, 2, 1, 0.5, 0, −0.5, −0.5, 0. Start z at 0.4 A. Use Kₚ of 1.2 A per millimeter, Kᵢ of 40 A per millimeter per second and 10 ms sampling. Current clips to ±2 A with no slew bound or feedforward. Apply the stated command-first clamping rule. A second implementation rounds every proposed increment to the nearest 0.5 A before clamping.',
    deliverables:['Tabulate requests, applied currents and state after each sample in the original implementation.','Find the first applied-command mismatch and final state under the rounded-increment implementation.','Propose a numerical regression test that separates a timing bug, quantization and downstream limiting.'],
    review:[
        {text:'The first two requests are 2.8 A. Both apply 2 A and hold z at 0.4 A. The unrounded applied sequence then continues 1.6, 1.4, 1.0, 0.4, 0.2 and 0.6 A.'},
        {text:'Unrounded post-update states are 0.4, 0.4, 0.8, 1.0, 1.0, 0.8, 0.6 and 0.6 A. After the two clipped commands, every later unrounded request equals its applied value. Rounding the third increment changes it from 0.4 to 0.5 A. The third command still uses the old state of 0.4 A. Later increments of ±0.2 A round to zero.'},
        {text:'The fourth applied command differs first, at 1.5 A instead of 1.4 A. The rounded implementation ends at 0.9 A. The rounded increments do not imply that the supplied initial state was rounded.'},
        {text:'Log pre-update state, request, limited command, post-update state and measured current separately. For a separate replay start with zero state and hold +0.5 mm for three updates. The prescribed implementation requests 0.6, 0.8 and 1.0 A. Integrating first gives 0.8, 1.0 and 1.2 A. Rounding each increment gives 0.6 A throughout. Then reverse the error and compare measured current against commands to identify any downstream discrepancy.'},
      ]},
  readings:[
    {title:'MathWorks, anti-windup by clamping and tracking',url:'https://www.mathworks.com/help/simulink/slref/anti-windup-control-using-a-pid-controller.html',lookFor:'Compare conditional integration and tracking of a saturated actuator.'},
    {title:'Northwestern ME 333, motor control lab',url:'https://hades.mech.northwestern.edu/index.php/ME_333_Lab_4',lookFor:'Identify the sampling instant and the software variable that drives physical actuation.'},
    {title:'MIT 2.737, real-time control of an RC filter',url:'https://ocw.mit.edu/courses/2-737-mechatronics-fall-2014/resources/mit2_737f14_lab1/',lookFor:'Inspect which loop tasks consume the update budget and when their results become available.'},
  ],
} satisfies Week
