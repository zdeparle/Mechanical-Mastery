import figures from '../figures/solids/12'
import type {Week} from '../types'

export default {
  figures,
  id:'12', title:'Combined loads and thin pressure vessels',
  question:'Which loads act on the same tiny patch of a pressurized tube that also carries a torque?',
  goals:['Assemble one local stress tensor from section forces, bending and torsion.','Derive the hoop and axial membrane stresses of a thin closed cylinder and the stress in a sphere.','Distinguish pressure thrust carried by a wall from thrust routed through external ties.'],
  needs:['Axial, bending and torsional stress','Traction on a plane and principal stresses','Pressure as force per area'],workshop:'10-01',
  onPaper: {
    after:"Cut through the pressure boundary in two directions",
    title:"A warm cylinder between fixed end restraints",
    ask:"An ideal thin cylinder has mean radius 75 mm, wall thickness 1.5 mm and closed ends. A rigid frame holds the ends at their original separation and permits radial expansion. From an unstressed state the wall warms uniformly by 10 K and gauge pressure rises to 0.60 MPa. Use isotropic plane stress, E = 200 GPa, ν = 0.30 and α = 12 × 10⁻⁶ per kelvin. Neglect local bending, instability and changes of geometry. Find the signed axial wall stress and the frame force on each cap. At this pressure, what temperature rise gives zero axial stress?",
    steps:[
      {text:"The frame acts only axially. A longitudinal cut gives the hoop membrane stress. Axial force can also pass through the frame, so the unknown axial stress must satisfy the displacement constraint.",
        math:"\\sigma_\\theta=pr/t=30\\ \\mathrm{MPa}"},
      {text:"The axial strain combines the direct stretch, Poisson contraction and free thermal strain. With tension positive, zero total axial strain requires compression here.",
        math:"0=\\frac{\\sigma_x-\\nu\\sigma_\\theta}{E}+\\alpha\\Delta T,\\quad \\sigma_x=9-24=-15\\ \\mathrm{MPa}"},
      {text:"On the right end cap both the fluid and the compressed wall push outward. Use N and mm. The frame pushes each cap inward with about 21.2 kN.",
        math:"R=p\\pi r^2-\\sigma_x(2\\pi rt)=6750\\pi\\ \\mathrm N"},
      {text:"At the same pressure a 3.75 K rise would offset the Poisson contraction exactly. The wall would then carry no axial stress and the frame would carry just the pressure thrust.",
        math:"\\Delta T_*=\\nu\\sigma_\\theta/(E\\alpha)"},
    ],
    verify:"At 10 K the three axial strain contributions are −75, −45 and +120 microstrain. They sum to zero. A frame reaction equal only to the pressure thrust would leave a net expansion of 75 microstrain.",
  },
  sections:[
    {title:'Keep one point and one set of axes',steps:[
      {text:'Cut a member at a station and reduce all external loads on one side to force and moment at the centroid. Write down the coordinates of the material point of interest. A maximum transverse shear near a neutral axis and a maximum bending stress on an outer face generally belong to different points.'},
      {text:'With x along the member, y upward and positive bending compressing the top, sum compatible axial terms in a linear elastic section. For a circular member, torsion adds shear tangent to the circle. Specify a local circumferential direction before assigning its sign.',math:String.raw`\sigma_x=\frac{N}{A}-\frac{My}{I},\qquad \tau_{x\theta}=\frac{Tr}{J}`},
      {text:'If transverse shear is also present, resolve its local traction into the same basis before adding components. Apply a transformation or failure criterion to the combined tensor at that point. Repeat the process at other candidate locations.'},
    ]},
    {title:'Cut through the pressure boundary in two directions',steps:[
      {text:'Let p denote internal pressure minus external pressure. A thin cylindrical wall has mean radius r and thickness t much smaller than r. Far from ends and penetrations, idealize the in-plane stresses as uniform through the thickness. Use r for the fluid radius to leading order.'},
      {text:'Split a length L along a diametral plane. Pressure components normal to the cut sum to p times the projected rectangle 2rL. Two strips of wall carry the separating force. This gives the hoop stress.',math:String.raw`2\sigma_\theta tL=p(2rL),\qquad \sigma_\theta=\frac{pr}{t}`},
      {text:'Cut across a closed end next. The projected pressure thrust pπr² is carried by the wall ring of area approximately 2πrt if that is its only axial load path. A hemisphere has the same ring balance in any diametral plane.',math:String.raw`\sigma_x^{\rm closed}=\frac{pr}{2t},\qquad \sigma_{\rm sphere}=\frac{pr}{2t}`},
      {text:'If a separate tie system carries all end thrust, the pressure contribution to axial wall stress can vanish. Other restraints can impose axial stress through Poisson effects or imposed displacement. Trace the thrust through the actual connection before assigning an axial term.'},
    ]},
    {title:'Know what the membrane model leaves out',steps:[
      {text:'In a circular thin wall the area is about 2πrt and each element lies near radius r. Weighting that area by r² gives J ≈ 2πr³t. The two centroidal diameters share J equally by symmetry, so each bending inertia is J/2. Replacing r in the numerator of Tr/J by the mean radius gives the shear below. Its direction follows the applied torque.',math:String.raw`\tau_{x\theta}\simeq\frac{T}{2\pi r^2 t},\qquad I\simeq\pi r^3 t`},
      {text:'Radial stress changes across the wall with the fluid pressure and exterior traction. Its size relative to pressure-induced hoop stress is small for a thin wall under internal gauge pressure. Use plane stress as a membrane approximation and specify the pressure reference.'},
      {text:'A thick wall needs a through-thickness solution. External overpressure can cause instability. A nozzle, weld or sharp support can introduce local bending and concentration. The nominal calculation below is an educational model of load paths and cannot establish a pressure rating.'},
    ]},
  ],
  worked:[
    {title:'Combine axial load and bending before transformation',prompt:'At a circular shaft section N/A = +20 MPa. Positive bending produces 50 MPa at the extreme fibers in magnitude. A steady torque adds circumferential shear of 30 MPa at the surface. Find the greater in-plane principal stress at top and bottom. Ignore transverse shear.',steps:[
      {text:'The axial stresses at top and bottom are 20 − 50 = −30 MPa and 20 + 50 = +70 MPa. At each location the circumferential normal stress is zero.'},
      {text:'Use the local shear magnitude in the radius. At the top the larger value is −15 + √(15² + 30²) = 18.54 MPa.'},
      {text:'At the bottom it is 35 + √(35² + 30²) = 81.10 MPa. The greater principal tension occurs on the side where axial tension reinforces bending tension.'},
    ],check:'A compressive axial stress at the top can coexist with a positive principal stress because shear changes the principal directions.'},
    {title:'Track end thrust through tie rods',prompt:'An ideal cylinder has mean radius 80 mm, wall thickness 2 mm and pressure difference 0.60 MPa. Four external ties share all end thrust equally. Assume the barrel is free to change length, with no other axial force. Find nominal hoop stress and force per tie.',steps:[
      {text:'A diametral split gives 0.60(80)/2 = 24.0 MPa in hoop tension. The ties carry the end thrust and do not change this split balance.'},
      {text:'The axial pressure thrust is approximately 0.60π(80)² = 12064 N. Each tie carries about 3016 N in tension.'},
      {text:'Under the specified support model the axial wall stress due to thrust is zero. A wall carrying all thrust itself would instead carry about 12 MPa axially.'},
    ],check:'Adding the four tie forces recovers the projected pressure thrust. Adding a full closed-end wall stress as well would count that thrust twice.'},
    {
      title:"Which helical seam sees less opening?",
      prompt:"A thin closed tube of mean radius 160 mm and wall thickness 4 mm carries gauge pressure 2.00 MPa and torque 3072π N·m. All pressure thrust passes through the wall. Choose axial x and circumferential θ so this torque gives positive shear. Two seam directions have in-surface unit normals (0.8, +0.6) and (0.8, −0.6) in that basis. Test nominal tensile opening up to 55 MPa and absolute seam shear up to 18 MPa. What if the torque reverses? Use an undisturbed membrane field away from the ends.",
      steps:[
        {text:"Use N and mm. The pressure gives 80 MPa hoop tension and half that axially. The torque must be converted to N·mm.",math:"\\tau_{x\\theta}=\\frac{3072000\\pi}{2\\pi(160)^2(4)}=15\\ \\mathrm{MPa}"},
        {text:"For a unit normal (c, s) use tangent (−s, c). The two seam choices change the signs of the cs terms. Use MPa throughout.",math:"\\sigma_n=40c^2+80s^2+30cs,\\qquad \\tau_{nt}=15(c^2-s^2)+40cs"},
        {text:"The positive-s normal gives 68.8 MPa opening and +23.4 MPa shear, exceeding both screens. The negative-s normal gives 40.0 MPa opening and −15.0 MPa shear, inside both limits."},
        {text:"Reversing torque swaps the openings and swaps the shear magnitudes. Neither of these two orientations passes both torque directions. The comparison covers only the stated nominal traction screens."},
      ],
      check:"The traction on the passing face is (23, −36) MPa by direct matrix multiplication. Its squared magnitude is 1825 MPa², equal to 40² + 15².",
    },
  ],
  practice:[
    {kind:'number',label:'Hoop stress',unit:'MPa',value:32,abs:.02,prompt:'A thin cylinder has mean diameter 240 mm and thickness 3 mm. Inside and outside absolute pressures are 0.90 and 0.10 MPa. Find nominal hoop stress using the differential pressure.',
      hint:'First form the pressure difference. Use the mean radius in the membrane law.',slips:[{value:36,feedback:'This result omits the opposing outside pressure.'},{value:64,feedback:'This uses the diameter where the law calls for the radius.'}],
      solution:[{text:'The pressure difference is 0.80 MPa and the radius is 120 mm.'},{text:'The hoop stress is 0.80(120)/3 = 32.0 MPa.'}],check:'A sphere with this pressure difference, radius and wall thickness would have half the membrane tension per unit area.'},
    {kind:'choice',prompt:'An ideal closed cylinder initially carries all end thrust in its wall. A new set of ties carries half the thrust. Pressure and geometry remain fixed. Neglect other axial restraints. What changes in the membrane solution?',
      options:[{text:'Both axial and hoop stresses fall by half.',feedback:'The ties act axially. They do not support the pressure force on the longitudinal split.'},{text:'Axial stress halves and hoop stress is unchanged.',feedback:'Only the transverse end-cut balance now includes the tie forces.'},{text:'Hoop stress vanishes and axial stress halves.',feedback:'The two longitudinal wall strips still have to hold the cylinder together.'}],correct:1,
      hint:'Construct separate free bodies for a transverse end cut and a longitudinal split.',
      solution:[{text:'With no axial load other than pressure thrust, the wall now carries half the thrust across the same transverse cut area.'},{text:'The longitudinal balance still requires σθ = pr/t.'}],check:'If the ties carried the entire thrust the wall could still have substantial hoop tension.'},
    {kind:'number',label:'Axial stress at top',unit:'MPa',value:-15,abs:.02,prompt:'At a tube section the closed-end pressure term gives 25 MPa axial tension. Added axial force contributes another 5 MPa tension and bending compresses the top by 45 MPa. Find total axial stress at the top with tension positive.',
      hint:'All three terms act along the tube axis at the same point. Sum their signed contributions.',slips:[{value:75,feedback:'The bending contribution at this point is compressive. Assign it a negative sign.'}],
      solution:[{text:'The uniform axial terms give +30 MPa.'},{text:'At the top add −45 MPa, giving −15 MPa.'}],check:'At the opposite extreme the bending term reverses and the axial stress would be +75 MPa.'},
    {kind:'number',label:'Wall shear',unit:'MPa',value:10,abs:.01,prompt:'A thin circular tube of mean radius 50 mm and wall thickness 2 mm carries a torque of 100π N·m. Estimate nominal shear magnitude using the thin-wall approximation.',
      hint:'Use 2πr²t in the denominator when the torque is in N·mm.',slips:[{value:.01,feedback:'A torque in N·m requires a factor of 1000 before division by cubic millimeters.'}],
      solution:[{text:'The torque is 100000π N·mm. The denominator 2π(50²)(2) is 10000π mm³.'},{text:'Their ratio gives 10.0 N/mm², or 10.0 MPa.'}],check:'At unchanged wall thickness, doubling mean radius would reduce this stress by a factor of four.'},
  ],
  assignment:{title:'Check a tube carrying combined loading',brief:'An ideal closed circular tube with mean radius 100 mm and wall thickness 2 mm carries 1.20 MPa gauge pressure, an extra axial compression of 4π kN, positive bending of 0.4π kN·m and torque of 0.8π kN·m. The wall carries all pressure thrust. Neglect local effects and transverse shear. Use thin-wall properties.',
    deliverables:['Compute the wall area, bending inertia and pressure stresses. Identify the signed axial stress at the top and bottom.','Find circumferential shear and both in-plane principal stresses at both locations. Compare the two largest tensile values.','Describe exactly which stresses would change if independent ties took all pressure thrust while the extra loads remained on the wall.'],
    review:[
      {text:'Area is about 400π mm² and I about 2 × 10⁶π mm⁴. Hoop tension is 60 MPa and pressure alone gives 30 MPa axial tension. Extra compression subtracts 10 MPa and bending contributes ∓20 MPa. Top and bottom axial stresses are 0 and +40 MPa.'},
      {text:'Convert 0.8π kN·m to 800000π N·mm. Dividing by 2πr²t = 40000π mm³ gives 20 MPa shear magnitude. Use the axial stress, 60 MPa hoop stress and this shear at the same point to find principal stresses. Top principal values are 30 ± √1300, or 66.06 and −6.06 MPa. Bottom values are 50 ± √500, or 72.36 and 27.64 MPa. Bottom has the larger tensile value.'},
      {text:'Rerouting thrust removes 30 MPa from both axial stresses. They become −30 and +10 MPa. Hoop and torsional components remain fixed. The top principal stresses become 15 ± √2425 MPa and the bottom pair becomes 35 ± √1025 MPa. The major tension now lies closer to the hoop direction at each point because hoop stress exceeds axial stress by a larger amount at unchanged shear.'},
    ]},
  readings:[
    {title:'MIT 3.11, pressure vessels',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_pv/',lookFor:'Follow the two pressure cuts and find the axial force path assumed by each.'},
    {title:'University of Illinois, thin-walled pressure vessels',url:'https://mechref.engr.illinois.edu/sol/pressure.html',lookFor:'Compare the stress directions of cylindrical and spherical shells.'},
    {title:'MIT 2.001, multiaxial stress',url:'https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/resources/lec11/',lookFor:'Identify all traction components that belong to the same material point.'},
  ],
} satisfies Week
