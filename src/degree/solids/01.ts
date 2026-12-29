import figures from '../figures/solids/01'
import type {Week} from '../types'

export default {
  figures,
  id:'01', title:'Section loads and stress',
  question:'Why can enlarging a pin improve its shear capacity while weakening the plate around it?',
  goals:[
    'Recover internal force from equilibrium and choose the area that actually transmits it.',
    'Distinguish average normal, direct shear, projected bearing and local stress.',
    'Test competing load paths in a pinned joint and identify what nominal calculations leave unknown.',
  ],
  needs:['A section cut and signed force equilibrium','Area conversion between square meters and square millimeters','Projections onto a plane and its normal'],
  workshop:'05-01',
  sections:[
    {title:'From a section resultant to a stress field',steps:[
      {text:'Cut a tie across its axis and replace the removed material by its action on the cut. Statics supplies the net force and moment. Mechanics of materials asks how those resultants are distributed across the exposed area.'},
      {text:'Over a small patch, divide the transmitted force by patch area. In the continuum limit this gives a traction vector associated with a particular oriented plane. Its component along the outward normal is normal stress σ. The in-plane remainder is shear traction.',math:String.raw`\mathbf t=\lim_{\Delta A\to0}\frac{\Delta\mathbf F}{\Delta A},\quad \sigma_n=\mathbf t\cdot\hat{\mathbf n},\quad \boldsymbol\tau=\mathbf t-\sigma_n\hat{\mathbf n}`},
      {text:'On a cut perpendicular to the bar axis, integrating the normal stress over the material recovers the axial resultant N. On an inclined cut, both the normal and tangential tractions can contribute to the axial force. For a straight prismatic bar under centered tension, away from grips or abrupt changes of shape, uniform stress is often a good approximation. At a discontinuity the same quotient can be only an average.',math:String.raw`N=\int_A\sigma\,dA,\qquad \sigma_{\rm avg}=N/A`},
      {text:'Use positive normal stress for tension and negative for compression. One N/mm² equals 1 MPa because 1 mm² is one millionth of a square meter.'},
    ]},
    {title:'Cut the joint several ways',steps:[
      {text:'Follow the force through a pin joining a center tongue to two outer cheeks. A cut across the hole through its center leaves two strips of material. For an unloaded hole in a tension member, these strips carry the axial load. At a loaded pin hole, using the full joint load over the net area is a nominal design check. Contact with the pin changes the local traction field. For plate width b, hole diameter dₕ and thickness t, a straight net section has area (b − dₕ)t.'},
      {text:'A pin between symmetric cheeks has two shear planes. If the two sides share load equally, each transmits half the applied load P. On a solid pin of diameter d, the corresponding shear average is',math:String.raw`\tau_{\rm pin}=\frac{P}{2(\pi d^2/4)}`},
      {text:'The tongue pushes on the rounded pin over a contact region. A conventional bearing estimate uses projected area dt and reports the compressive magnitude P/(dt). True contact pressure varies around the hole. An outer cheek that carries half the load uses P/2 and its own thickness.'},
      {text:'Near a free end the material can also shear out along two short paths. An elementary nominal model takes each ligament length as the edge distance from the hole center minus half the hole diameter. It requires positive remaining length and an explicit assumption about how the load shares.'},
    ]},
    {title:'Rotate the cut in a simple tensile field',steps:[
      {text:'Take a bar under uniform tensile stress σ along x. Rotate the cut so that its outward normal makes angle θ to x, with 0 ≤ θ < 90°. Its projected area perpendicular to x stays A, but its actual area grows to A/cos θ.'},
      {text:'Resolve the axial force into a normal and tangential part and divide each by the inclined area. One cosine comes from area. A second projection determines the type of traction.',math:String.raw`\sigma_n=\sigma\cos^2\theta,\qquad |\tau|=\sigma|\sin\theta\cos\theta|`},
      {text:'At 45° normal stress and shear magnitude are each half the axial stress. The force in the bar did not change. The reported components changed because the exposed plane changed.'},
    ]},
  ],
  worked:[
    {title:'Distinguish gross and net tension',prompt:'A 40.0 mm wide, 6.00 mm thick strip carries a centered 12.0 kN tension. It has a single 10.0 mm circular through-hole. Find the gross and net average tensile stresses and say which describes the peak at the hole.',steps:[
      {text:'A section away from the opening has area 240 mm². Dividing 12000 N by this area gives 50.0 MPa.'},
      {text:'The straight section through the center of the hole retains only 30 mm of width. Its area is 180 mm².',math:String.raw`\sigma_{\rm net}=\frac{12000}{180}\,\mathrm{N/mm^2}=66.67\,\mathrm{MPa}`},
      {text:'Neither average resolves the local peak around the hole. A concentration factor, if used, must be defined relative to the same nominal area as the stress it multiplies.'},
    ],check:'Multiplying either average by its own section area returns 12.0 kN. A larger hole increases the net average at the same force.'},
    {title:'Find the load per shear plane',prompt:'A 16 mm solid pin passes through two identical outer plates of thickness 5 mm and a central lug of thickness 12 mm. The lug carries 20 kN and the plates share equally. Compare average pin shear and projected bearing magnitudes.',steps:[
      {text:'Each shear plane transmits 10000 N over 64π mm². Pin shear is 49.74 MPa.'},
      {text:'The lug carries the full load through 16 × 12 mm². Each cheek carries half through 16 × 5 mm².',math:String.raw`p_{\rm lug}=104.17\,\mathrm{MPa},\qquad p_{\rm cheek}=125.0\,\mathrm{MPa}`},
      {text:'The thinner cheeks have higher bearing demand despite carrying less force individually. Their combined thickness is less than the lug thickness.'},
    ],check:'The pin shear estimate omits bending from separation of load paths. A large gap between cheeks would make that omission more important.'},
    {
      title:"What a centered pull hides at the grip",
      prompt:"A test strip is 30 mm wide and 4 mm thick. Across a cut close to the grip the only traction is normal tension, uniform through thickness and varying across the width as σ(y) = C[1 + (y/15)²], with y in mm from the center. The resultant is 12 kN. Does the field stay below a local limit of 125 MPa? Could a force and moment balance alone establish that?",
      steps:[
        {text:"The average over the full section is 100 MPa. To fit the actual field, integrate over strips of area 4 dy. The squared term has mean 1/3 across the full width.",math:"12000=4C\\int_{-15}^{15}\\left(1+\\frac{y^2}{225}\\right)dy=160C"},
        {text:"The stress is lowest at the center and highest at the two edges. The edge value exceeds the specified local limit.",math:"C=75\\ \\mathrm{MPa},\\qquad \\sigma(\\pm15)=150\\ \\mathrm{MPa}"},
        {text:"Equal strips at +y and −y produce opposite moments of equal magnitude. The through-thickness symmetry cancels the other bending moment. A uniform 100 MPa field has the same force and moments and would pass the limit. Distinguishing the two requires local information."},
      ],
      check:"Each half of the strip carries 6 kN by symmetry. The constant stress term contributes 9 kN over the whole width and the quadratic part adds the missing 3 kN.",
    },
  ],
  practice:[
    {kind:'number',label:'Average tensile stress',unit:'MPa',value:80,abs:0.1,
      prompt:'A rectangular tie 25.0 mm wide and 6.00 mm thick carries a centered tension of 12.0 kN. Find average stress on a full section away from the grip.',
      hint:'Use newtons and square millimeters together to obtain megapascals directly.',
      slips:[{value:0.08,feedback:'The load was given in kilonewtons. Convert it to newtons before using the area in square millimeters.'}],
      solution:[
        {text:'The section area is 150 mm² and the load is 12000 N.'},
        {text:'Their quotient is +80.0 N/mm², equivalent to +80.0 MPa.'},
      ],check:'In base SI units the same stress is 80000000 Pa.'},
    {kind:'number',label:'Average pin shear magnitude',unit:'MPa',value:500/Math.PI,abs:0.1,
      prompt:'A solid circular pin 10.0 mm in diameter carries a total load of 25.0 kN across two equally loaded shear planes. What is the average shear stress on each plane?',
      hint:'Count the number of cuts needed to release the loaded central member. Use the solid circular area at each cut.',
      slips:[{value:1000/Math.PI,feedback:'That assigns the full load to one plane. The two shear planes share it equally.'}],
      solution:[
        {text:'The area of one section is 25π mm². The force transmitted there is 12500 N.'},
        {text:'Shear magnitude is 500/π MPa, about 159.15 MPa.'},
      ],check:'Doubling pin diameter at the same load would reduce this average by a factor of four.'},
    {kind:'choice',prompt:'A tension coupon shows a narrow region of high strain beside a through-hole. The coupon is in static equilibrium with no body force. What can the applied axial force establish on a transverse cut through the hole?',
      options:[
        {text:'Normal stress is uniform throughout the material on the cut.',feedback:'Many nonuniform traction fields give the same resultant. A hole disrupts uniform flow of force.'},
        {text:'The normal stress integral over the material equals the axial force.',feedback:'The resultant follows from equilibrium even when the local distribution is unknown.'},
        {text:'Peak stress equals the force divided by the smallest net area.',feedback:'Dividing by net area supplies an average. A localized peak can exceed it.'},
      ],correct:1,hint:'Which quantity is preserved when a stress distribution is replaced by its sectional resultant?',
      solution:[
        {text:'For a transverse section carrying only the given axial resultant, equilibrium fixes the integral of normal stress.'},
        {text:'Determining its variation requires local geometry and a material or field model. The force measurement cannot resolve those details.'},
      ],check:'Two different holes with the same net width can generate different peak stresses.'},
    {kind:'number',label:'Normal stress on the inclined plane',unit:'MPa',value:30,abs:0.1,
      prompt:'A bar carries uniform uniaxial tension of 120 MPa. The normal to a cut makes 60° with the tensile axis. Find the normal stress on that plane.',
      hint:'Resolve the force and account for the larger actual cut area.',
      slips:[{value:60,feedback:'One cosine projects the force. A second factor accounts for the expanded cut area.'},{value:90,feedback:'The given angle is between the plane normal and the loading axis. Check whether you used its complement.'}],
      solution:[
        {text:'The normal force component is one half the axial load. The inclined cut has twice the original area.'},
        {text:'The combined factor is one quarter. The resulting normal stress is +30.0 MPa.'},
      ],check:'At zero angle the same expression would give the full axial stress.'},
  ],
  assignment:{
    title:'Choose between three pin sizes',
    brief:'A flat tongue is 30.0 mm wide and 8.00 mm thick. It transfers 12.0 kN through a solid pin to two symmetric cheeks, each 5.00 mm thick. Candidate pin diameters are 10, 12 and 14 mm. The tongue hole is 0.300 mm larger than the chosen pin and its center lies 18.0 mm from the loaded free edge. Use these illustrative nominal limits in MPa, 55 for pin shear, 130 for projected bearing in any plate, 90 for tongue net tension and 68 for tongue shear-out. Use the pin diameter for projected bearing. Use the actual hole diameter for net tension and the two shear-out paths. For the nominal net-tension check take the full applied load over the remaining tongue section. Ignore bending and assume equal sharing.',
    deliverables:[
      'For each diameter, tabulate the pin shear, largest bearing demand, net tension and nominal shear-out stress over two equal rectangular ligaments.',
      'Identify the feasible candidates and compute the limiting load for each criterion on the selected pin. Which condition controls and how much load increase is available in this model?',
      'Explain why a check based on pin shear alone could favor the wrong choice. Name two physical effects this comparison leaves unresolved.',
    ],
    review:[
      {text:'The tongue governs bearing since 8 mm is less than the combined 10 mm cheek thickness. For d in millimeters set dₕ = d + 0.300. With P in newtons, all four results below are in MPa.',math:String.raw`\begin{aligned}\tau_p&=\frac{2P}{\pi d^2},\quad p_b=\frac{P}{8d}\\\sigma_n&=\frac{P}{8(30-d_h)},\quad \tau_e=\frac{P}{16(18-d_h/2)}\end{aligned}`},
      {text:'For 10, 12 and 14 mm respectively, pin shear is 76.39, 53.05 and 38.98 MPa. Bearing demand is 150.00, 125.00 and 107.14 MPa. Net tension rises from 76.14 to 84.75 to 95.54 MPa. Shear-out rises from 58.37 to 63.29 to 69.12 MPa.'},
      {text:'Only 12 mm satisfies every criterion. Multiply each stress limit by its transmitting area. For d = 12 mm the areas for pin shear, tongue bearing, net tension and shear-out are 72π, 96, 141.6 and 189.6 mm². The corresponding limiting loads are about 12.441, 12.480, 12.744 and 12.893 kN. Pin shear controls at about 3.67% above the specified load.'},
      {text:'A larger pin lowers shear but removes material from the tongue. The screen omits local stress concentration, contact pressure variation, pin bending and repeated loads. It establishes only the listed nominal comparisons.'},
    ],
  },
  readings:[
    {title:'University of Illinois, stress and inclined planes',url:'https://mechref.engr.illinois.edu/sol/stress.html',lookFor:'Relate a traction on an inclined plane to force equilibrium and the area of that plane.'},
    {title:'MIT 3.11, equilibrium of a stress field',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_eq/',lookFor:'Identify what integrations are needed to recover resultants from a spatial stress field.'},
  ],
} satisfies Week
