import figures from '../figures/machine/11'
import type {Week} from '../types'

export default {
  figures,
  id:'11', title:'Shaft and bearing integration',
  question:'A shaft survives the stress check. Can its displacement, bearing arrangement or bearing life still rule it out?',
  goals:['Turn transmission loads into bearing reactions and section resultants.','Screen a rotating shaft for alternating bending, steady torque and alignment.','Compare individual bearing rating life with the load and thermal accommodation of the assembly.'],
  needs:['Beam reactions and deflection','Circular section bending and torsion','Mean stress and fatigue strength'],
  workshop:'06-03',
  onPaper: {
    after: 'Keep the mesh and bearings aligned',
    title: 'A larger shaft under a heavier gear load',
    ask: 'Does the revised assembly meet all three limits? A uniform, simply supported solid shaft carries a gear at midspan. Its radial load rises by 50% independently of the torque. Diameter increases from 20 to 22 mm. The linear fatigue check adds two terms. Their initial values are 0.60 for alternating bending and 0.20 for steady torque. Deflection is 0.080 mm and each radial ball bearing has a basic rating life of 13,000 h. Require utilization ≤ 1, deflection ≤ 0.100 mm and individual life ≥ 4,000 h. Keep torque, speed, fatigue allowables, elastic modulus, span, stress concentration factors and bearing ratings fixed. Ignore other loads.',
    steps: [
      {
        text: 'Only the bending term receives the load multiplier. Both stress terms scale with inverse diameter cubed.',
        math: 'U=(1.5\\times0.60+0.20)\\left(\\frac{20}{22}\\right)^3\\approx0.826',
      },
      {
        text: 'Center deflection scales with load divided by the second moment. Both shaft checks pass.',
        math: '\\delta=0.080(1.5)\\left(\\frac{20}{22}\\right)^4\\approx0.082\\ \\mathrm{mm}',
      },
      {
        text: 'Each radial reaction increases by the full load factor. The unchanged ball bearings miss the life requirement.',
        math: 'L_{10h,\\rm new}=\\frac{13000}{1.5^3}\\approx3852\\ \\mathrm h',
      },
    ],
    verify:
      'Balance moments about either support. The opposite reaction is half the gear force, regardless of shaft diameter. A stiffer shaft alone cannot restore the bearing life in this model.',
  },
  sections:[
    {title:'Find what the bearings must transmit',steps:[
        {text:'Start at the gear or pulley. Tangential force at a pitch radius r follows from torque divided by r. Add radial, axial and preload components where relevant. A belt may transmit a modest torque through the difference in two tensions while their sum creates a much larger radial load.'},
        {text:'Isolate the shaft in each transverse plane and solve the two support reactions. Combine orthogonal components at the same support and bending components at the same section. Determine axial force from the actual locating arrangement. A nominal floating bearing can only float if the fit and geometry allow travel.'},
        {text:'With basic dynamic rating C and positive equivalent dynamic load P, the conventional basic rating life L₁₀ is a population statistic for an individual bearing. Under its reference assumptions, 90% reach or exceed this rating life. For constant speed n in revolutions per minute, convert the millions of revolutions to hours.',math:String.raw`L_{10}=(C/P)^p,\qquad L_{10h}=\frac{10^6L_{10}}{60n},\qquad p=3\ {\rm (ball)},\quad p=10/3\ {\rm (roller)}`},
        {text:'Use the bearing maker’s rules to obtain P when thrust and radial loads coexist. Also check static capacity, lubrication, speed, contamination and minimum load. A basic fatigue rating cannot establish service life under every damage mechanism.'},
      ]},
    {title:'Follow a point on the rotating shaft',steps:[
        {text:'With a fixed transverse load in the housing frame, a material point on a rotating round shaft passes from tension to compression each revolution. Steady transmitted torque produces a steady shear in the rotating material. Reversing torque or a rotating load direction changes this interpretation.'},
        {text:'For a solid round section of diameter d, use section resultants M and T in consistent units. The following illustrative fatigue screen treats alternating bending and steady torsion through separate equivalent amplitudes. Use the stated effective concentration factors Kₐ and Kₘ.',math:String.raw`\sigma_a=K_a\frac{32M}{\pi d^3},\qquad \sigma_{m,e}=\sqrt3 K_m\frac{16|T|}{\pi d^3},\qquad U=\frac{\sigma_a}{S_e}+\frac{\sigma_{m,e}}{S_u}`},
        {text:'The two strength intercepts and factors must match the application and convention. This simplified mean-stress model is useful for comparing candidates. Local yielding, variable amplitude, keyways and multiaxial load histories may need separate checks.'},
      ]},
    {title:'Keep the mesh and bearings aligned',steps:[
        {text:'A stress-limited diameter often differs from the diameter needed for displacement or slope. For a uniform simply supported shaft with a central point load W, beam theory gives the following midspan deflection magnitude.',math:String.raw`I=\frac{\pi d^4}{64},\qquad y_{\max}=\frac{WL^3}{48EI}`},
        {text:'Check slopes at bearing locations and gear faces as well as displacement. The simple expression omits bearing and housing compliance. A stepped shaft may need integration over its different flexural rigidities.'},
        {text:'Thermal expansion must have a permitted direction of motion. One support can locate a shaft axially while a suitable second arrangement permits axial travel. If both constrain growth, stiffness and temperature can create thrust even when the gear has no axial force.'},
      ]},
    {title:'Which half of a shaft benefits most from extra diameter?',steps:[
      {text:'A 400 mm simply supported shaft carries a central 1000 N radial load. Half the total length must be 24 mm in diameter and the rest 30 mm. Compare symmetric layouts with the thinner material either in the central 200 mm or split between the two ends. Take E = 200 GPa. Ignore shear deformation and local shoulder effects.'},
      {text:'Measure x from the nearer bearing on either half. The bending moment is Px/2. Differentiate bending energy with respect to the central force P to get displacement in its direction.',
        math:'y=2\\int_0^{200}\\frac{Px}{2EI(x)}\\frac{x}{2}\\,dx'},
      {text:'Each endmost 100 mm accounts for just one eighth of its half’s integral of x². Reducing diameter multiplies that interval’s flexibility by (30/24)⁴. The uniform 30 mm benchmark gives 0.16767 mm.'},
      {text:'With the thin part at the center multiply the benchmark by 1/8 + (7/8)(30/24)⁴ to get 0.379 mm. With thin ends, reverse the weights to get 0.198 mm. The two layouts use equal material. Only one passes a 0.25 mm displacement limit, and both still need shoulder stress checks.'}
    ]},
  ],
  worked:[
    {title:'Recognize a tension sum',prompt:'A pulley at midspan between bearings 300 mm apart carries two approximately parallel belt pulls toward the same side, 900 and 300 N. Its radius is 60 mm. Determine radial reactions, maximum bending moment and transmitted torque.',
      steps:[
        {text:'The net transverse load is 1200 N. Symmetry gives a 600 N reaction at each end.'},
        {text:'Maximum bending moment is 600(0.150) = 90 N·m at the pulley.'},
        {text:'The pulley’s opposing tangential moments give torque (900 − 300)(0.060) = 36 N·m, carried only along the active drive path.'},
      ],check:'Equal belt tensions would remove the transmitted torque but leave a substantial bending load.'},
    {title:'Convert a bearing life requirement',prompt:'A ball bearing under a constant equivalent load of 1.2 kN runs at 1500 rpm. Find the minimum basic dynamic rating for a 10000 h basic rating life.',
      steps:[
        {text:'The required exposure is 60(1500)(10000) = 900 million revolutions.'},
        {text:'Invert the cube law to obtain C ≥ 1.2(900)^(1/3) ≈ 11.59 kN.'},
        {text:'A 12 kN candidate gives (12/1.2)³ = 1000 million revolutions. Dividing 10⁹ by 90000 revolutions per hour gives about 11111 h.'},
      ],check:'Doubling speed at the same load would halve the hours for a fixed revolution rating. Verify the bearing speed limit separately.'},
    {
      title:"Where does the shaft see its largest bending moment?",
      prompt:"A shaft has ideal simple supports 400 mm apart. One wheel applies 900 N vertically downward at x = 100 mm from the left support. Another applies 1200 N horizontally at x = 300 mm. Both loads act through the shaft axis. Ignore weight and any other loads. A screen limits resultant bending to 100 N·m. Which section governs?",
      steps:[
        {text:"Solve in each plane. Reaction magnitudes opposing the vertical load are 675 N left and 225 N right. The horizontal pair is 300 N left and 900 N right.",math:"R_{Rv}=900(100/400),\\qquad R_{Rh}=1200(300/400)"},
        {text:"Combine perpendicular moment components at the same cut. Use the left bearing for the first wheel and the right bearing for the second.",math:"M_{100}=0.1\\sqrt{675^2+300^2}\\approx73.87\\ \\mathrm{N\\,m}"},
        {text:"Between consecutive loads the moment vector varies linearly. Its magnitude cannot exceed the larger endpoint magnitude. The supports carry zero moment, leaving the second wheel as the governing section.",math:"M_{300}=0.1\\sqrt{225^2+900^2}\\approx92.77\\ \\mathrm{N\\,m}"},
      ],
      check:"At x = 300 mm the left segment gives 675(0.3) − 900(0.2) = 22.5 N·m in the vertical load plane. Combining the two separate maxima would give 112.5 N·m and falsely fail this screen.",
    },
  ],
  practice:[
    {kind:'number',label:'Radial bearing load',unit:'N',value:500,abs:0.2,slips:[
        {value:700,feedback:'The components act along different directions. Their magnitudes cannot simply be added.'},
      ],prompt:'At bearing A the horizontal and vertical reaction components are −300 N and +400 N. With no thrust, find their resultant radial magnitude.',hint:'Combine perpendicular forces at the same bearing as vector components.',
      solution:[
        {text:'Square the components and sum to obtain 250000 N².'},
        {text:'Taking the positive square root gives 500 N.'},
      ],check:'The resultant is above either component magnitude and below their sum.'},
    {kind:'choice',correct:2,options:[
        {text:'Steady bending and fully reversed torsion.',feedback:'The point moves between the top and bottom fibers. Torque keeps the same sense in the rotating section.'},
        {text:'Steady bending and steady torsion.',feedback:'This describes the stationary loading diagram and misses rotation of material points.'},
        {text:'Fully reversed bending with steady torsional shear.',feedback:'A half turn swaps tensile and compressive sides while the sense of torque remains unchanged.'},
      ],prompt:'A solid shaft turns at constant speed under steady transmitted torque and a fixed downward load at its center. Which history describes nominal stress at a surface material point passing through the plane of bending?',hint:'Follow a mark painted on the shaft through half a turn.',
      solution:[
        {text:'At opposite positions the longitudinal bending strain changes sign.'},
        {text:'The torque remains fixed in the rotating basis, giving steady nominal shear.'},
      ],check:'The statement would need revisiting for a reversing drive or a load rotating with the shaft.'},
    {kind:'number',label:'Life in hours',unit:'h',value:9000,abs:0.5,slips:[
        {value:216,feedback:'This is the life in millions of revolutions before conversion to time.'},
      ],prompt:'A ball bearing with C = 9 kN carries equivalent dynamic load 1.5 kN at 400 rpm. Find its basic rating life in hours.',hint:'Convert the rating law from millions of revolutions using revolutions per hour.',
      solution:[
        {text:'The ratio is 6, so the basic life is 216 million revolutions.'},
        {text:'The shaft makes 24000 revolutions per hour. Division gives 9000 h.'},
      ],check:'Holding the speed fixed and doubling P would reduce the nominal life by a factor of eight.'},
    {kind:'number',label:'New deflection',unit:'mm',value:0.08192,abs:0.00005,slips:[
        {value:0.1024,feedback:'The inverse cube describes nominal stress. Beam displacement depends on the second moment.'},
      ],prompt:'A uniform solid shaft deflects 0.20 mm at a central gear. Increase diameter from 20 to 25 mm without changing span, material, load or simple supports. Find the new elastic deflection.',hint:'The second moment of a solid round section contains the fourth power of diameter.',
      solution:[
        {text:'The new deflection is 0.20(20/25)⁴.'},
        {text:'The result is 0.08192 mm.'},
      ],check:'The increase in second moment by about 2.44 compensates for the reduction in deflection by that factor.'},
  ],
  assignment:{title:'Specify a gear shaft and its two supports',brief:'Model a uniform solid shaft as a simply supported beam over a 240 mm span. A central transverse gear load of 1600 N is fixed in the housing frame. It turns at 1200 rpm and carries steady torque of 28 N·m up to the gear. Check the critical section immediately beside the gear on the torque-carrying side. Compare diameters 22, 25 and 28 mm, E = 200 GPa. Use Kₐ = 1.6, Kₘ = 1.3, Sₑ = 180 MPa, Sᵤ = 600 MPa and U ≤ 1. Require center deflection ≤ 0.120 mm. Each pure radial ball bearing has C = 6 kN and must achieve 5000 h individual basic rating life. Ignore other loads.',
    deliverables:['Tabulate the fatigue and displacement screens, retaining precision near any limit.','Check each bearing at nominal load and with radial gear force increased to 2000 N.','Recheck the selected shaft under the revised load with torque unchanged. Explain how to allow 0.15 mm differential axial growth.'],
    review:[
        {text:'The nominal peak moment is 96 N·m. Fatigue utilizations are about 0.867, 0.591 and 0.420. Deflections are 0.20036, 0.12016 and 0.07636 mm. Only 28 mm clears the strict displacement screen. At 25 mm, I = π(25)⁴/64 ≈ 19175 mm⁴. Substitution gives 0.120158 mm, exceeding the allowance by about 0.158 μm. Reporting only 0.120 mm conceals that difference.'},
        {text:'Nominal bearing loads are 800 N each, giving about 5859 h. At 1000 N each the life falls to 3000 h. The revised bearing requirement calls for C of at least 1(360)^(1/3) ≈ 7.114 kN per bearing.'},
        {text:'For 28 mm the bending term and deflection rise by 25%, while the steady torque term stays fixed. Utilization becomes about 0.519 and displacement about 0.09545 mm. Bearing selection now controls.'},
        {text:'Use one locating arrangement and a verified nonlocating support with sufficient axial accommodation including assembly variation. Recheck fits, loads and clearances with the actual selected bearing geometry.'},
      ]},
  readings:[
    {title:'MIT 2.72, shafts and ways',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec03/',lookFor:'Compare the roles of load paths, shaft deformation and alignment.'},
    {title:'SKF, bearing size selection based on rating life',url:'https://www.skf.com/group/products/rolling-bearings/principles-of-rolling-bearing-selection/bearing-selection-process/bearing-size/size-selection-based-on-rating-life',lookFor:'Trace the distinction between basic rating life and other measures of bearing service.'},
    {title:'Schaeffler, arrangement of rolling bearings',url:'https://medias-at.schaeffler.com/en/knowledge-center/rolling-bearings/design-of-bearing-arrangements',lookFor:'Identify where a nonlocating support can accommodate differential growth.'},
    {title:'Union College MER 419, shaft design',url:'https://rbb.union.edu/courses/mer419/content/data/Lectures/MER419%20L04%20Shaft%20Design.pdf',lookFor:'Check how shoulders and attachments influence the critical shaft section.'},
  ],
} satisfies Week
