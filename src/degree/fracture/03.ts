import figures from '../figures/fracture/03'
import type {Week} from '../types'

export default {
  figures,
  id:'03', title:'Stress concentrations and crack intensity',
  question:'Why does a finite stress concentration factor stop being a useful measure as an ideal notch becomes a sharp crack?',
  goals:['Distinguish a finite notch amplification from crack-tip stress intensity.','Use the correct crack dimension, reference stress and geometry factor.','Invert a mode I screen for critical flaw size and test its sensitivity.'],
  needs:['Stress and force per unit area','Square roots and inverse relations','Geometry of central and edge defects'],
  workshop:'05-01',
  onPaper: {
    after:"Invert the screen with care",
    title:"An edge factor that grows with depth",
    ask:"At what crack depth does a simulated coupon reach 20 MPa·√m in mode I? Use gross tensile stress 140 MPa, edge depth a and the fictional calibration Y = 1.10 + a/(20 mm) for 1 to 6 mm inclusive. Assume small-scale yielding and no earlier competing limit. Bracket the crossing within 0.01 mm. What would freezing the factor at the 2 mm reading change?",
    steps:[
      {text:"Keep the ratio in the factor dimensionless and convert the depth under the square root to meters. Write d for the numerical value of a in mm.",
        math:"K(d)=140(1.10+d/20)\\sqrt{\\pi d/1000}\\quad\\text{in MPa}\\sqrt{\\mathrm m}"},
      {text:"Both positive factors increase throughout the calibration. The endpoint values are about 9.02 and 26.91 MPa·√m, so exactly one crossing lies inside."},
      {text:"Keep halving the interval toward the crossing, then evaluate the adjacent hundredths directly. Retain enough digits to distinguish the upper value from the threshold.",
        math:"K(3.87)\\approx19.9676,\\qquad K(3.88)\\approx20.0011"},
      {text:"The crossing lies between 3.87 and 3.88 mm. Freezing Y at 1.20 would postpone it by about 0.63 mm.",
        math:"d_{\\rm fixed}=\\frac{1000}{\\pi}\\left(\\frac{20}{140(1.20)}\\right)^2\\approx4.51"},
    ],
    verify:"Put 4.51 mm back into the original calibration. It gives about 22.09 MPa·√m, already above the screen. This calculation locates a model threshold only.",
  },
  sections:[
    {title:'Name the defect and the loading mode',steps:[
        {text:'A smooth notch has a finite root radius. In linear elasticity a concentration factor Kₜ relates a specified local stress to a specified nominal stress. For an ellipse in a large plate, elongating the opening across the tensile load can make that concentration very large as the tip radius shrinks.'},
        {text:'An ideal sharp crack instead has a near-tip elastic field whose leading stress varies as the inverse square root of distance r. For symmetric opening along the axis immediately ahead of the tip, the amplitude is the mode I stress intensity factor.',math:String.raw`\sigma_{\rm opening}(r,0)\sim\frac{K_I}{\sqrt{2\pi r}}`},
        {text:'Mode I separates faces normal to the local crack plane. Modes II and III slide the faces within that plane. Their relative displacements are respectively perpendicular and parallel to the local crack front. A test for pure opening requires a loading and crack orientation consistent with that mode. Mixed loading needs a compatible fracture criterion.'},
        {text:'The elastic asymptote cannot represent unbounded physical stress at a real tip. Plastic flow and other local processes matter close to it. Stress intensity can characterize the surrounding field when the nonlinear region is small compared with crack and ligament dimensions.'},
      ]},
    {title:'Match the geometry factor and stress convention',steps:[
        {text:'For many opening cases a dimensionless factor Y carries the effect of boundaries, crack shape and loading. The factor must be used with the crack definition and nominal stress in its calibration.',math:String.raw`K_I=Y\sigma\sqrt{\pi a}`},
        {text:'A central through crack in a very wide plate under remote tension has total length 2a and ideal Y = 1. A single edge crack uses its depth a from the edge. For a shallow edge crack in a sufficiently wide plate under uniform tension a frequently used limiting approximation is Y ≈ 1.12.'},
        {text:'If stress is in MPa and a in metres, the result is in MPa·√m. To convert MPa·√mm to MPa·√m, multiply by √0.001. A notch magnification should enter separately only if the chosen crack solution actually calls for a local stress input.'},
      ]},
    {title:'Can two geometry factors describe the same crack?',steps:[
      {text:'Consider a synthetic edge-crack calibration at one fixed depth of 4 mm. The original tensile area is 150 mm² and the remaining ligament is 120 mm². An opening load of 12 kN gives 80 MPa on the original section and 100 MPa on the ligament.'},
      {text:'Suppose the original-area calibration uses Y = 1.45. Changing the stress denominator cannot change the same local intensity. Equate the products of factor and stress to translate the calibration.',
        math:'\\begin{aligned}Y_{\\rm lig}&=1.45\\frac{80}{100}=1.16\\\\K_I&=1.16(100)\\sqrt{\\pi(0.004)}\\approx13.00\\ \\mathrm{MPa}\\sqrt{\\mathrm m}\\end{aligned}'},
      {text:'Using 1.45 with ligament stress would overstate intensity by 25%. Applying another notch factor could count geometry twice.'},
      {text:'This conversion works at the specified depth. During growth the ligament area changes. Even if a particular original-area factor could be held constant, its equivalent ligament-based factor would change.'}
    ]},
    {title:'Invert the screen with care',steps:[
        {text:'A provisional opening criterion compares K with a suitable critical value Kc at the relevant temperature, thickness, orientation, environment and loading rate. For constant Y and positive tensile stress, solve directly for critical a.',math:String.raw`a_c=\frac1\pi\left(\frac{K_c}{Y\sigma}\right)^2,\qquad \sigma_c=\frac{K_c}{Y\sqrt{\pi a}}`},
        {text:'With a geometry factor that varies appreciably with crack size, solve the original equation for a within the published range of the geometry solution. A constant-Y extrapolation can be badly misleading when the ligament becomes short.'},
        {text:'At constant Y and remote stress, doubling the crack dimension increases K by √2. At fixed crack size and Y, doubling the stress doubles K. The critical size falls to a quarter if stress doubles. Also check net-section collapse and whether linear elasticity remains credible.'},
      ]},
  ],
  worked:[
    {title:'Read a central crack report',prompt:'A wide sheet has a central through crack reported as 10 mm tip to tip. Uniform remote tension is 120 MPa. Find K using the infinite-plate approximation.',
      steps:[
        {text:'The half-length is 5 mm, so a = 0.005 m in the desired units. Here Y = 1.'},
        {text:'Stress intensity is 120√(π × 0.005) ≈ 15.04 MPa·√m.'},
        {text:'Entering 10 mm as a instead would produce 21.27 MPa·√m, larger by √2.'},
      ],check:'Using mm throughout gives about 475.6 MPa·√mm. Dividing by √1000 recovers the metre-based result.'},
    {title:'Locate a provisional growth boundary',prompt:'An edge crack is idealized with constant Y = 1.12 at 150 MPa. For the exercise use Kc = 35 MPa·√m and assume the approximation holds over the trial range. What critical depth is predicted and where is a 4 mm flaw relative to it?',
      steps:[
        {text:'Set Yσ = 168 MPa. The critical size is (35/168)²/π ≈ 0.013816 m, or 13.82 mm.'},
        {text:'At 4 mm depth the intensity is about 18.83 MPa·√m, below the criterion.'},
        {text:'At 4 mm the flaw has reached about 29% of the critical depth but about 54% of the critical intensity. The latter fraction equals the square root of the former for this constant Y. A linear extrapolation in depth would give an incorrect remaining size interval.'},
      ],check:'This describes an instantaneous fracture screen. The cycle count to reach the boundary requires a growth law and loading history.'},
    {
      title:"Do membrane and bending loads share a crack factor?",
      prompt:"A synthetic edge-crack calibration uses one 5.00 mm flaw and linear elastic mode I loading. It gives Y = 1.10 for gross uniform tension and Y = 0.82 for gross outer-fiber bending stress at the flawed edge. Tension stays at 90 MPa while bending changes from −60 to +60 MPa. The crack stays open. Does the predicted peak reach an illustrative criterion of 19 MPa·√m?",
      steps:[
        {text:"The two stress distributions load the crack differently. Add the signed opening intensities for the same tip and depth.",math:"K=(1.10\\sigma_t+0.82\\sigma_b)\\sqrt{\\pi a},\\qquad a=0.005\\ \\mathrm m"},
        {text:"Reverse the bending contribution while keeping the tensile term. Both endpoints remain positive. The peak falls slightly below the chosen criterion.",math:"K_{\\min}\\approx6.24,\\qquad K_{\\max}\\approx18.57\\quad(\\mathrm{MPa}\\sqrt{\\mathrm m})"},
        {text:"Using the tension factor for all 150 MPa would predict a crossing. That shortcut treats a through-depth gradient as uniform stress.",math:"1.10(150)\\sqrt{\\pi(0.005)}\\approx20.68\\ \\mathrm{MPa}\\sqrt{\\mathrm m}"},
      ],
      check:"Average the two endpoints. The bending terms cancel, leaving 12.41 MPa·√m from tension alone. Neither a positive opening intensity nor a peak below the chosen limit rules out growth over many cycles.",
    },
  ],
  practice:[
    {kind:'number',label:'Opening intensity',unit:'MPa·√m',value:17.47463,abs:0.01,slips:[
        {value:24.713,feedback:'This uses the full length in a formula defined with the half-length.'},
      ],prompt:'A very wide sheet has a 6 mm total central through crack normal to a uniform 180 MPa remote tensile stress. Use Y = 1. Find mode I intensity.',hint:'Halve the reported tip-to-tip length before converting to metres.',
      solution:[
        {text:'Use a = 0.003 m.'},
        {text:'The result is 180√(π × 0.003) ≈ 17.475 MPa·√m.'},
      ],check:'A crack of twice the total length would raise intensity to about 24.71 MPa·√m.'},
    {kind:'choice',correct:2,options:[
        {text:'The peak stress gives a precise upper bound.',feedback:'Double counting a geometric effect gives no controlled estimate of the intended solution.'},
        {text:'The revised Y has units of stress.',feedback:'Y is dimensionless for the stated formulation.'},
        {text:'The concentration may have been counted twice.',feedback:'The geometry solution is tied to a particular loading and normalization.'},
      ],prompt:'A handbook gives a Y factor based on remote gross-section tension. A report instead uses peak stress at the same modeled hole and multiplies by that Y. What is the main concern?',hint:'Check what geometric influence is already built into the calibrated factor.',
      solution:[
        {text:'Recover the stress definition used for the given crack and hole geometry.'},
        {text:'Either supply that remote stress or obtain a crack solution calibrated for the actual local field.'},
      ],check:'A dimensional check alone cannot reveal this error because both stress inputs have the same units.'},
    {kind:'number',label:'Critical crack depth',unit:'mm',value:7.77124,abs:0.005,slips:[
        {value:0.007771,feedback:'That numerical result is in metres. The requested output is in millimetres.'},
      ],prompt:'Assume constant Y = 1.2 and remote tension 160 MPa. With illustrative Kc = 30 MPa·√m, find the crack dimension a at the equality in mm.',hint:'Square the ratio of toughness to Y times stress, then divide by π.',
      solution:[
        {text:'The critical depth is (30/192)²/π m.'},
        {text:'Converting yields about 7.771 mm.'},
      ],check:'Substitution of 0.007771 m gives essentially 30 MPa·√m.'},
    {kind:'number',label:'New critical depth',unit:'mm',value:4.5,abs:0.01,slips:[
        {value:6,feedback:'This scales depth with the inverse first power of stress. The square root in intensity requires an inverse square.'},
      ],prompt:'An ideal constant-Y model gives critical depth 8 mm at 120 MPa tension. Increase tension to 160 MPa without changing Y or toughness. Find the updated critical depth.',hint:'The critical intensity fixes the product of stress and square root of depth.',
      solution:[
        {text:'The stress increases by 160/120 = 4/3.'},
        {text:'Multiply 8 mm by (3/4)² to obtain 4.50 mm.'},
      ],check:'The larger stress permits a smaller critical flaw, consistent with the opening model.'},
  ],
  assignment:{title:'Review a flaw-size interval',brief:'An edge flaw is estimated to be 6 to 8 mm deep. Stress lies between 145 and 155 MPa, and the applicable dimensionless geometry factor lies between 1.18 and 1.22. Treat all combinations as possible over the measured range and use an illustrative criterion Kc = 28 MPa·√m. Assume pure opening and small-scale yielding for the calculations.',
    deliverables:['Find the interval of stress intensity. Decide whether all admissible cases satisfy the criterion.','At the largest stress and factor, invert the relation for the limiting depth and compare with the measured range.','A second examination narrows the interval to 6.2 to 6.6 mm. Recheck the upper intensity and state what further information a return-to-service decision would require.'],
    review:[
        {text:'The low corner gives 1.18(145)√(π × 0.006) ≈ 23.49 MPa·√m. The high corner gives 1.22(155)√(π × 0.008) ≈ 29.98 MPa·√m. The criterion lies inside this range.'},
        {text:'The limiting depth at the upper stress and factor is about 6.979 mm. The original depth interval spans the boundary. Because 6.979 mm is a rounded report of the equality, use the unrounded value for a comparison close to it.'},
        {text:'At 6.6 mm the upper intensity becomes about 27.23 MPa·√m. This narrower interval clears only the stated instantaneous model.'},
        {text:'Verify flaw-sizing uncertainty, factor applicability, residual stress, material data, constraint, growth and future exposure. An engineering disposition requires the applicable review process and cannot rest on this single idealization.'},
      ]},
  readings:[
    {title:'MIT 2.002, crack-tip stress intensity',url:'https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/resources/lec17_ex_prob/',lookFor:'Check the dimension and loading conventions in a crack-tip stress intensity problem.'},
    {title:'MIT 2.002, linear elastic fracture mechanics',url:'https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/resources/lec18/',lookFor:'Trace the conditions for a stress intensity description.'},
    {title:'MIT 3.11, fracture mechanics',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_frac/',lookFor:'Compare smooth-notch amplification and an ideal sharp crack.'},
  ],
} satisfies Week
