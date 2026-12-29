import figures from '../figures/mechatronics/01'
import type {Week} from '../types'

export default {
  figures,
  id:'01', title:'Interfaces and budgets for a positioning stage',
  question:'The controller reports that a carriage reached its target. What must be true for the load to be there?',
  goals:['Specify the measured and controlled coordinates of a positioning stage.','Convert a motor-side count into carriage motion with a declared sign and reference.','Allocate static and time-dependent errors against a testable requirement.'],
  needs:['Velocity and displacement','Signed gear ratios','Feedback and sensor calibration'],
  workshop:'03-02',
  sections:[
    {title:'Start at the payload',steps:[
        {text:'Imagine a horizontal indexing stage that places a tray under an inspection lens. A motor turns a screw, a nut moves the carriage and a bracket supports the tray. The inspected point lies on the tray. State its coordinate relative to the lens, including positive direction, units and zero.'},
        {text:'A motor encoder measures shaft rotation. Converting it through an ideal screw lead gives a useful position estimate. Lost motion, lead error, a flexible bracket or a moving lens can separate that estimate from the point the customer cares about.'},
        {text:'Write a requirement as a test. For example, after 300 ms from the command, every independent position reading at 1 ms intervals for the next 50 ms must lie within 0.05 mm of target. A sampled acceptance check needs additional evidence to bound motion between readings.'},
      ]},
    {title:'Write the interface contract',steps:[
        {text:'Let G be positive motor revolutions per screw revolution, p the screw lead in millimeters per turn, C decoded counts per motor turn, and s a direction sign. Latch count c₀ at a known carriage reference x₀. Convert subsequent signed counts to engineering units before comparison.',math:String.raw`\hat x=x_0+s\frac{p}{GC}(c-c_0)`},
        {text:'The controller forms error as target minus estimated position. If the target lies to the right, the motor must move the carriage right even when raw counts decrease to the right. Apply the sign once in the position conversion. Specify how positive control effort changes actual position. In the simulation a positive effort must increase the reported coordinate for ordinary negative position feedback with positive gain.'},
        {text:'For every interface record source, sign, unit, scale, reference, update period, range and validity. A correct gain acting on counts instead of millimeters has the wrong physical dimensions. A plausible number from an earlier cycle may also have expired.'},
      ]},
    {title:'Spend the allowed error explicitly',steps:[
        {text:'Consider a measurement acquired τ seconds before use. If the absolute speed never exceeds v during that interval, the distance since acquisition is at most v times τ. This bound applies even if the carriage reverses within the interval.'},
        {text:'If calibration, mechanical transmission and reading errors have hard bounds, a conservative combined position bound adds their magnitudes and the age term. Include a separate allowance for following error relative to the measured position.',math:String.raw`|x-r|\le|\hat x-r|+E_{\rm cal}+E_{\rm mech}+E_{\rm read}+v_{\max}\tau`},
        {text:'Specify whether the requirement applies during travel or after settling. A system may satisfy a tight stationary tolerance but exceed it during motion. Use independent carriage readings and synchronized times to discriminate these cases.'},
      ]},
    {title:'What if the command moves while the reading ages?',steps:[
      {text:'At acquisition a stage log shows target minus estimate of +8 μm. The actual position is within ±6 μm of the estimate then. For the next millisecond the target moves at +36 mm/s while actual velocity stays between +20 and +40 mm/s. Require absolute tracking error at most 25 μm.'},
      {text:'Keep the target and carriage at matching times. Let b be actual minus estimated position at acquisition. In 1 ms the target advances 36 μm and the carriage advances between 20 and 40 μm.',
        math:'e_1=8-b+36-\\Delta x,\\qquad -2\\le e_1\\le30\\quad(\\mathrm{\\mu m})'},
      {text:'The largest possible lag is too large to guarantee the requirement. Since a millimeter per second equals a micrometer per millisecond, an age of t milliseconds gives',
        math:'8+6+(36-20)t\\le25\\ \\Rightarrow\\ t\\le0.6875\\ \\mathrm{ms}'},
      {text:'At that age the opposite corner gives 8 − 6 − 4(0.6875) = −0.75 μm. This check uses the stated velocity bounds throughout the interval.'}
    ]},
  ],
  worked:[
    {title:'The count goes down as the tray moves right',prompt:'A 5 mm lead screw needs two motor turns per screw turn. An encoder yields 2,000 decoded counts per motor turn. At tray position 10 mm the stored count is 8,400. Motion to the right decreases count. What position does 6,000 indicate?',
      steps:[
        {text:'A positive tray displacement corresponds to a negative count increment, so s is negative one. Each count spans 5 divided by 4,000 mm, or 1.25 μm.'},
        {text:'The increment is negative 2,400 counts. Multiplying by the signed scale gives positive 3.00 mm.'},
        {text:'Add the 10 mm reference to recover 13.00 mm. The original index count need not itself represent zero displacement.'},
      ],check:'The motor moved 1.2 turns in magnitude and the screw moved 0.6 turns. At 5 mm per screw turn that recovers the 3 mm shift.'},
    {title:'The timestamp consumes the remaining margin',prompt:'A camera stage must track within 80 μm during motion. Bounds are 15 μm for controller following, 10 for calibration, 20 for mechanical error and 5 for reading. The speed bound is 100 mm/s. How old may a sample be at use?',
      steps:[
        {text:'The four fixed terms sum to 50 μm. This leaves 30 μm for stale position information.'},
        {text:'A speed of 100 mm/s is 100 μm per millisecond. The remaining allowance buys just 0.30 ms.'},
        {text:'The full path from acquisition through transport, task release and actuation must fit this age allowance if the reading is used directly throughout that path.'},
      ],check:'With the same fixed terms at rest the age contribution to position vanishes. This does not remove a separate data-freshness requirement.'},
    {
      title:"The alignment point beyond the two probes",
      prompt:"Two probes read the signed forward displacement of a rigid table at transverse coordinates −40 and +40 mm. They report −10 and +20 μm. Displacement varies linearly across the table. Each reading contains the same unknown zero shift within ±5 μm and its own independent error within ±3 μm. Can the readings guarantee alignment within ±45 μm at a tool 80 mm to the right of center?",
      steps:[
        {text:"Call the left and right readings L and R. The tool sits half a probe spacing beyond the right probe. Extend the measured slope through that extra distance.",math:"x_{\\rm est}=R+\\tfrac12(R-L)=1.5R-0.5L=35\\ \\mathrm{\\mu m}"},
        {text:"A common shift b enters with the sum of the weights. The two individual errors can reinforce each other because the left weight is negative.",math:"x_{\\rm est}-x_{\\rm true}=b+1.5e_R-0.5e_L,\\qquad |x_{\\rm est}-x_{\\rm true}|\\le5+4.5+1.5=11\\ \\mathrm{\\mu m}"},
        {text:"The possible tool displacement spans 24 to 46 μm. The nominal reading looks acceptable, but a guarantee would require 1 μm more margin."},
      ],
      check:"Take a common shift of −5 μm and separate errors of −3 μm right and +3 μm left. The true readings would be −8 and +28 μm. Extending their slope gives 46 μm, a concrete case outside the tolerance.",
    },
  ],
  practice:[
    {kind:'number',label:'Tray displacement',unit:'mm',value:2.5,abs:0.002,slips:[
        {value:10,feedback:'One motor turn gives only a quarter turn of the screw.'},
        {value:40,feedback:'The stated reduction divides the number of motor turns.'},
      ],prompt:'A 10 mm lead screw is driven through a reduction of four motor turns per screw turn. A positive motor turn yields 1,600 decoded counts and moves the tray positively. What displacement corresponds to 1,600 counts?',hint:'Follow one motor revolution through the reduction before applying lead.',
      solution:[
        {text:'The change is one motor revolution. The screw turns through one quarter revolution.'},
        {text:'A quarter of the 10 mm lead gives 2.5 mm.'},
      ],check:'Four identical count increments would advance the stage by one full lead.'},
    {kind:'choice',correct:1,options:[
        {text:'Display more motor digits on both approaches.',feedback:'Extra displayed digits cannot reveal motion downstream of that sensor.'},
        {text:'Compare probe positions at equal motor counts.',feedback:'A direction-dependent difference points to lost motion or load-dependent deformation between references.'},
        {text:'Reset the probe zero before each approach.',feedback:'Independent zeroing would erase the displacement difference under investigation.'},
      ],prompt:'A motor reaches the same encoder count from either side. A synchronized probe referenced to the lens reports different tray positions. Which repeated comparison would test this effect?',hint:'Determine which part of the load path each sensor observes.',
      solution:[
        {text:'The same motor angle can correspond to multiple load positions if the transmission has clearance or compliance.'},
        {text:'Use equal loads and compare a sequence of small reversals. Record the lens reference as well to rule out fixture motion.'},
      ],check:'A stage-mounted sensor can help close the coordinate gap but still needs an independent calibration and timing check.'},
    {kind:'number',label:'Maximum travel since sampling',unit:'μm',value:36,abs:0.01,slips:[
        {value:0.036,feedback:'The travel in millimeters needs converting into micrometers.'},
      ],prompt:'A position sample is 0.45 ms old. Absolute tray speed has remained below or equal to 80 mm/s. What upper bound follows for the magnitude of displacement since acquisition?',hint:'Convert speed into micrometers per millisecond.',
      solution:[
        {text:'Eighty millimeters per second is 80 micrometers per millisecond.'},
        {text:'Multiplying by 0.45 ms bounds the displacement by 36 μm.'},
      ],check:'A reversal can reduce the magnitude of the net displacement. Total distance traveled still cannot exceed 36 μm in this interval.'},
    {kind:'number',label:'Remaining error allowance',unit:'μm',value:12,abs:0,context:'length limit',slips:[
        {value:48,feedback:'This is the amount already committed before adding reading error.'},
      ],prompt:'An inclusive tracking limit is 60 μm. Charge worst-case magnitudes of 13 μm for feedback error, 18 for compliance, 7 for calibration and 10 for sample age. How much remains for reading error?',hint:'The terms are deterministic bounds with no guaranteed cancellation.',
      solution:[
        {text:'The committed sum is 48 μm. With aligned signs, all four effects could contribute.'},
        {text:'Subtracting 48 from 60 leaves 12 μm.'},
      ],check:'An additional 13 μm would exhaust the conservative guarantee even though individual runs might still pass.'},
  ],
  assignment:{title:'Trace a signed move through the stage',brief:'A carriage moves positively when its encoder decreases. A 6 mm lead screw turns once for three motor turns and the encoder supplies 2,000 counts per motor turn. At 5.00 mm the count is 12,000. A command requests 8.00 mm. At one update the count is 9,020 and an independent tray probe reads 7.945 mm. For the model allow calibration error 5 μm, mechanical error 20 μm and reading error 2 μm. The count is 0.25 ms old at the probe instant and speed is bounded by 60 mm/s. The probe is taken as exact for the exercise. Required tracking error is at most 65 μm.',
    deliverables:['Specify the signed count-to-position interface and ideal target count.','Reconstruct feedback, true tracking error and the worst-case bound at this instant.','Explain what this record verifies and design a bidirectional test for a separate settled-position requirement.'],
    review:[
        {text:'One count represents negative 1 μm of positive-axis displacement. The target increment is negative 3,000 counts, giving a target count of 9,000.'},
        {text:'The estimate is 7.980 mm. Target minus estimate is 20 μm and target minus probe is 55 μm. The estimate exceeds the probe reading by 35 μm, so target minus probe is 20 + 35 = 55 μm. This is the observed error. Next compute a bound that can be used without the probe.'},
        {text:'The possible measurement discrepancy is bounded by 5 plus 20 plus 2 plus 15, or 42 μm. Adding 20 μm gives a tracking bound of 62 μm. The record is consistent with the 65 μm requirement at this instant.'},
        {text:'For example, for the earlier ±0.05 mm settled requirement, repeat both approaches under each declared payload. Compare the independent probe with target every millisecond from 300 through 350 ms after each command. Retain the approach direction and maximum error for each run. A single passing update cannot establish sustained performance.'},
      ]},
  readings:[
    {title:'Northwestern ME 333, introduction to mechatronics',url:'https://hades.mech.northwestern.edu/index.php/ME_333_Introduction_to_Mechatronics',lookFor:'Identify how sensor interfaces, microcontroller timing and actuation form one system.'},
    {title:'University of Washington, gearmotor position control with an encoder',url:'https://faculty.washington.edu/chx/teaching/fbintro/control-in-practice/lab03-motor/',lookFor:'Compare the measured encoder coordinate with the mechanical quantity under feedback.'},
    {title:'NASA Systems Engineering Handbook, verification and validation matrices',url:'https://www.nasa.gov/reference/system-engineering-handbook-appendix/',lookFor:'Locate the links between a requirement, a test condition and acceptance evidence.'},
  ],
} satisfies Week
