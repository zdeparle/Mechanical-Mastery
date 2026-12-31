import figures from '../figures/mechanisms/11'
import type {Week} from '../types'

export default {
  figures,
  id:'11', title:'Keys, couplings and interference fits',
  question:'A hub transmits torque and must stay at one axial station. Which feature carries each load?',
  goals:['Check a parallel key for nominal shear and flank bearing stress.','Compute a friction-fit torque bound from pressure, usable contact length and friction.','Distinguish axial retention, concentric location and angular compliance in a shaft connection.'],
  needs:['Torque as a force times radius','Nominal shear and bearing stress','Dimensional tolerances and lower bounds'],
  workshop:'12-02',
  onPaper: {
    after:"Check two areas of a parallel key",
    title:"A second key with clearance",
    ask:"A centered hub transmits positive torque through two keys on a 40 mm shaft. The bore carries no torque. At their common 20 mm radius let u be the relative tangential advance in mm. The first key engages at u = 0 with stiffness 24 kN/mm. The second engages after 0.050 mm with stiffness 16 kN/mm. Use linear forces after engagement, no preload and no other compliance. Each key has width 6 mm, effective bearing height 2.5 mm and loaded length 20 mm. With nominal limits of 35 MPa in shear and 60 MPa in bearing, what torque first reaches a limit? Would equal sharing give the same decision at 100 N·m?",
    steps:[
      {text:"The shear area is 120 mm² and the bearing area is 50 mm². Multiplying by the separate limits gives each key’s force bounds.",
        math:"F_{\\rm shear}=4.2\\ \\mathrm{kN},\\qquad F_{\\rm bearing}=3.0\\ \\mathrm{kN}"},
      {text:"The first key already carries 1.2 kN when the second touches. Afterward it is also stiffer. For positive advance it always carries more force.",
        math:"F_1=24u,\\qquad F_2=16\\max(0,u-0.050)\\quad\\text{in kN}"},
      {text:"Key 1 reaches its bearing limit at u = 0.125 mm. Key 2 then carries 1.2 kN. A kilonewton times a millimeter is a newton-meter.",
        math:"T_{\\rm first}=(3.0+1.2)(20)=84\\ \\mathrm{N\\,m}"},
      {text:"At 100 N·m the required tangential sum is 5 kN. Equal sharing would predict 2.5 kN per key, below the limit. The elastic model gives u = 0.145 mm and 3.48 kN on the first key, exceeding the bearing limit."},
    ],
    verify:"The second key at that trial torque carries 1.52 kN. Adding it to 3.48 kN recovers the required 5 kN. Equal stiffness and zero clearance would recover equal sharing in this model.",
  },
  sections:[
    {title:'Assign a function to each feature',steps:[
        {text:'A hub needs a way to transmit torque, locate its axis and stay in the intended axial position. A sliding parallel key can carry circumferential load while permitting axial movement. A shoulder may locate one face. A retaining feature may be needed in the opposite direction. The bore fit determines how the hub centers.'},
        {text:'A flexible coupling can tolerate some misalignment between shafts. It can also transmit axial or bending reactions as it deflects. Check the allowed combination of offset, angular mismatch, torque, speed and service cycles for that coupling, using data for its actual construction.'},
        {text:'An ideal linear torsional coupling with stiffness kθ changes relative angle by T/kθ. A clearance gap creates a different response on reversal. Include both contributions in a positioning budget when present. Do not infer torsional stiffness from a peak torque rating.'},
      ]},
    {title:'Check two areas of a parallel key',steps:[
        {text:'A single closely fitted rectangular key on a shaft of diameter d transmits torque T by a tangential resultant F near radius d/2. Let b be key width, L the effective straight loaded length and hₑ the radial height actually bearing against one mating flank.',math:String.raw`F=\frac{2|T|}{d},\qquad \tau_{\rm avg}=\frac{F}{bL},\qquad p_{\rm avg}=\frac{F}{h_e L}`},
        {text:'The shear area runs along the shaft at the split between hub and shaft. The bearing area lies on the active side of the key. A symmetric rectangular key of full height h may have hₑ close to h/2. Use the actual loaded height when available.'},
        {text:'Check both flanks and the shaft and hub materials against their own allowable bearing stress. Chamfers, end radii, clearance and nonuniform transfer can reduce the effective area. The keyway also raises local stress in the shaft. A nominal key calculation cannot settle that fatigue check.'},
        {text:'Two keys or several spline teeth may not share torque equally. A practical distribution model needs fit and deformation information. Doubling a single-key capacity simply because two slots exist can overstate the strength.'},
      ]},
    {title:'Estimate slip in a cylindrical interference fit',steps:[
        {text:'A shaft larger than the free hub bore develops contact pressure after elastic assembly. Dimensional interference and pressure have different units. Use compatible shaft and hub radial deformations or a calibrated compliance to convert one to the other. State whether the interference is radial or diametral.'},
        {text:'For a first calculation take uniform pressure p on a cylindrical surface of diameter d and effective length L. Summing friction traction magnitudes over the surface gives the limiting circumferential force equivalent. Every surface element acts at radius d/2.',math:String.raw`T_{\rm lim}=\mu p\,\pi dL\frac d2`},
        {text:'If both torque T and axial force Fₐ are transferred by uniform friction traction, both consume the same local friction budget. At each contact point, the tangential traction required by torque is 2T/(πd²L) and the axial traction is Fₐ/(πdL). Compare their resultant with μp. Multiplying the inequality by πdL gives the combined condition below.',math:String.raw`\sqrt{\left(\frac{2T}{d}\right)^2+F_a^2}\le \mu p\pi dL`},
        {text:'This is a gross sliding screen. Local microslip, edge pressures and thermal changes can matter earlier. Low pressure or friction governs slip. High pressure can govern elastic stress and assembly effort. Evaluate opposite ends of the tolerance range for these different demands.'},
      ]},
    {title:'Will the hub slip before its interference disappears?',steps:[
      {text:'A 32 mm shaft has 15 μm of radial interference over a 25 mm engagement. The hub’s expansion coefficient exceeds the shaft’s by 12.5 μm/(m·K). Both warm uniformly by the same amount. The initial diametral interference is 30 μm and shrinks by 0.40 μm per kelvin.'},
      {text:'Use a combined elastic compliance of 1.0 μm of diametral interference per MPa. Hold nominal geometry and friction coefficient 0.125 fixed in the uniform traction model. Transfer 38.4 N·m and 1800 N of axial force.'},
      {text:'The torque requires a circumferential force of 2400 N. The joint therefore needs 3000 N of combined friction capacity. In millimeters and newtons,',
        math:'\\begin{aligned}p_{\\rm req}&=\\frac{3000}{0.125\\pi(32)(25)}\\approx9.55\\ \\mathrm{MPa}\\\\\\Delta T_{\\rm lim}&=\\frac{30-9.55}{0.40}\\ \\mathrm K\\approx51.1\\ \\mathrm K\\end{aligned}'},
      {text:'At 55 K the pressure is still 8 MPa, enough for either load alone. Together they exceed the available 2513 N. Waiting for complete loss of fit at 75 K would miss this earlier limit. Local slip can begin even sooner.'}
    ]},
  ],
  worked:[
    {title:'Check a key with unusable ends',prompt:'A shaft of diameter 40 mm transmits 120 N·m through one key 10 mm wide with loaded flank height 4 mm. Overall key length is 40 mm but only 32 mm transfers load. Determine nominal shear and bearing stresses.',
      steps:[
        {text:'The tangential force is 120000/20 = 6000 N.'},
        {text:'The available shear area is 10(32) = 320 mm². Nominal shear stress is 18.75 MPa.'},
        {text:'The bearing area is 4(32) = 128 mm². Average pressure is 46.875 MPa. Using the full key height or overall length would overstate the available flank area.'},
      ],check:'Flank pressure divided by shear stress equals the ratio of width to engaged height, here 2.5.'},
    {title:'Resolve lost motion after reversal',prompt:'An idealized coupling has 0.30° total angular free play between opposite flanks and elastic stiffness 1200 N·m/rad once engaged. The output is locked. How far must the input turn to go from +12 N·m to −12 N·m?',
      steps:[
        {text:'Unload the positive elastic twist of 12/1200 = 0.0100 rad. Cross the entire 0.30° clearance interval.'},
        {text:'Load the opposite flank to another 0.0100 rad in the reverse direction. The total travel magnitude is 0.0200 rad plus 0.30°, about 1.446°.'},
        {text:'The free play alone would describe a reversal at vanishing torque. The specified end torques add two elastic contributions.'},
      ],check:'As coupling stiffness tends to infinity, the predicted reversal travel approaches the full clearance.'},
    {
      title:"Local slip before the hub reaches its torque bound",
      prompt:"A cylindrical hub grips a 40 mm shaft over length L = 25 mm. At axial location x the pressure is p = 40 − 20x/L MPa, uniform around the circumference. Take μ = 0.10 with no axial force. A preliminary sticking model assumes uniform circumferential shear traction along the fit. At 150 N·m, can that traction field hold everywhere? Compare the torque at first local saturation in this model with the upper bound if every patch reaches its friction limit.",
      steps:[
        {text:"Use N and mm. The area is 1000π mm² and the moment arm is 20 mm everywhere. Uniform shear would require about 2.387 MPa.",math:"A=\\pi dL,\\qquad q=\\frac{150000}{20A}\\approx2.387\\ \\mathrm{N/mm^2}"},
        {text:"Compare q with the local limit. The low-pressure end can carry only 2 MPa. Uniform traction first reaches this limit at about 125.7 N·m.",math:"T_{\\rm first}=20(1000\\pi)(2)\\ \\mathrm{N\\,mm},\\qquad q_{\\rm lim}(x)=4-2x/L\\quad(\\mathrm{MPa})"},
        {text:"At 150 N·m the proposed field exceeds the local limit for x/L above about 0.806. This identifies where the uniform model fails. Predicting the slip region after redistribution would also require interface compliance."},
        {text:"The mean pressure is 30 MPa. If every patch reached its local limit, the mean shear would be 3 MPa. That gives an upper bound of about 188.5 N·m, above the applied torque.",math:"T_{\\rm bound}=20(1000\\pi)(3)\\ \\mathrm{N\\,mm}"},
      ],
      check:"A trial shear field proportional to pressure would need q/p ≈ 2.387/30 = 0.0796 everywhere. That is below μ, so the applied torque is compatible with at least one admissible traction distribution. This equilibrium check leaves the actual elastic distribution open.",
    },
  ],
  practice:[
    {kind:'number',label:'Key force',unit:'N',value:8000,abs:0.5,slips:[
        {value:4000,feedback:'The torque arm is half the stated diameter.'},
      ],prompt:'One parallel key acts near the surface of a 25 mm shaft transmitting 100 N·m. Find nominal tangential force.',hint:'Convert torque to N·mm and divide by shaft radius.',
      solution:[
        {text:'The torque is 100000 N·mm and the effective arm is 12.5 mm.'},
        {text:'Their ratio is 8000 N.'},
      ],check:'Multiplying by 0.0125 m recovers 100 N·m.'},
    {kind:'number',label:'Minimum effective length',unit:'mm',value:30,abs:0,context:'length limit',
      limitFeedback:{
        below:"The engaged face is too short. Multiply its height by your proposed length and the allowed bearing pressure. The resulting load capacity must reach 5400 N.",
        above:"Your proposed face can carry more than 5400 N. Use only the loaded height of the flank and solve for the length that just reaches the bearing limit."
      },slips:[
        {value:15,feedback:'This would require twice the specified engaged height at the same pressure.'},
      ],prompt:'A key carries 5400 N tangentially. Its loaded height on the limiting flank is 3 mm and the illustrative bearing limit is 60 MPa. Find the minimum effective length from bearing alone.',hint:'Solve the pressure condition using the engaged side height.',
      solution:[
        {text:'The required projected area is 5400/60 = 90 mm².'},
        {text:'Divide by 3 mm to obtain 30 mm of effective length.'},
      ],check:'The overall key may need to be longer if the ends do not carry load.'},
    {kind:'choice',correct:2,options:[
        {text:'Fit a wider parallel key with the same axial sliding freedom.',feedback:'That changes shear area but preserves the free axial motion.'},
        {text:'Increase the torsional stiffness of the flexible coupling.',feedback:'Torsional stiffness relates rotation to torque and gives no assured axial restraint here.'},
        {text:'Provide a thrust path to the housing in both directions.',feedback:'The gear needs both a local axial restraint and a route from the shaft to the housing.'},
      ],prompt:'A parallel key is intentionally free to slide along the shaft. A new helical gear adds axial thrust in both operating directions. Which change directly addresses the new load path?',hint:'Trace a force parallel to the shaft to a supporting feature and then to the frame.',
      solution:[
        {text:'A sliding key supplies no specified positive axial restraint.'},
        {text:'Locate the gear in both directions and identify which bearing arrangement takes the thrust. Check thermal expansion and fit compatibility separately.'},
      ],check:'An axial stop on only one side would leave the reverse load case unresolved.'},
    {kind:'number',label:'Ideal slip torque',unit:'N·m',value:50.265482,abs:0.02,slips:[
        {value:100.531,feedback:'The cylinder area uses diameter, but the torque arm is the radius.'},
      ],prompt:'A cylindrical fit has diameter 20 mm, engaged length 40 mm, uniform pressure 20 MPa and friction coefficient 0.10. Estimate its ideal gross sliding torque with no axial load.',hint:'Multiply friction traction by cylindrical area and shaft radius. Convert N·mm to N·m.',
      solution:[
        {text:'Friction traction is 2 N/mm². The cylindrical surface area is 800π mm².'},
        {text:'The torque is 2(800π)(10) N·mm = 50.27 N·m.'},
      ],check:'At the same pressure and length the torque scales with diameter squared.'},
  ],
  assignment:{title:'Choose how to secure a removable hub',brief:'A 30 mm shaft must transmit 90 N·m and an axial force of 1.30 kN. A removable keyed option has width 8 mm, loaded height 3.5 mm and effective length 32 mm, with illustrative shear and flank limits 40 and 60 MPa. An alternative cylindrical fit engages 40 mm. Its diametral interference ranges from 18 to 35 μm. A supplied elastic model gives 1.0 μm diametral compliance per MPa of pressure. Friction may range from 0.08 to 0.13.',
    deliverables:['Check the key and specify a separate axial load path. Find the minimum effective key length satisfying both nominal stress checks.','Compute the pressure range and combined friction demand. Check the most adverse fit and find the minimum diametral interference for the lower friction coefficient.','State whether changing only the lower interference limit can settle the design. Address removal and the maximum pressure case.'],
    review:[
        {text:'The key force is 6000 N. Shear is 23.44 MPa and flank pressure is 53.57 MPa. Shear requires 18.75 mm. Flank pressure requires at least 6000/(3.5 × 60) = 200/7 mm. A length of 28.57 mm still gives just over 60 MPa. In 0.01 mm increments, allow at least 28.58 mm of effective engagement. The stated 32 mm meets both limits. For example, let a shaft shoulder take thrust in one direction and a removable end plate take reverse thrust. A locating bearing must then pass the axial load from the shaft into the frame. The key checks do not size any of those parts.'},
        {text:'The supplied compliance gives 18 to 35 MPa pressure. Combined equivalent force is √(6000² + 1300²) = 6139 N. At 0.08 and 18 MPa the limiting value is only 5429 N. The lower corner fails.'},
        {text:'The required pressure at μ = 0.08 is about 20.36 MPa. Under the given diameter-based compliance this corresponds to about 20.36 μm of diametral interference at impending slip.'},
        {text:'At the high end, 35 MPa raises the hub hoop stress. An ideal axial breakaway screen using μ = 0.13 and zero transmitted torque gives 0.13 × 35 × π × 30 × 40 ≈ 17.15 kN. Actual removal depends on surface state, friction and temperature. Hub wall dimensions and strength data would be needed to assess elastic stress. For frequent removal the keyed option may be preferable if its shaft fatigue and axial retention checks are resolved.'},
      ]},
  readings:[
    {title:'Fairfield University ME 312, shaft attachments',url:'https://faculty.fairfield.edu/wdornfeld/ME312/ShaftsHam.pdf',lookFor:'Compare several ways of attaching rotating components to a shaft.'},
    {title:'University of Florida EML 2322L, mechanical power transmission',url:'https://web.mae.ufl.edu/designlab/Lab%20Assignments/EML2322L-Mechanical%20Power%20Transmission.pdf',lookFor:'Identify how a press fit locates a hub and develops a load path at the interface.'},
    {title:'Union College MER 419, shaft design',url:'https://rbb.union.edu/courses/mer419/content/data/Lectures/MER419%20L04%20Shaft%20Design.pdf',lookFor:'Track nominal shaft stresses and the effect of features needed to attach a hub.'},
  ],
} satisfies Week
