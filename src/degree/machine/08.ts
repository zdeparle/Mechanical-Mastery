import figures from '../figures/machine/08'
import type {Week} from '../types'

export default {
  figures,
  id:'08', title:'Fits, datums and compliant alignment',
  question:'Why might a carriage bind after a second guide is added, even though every measured shaft and bore is within size limits?',
  goals:['Determine signed fit limits at assembly and in operation.','Use independent constraints to locate a rigid component.','Estimate parasitic load from misalignment and size a compliant relief.'],
  needs:['Limits of a difference','Thermal expansion','Linear stiffness and equilibrium'],
  workshop:'12-01',
  sections:[
    {title:'A size fit describes one local interface',steps:[
        {text:'Use signed diametral clearance c equal to bore diameter H minus shaft diameter S. Positive values allow clearance, negative values describe interference. If all combinations within the size limits are possible, evaluate the two extreme pairs.',math:String.raw`c_{\min}=H_{\min}-S_{\max},\qquad c_{\max}=H_{\max}-S_{\min}`},
        {text:'A positive minimum guarantees size clearance for perfect cylindrical features. A negative maximum guarantees size interference. A range spanning both signs permits either outcome. For a centered pair of perfect circles the radial gap is half the diametral difference.'},
        {text:'For small free thermal expansion use each component’s own initial diameter, temperature rise and expansion coefficient. A shaft can run hotter than its housing. Once interference develops, contact pressure and deformation require an elastic model.',math:String.raw`c_T=H(1+\alpha_h\Delta T_h)-S(1+\alpha_s\Delta T_s)`},
      ]},
    {title:'Locate the functional point',steps:[
        {text:'A rigid body in space has six independent motions. In a frictionless fixture each active point contact can prevent motion along its normal. Six contacts alone do not prove location. Their directions and positions must constrain six independent combinations of translation and rotation.'},
        {text:'For example, three noncollinear pads under a plate define a primary plane. Two contacts separated along one straight side define lateral position and yaw. A last contact at an end locates the remaining translation. A preload holds the plate against these one-sided contacts.'},
        {text:'Define datum references at the surfaces that establish the coordinate system for the function and the measurement. A snug round pin can fix two in-plane translations. A second pin in a slot parallel to the pin spacing can restrain yaw while permitting differential expansion along the spacing.'},
        {text:'A sliding stage should retain its intended travel. Count the motions that should be free before adding guides. A second fully constraining rail often requires adjustment, controlled compliance or demonstrably compatible alignment.'},
      ]},
    {title:'How far can a probe move beyond its locators?',steps:[
      {text:'A rigid plate rests on a primary plane. Its two lateral locators at x = 0 and 160 mm establish a reference edge. The second allows motion along the edge. In the seated state, signed transverse errors at the locators are a and b. A probe lies beyond them at x = 240 mm.'},
      {text:'Take positive displacement toward the probe’s +y direction. For small yaw the slope is (b − a)/160 in consistent lengths. Evaluate at the probe before taking magnitudes.',
        math:'y_p=a+\\frac{240}{160}(b-a)=-0.5a+1.5b'},
      {text:'Suppose the locator errors are bounded by ±10 and ±15 μm respectively, with all combinations possible. Choosing a = −10 and b = +15 μm realizes +27.5 μm. Reversing both signs gives the opposite extreme.'},
      {text:'If both locators instead share one +8 μm displacement, yaw vanishes and the probe still shifts +8 μm. Measuring angular change alone could miss the functional error. A probe inside the span would have two nonnegative interpolation weights.'}
    ]},
    {title:'Price the unwanted constraint in newtons',steps:[
        {text:'Two interfaces can demand incompatible positions along a redundant direction. Once free play is consumed, let the residual mismatch be e. Equal and opposite reactions deform the two load paths until their displacement magnitudes add to e.',math:String.raw`F=\frac{e}{1/k_1+1/k_2}`},
        {text:'A relief spring in series adds compliance in this direction. Check the resulting deflection under the useful working force as well as the reduction in parasitic force. A useful flexure can be compliant along the mismatch and stiff along a different load axis.'},
        {text:'A relieved design can still have a repeatability problem if reversal lets contact switch sides. Verify bidirectional location at the functional point, under the intended preload and temperature, rather than relying on a dimension measured at the unloaded guide.'},
      ]},
  ],
  worked:[
    {title:'Cold clearance and hot interference',prompt:'A 40.020 mm bore and 40.000 mm shaft both have expansion coefficient 12 μm/(m·K). In operation the housing warms by 10 K and shaft by 60 K. Find the signed free expansion clearance for initially round parts.',
      steps:[
        {text:'Initial diametral clearance is 0.020 mm. The bore grows by 40.020(12 × 10⁻⁶)(10) ≈ 0.00480 mm.'},
        {text:'The shaft grows by 40.000(12 × 10⁻⁶)(60) = 0.0288 mm.'},
        {text:'The shaft gains nearly 0.0240 mm more diameter than the bore. The first 0.020 mm consumes the original clearance. The free diameters then overlap by about 0.0040 mm. The signed hot clearance is about −4.0 μm.'},
      ],check:'If both warmed equally, the original positive clearance would scale slightly upward. The temperature difference drives the change of sign here.'},
    {title:'Add directional compliance',prompt:'Two rails have effective transverse stiffnesses 30 and 60 kN/mm. An assembly leaves 0.030 mm mismatch after free play. A proposed relief adds 10 kN/mm in series on one side. Estimate the change in parasitic reaction.',
      steps:[
        {text:'Initial compliance is 1/30 + 1/60 = 0.050 mm/kN. The reaction is 0.030/0.050 = 0.60 kN.'},
        {text:'With relief, compliance grows to 0.150 mm/kN. Reaction falls to 0.20 kN.'},
        {text:'The added element now absorbs 0.20/10 = 0.020 mm. The two original interfaces deform by a combined 0.010 mm.'},
      ],check:'The total deformation still accommodates 0.030 mm. A load acting through that same compliant path would also produce more displacement.'},
    {
      title:"How much motion disappears on reversal?",
      prompt:"A guide tongue can move across a total 0.040 mm gap before switching contact faces. Each face has a transverse stiffness of 2000 N/mm after engagement. Under a quasistatic reversal from +40 to −40 N, the probe may move at most 0.065 mm. Neglect friction and all other compliance. Can a new zero setting meet the requirement?",
      steps:[
        {text:"Choose the gap midpoint as zero. At each force extreme the tongue moves through half the free gap, then deflects one face.",math:"x_+=0.020+40/2000=0.040\\ \\mathrm{mm},\\qquad x_-=-0.040\\ \\mathrm{mm}"},
        {text:"Changing zero shifts both readings equally. Their separation remains 0.080 mm, beyond the requirement.",math:"\\Delta x=g+\\frac{2F}{k}"},
        {text:"If the gap stays fixed, only 0.025 mm remains for the two elastic displacements combined. Solve for the minimum engaged stiffness on each side.",math:"k_{\\min}=\\frac{2(40)}{0.065-0.040}=3200\\ \\mathrm{N/mm}"},
      ],
      check:"At infinite stiffness the reversal still costs 0.040 mm. At the original stiffness, meeting 0.065 mm would instead require a gap no larger than 0.025 mm.",
    },
  ],
  practice:[
    {kind:'number',unitWords:'v1',label:'Smallest signed clearance',unit:'μm',value:-6,abs:0.05,slips:[
        {value:6,feedback:'Positive values represent clearance. Here the largest shaft exceeds the smallest bore.'},
      ],prompt:'A bore lies between 24.998 and 25.010 mm and a shaft between 24.990 and 25.004 mm. Assuming perfect circles and all pairings, find the minimum signed diametral clearance in micrometres.',hint:'The tightest pair has the smallest hole and largest mating shaft.',
      solution:[
        {text:'Compute 24.998 − 25.004 = −0.006 mm.'},
        {text:'Multiplication by 1000 gives −6 μm of signed clearance.'},
      ],check:'The opposite pair gives +20 μm. The specified ranges allow either contact condition.'},
    {kind:'choice',correct:1,options:[
        {text:'A snug round hole in both directions.',feedback:'A second fixed spacing can introduce redundant axial restraint under differential growth.'},
        {text:'A slot along the line between pins.',feedback:'It releases spacing change while retaining the transverse reaction that restrains yaw.'},
        {text:'A slot normal to the line between pins.',feedback:'Its free direction permits the leading displacement associated with small yaw.'},
      ],prompt:'A planar cover has one snug round locating pin. A second pin must prevent yaw while allowing the pin spacing to change with temperature. Assume snug lateral fits. Which second feature works?',hint:'Treat motion along the line between pins and motion perpendicular to it separately.',
      solution:[
        {text:'A small rotation about the first pin moves the second position perpendicular to the line connecting them.'},
        {text:'The parallel slot supplies a normal reaction in that transverse direction while leaving the longitudinal direction free.'},
      ],check:'A real slot needs sufficient travel and a plan for transverse clearance and reversal.'},
    {kind:'number',label:'Parasitic reaction',unit:'N',value:240,abs:0.2,slips:[
        {value:1000,feedback:'That calculation assumes equal displacement of both supports under an external force. Here they move toward a compatible position.'},
      ],prompt:'Two transverse supports of stiffness 20 and 30 kN/mm must elastically absorb 0.020 mm residual misalignment. No external transverse force acts. Find the magnitude of either reaction.',hint:'Write the same internal force through the two deformations that sum to the mismatch.',
      solution:[
        {text:'Effective stiffness is 20(30)/(20 + 30) = 12 kN/mm.'},
        {text:'Multiplying by 0.020 mm gives 0.240 kN, or 240 N.'},
      ],check:'The two displacements are 0.012 and 0.008 mm. Their sum matches the mismatch.'},
    {kind:'number',label:'Maximum small-angle yaw',unit:'rad',value:0.0002,abs:0.000002,slips:[
        {value:0.0004,feedback:'That is the full reversal range. The centered starting position uses only half the available travel.'},
      ],prompt:'A rigid cover pivots on a zero-play pin. A second pin 150 mm away is centered in a slot parallel to the line between pins. Total clearance across the slot is 0.060 mm and its ends remain clear. Find the one-sided angular travel to side contact using a small-angle approximation.',hint:'Distinguish the full travel across a slot from the motion on one side of its centerline.',
      solution:[
        {text:'One-sided transverse motion is 0.030 mm.'},
        {text:'The angle is 0.030/150 = 0.00020 rad.'},
      ],check:'An indicator 300 mm from the pivot in the same direction would move about 0.060 mm.'},
  ],
  assignment:{title:'Design a floating guide support',brief:'A pair of rail mounts 400 mm apart uses support and frame materials with expansion coefficients 23 and 12 μm/(m·K). Both rise by 25 K. Measure spacing error along the line between mounts as free support spacing minus free frame spacing. Initial error lies within ±0.020 mm. Magnitudes up to 0.030 mm are taken up freely. The remaining mismatch loads a 25 kN/mm path in series with a selectable relief stiffness. Choose among 2, 4 and 8 kN/mm. Maximum parasitic reaction is 0.36 kN. A separate centered stiffness test applies 0.12 kN through this same engaged series path with a displacement limit of 0.040 mm.',
    deliverables:['Calculate thermal mismatch, extreme signed errors and maximum elastic mismatch.','Check the reaction and the separate loaded displacement for all three stiffness choices.','Repeat the reaction check at a 35 K rise. Recommend which physical direction to relieve or isolate if no available choice works.'],
    review:[
        {text:'Differential growth at 25 K is 400(11 × 10⁻⁶)(25) = 0.110 mm. The total lies from +0.090 to +0.130 mm. Maximum elastic mismatch is 0.100 mm.'},
        {text:'Effective stiffnesses are about 1.852, 3.448 and 6.061 kN/mm. Reactions are about 0.185, 0.345 and 0.606 kN. The separate displacement test gives 0.0648, 0.0348 and 0.0198 mm. Only 4 kN/mm meets both requirements.'},
        {text:'At 35 K maximum elastic mismatch is 0.154 + 0.020 − 0.030 = 0.144 mm. The middle choice reaches about 0.497 kN. The softest choice meets reaction but still fails displacement.'},
        {text:'The revised force screen requires at most 2.50 kN/mm effective stiffness while the displacement test requires at least 3.00 kN/mm. If working force is transverse to the spacing, one fixed mount and one mount free along the spacing can absorb growth while retaining transverse stiffness. For a working force along the spacing, that release would also lose location. A separate load path or a smaller mismatch is needed.'},
      ]},
  readings:[
    {title:'MIT 2.72, interfaces and alignment',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec09/',lookFor:'Identify which contact faces establish location and which transmit working loads.'},
    {title:'MIT, kinematic couplings and exact constraint',url:'https://pergatory.mit.edu/kinematiccouplings/html/about.html',lookFor:'Relate the arrangement of contacts to independent constraints.'},
    {title:'MIT 2.875, variation in mechanical assembly',url:'https://ocw.mit.edu/courses/2-875-mechanical-assembly-and-its-role-in-product-development-fall-2004/290ff5175c9d657c882a3be78ed8453d_cls9_assy_var04b.pdf',lookFor:'Examine how component variation becomes an assembly-level displacement.'},
  ],
} satisfies Week
