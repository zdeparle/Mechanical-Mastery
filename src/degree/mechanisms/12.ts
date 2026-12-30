import figures from '../figures/mechanisms/12'
import type {Week} from '../types'

export default {
  figures,
  id:'12', title:'Bearing arrangements and equivalent loads',
  question:'A shaft must carry radial load, locate a gear axially and grow as it warms. Where can the thermal movement go?',
  goals:['Select a locating and floating arrangement with a complete axial load path.','Calculate radial and axial loads on each bearing from shaft equilibrium.','Use supplied catalog-style factors to distinguish dynamic and static equivalent loads.'],
  needs:['Three-dimensional shaft reactions','Thermal strain','Piecewise inequalities and absolute values'],
  workshop:'12-04',
  sections:[
    {title:'Constrain the motions that matter',steps:[
        {text:'An ideal shaft on two separated radial supports is guided against lateral translation and tilt but can still translate along its own axis and spin. A locating arrangement restrains the axial translation in the required directions while permitting spin. The non-locating position supports radial load and accommodates changes in the distance between the two seats.'},
        {text:'A suitable cylindrical roller bearing can permit relative axial displacement within the bearing. Another arrangement allows one ring to slide axially relative to its mounting surface. Specify which interface moves, how far and in which direction. Check fit requirements for a ring rotating relative to its load.'},
        {text:'In a locating position, a single bearing may carry thrust both ways within its ratings, or an opposed pair can provide that function. Angular-contact and tapered designs can induce axial forces under radial load. Their internal sharing requires a bearing-specific procedure including clearance or preload.'},
        {text:'For an ideal fixed–floating shaft with negligible axial friction in the floating position, all prescribed external axial load goes to the locating support. Modeling both bearings as fixed axially instead creates a compatibility problem. Its reactions depend on thermal growth, stiffness and initial settings.'},
      ]},
    {title:'Budget differential thermal growth',steps:[
        {text:'Choose the locating station as the axial reference. Let L be the initial distance between stations. Uniform shaft and housing temperature changes can differ. Under free thermal expansion the relative axial movement at the floating end is',math:String.raw`\Delta=\alpha_s L\Delta T_s-\alpha_h L\Delta T_h`},
        {text:'Positive Δ means the shaft seat moves farther from the locator than the corresponding housing seat. Include the initial position tolerance when comparing with available travel. When every combination of the stated bounds is possible, subtract the largest housing growth from the smallest shaft growth for the lower movement limit. Reverse those combinations for the upper limit. If the two temperatures are linked, check which pairs can actually occur.'},
        {text:'Exceeding the available travel can turn the floating bearing into a second axial restraint. The formula above then describes the free mismatch that would have to be accommodated elastically. It cannot give the extra force without further stiffness information.'},
      ]},
    {title:'Can a floating seat run out of travel during warm-up?',steps:[
      {text:'Let u run from 0 to 1 through warm-up. Over a 400 mm span take the shaft temperature rise as 40u K and the housing rise as 25u² K, each uniform in space. Their expansion coefficients are 12.5 and 25 μm/(m·K), respectively.'},
      {text:'Measure position positive away from the locator. The initial offset b can be anywhere from +0.005 to +0.015 mm. Free axial travel permits positions from −0.050 to +0.050 mm. Combine the two linked histories in millimeters.',
        math:'x(u)=b+0.20u-0.25u^2'},
      {text:'The cold position fits and the final position lies between −0.045 and −0.035 mm. Yet the shaft initially warms faster than the housing. At u = 0.40 their growth rates match, giving the maximum free position.',
        math:'x\'(u)=0.20-0.50u,\\qquad x(0.40)=b+0.040'},
      {text:'The largest initial offset would demand +0.055 mm. The upper stop interferes by 5 μm in the free-growth calculation. A contact force would require an axial stiffness model and the actual offset.'}
    ]},
    {title:'Translate loads into the right bearing checks',steps:[
        {text:'At each bearing combine the two radial reaction components into Fᵣ. Determine axial load magnitude Fₐ from the locating arrangement. Keep signed reactions for the housing free body, but follow the specified catalog convention when entering a magnitude-based equivalent load.',math:String.raw`F_r=\sqrt{R_y^2+R_z^2},\qquad P=XF_r+YF_a`},
        {text:'The dynamic equivalent load P is a hypothetical constant load giving the same basic rating life in a catalog model. Factors X and Y may change above a threshold ratio e and may themselves depend on the bearing and load. A simple vector resultant generally cannot replace this model. If Fᵣ = 0, use separate guidance for axial loading.'},
        {text:'A static equivalent load P₀ uses a different procedure to check permanent-deformation risk at a heavily loaded contact. The basic static rating C₀ gives a static factor according to the supplied relation. This check can matter for stationary, slow or shock-loaded positions.',math:String.raw`s_0=\frac{C_0}{P_0}`},
        {text:'All factors in the examples below are supplied for the exercise. Actual selection must use the current data for the specific bearing type, arrangement, speed, lubrication, minimum load and fit conditions.'},
      ]},
  ],
  worked:[
    {title:'Choose a direction for axial travel',prompt:'A steel shaft and its housing have a 500 mm seat spacing. Shaft expansion coefficient is 12 μm/(m·K), housing coefficient 23 μm/(m·K). Shaft temperature rises 40 K and housing temperature rises 15 K. Find relative movement at the floating end.',
      steps:[
        {text:'Free shaft growth is 12 × 10⁻⁶(500)(40) = 0.240 mm. Housing growth is 23 × 10⁻⁶(500)(15) = 0.1725 mm.'},
        {text:'The relative movement is +0.0675 mm. The shaft seat moves farther from the locating end than the housing seat.'},
        {text:'If the housing instead warmed by 30 K, the differential movement would be −0.105 mm. The design may need available travel both ways.'},
      ],check:'Using the larger thermal expansion coefficient alone would not identify the direction because the component temperatures differ.'},
    {title:'Read two independent load rules',prompt:'A locating bearing carries Fᵣ = 2.4 kN and Fₐ = 1.2 kN. For this exercise use P = Fᵣ when Fₐ/Fᵣ ≤ 0.30, otherwise P = 0.55Fᵣ + 1.50Fₐ. Use P₀ = max(Fᵣ, 0.60Fᵣ + 0.50Fₐ) and C₀ = 7.2 kN.',
      steps:[
        {text:'The ratio is 0.50, so the upper branch gives P = 0.55(2.4) + 1.50(1.2) = 3.12 kN.'},
        {text:'The second static candidate is 0.60(2.4) + 0.50(1.2) = 2.04 kN. The larger static candidate is Fᵣ = 2.4 kN.'},
        {text:'The static factor is 7.2/2.4 = 3.0. It predicts no number of operating hours. The dynamic rating and duty would be needed for that calculation.'},
      ],check:'The two equivalent loads differ because they answer different questions about the same physical reaction.'},
    {
      title:"A thrust reversal that changes the radial bearing load",
      prompt:"A shaft on the x axis has a locating bearing A at 0 and a floating bearing B at 0.30 m. A gear applies (Fₓ, −3.00) kN in the x,y plane at (0.12, 0.050) m. Compare Fₓ = +1.20 and −1.20 kN. Assume ideal force supports, no other loads and all thrust carried at A. At A use P = Fᵣ for Fₐ/Fᵣ ≤ 0.30 and P = 0.55Fᵣ + 1.50Fₐ otherwise. Does P stay within a stated 2.80 kN limit in both directions?",
      steps:[
        {text:"Take moments about A with counterclockwise positive. The axial force acts above the shaft line, so shifting it to the shaft center requires a couple. Keeping it at the stated point captures that effect directly.",math:"0.30B_y-0.12(3.00)-0.050F_x=0,\\qquad A_y=3.00-B_y"},
        {text:"For positive thrust B carries 1.40 kN upward and A carries 1.60 kN upward. For negative thrust these become 1.00 and 2.00 kN. The axial reaction at A changes sign and retains magnitude 1.20 kN."},
        {text:"Both axial-to-radial ratios at A exceed 0.30. Use load magnitudes after the signed equilibrium calculation.",math:"P_+=0.55(1.60)+1.50(1.20)=2.68\\ \\mathrm{kN},\\qquad P_-=0.55(2.00)+1.50(1.20)=2.90\\ \\mathrm{kN}"},
        {text:"Only the positive-thrust case passes. Dropping the offset would give 1.80 kN radial load at A in both directions and a misleading P = 2.79 kN."},
      ],
      check:"The thrust reversal changes the applied moment by 0.050(2.40) = 0.120 kN·m. The two radial reactions change by opposite increments of 0.40 kN. Across 0.30 m they supply exactly the balancing moment change.",
    },
  ],
  practice:[
    {kind:'number',label:'Radial load',unit:'kN',value:2.5,abs:0.003,slips:[
        {value:2.69258,feedback:'This includes the axial component. Retain it separately for any combined-load rule.'},
      ],prompt:'A locating bearing has signed reaction components (+1.0, −1.5, +2.0) kN in axes x, y, z. The shaft lies along x. Find the radial load magnitude.',hint:'Select only the components perpendicular to the shaft axis before forming a magnitude.',
      solution:[
        {text:'The radial components have magnitudes 1.5 and 2.0 kN.'},
        {text:'Their resultant is √(1.5² + 2²) = 2.50 kN.'},
      ],check:'The axial load magnitude remains 1.0 kN for the next selection step.'},
    {kind:'choice',correct:1,options:[
        {text:'Rely on the radial load to free a locating bearing.',feedback:'Radial load capability alone gives no specified axial travel.'},
        {text:'Select a bearing with enough internal axial travel.',feedback:'The rings can remain seated while the internal geometry permits relative axial motion.'},
        {text:'Clamp a locating ball bearing against rigid shoulders.',feedback:'That arrangement can create another axial restraint and thermal preload.'},
      ],prompt:'The warm shaft must move relative to its housing. Both bearing rings at the floating station are tightly seated. Which option can still accommodate axial movement?',hint:'Trace exactly where one ring can move relative to the other structure.',
      solution:[
        {text:'If no ring may slide on its seat, the movement must take place within the bearing or elsewhere in the assembly.'},
        {text:'Verify the available internal axial displacement and its dependence on the actual mounting.'},
      ],check:'A nominally floating bearing can cease to float if its available movement is exhausted.'},
    {kind:'number',label:'Dynamic equivalent load',unit:'kN',value:2.6,abs:0.002,slips:[
        {value:2.23607,feedback:'That is the vector magnitude. Use the stated bearing-life equivalence rule.'},
      ],prompt:'Use P = Fᵣ for Fₐ/Fᵣ ≤ 0.30 and P = 0.55Fᵣ + 1.50Fₐ otherwise. For Fᵣ = 2.0 kN and Fₐ = 1.0 kN compute P.',hint:'Test the ratio first, then choose the supplied dynamic factors.',
      solution:[
        {text:'The ratio 1/2 = 0.50 exceeds the threshold.'},
        {text:'The weighted sum is 0.55(2.0) + 1.50(1.0) = 2.60 kN.'},
      ],check:'At the threshold the two branches in this particular exercise agree.'},
    {kind:'number',label:'Relative travel',unit:'mm',value:-0.072,abs:0.0002,slips:[
        {value:0.072,feedback:'The housing gains more length. The shaft seat moves toward the locator in housing coordinates.'},
      ],prompt:'The shaft seats grow 0.180 mm farther apart as the housing seats grow 0.252 mm farther apart. Find signed shaft movement relative to the housing at the floating end, positive away from the locator.',hint:'Both growth values use the same locating end as origin. Subtract housing growth.',
      solution:[
        {text:'Measure both changes from the locator. In that frame the shaft seat advances 0.180 mm and the housing seat advances 0.252 mm.'},
        {text:'Relative movement is 0.180 − 0.252 = −0.072 mm.'},
      ],check:'A stop on the side toward the locator would restrict this movement.'},
  ],
  assignment:{title:'Check a locating bearing and its floating partner',brief:'A shaft has a locating bearing A at x = 0 and a radial floating bearing B at 360 mm. A gear at 120 mm applies transverse components (−1800, +900) N in y and z and axial force +900 N along x through the centerline. A pulley at 450 mm applies (+400, −600) N transversely. Ignore weight and external couples. At A, take P = Fᵣ for Fₐ/Fᵣ ≤ 0.30 and P = 0.55Fᵣ + 1.50Fₐ above that threshold. Use P₀ = max(Fᵣ, 0.60Fᵣ + 0.50Fₐ), C₀ = 4.70 kN and s₀ = C₀/P₀. Use these illustrative factors only for the stated exercise.',
    deliverables:['Compute the signed reactions and radial magnitudes. Find P and the static factor at A. Assume B carries radial load only.','A shaft with α = 12 μm/(m·K) warms 50 K. The housing has α = 23 μm/(m·K) and warms between 20 and 40 K. Bound relative movement.','An initial offset can range from −0.020 to +0.020 mm. The floating station allows ±0.120 mm from nominal. Determine whether travel is guaranteed in every combination.'],
    review:[
        {text:'Station A has transverse reaction (+1300, −750) N and axial reaction −900 N. B has transverse reaction (+100, +450) N. Radial magnitudes are 1500.83 and 460.98 N. For example, moments about A in the y-load plane give 360RBy = 1800 × 120 − 400 × 450 in N·mm. The pulley subtracts 500 N from the 600 N reaction that the gear alone would produce at B. The net y reaction at B remains positive.'},
        {text:'At A the ratio is about 0.600. The dynamic equivalent is 2175.46 N. The static rule gives 1500.83 N and s₀ ≈ 3.13.'},
        {text:'Shaft growth is 0.2160 mm. Housing growth ranges from 0.1656 to 0.3312 mm. Relative movement ranges from −0.1152 to +0.0504 mm.'},
        {text:'Including initial offset gives −0.1352 to +0.0704 mm. Travel is insufficient on the negative side by up to 0.0152 mm. At a hard stop the assumed axial force distribution would have to be reconsidered.'},
      ]},
  readings:[
    {title:'Schaeffler, arrangement of rolling bearings',url:'https://medias-at.schaeffler.com/en/knowledge-center/rolling-bearings/design-of-bearing-arrangements',lookFor:'Identify where axial movement occurs in locating and non-locating bearing arrangements.'},
    {title:'MIT 2.72, rolling and sliding bearings',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec07/',lookFor:'Trace the effects of bearing choices on radial support, axial location and preload.'},
    {title:'SKF, bearing life and load ratings, pages 5–6',url:'https://cdn.skfmediahub.skf.com/api/public/0941f795342272f4/pdf_preview_medium/Engineering_info_pdf_preview_medium.pdf#page=5',lookFor:'Distinguish actual loads, catalog equivalent loads and rating quantities.'},
  ],
} satisfies Week
