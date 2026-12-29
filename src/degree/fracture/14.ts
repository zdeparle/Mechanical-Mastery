import figures from '../figures/fracture/14'
import type {Week} from '../types'

export default {
  figures,
  id:'14', title:'Failure review of a cracked drive link',
  question:'A drive link fractures near its bore after a recent inspection. How should the team reconcile fracture markings, duty history and a negative inspection?',
  goals:['Build competing accounts of initiation, progressive damage and final separation.','Check the terminal state and a supported propagation interval using independent evidence.','Separate a defensible failure review from a claim of certainty about one cause.'],
  needs:['Projected ligament stress','Opening intensity and Paris-type growth','Conditional detection and uncertainty'],
  workshop:'08-04',
  sections:[
    {title:'Start with an evidence map',steps:[
        {text:'A load reversal at a machine can produce repeated tension in a preloaded link even when the motor torque changes sign. Reconstruct the force at the part from the linkage and any preload. Identify which local surface sees high opening stress, the likely principal direction and any secondary bending.'},
        {text:'Preserve the distinction between a logged force, a fitted stress intensity and an inferred crack size. The last two may share the same assumed geometry and cannot automatically serve as independent corroboration of each other.'},
        {text:'Represent at least two plausible histories. In a progressive account, a surface defect initiates early, the defect advances under repeated loading and a smaller ligament separates under a later peak. In a single-event account, an exceptional transient drives failure of an initially intact section. A third possibility is a transient acting on a pre-existing crack.'},
        {text:'For each history list a prediction that could be contradicted by an observation. Examples include progressive surface evidence at the predicted tensile location, an independent high-bandwidth force trace and measured variability at the manufacturing feature.'},
      ]},
    {title:'Reconstruct the final state independently of the earlier growth',steps:[
        {text:'Nominal net-section stress, fracture intensity and plastic collapse describe different limits. Begin with a supplied nominal area A and measured crack-depth range. If a through-thickness flaw advances into a ligament of thickness B, a simplified remaining area is A − Ba. The geometry calibration may still use the original nominal stress.',math:String.raw`\sigma_{\rm lig}=\frac{P}{A-Ba},\qquad K_{\max}=Y(a)\frac{P}{A}\sqrt{\pi a}`},
        {text:'For a plate measured in millimetres, use a in mm when subtracting Ba from an area in mm². Convert that same a to metres for the square root if K is reported in MPa·√m. Dividing N by mm² still gives MPa. A net-section stress below yield can coexist with an intensity near the toughness criterion. A simplified geometry factor is an assumption to challenge if the final front is curved, inclined or near another boundary.'},
        {text:'An instantaneous criterion says little about the starting flaw. Backward growth calculations add substantial dependence on the load history, closure and the empirical coefficient. Use them to identify compatible scenarios and measurements, with the calibrated range marked explicitly.'},
      ]},
    {title:'Connect inspection and mechanics without forcing a unique story',steps:[
        {text:'For an intermediate growth law da/dN = H a^(3/2) with H constant over the interval, invert the integrated relation to find an initial dimension compatible with a later known size and elapsed cycles N.',math:String.raw`a_0=\left(a_f^{-1/2}+\frac{HN}{2}\right)^{-2},\qquad H=C(Y\Delta\sigma\sqrt{\pi})^3`},
        {text:'A smaller starting flaw or lower growth coefficient can both lengthen the predicted growth interval. A missed indication can leave several of these histories possible. Compare actual inspection capability for each plausible size and orientation before attributing a missed inspection to an individual.'},
        {text:'Close the review with evidence priorities. State which observations can be made on existing records, which require comparison specimens and which recommendations need separate approval. A calculated remaining interval in a teaching case never authorizes continued operation.'},
      ]},
    {title:'Which crack measurement tests the fitted history?',steps:[
      {text:'A synthetic coupon has a measured depth of 1.00 mm initially and 4.00 mm after 12,000 cycles. Treat these two readings as exact for fitting. Assume an open crack, constant stress range and geometry factor, and a cubic propagation law valid over the interval.'},
      {text:'Use a in millimeters and set z equal to its reciprocal square root. Under this law z falls linearly with cycle count. The two readings fix that line without needing the separate growth coefficient.',
        math:'z(0)=1.00,\\quad z(12000)=0.50,\\quad z(6000)=0.75\\ \\mathrm{mm}^{-1/2}'},
      {text:'The midpoint prediction is 1/0.75² ≈ 1.778 mm. A separate observation at 6000 cycles gives 2.00 ± 0.04 mm with a bounded error. Even the smallest compatible reading exceeds the prediction.'},
      {text:'One constant coefficient cannot reconcile all three records under the assumptions. Check load history, crack-front definition and measurement alignment before choosing a new law. Refitting with the middle observation would consume its independence as a test.'}
    ]},
  ],
  worked:[
    {title:'Evaluate a proposed force spike',prompt:'A nominal section of 80 mm² has a yield strength of 500 MPa. The largest recorded force is 12 kN. A witness proposes an unrecorded 20 kN transient as proof that an intact section yielded uniformly.',
      steps:[
        {text:'The recorded peak corresponds to 150 MPa and the proposed spike to 250 MPa.'},
        {text:'Uniform nominal yielding of the intact section requires 500(80) = 40000 N. The proposed spike alone does not reach that threshold.'},
        {text:'A reduced 35 mm² ligament under 20 kN would instead reach about 571 MPa. A local stress concentration can also invalidate the uniform screen.'},
      ],check:'The calculation challenges a specific claim about uniform yield. It cannot exclude a smaller crack, a local notch effect or a different transient.'},
    {title:'Test a negative inspection against two possible sizes',prompt:'Two candidate histories predict 1 mm and 3 mm flaws at the inspection time. The procedure has detection probabilities 0.30 and 0.90 for those sizes. Assume these histories have equal prior weight for this comparison and that exactly one holds. A negative result was recorded.',
      steps:[
        {text:'The negative result has likelihood 0.70 under the smaller flaw and 0.10 under the larger one. It is seven times as likely under the smaller-flaw history.'},
        {text:'Normalizing equal prior weights gives 0.70/(0.70 + 0.10) = 0.875 for the smaller history and 0.125 for the larger.'},
        {text:'Predict the result if a different duty history had made the larger flaw four times as plausible before inspection.',program:{source:String.raw`small = 0.2 * (1 - 0.30)
large = 0.8 * (1 - 0.90)
print(round(small / (small + large), 3))`,output:'0.636',explain:'The miss is likelier for the smaller defect, but the initial evidence now gives the larger defect four times the weight.'}},
      ],check:'The numerical preference depends on the two-history assumption and the assigned prior weights. An omitted no-defect history or different access conditions would change it.'},
    {
      title:"Does the unload record fit the final crack map?",
      prompt:"A simulated link’s last elastic unload removed 3.00 kN. Crosshead recovery was 0.225 ± 0.003 mm. Frame compliance lay between 0.012 and 0.014 mm/kN. For this link an independent calibration gives specimen compliance 0.045 + 0.0009a² in mm/kN for edge depth a from 0 to 6 mm. The crack remained open and stationary during unloading. A later fracture map places the last progressive front at 5.0 to 5.2 mm. Treat the bounds as independent. Could both records describe the same front?",
      steps:[
        {text:"Divide the recovery interval by the force change to get total compliance. The frame and link share load, so their displacement contributions add.",math:"C_{\\rm total}\\in[0.074,0.076]\\ \\mathrm{mm/kN}"},
        {text:"Subtract the largest frame compliance at the low end and the smallest at the high end. Invert the increasing calibration on its positive branch.",math:"C_{\\rm link}\\in[0.060,0.064],\\qquad a=\\sqrt{\\frac{C_{\\rm link}-0.045}{0.0009}}\\ \\mathrm{mm}"},
        {text:"The unload implies roughly 4.082 to 4.595 mm. Even the shallowest mapped front lies beyond it. If both records are valid for the same depth definition, the crack advanced after the unload.",math:"\\Delta a_{\\min}=5.0-\\sqrt{\\frac{0.064-0.045}{0.0009}}\\approx0.405\\ \\mathrm{mm}"},
        {text:"The difference constrains growth between the records. It cannot distinguish one large excursion from many small cycles. A slipping grip would undermine the elastic compliance inference."},
      ],
      check:"Try the mapped lower limit directly. Even with the stiffest frame, a 5.0 mm front would give 0.2385 mm recovery. The recorded upper bound is only 0.228 mm.",
    },
  ],
  practice:[
    {kind:'number',label:'Remaining-section demand',unit:'MPa',value:250,abs:0.1,slips:[
        {value:166.667,feedback:'This uses the original 18 mm width and misses the lost section.'},
      ],prompt:'A 4 mm thick section has an initial load-bearing width of 18 mm. A mapped through-thickness crack leaves 12 mm intact at a 12 kN peak. Find nominal ligament stress.',hint:'The force acts over the remaining projected area under the simplified assumption.',
      solution:[
        {text:'The intact area is 4(12) = 48 mm².'},
        {text:'Divide 12000 N by 48 mm² to get 250 MPa.'},
      ],check:'The new stress is 18/12 times the original gross-section value.'},
    {kind:'choice',correct:1,options:[
        {text:'Fitting an initial condition invalidates the calculation.',feedback:'The fit can identify compatible scenarios when its assumptions are explicit.'},
        {text:'The test time was already used to fit the model.',feedback:'An independent size observation or a separate exposure record is needed to test that prediction.'},
        {text:'The analytical solution needs numerical integration.',feedback:'Changing the calculation method cannot supply independent evidence.'},
      ],prompt:'An analyst uses a calculated initial flaw size obtained by forcing a growth model to reproduce the actual event time. The report then cites that same event time as independent validation. What is the concern?',hint:'Identify which observation was already used in the fit.',
      solution:[
        {text:'The fitted initial size is constrained to recover the event time by construction.'},
        {text:'A prior sizing record, tracked growth on a matched specimen or a separate duty case offers a new comparison.'},
      ],check:'Agreement with a datum used in the fit checks arithmetic and consistency, while leaving predictive validity open.'},
    {kind:'number',label:'Critical peak force',unit:'kN',value:20,abs:0.02,slips:[
        {value:25,feedback:'Squaring the intensity ratio is useful when changing crack dimension at fixed force. Here force is the variable.'},
      ],prompt:'An ideal calibrated crack solution gives K = 24 MPa·√m at a 16 kN tensile force. At the same crack size and geometry, what peak force reaches an illustrative criterion of 30 MPa·√m?',hint:'At fixed geometry the opening intensity scales linearly with force.',
      solution:[
        {text:'The required ratio is 30/24 = 1.25.'},
        {text:'Multiply 16 kN by 1.25 to get 20 kN.'},
      ],check:'A doubling of crack size instead of a force change would require a different relationship.'},
    {kind:'number',label:'Growth time multiplier',unit:'',value:0.512,abs:0.001,slips:[
        {value:1.953125,feedback:'This is the increase in local growth rate. The number of cycles for the interval falls.'},
      ],prompt:'A revised fit increases the stress range by 25% with constant stress ratio and all crack size limits fixed. In a supported Paris regime with m = 3, what is the new propagation time in cycles divided by the original?',hint:'The range multiplier affects the rate at every crack size. Time for a fixed increment varies inversely with that rate.',
      solution:[
        {text:'The growth coefficient multiplying a^(3/2) increases by 1.25³.'},
        {text:'The integrated cycle count is multiplied by 1/1.25³ = 0.512.'},
      ],check:'Both endpoints must remain within the supported regime and below other intervening limits.'},
  ],
  assignment:{title:'Lead a cracked-link review',brief:'A synthetic record describes a reversing mechanism whose preloaded link cycles from 4 to 16 kN tension. Its original load-bearing area across a bore is 100 mm² and thickness is 5 mm. A fracture examination reports a progressive region from a tool mark at the bore, striations and final dimples. The crack front spans the full 5 mm thickness. Its in-plane depth from the bore into the load-bearing width is estimated at 4.8 to 5.2 mm. For a simplified comparison use constant Y = 1.25 referenced to the original 100 mm² stress, illustrative Kc = 25 MPa·√m and yield strength 650 MPa. Growth data with m = 3 and C = 10⁻¹¹ in metre-based units apply at R = 0.25 from ΔK = 10 to 18 MPa·√m. A negative inspection occurred 100000 cycles before failure. For this configuration detection probability was 0.55 at 1.5 mm and 0.85 at 2 mm. No record resolves the exact cycle at which the flaw crossed 4.5 mm.',
    deliverables:['Check nominal and ligament stresses and bound peak intensity at the final front. Compare an intact overload account with progressive growth followed by final separation.','Compute modeled cycles from 1.5 and 2 mm to a 4.5 mm intermediate endpoint. Reconcile the inspection timing without extending the fit beyond its range.','Write a qualified conclusion and a corrective-action plan with an independent test of the tool-mark hypothesis and a separate check of inspection performance.'],
    review:[
        {text:'Nominal peak stress is 160 MPa. The remaining area is 74 to 76 mm², giving about 211 to 216 MPa average. Neither reaches 650 MPa. Peak intensity at the reported front spans about 24.56 to 25.56 MPa·√m, bracketing the illustrative criterion. The constant-factor critical size is about 4.974 mm.'},
        {text:'Stress range is 120 MPa. From 1.5 to 4.5 mm the intensity range runs from about 10.30 to 17.83 MPa·√m. The two conditional growth counts are about 116136 and 79322 cycles. At ΔK = 18 MPa·√m the calibrated depth ends at (18/150)²/π m, about 4.584 mm. Even the lower reported final front extends beyond that point. The supplied fit cannot describe the entire last segment.'},
        {text:'If the flaw was in the fitted regime and below 4.5 mm at inspection, at most 100,000 cycles remained to reach 4.5 mm. Setting N = 100,000 in the inverse relation with terminal depth 0.0045 m gives a lower bound near 1.693 mm for the initial depth under the exact model. A 1.5 mm flaw needs too many cycles even before the unknown final segment. A 2 mm flaw leaves about 20678 cycles for subsequent events and had a 15% chance of a miss. Compatibility depends on the unmodeled final segment and uncertain inputs. The negative call cannot prove either starting state.'},
        {text:'Surface and load evidence support progressive damage with final separation. They do not establish that the tool mark alone caused initiation or exclude a transient. Randomize the original and revised bore finishes within material lots. Record surface geometry and compare initiation sites and cycles to the same crack threshold at matched cyclic loading. A change in final separation time alone would confound initiation with subsequent growth. Reassess detection on representative bore flaws with controlled orientation and blind evaluations. Record unresolved geometry, constraint, material and load uncertainties for qualified review.'},
      ]},
  readings:[
    {title:'NTSB Materials Laboratory factual report 25-001',url:'https://data.ntsb.gov/Docket/Document/docBLOB?FileExtension=pdf&FileName=Materials+Laboratory+Factual+Report+25-001+%28ERA24LA333%29-Rel.pdf&ID=18333347',lookFor:'Compare observations of progressive and final fracture on the same components.'},
    {title:'MIT 2.002, defect-tolerant fatigue and maintenance',url:'https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/resources/lec20_notes/',lookFor:'Relate a starting defect, a weakly constrained duty history and maintenance evidence.'},
    {title:'NASA, detectable flaw size and nondestructive evaluation',url:'https://ntrs.nasa.gov/citations/20230008599',lookFor:'Examine why a detectable flaw size is tied to a specific procedure and confidence convention.'},
    {title:'US Department of Energy, root cause analysis guidance',url:'https://www.energy.gov/sites/default/files/2026-04/DOE-NE-STD-1004-92.pdf',lookFor:'Separate a plausible mechanism from evidence supporting a corrective cause.'},
  ],
} satisfies Week
