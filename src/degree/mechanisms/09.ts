import figures from '../figures/mechanisms/09'
import type {Week} from '../types'

export default {
  figures,
  id:'09', title:'Shaft reactions, deflection and twist',
  question:'The shaft has ample nominal strength but a gear pair runs out of alignment. Which deformation should govern the next diameter choice?',
  goals:['Resolve bearing reactions and combine bending moments from perpendicular planes.','Track a separate torque diagram between power stations.','Check gear-center displacement, local slope and torsional lag using their own load paths.'],
  needs:['Transverse static equilibrium','Euler–Bernoulli beam deflection','Elastic torsion of a circular shaft'],
  workshop:'06-03',
  sections:[
    {title:'Draw a load map along the centerline',steps:[
        {text:'Let x run along a shaft from bearing A at zero to bearing B at L. Model both bearings as ideal radial supports transmitting no bending couple. A real locating bearing may also react axial load. Decide which one does so before attempting the axial balance.'},
        {text:'Reduce gear or pulley actions to a force at its shaft station and a couple representing torque about the shaft. A helical gear can also supply axial force and a transverse couple if that force is transferred from an offset point. Preserve the complete force and moment system.'},
        {text:'Solve the two transverse planes separately using signed forces. For a single load F in one transverse direction at distance a from A, ideal reactions opposing it have the following components.',math:String.raw`R_A=-F\frac{L-a}{L},\qquad R_B=-F\frac{a}{L}`},
        {text:'For overhung loads a can lie outside the support interval. One support may reverse its force direction. Combine the signed contributions of all loads before forming each bearing’s radial magnitude.'},
      ]},
    {title:'Why are the radial reactions unequal under a centered gear?',steps:[
      {text:'Use right-handed axes with x along a shaft. Bearing A at x = 0 locates it axially and B at x = 0.40 m floats. A gear at midspan receives (400, −600, 800) N at a point 50 mm along +y from the shaft axis. Neglect weight.'},
      {text:'Move the force to the axis at midspan. Keep its couple, using the offset from that new point. A separate output coupling supplies −40 N·m about x for steady rotation.',
        math:'\\mathbf M=(0,0.050,0)\\times(400,-600,800)=(40,0,-20)\\ \\mathrm{N\\,m}'},
      {text:'Only A takes thrust, so its x reaction is −400 N. There is no added y couple, so each bearing takes −400 N in z. Sum moments about A around z to recover the y reactions.',
        math:'0.40 B_y-0.20(600)-20=0,\\qquad B_y=350\\,\\mathrm N,\\quad A_y=250\\,\\mathrm N'},
      {text:'Dropping the −20 N·m couple would give 300 N at each support. The missing 50 N shift over the 0.40 m span supplies exactly that moment. Neither ideal bearing resists drive torque.'}
    ]},
    {title:'Compare stress at the same station',steps:[
        {text:'Construct both bending moment diagrams. At each x combine the two perpendicular bending moments into a resultant. Their individual maxima can occur at different positions. Adding the maxima as if they acted at one cut can invent a load state.',math:String.raw`M_b(x)=\sqrt{M_y(x)^2+M_z(x)^2}`},
        {text:'For a solid circular shaft the extreme fiber can be found by rotating the section coordinates into the resultant bending plane. The torsional shear at the outside radius comes from the internal torque T at that cut. The formulas here cover bending and torsion only. A transverse force can produce additional shear. These are nominal stresses away from shoulders and keyways.',math:String.raw`\sigma_b=\frac{32M_b}{\pi d^3},\qquad \tau=\frac{16T}{\pi d^3}`},
        {text:'A gear applying torque at one station and an output coupling removing it at another leave a torque-carrying interval between them. An ideal bearing on that interval does not absorb the drive torque. Check both sides of a gear station where the internal torque changes.'},
      ]},
    {title:'Check the displacement that changes mesh geometry',steps:[
        {text:'A gear carried by a flexible shaft can move laterally relative to its mate, tilt its axis and rotate elastically relative to a sensor or coupling. These are distinct observables. For a transverse point load P at an interior station with b = L − a on a uniform simply supported shaft, the displacement magnitude at the load and total local slope magnitude are',math:String.raw`\delta_a=\frac{Pa^2b^2}{3EIL},\qquad |\theta_a|=\frac{Pab|a-b|}{3EIL}`},
        {text:'For one load and equal bending stiffness about both transverse axes, P can be the transverse resultant. For multiple stations, superpose signed deflection and slope components in each plane first. A centered load gives zero local slope by symmetry but can still move the center substantially.'},
        {text:'Torsional lag follows a different integral. For a solid uniform round shaft, bending and torsional stiffness both scale as d⁴. At fixed load and span the gear displacement, slope and twist therefore scale as 1/d⁴. Nominal outer bending and torsional stresses scale as 1/d³.',math:String.raw`\Delta\phi=\int\frac{T(x)}{GJ(x)}\,dx,\qquad I=\frac{\pi d^4}{64},\qquad J=2I`},
        {text:'A real mesh responds to relative movement of both gears and housings. Bearing flexibility, support movement and shaft steps may matter more than a small change in nominal diameter.'},
      ]},
  ],
  worked:[
    {title:'Track an overhung pulley',prompt:'A pulley applies 600 N downward at x = 0.40 m on a shaft with bearings at 0 and 0.30 m. Treat the pulley as the only transverse load. Find signed upward reactions and the bending moment magnitude at B.',
      steps:[
        {text:'Moments about A give 0.30Rᵦ = 600(0.40), so B acts upward with 800 N.'},
        {text:'Vertical equilibrium gives Rₐ = 600 − 800 = −200 N. The support at A must carry a downward reaction on the shaft.'},
        {text:'The right overhang free body has a 600 N load 0.10 m from B. The internal moment there has magnitude 60 N·m.'},
      ],check:'An ideal bearing supplies no applied couple. An internal shaft moment can still exist at that station when the shaft continues past it.'},
    {title:'Separate the power path',prompt:'A uniform shaft receives +40 N·m at x = 0.10 m. Two gears take 15 and 25 N·m at x = 0.30 and 0.50 m. The shaft has GJ = 2000 N·m². Find angular lag magnitude from input to last gear.',
      steps:[
        {text:'Between input and the first takeoff the torque magnitude is 40 N·m. After the first gear it falls to 25 N·m. Outside these stations the internal torque is zero.'},
        {text:'The two lag contributions are 40(0.20)/2000 and 25(0.20)/2000 rad. Both have the same sense.'},
        {text:'The total magnitude is 0.00650 rad, about 0.372°. Applying the full 40 N·m across both intervals would overestimate the lag.'},
      ],check:'Applied torque sums to zero. The ideal bearing locations have no effect on this pure torsion balance.'},
    {
      title:"A centered gear can tilt without shifting",
      prompt:"A uniform shaft spans level simple bearings at x = 0 and 0.40 m. Opposing radial loads act in one vertical plane, 300 N downward at 0.10 m and 300 N upward at 0.30 m. A light unloaded gear sits at midspan. Take EI = 1500 N·m² and use small-deflection bending with v positive upward. Find the gear center displacement and the tilt of its axis. What height difference does the tilt alone produce across a rigid 40 mm face measured along x?",
      steps:[
        {text:"The loads have zero resultant but a counterclockwise moment of 60 N·m. The reactions are +150 N at the left and −150 N at the right. Antisymmetry about the midpoint gives v(0.20) = 0.",math:"EI\\,v''=M(x)=\\begin{cases}150x&0\\le x\\le0.10\\\\30-150x&0.10\\le x\\le0.20\\end{cases}\\quad(\\mathrm{N\\,m})"},
        {text:"The left half has a positive triangular moment diagram of height 15 N·m. Its area divided by EI gives the change of slope from the left bearing to the center.",math:"v'(0.20)-v'(0)=\\frac{(0.20)(15)}{2(1500)}=0.00100"},
        {text:"The triangle is symmetric about x = 0.10 m. The two end slopes on this half are equally spaced about the chord slope, which is zero. The gear tilt is therefore +0.000500 rad."},
        {text:"The right edge of the face sits about 20 μm above the left. A check on center displacement alone would miss the angular error.",math:"\\Delta v\\approx(40\\ \\mathrm{mm})(0.000500)=0.0200\\ \\mathrm{mm}"},
      ],
      check:"Integrating x times the curvature over the left half gives the moment-diagram area times its centroid distance divided by EI. That is 0.10(1.50)/1500 = 0.000100 m. It equals 0.20 times the center slope since both endpoints of this half have zero displacement.",
    },
  ],
  practice:[
    {kind:'number',label:'Radial bearing force',unit:'N',value:500,abs:0.05,slips:[
        {value:700,feedback:'The forces act at right angles. Their magnitudes do not add directly.'},
      ],prompt:'Equilibrium gives transverse reaction components of +300 N and −400 N in perpendicular directions at bearing A. Find its resultant radial load.',hint:'Square the two orthogonal components at the same bearing before adding.',
      solution:[
        {text:'The squared radial resultant is 300² + 400² = 250000 N².'},
        {text:'Its positive square root is 500 N.'},
      ],check:'The reaction on the housing has the same magnitude and opposite direction.'},
    {kind:'number',label:'Nominal bending stress',unit:'MPa',value:63.66198,abs:0.05,slips:[
        {value:89.1268,feedback:'Adding the two moments as scalars would correspond to collinear bending axes.'},
      ],prompt:'At one cut of a 20 mm diameter solid circular shaft, two perpendicular bending components have magnitudes 30 and 40 N·m. Determine the extreme nominal bending stress magnitude.',hint:'Combine the moments at that cut, convert to N·mm and use the circular section modulus.',
      solution:[
        {text:'The resultant moment is 50 N·m, or 50000 N·mm.'},
        {text:'Use 32(50000)/(π × 20³) to obtain 63.66 MPa.'},
      ],check:'The result is the extreme bending component. Any coexisting shear needs a separate combined-stress check.'},
    {kind:'choice',correct:0,options:[
        {text:'The local slope is zero but displacement can be nonzero.',feedback:'A smooth symmetric displacement profile has zero derivative at its middle.'},
        {text:'Local slope and displacement are both zero.',feedback:'That would require another support or a different forcing condition.'},
        {text:'The bending moment vanishes under the gear.',feedback:'The reaction forces have nonzero lever arms about that section.'},
      ],prompt:'A centered gear applies a transverse load to an ideal uniform shaft simply supported symmetrically at its ends. Which local response at the gear follows from symmetry?',hint:'Think about an even displacement profile measured from the middle of the span.',
      solution:[
        {text:'The deflection pattern is mirrored about the gear station.'},
        {text:'The two one-sided slopes agree by continuity and are opposite by symmetry. Both must be zero.'},
      ],check:'A gear aligned in angle can still experience a center-distance change due to this displacement.'},
    {kind:'number',label:'Required diameter',unit:'mm',value:30,abs:0,context:'length limit',
      limitFeedback:{
        below:'A shaft this small still deflects more than 0.200 mm in the beam model.',
        above:'The larger section reduces the deflection below 0.200 mm. Find the diameter at equality.',
      },
      slips:[
        {value:58.59375,feedback:'This uses a first power of the deflection ratio. The circular bending inertia scales with diameter to the fourth.'},
      ],prompt:'A uniform solid circular shaft of diameter 24 mm deflects 0.48828125 mm at a gear under a prescribed transverse force. Use small-deflection beam bending with rigid supports. With the same material, geometry apart from diameter, and load, what uniform diameter reduces the calculated deflection to 0.200 mm?',hint:'Deflection is inversely proportional to d⁴. Solve the diameter ratio using a fourth root.',
      solution:[
        {text:'The old-to-new displacement ratio is 2.44140625.'},
        {text:'Its fourth root is 1.25. The required diameter is 1.25(24) = 30.0 mm.'},
      ],check:'The new inertia is about 2.44 times the original, which gives the requested displacement reduction.'},
  ],
  assignment:{title:'Check a shaft at a precision gear',brief:'A uniform solid shaft spans 450 mm between ideal bearings. A gear 180 mm from A applies transverse components +900 and −1200 N and supplies 72 N·m to a coupling at B. Ignore axial force and weight. Take E = 200 GPa and G = 78 GPa. Compare diameters 25, 30 and 35 mm. Use exact illustrative bounds of 75 MPa nominal bending stress, 0.330 mm gear-center displacement and 0.20° torsional lag from the gear to the coupling.',
    deliverables:['Find bearing components, the resultant moment at the gear and the interval carrying torque.','Compute each candidate’s nominal bending and torsional stresses, local displacement, slope magnitude and lag. Choose the smallest listed diameter meeting all three stated limits using unrounded values.','Explain why a printed result of 0.330 mm might be insufficient to support a pass. Describe which real measurements or missing effects would change your confidence.'],
    review:[
        {text:'Transverse resultant is 1500 N. The bearing vectors are (−540, +720) and (−360, +480) N. Gear moment magnitude is 1500(180)(270)/450 = 162000 N·mm. Only the final 270 mm transmits the 72 N·m.'},
        {text:'For diameters 25, 30 and 35 mm the respective bending stresses are 105.61, 61.12 and 38.49 MPa. Nominal torsional shear magnitudes are 23.47, 13.58 and 8.55 MPa on the transmitting side.'},
        {text:'Using N and mm, evaluate I = πd⁴/64 and E = 200,000 N/mm². At d = 30 mm, I ≈ 39,760.78 mm⁴ and the load-point displacement is about 0.33002369 mm. The three displacements are about 0.68434, 0.330024 and 0.17814 mm. Slope magnitudes are 1.267, 0.611 and 0.330 mrad. Lags are 0.3724°, 0.1796° and 0.0969°.'},
        {text:'Only 35 mm meets every stated bound. The 30 mm result exceeds the idealized displacement bound by about 0.000024 mm, smaller than the displayed precision in a three-decimal table. Real material variation, bearing compliance and relative motion of the mating gear could easily dominate this difference.'},
      ]},
  readings:[
    {title:'MIT 2.72, shafts and ways',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec03/',lookFor:'Connect the choice of shaft diameter to gear alignment and transmitted torque.'},
    {title:'MIT 3.11, beam displacements',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_bdisp/',lookFor:'Derive the point-load displacement and slope by matching the two beam segments.'},
    {title:'University of Illinois, shear stress and strain in torsion',url:'https://mechref.engr.illinois.edu/sol/torsion.html',lookFor:'Check which intervals contribute to the relative angle between stations.'},
  ],
} satisfies Week
