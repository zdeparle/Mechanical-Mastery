import figures from '../figures/mechatronics/09'
import type {Week} from '../types'

export default {
  figures,
  id:'09', title:'Identify friction, inertia and lost motion',
  question:'A forward test suggests high friction. Could the same torque record come from a constant load?',
  goals:['Separate a direction-independent torque offset from symmetric friction using paired steady tests.','Estimate effective inertia at matched speeds and different accelerations.','Distinguish lost motion from elastic deflection with an independent load coordinate.'],
  needs:['Signed motor torque from current','Linear equations in two unknowns','Differences of synchronized records'],
  workshop:'04-02',
  sections:[
    {title:'Plan trials that separate the unknowns',steps:[
        {text:'Let τ be signed electromagnetic torque inferred from calibrated current. Model the drive as one inertia J, viscous coefficient b, Coulomb friction magnitude F and a signed constant load term d. Positive d requires extra positive motor torque in both directions.'},
        {text:'During sliding, Coulomb friction opposes the actual motion. In the motor demand equation it changes sign when velocity changes sign. Exclude rest, stick-slip and the immediate reversal region from this simple fit.',math:String.raw`\tau=J\dot\omega+b\omega+F\,\operatorname{sgn}(\omega)+d`},
        {text:'At one positive steady speed the measured torque could be explained by many combinations of b, F and d. More repeats at that same point reduce reading noise without separating those terms. Choose trials whose equations differ in known ways.'},
      ]},
    {title:'Reverse speed, then reverse acceleration',steps:[
        {text:'For matched positive and negative speeds of magnitude w at steady operation, the average signed torque isolates d under the symmetry assumption. Half the difference isolates the combined friction demand at that speed.',math:String.raw`d=\frac{\tau_++\tau_-}{2},\qquad H(w)=\frac{\tau_+-\tau_-}{2}=bw+F`},
        {text:'Use two different speed magnitudes to determine slope b and intercept F. A third magnitude tests the straight-line assumption. If the paired means depend on speed, investigate asymmetric friction, a changing load or a speed-dependent measurement bias. A constant sensor bias shifts every paired mean by the same amount and is indistinguishable from d in these trials alone.'},
        {text:'To find inertia, compare two passages through the same nonzero speed and direction under different accelerations. Subtract their torques to cancel the modeled speed-dependent load. Align the torque and acceleration estimates in time.',math:String.raw`J=\frac{\tau_1-\tau_2}{\dot\omega_1-\dot\omega_2}`},
      ]},
    {title:'Probe the motion outside the motor model',steps:[
        {text:'Lost motion appears when the motor coordinate changes during reversal while the driven point hardly moves. A clearance model predicts a gap before opposite flanks engage. A compliant joint can produce a similar difference through force-dependent elastic displacement.'},
        {text:'Compare motor-referred travel and independent carriage travel over a slow reversal. Repeat with different loads, then repeat along one direction with the joint already seated. Variation proportional to applied load supports compliance. A residual direction gap can suggest clearance.'},
        {text:'Finite encoder pitch, stiction and mismatched timestamps can imitate an apparent dead zone. Quantify these contributions before treating a single reversal width as a mechanical dimension. Keep a separate history of direction and preload.'},
      ]},
    {title:'Is the reversal width a fixed clearance?',steps:[
      {text:'In a slow simulated reversal, compare motor travel at the same output coordinate approached with forces +F and −F. Assume the two flanks are seated. Let g be fixed clearance and c linear travel compliance. Synchronized width readings are 38 μm at 5 N and 58 μm at 15 N. Each reading has a hard bound of ±2 μm.'},
      {text:'The elastic displacement changes from −cF to +cF. Include the fixed gap once. Use central readings for a trial fit.',
        math:'w=g+2cF,\\qquad c=\\frac{58-38}{2(15-5)}=1\\ \\mathrm{\\mu m/N},\\qquad g=28\\ \\mathrm{\\mu m}'},
      {text:'The 10 N prediction is halfway between the two true widths. Propagate their bounds directly.',
        math:'w(10)\\in[(36+56)/2,(40+60)/2]=[46,50]\\ \\mathrm{\\mu m}'},
      {text:'A withheld reading of 53 ± 2 μm lies entirely above this range. Check flank seating, friction and timing before interpreting the fitted intercept as a physical gap.'}
    ]},
  ],
  worked:[
    {title:'Recover a constant load that hides in one direction',prompt:'At steady positive and negative 10 rad/s a motor supplies signed torques of +0.08 and −0.04 N·m. At positive and negative 30 rad/s it supplies +0.12 and −0.08 N·m. Fit the symmetric sliding model.',
      steps:[
        {text:'Both pair means give positive 0.02 N·m for the constant term. The half differences are 0.06 and 0.10 N·m.'},
        {text:'The 0.04 N·m rise over 20 rad/s gives b of 0.002 N·m per radian per second. Subtracting the speed term at 10 rad/s gives F of 0.04 N·m.'},
        {text:'A positive-only regression would find an intercept of 0.06 N·m and could misattribute the entire amount to friction.'},
      ],check:'At negative 30 rad/s the sum of negative 0.06, negative 0.04 and positive 0.02 N·m reproduces negative 0.08 N·m.'},
    {title:'Use the same speed twice',prompt:'At positive 40 rad/s, measured motor torque is 0.30 N·m while accelerating at 100 rad/s² and 0.06 N·m while decelerating at 60 rad/s². Assume identical sliding resistance at this speed. Estimate inertia and the resisting torque.',
      steps:[
        {text:'The second passage still has positive speed, but its acceleration is −60 rad/s². The acceleration difference is 100 − (−60) = 160 rad/s². The applied torques differ by 0.24 N·m, giving J of 0.0015 kg·m².'},
        {text:'Subtract the acceleration torque of 0.15 N·m from the first measured torque. The remaining resistance demand is 0.15 N·m.'},
        {text:'During deceleration, the resistance exceeds the motor torque. The rotor slows even while the motor still produces positive torque.'},
      ],check:'The second passage gives 0.06 minus negative 0.09, or 0.15 N·m of resistance again.'},
    {
      title:"Recover inertia without a calibrated torque signal",
      prompt:"A test spindle coasts at zero motor torque. At the same positive speed its angular acceleration is −30 rad/s² bare and −18 rad/s² with a disk of inertia 0.00400 kg·m². Assume rigid coupling and the same unknown drag torque at that speed. Infer the bare inertia and drag magnitude. A third run with 0.0120 kg·m² added to the bare spindle gives −9 rad/s². Do the exact records agree?",
      steps:[
        {text:"Use the positive magnitudes of the decelerations. If drag D is unchanged, each total inertia times its deceleration must give the same torque.",math:"D=30J=18(J+0.00400)"},
        {text:"The known change in inertia sets the scale. Solving gives J = 0.00600 kg·m² and D = 0.180 N·m. Either record by itself would fix only a torque-to-inertia ratio."},
        {text:"Predict the third acceleration before using its reading.",math:"\\alpha_3=-\\frac{0.180}{0.00600+0.0120}=-10\\ \\mathrm{rad/s^2}"},
        {text:"The observed −9 rad/s² implies 0.162 N·m on the same fitted inertia. The shared model fails. Check disk inertia, speed matching and load-dependent bearing drag before attributing the discrepancy to one cause."},
      ],
      check:"With three times the bare inertia, equal drag must produce one third the bare deceleration. That ratio confirms the prediction without using the fitted torque.",
    },
  ],
  practice:[
    {kind:'number',label:'Constant torque term',unit:'N·m',value:0.03,abs:0.0005,slips:[
        {value:0.16,feedback:'The half difference measures total symmetric friction at this speed.'},
      ],prompt:'At matched steady speeds the motor torques are +0.19 N·m forward and −0.13 N·m reverse. Assume symmetric viscous and Coulomb friction. Determine the signed constant load term.',hint:'Preserve both signs before averaging.',
      solution:[
        {text:'The terms that reverse sign cancel when the two measurements are added.'},
        {text:'The remaining sum is 0.06 N·m, twice the constant term. The offset is positive 0.03 N·m.'},
      ],check:'Subtracting it leaves a symmetric pair of positive and negative 0.16 N·m.'},
    {kind:'number',label:'Sliding friction intercept',unit:'N·m',value:0.05,abs:0.0005,slips:[
        {value:0.09,feedback:'The lower-speed point still contains a viscous component.'},
      ],prompt:'With the constant offset already removed, steady positive torque demand is 0.09 N·m at 20 rad/s and 0.17 N·m at 60 rad/s. Fit a straight line and give its zero-speed intercept.',hint:'Estimate the viscous slope from the change across the two speeds.',
      solution:[
        {text:'The torque slope is 0.08 divided by 40, or 0.002 N·m per radian per second.'},
        {text:'At 20 rad/s the viscous share is 0.04 N·m, leaving 0.05 N·m for the sliding friction term.'},
      ],check:'The fitted intercept is an extrapolation of the sliding law. Static breakaway may require a different torque.'},
    {kind:'choice',correct:2,options:[
        {text:'A fixed offset and an unchanged scale.',feedback:'A fixed zero cannot explain force-dependent separation or a reversal gap.'},
        {text:'A finer encoder quantization step.',feedback:'Finer counts may reveal motion but cannot represent elastic deflection by themselves.'},
        {text:'Lost motion and elastic compliance.',feedback:'These mechanisms can be tested independently with reversals and loaded one-direction trials.'},
      ],prompt:'A light and a heavy payload show the same reversal gap in motor-referred travel, yet their steady one-direction motor-to-carriage offsets differ in proportion to force. What should the next model include?',hint:'One feature depends on direction history and another depends on load.',
      solution:[
        {text:'An approximately common gap after reversal suggests a direction-history effect. A force-dependent offset suggests elastic deformation.'},
        {text:'Fit the engaged load-deflection slope separately, then test the residual reversal width against encoder and timing uncertainty.'},
      ],check:'A similar apparent gap could arise from stiction. A model with two terms is a hypothesis for validation.'},
    {kind:'number',label:'Effective inertia',unit:'kg·m²',value:0.002,abs:0.00001,slips:[
        {value:0.005,feedback:'The deceleration has a negative sign, so the acceleration separation is 100 rad/s².'},
      ],prompt:'A shaft passes through positive 25 rad/s twice. The measured torques are 0.31 N·m at positive 70 rad/s² and 0.11 N·m at negative 30 rad/s². Assume unchanged resistance. Estimate the inertia.',hint:'Subtract the signed accelerations just as you subtract the torques.',
      solution:[
        {text:'At the same speed the common resistance cancels. The difference in torque is 0.20 N·m.'},
        {text:'Dividing by 100 rad/s² gives 0.002 kg·m².'},
      ],check:'Each passage implies a common resistance demand of 0.17 N·m.'},
  ],
  assignment:{title:'Fit the axis and test a withheld record',brief:'Steady torques in N·m at +20, −20, +60 and −60 rad/s are +0.09, −0.05, +0.13 and −0.09. At positive 40 rad/s, two passages with accelerations of +80 and −80 rad/s² give torques of 0.19 and 0.03 N·m. A separate positive 40 rad/s record at +30 rad/s² gives 0.16 N·m. Require the absolute prediction residual on the withheld record to be at most 0.01 N·m.',
    deliverables:['Identify the constant offset, viscous term, Coulomb term and inertia without using the withheld record.','Predict the withheld torque and calculate measured minus predicted torque.','Design a follow-up comparison to distinguish timing error from changed friction, keeping the validation record separate from the fit.'],
    review:[
        {text:'The steady means both give d of 0.02 N·m. Friction demands are 0.07 and 0.11 N·m. The slope is 0.001 N·m per radian per second and the sliding intercept is 0.05 N·m.'},
        {text:'The accelerating pair gives inertia 0.16 divided by 160, or 0.001 kg·m². The steady component at 40 rad/s is 0.11 N·m, also the mean torque of those two passages.'},
        {text:'The withheld prediction is 0.11 + 0.001(30) = 0.14 N·m. Measured minus predicted is +0.02 N·m, twice the allowed magnitude. This misses the stated requirement even though the identification records agree exactly.'},
        {text:'Repeat matched passages with synchronized independent acceleration and current records. Repeat the dynamic comparison with the current timestamps shifted through the independently measured range of possible clock errors. A timing mismatch should matter most where torque changes rapidly and have little effect on steady plateaus. Compare steady trials before and after warming. A changing steady intercept favors a load or friction change over a timing-only explanation.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, actuation, gearing and friction',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/8-9-actuation-gearing-and-friction/',lookFor:'Locate the friction and inertia terms that appear at a motor-side coordinate.'},
    {title:'Michigan Control Tutorials, time response of a DC motor',url:'https://ctms.engin.umich.edu/CTMS/index.php?aux=Activities_DCmotorA',lookFor:'Compare experimental parameter identification with the response of a motor model near zero speed.'},
    {title:'University of Washington, gearmotor position control with an encoder',url:'https://faculty.washington.edu/chx/teaching/fbintro/control-in-practice/lab03-motor/',lookFor:'Check whether speed, position and actuation are measured at comparable instants.'},
  ],
} satisfies Week
