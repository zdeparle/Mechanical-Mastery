import figures from '../figures/machine/02'
import type {Week} from '../types'

export default {
  figures,
  id:'02', title:'Load cases, margins and uncertainty',
  question:'If a linkage carries assembly tension before the motor starts, how much additional drive force can it accept?',
  goals:['Build simultaneous load cases from a force history.','Separate a proportional load multiplier from the margin on a fixed allowable.','Choose between interval bounds and a statistical uncertainty model.'],
  needs:['Equilibrium of an isolated part','Axial and bending stress','Ratios and linear equations'],
  workshop:'05-01',
  sections:[
    {title:'Follow a single event through the load path',steps:[
        {text:'Begin with the moving part. Draw the forces acting during acceleration, cruise, braking, holding and any specified disturbance. Locate the reaction transmitted to the frame in each state. The frame may carry the reactions of two actuators working against each other even when the payload is stationary.'},
        {text:'At a section, preserve the signs of axial force F and bending moment M within each simultaneous load case. For a symmetric linear elastic section with area A, depth 2c and centroidal second moment I, compare both outer fibers.',math:String.raw`\sigma_{\pm}=\frac{F}{A}\pm\frac{Mc}{I}`},
        {text:'Combining the largest F from one event with the largest M from another creates a new hypothetical load case. Label it as a bound if the physics supports that choice. Credit a control interlock that prevents a combination only when the requirement and evidence support that assumption.'},
      ]},
    {title:'Decide what changes as demand grows',steps:[
        {text:'For positive demand D and allowable capacity R in the same units, define utilization U and a fractional margin M for the current case. State whether R already includes a prescribed reduction from a material test result.',math:String.raw`U=\frac{D}{R},\qquad M=\frac{R}{D}-1`},
        {text:'When all stresses scale with one applied load, the ratio R/D tells how much that load can be multiplied to hit the limit. A fixed bias B such as preload breaks this correspondence. If the variable load contributes V > 0 and both act in the same direction, solve for its scale directly.',math:String.raw`B+\lambda V=R\quad\Longrightarrow\quad\lambda=\frac{R-B}{V}`},
        {text:'For opposing contributions a growing load can first unload the part and then reverse the stress. For example, with stress 30 − 20λ MPa and a symmetric limit of ±50 MPa, solve −50 ≤ 30 − 20λ ≤ 50. Nonnegative λ up to 4 fits, and the stress reverses sign at λ = 1.5. At a contact that opens, rebuild the equilibrium model before extrapolating further.'},
      ]},
    {title:'Bounds and statistical spreads answer different questions',steps:[
        {text:'A bounded force and a bounded area give a conservative tensile stress from the largest force and smallest area, provided area stays positive. If the extremes depend on one shared variable, vary that variable once and preserve the relation between inputs.'},
        {text:'For small measurement errors, propagate standard uncertainties through the local sensitivities. In a difference, positively correlated errors can partly cancel. If two additive errors are identical, they cancel exactly even when both enter with negative values. With standard uncertainties u and correlation ρ, the linear relation is exact.',math:String.raw`u^2(x-y)=u_x^2+u_y^2-2\rho u_xu_y`},
        {text:'A standard uncertainty describes spread. A contractual limit may demand an interval that holds for every allowed assembly. Report which question your calculation answers and what evidence justifies the input model.'},
      ]},
  ],
  worked:[
    {title:'Screen a two-state tension member',prompt:'A tie has 80 mm² area and section modulus I/c of 500 mm³. During startup the simultaneous axial force and bending moment are 6.4 kN and 15 N·m. During holding they are 3.2 kN and 35 N·m. Does either state exceed a 120 MPa absolute normal stress limit?',
      steps:[
        {text:'Use N and mm throughout. A moment in N·m must be multiplied by 1000 before dividing by a section modulus in mm³.'},
        {text:'Startup gives 80 ± 30 MPa, or 110 and 50 MPa. Holding gives 40 ± 70 MPa, or 110 and −30 MPa.'},
        {text:'Both reach 110 MPa in absolute peak stress. The fractional margin is 120/110 − 1 ≈ 0.091.'},
      ],check:'Combining startup tension and holding moment gives 150 MPa. That value would justify investigating a simultaneous event, but neither given event produces it.'},
    {title:'Identify a shared sensor shift',prompt:'Each of two displacement readings contains the same unknown zero shift with standard uncertainty 0.10 mm. Each also has its own independent reading error with standard uncertainty 0.03 mm. Find the standard uncertainty of their difference.',
      steps:[
        {text:'Write each reading as the true displacement plus the shared term plus its own error.'},
        {text:'The difference removes the identical zero shift algebraically. Only the two independent terms remain.'},
        {text:'Add their variances to obtain 0.0018 mm². Its square root is about 0.0424 mm.'},
      ],check:'A shift that drifts between readings would leave a residual. A common scale error can also survive differencing when the true positions differ.'},
    {
      title:"Which foot could lose its seating margin?",
      prompt:"A rigid test base rests on two narrow pads 0.300 m apart. Its 1000 N weight acts 0.190 ± 0.010 m to the right of the left pad. A clockwise drive couple M adds no net force. Each pad must keep at least 50 N of compression. Can the full 0 to 90 N·m duty be guaranteed for every allowed center position?",
      steps:[
        {text:"A clockwise couple transfers support load to the right. Write equilibrium with counterclockwise moments positive and reactions upward.",math:"R_L+R_R=1000\\ \\mathrm N,\\qquad 0.300R_R=1000x+M"},
        {text:"The smallest left reaction occurs at the largest x and M. At the nominal center it would be 66.7 N. At the rightmost center it falls below the required margin.",math:"R_{L,\\min}=1000-\\frac{1000(0.200)+90}{0.300}\\approx33.3\\ \\mathrm N"},
        {text:"Solve for M when the limiting pad carries 50 N. The other pad carries at least 600 N even at zero couple and the leftmost center.",math:"M_{\\max}=0.300(1000-50)-1000(0.200)=85\\ \\mathrm{N\\,m}"},
      ],
      check:"Take moments about the right pad. At x = 0.200 m the weight supplies 100 N·m. Retaining 50 N on the left consumes 15 N·m of that amount. Loss of the specified margin comes before lift-off.",
    },
  ],
  practice:[
    {kind:'number',label:'Variable load multiplier',unit:'',value:2.5,abs:0,context:'specified limit',
      limitFeedback:{
        below:'The scaled drive stress plus the fixed assembly stress still leaves room under the allowable.',
        above:'This multiplier takes the total tensile stress above the allowable. Keep the assembly contribution fixed.',
      },
      slips:[
        {value:1.81818,feedback:'This ratio would scale both the assembly force and the drive together.'},
      ],prompt:'A fixed assembly force contributes 40 MPa of tension. A drive adds 48 MPa of tension at nominal demand. With an allowable of 160 MPa and linear scaling of drive force alone, find the drive multiplier at the limit.',hint:'Subtract the stress already occupied by assembly before scaling the drive.',
      solution:[
        {text:'The available increase beyond assembly is 160 − 40 = 120 MPa.'},
        {text:'Divide 120 MPa by 48 MPa per nominal drive load. The multiplier is 2.50.'},
      ],check:'At that multiplier the combined stress is 40 + 2.50(48) = 160 MPa.'},
    {kind:'number',label:'Upper stress bound',unit:'MPa',value:125,abs:0.05,slips:[
        {value:115.385,feedback:'The largest area spreads the load and lowers stress. Select the smallest allowed area.'},
      ],prompt:'A link carries 5.5 to 6.0 kN in tension through a net section of 48 to 52 mm². Assume any combination is possible and stress is uniform. Find the greatest possible stress.',hint:'Check how the quotient responds as each positive input increases.',
      solution:[
        {text:'The greatest load is 6000 N. The least area is 48 mm².'},
        {text:'Dividing gives 125 N/mm², or 125 MPa.'},
      ],check:'Using 52 mm² at the same load gives about 115.4 MPa, below this bound.'},
    {kind:'choice',correct:2,options:[
        {text:'Add both magnitudes and choose a larger motor.',feedback:'A larger drive cannot resolve a duplicated load in the model.'},
        {text:'Apply a smaller factor to each term.',feedback:'Changing factors can disguise a duplicated action while leaving the equilibrium error.'},
        {text:'Isolate the support and its contact forces.',feedback:'The weight acts on the pallet. A transmitted contact force can already include that weight.'},
      ],prompt:'The weight of a stationary pallet and the vertical force inferred from that same weight are modeled as two independent peak loads on one support. What review should come first?',hint:'Trace each force to the body on which it acts.',
      solution:[
        {text:'The pallet reacts against the support. Its weight and the contact on the support belong to different free bodies.'},
        {text:'If the pallet is the only source of vertical load, taking both terms on the support doubles the transferred action.'},
      ],check:'An independent actuator pressing on the pallet would change the interface force and should appear in the pallet balance.'},
    {kind:'number',label:'Standard uncertainty of the difference',unit:'mm',value:0.04,abs:0.0002,slips:[
        {value:0.05657,feedback:'That result assumes independent readings. Here a positive correlation removes part of the variance.'},
      ],prompt:'Two paired readings each have standard uncertainty 0.040 mm. The correlation coefficient of their errors is 0.50. Find the standard uncertainty of the difference.',hint:'The covariance enters with a minus sign in the variance of a difference.',
      solution:[
        {text:'The variance of the difference is 2(0.040)² − 2(0.50)(0.040)² = 0.0016 mm².'},
        {text:'Its square root is 0.040 mm.'},
      ],check:'At correlation +1, equal additive errors would cancel completely.'},
  ],
  assignment:{title:'Specify the force limit on a reversible actuator',brief:'A straight strap of area 60 to 64 mm² is held in tension by a fixed 1.8 kN bias. A bidirectional actuator adds or subtracts a commanded force F. In either direction actual force magnitude is between 0.95F and 1.05F. Assume a fixed strap area for any single assembly and no bending. The tensile allowable is 90 MPa. The strap must retain at least 0.30 kN tension at all times.',
    deliverables:['Find robust command limits for extension and retraction separately.','Choose a symmetric command bound and identify its controlling requirement.','If bias can instead vary from 1.65 to 1.95 kN, repeat the bounds and specify measurements to verify the changed design.'],
    review:[
        {text:'The minimum section supports 90(60) = 5400 N at the allowable. The positive command can reach (5.4 − 1.8)/1.05 ≈ 3.429 kN.'},
        {text:'A subtractive command must leave 0.30 kN, so its limit is (1.8 − 0.30)/1.05 ≈ 1.429 kN. A common magnitude is governed by residual tension.'},
        {text:'At variable bias, use the high value for overload and the low value for loss of tension. The exact limits are (5.4 − 1.95)/1.05 and (1.65 − 0.30)/1.05 kN. Both round upward at three decimals. If the command increment is 0.001 kN, round inward to 3.285 and 1.285 kN. Use the smaller bound for a symmetric command.'},
        {text:'Measure installed bias and actual force in both directions, including reversal transients. Confirm that the assumed tensile load path remains engaged and that the area used is the smallest net section.'},
      ]},
  readings:[
    {title:'MIT 3.11, beam displacements',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_bdisp/',lookFor:'Link a bending load to section response and identify the beam assumptions.'},
    {title:'NIST Technical Note 1297, combined standard uncertainty',url:'https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty',lookFor:'Locate the covariance term and connect it to a shared measurement error.'},
    {title:'NASA Systems Engineering Handbook, verification and validation matrices',url:'https://www.nasa.gov/reference/system-engineering-handbook-appendix/',lookFor:'Turn an allowable or a minimum retained force into a verification record.'},
  ],
} satisfies Week
