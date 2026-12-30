import figures from '../figures/solids/05'
import type {Week} from '../types'

export default {
  figures,
  id:'05', title:'Circular shafts in torsion',
  question:'How can a lighter drive shaft carry the same torque with less twist?',
  goals:['Construct a signed torque diagram from the loads on a transmission.','Derive the elastic stress field and twist for a solid or hollow circular shaft.','Choose a section by checking shear, angular displacement and mass independently.'],
  needs:['Equilibrium of couples','Polar second moment of area','Elastic shear modulus and radians'],workshop:'05-04',
  sections:[
    {title:'Follow the torque from station to station',steps:[
      {text:'Point the shaft axis from left to right. Count couples by the right-hand rule about that axis. At a cut, call T positive when the material on the right applies positive torque to the part on the left. Use equilibrium on either part, reversing the internal couple when you change faces.'},
      {text:'For a left-hand free body, T plus the external torques to the left of the cut sums to zero. Advancing the cut past an applied couple therefore changes T by the negative of that couple. An ideal radial bearing contributes no torque about the shaft. A fixed socket can supply a reaction couple.'},
      {text:'For steady rotation, the signed power delivered to a shaft at one station is torque times angular velocity. Convert revolutions per minute to radians per second. At standstill a shaft may carry torque while transmitting zero mechanical power.',math:String.raw`P=T_{\rm ext}\omega,\qquad \omega=\frac{2\pi n}{60}`},
    ]},
    {title:'Let the radius enter twice',steps:[
      {text:'Imagine a short segment of a uniform circular shaft in pure torsion. One end rotates relative to the other through dφ. At radius r the relative tangential shift is r dφ. Dividing by the segment length gives the small shear strain. The elastic stress follows from the shear modulus G.',math:String.raw`\gamma(r)=r\frac{d\phi}{dx},\qquad \tau(r)=G\gamma(r)`},
      {text:'The shear force on a little area contributes torque with another factor of r from its lever arm. Integrate over the section. A thin ring of radius r has area 2πr dr, so a circular tube with outside diameter D and bore d has the following polar second moment.',math:String.raw`T=\int_A r\tau\,dA=GJ\frac{d\phi}{dx},\qquad J=\int_A r^2\,dA=\frac{\pi}{32}(D^4-d^4)`},
      {text:'These formulas assume a homogeneous isotropic elastic circular section away from changes of section and torque introduction. Material at small radius contributes little to J per unit mass. Removing it at fixed outside size still reduces stiffness. Moving some material to larger radius can raise stiffness.'},
    ]},
    {title:'Check a local stress and an accumulated angle',steps:[
      {text:'Substitution gives a linear stress distribution through the material. Check each segment at its outside radius and use the absolute value to screen a shear magnitude. In a tube the inner wall also experiences shear.',math:String.raw`\tau(r)=\frac{Tr}{J},\qquad \phi_B-\phi_A=\int_A^B\frac{T(x)}{G(x)J(x)}\,dx`},
      {text:'Segments along a single path contribute signed twists in series. In a shaft fixed at both ends the net twist must vanish, which gives a compatibility equation for unknown support torques. Opposing twists can cancel even while both segments are stressed.'},
      {text:'Two coaxial components rigidly joined at both ends share a rotation. Each develops a torque proportional to GJ/L. The polar area integral gives the torsion constant for a circular ring or disk. A noncircular section can warp. A solid rectangle or a thin open section needs a different torsion constant and stress field. At a keyway also check the local stress concentration.'},
    ]},
  ],
  worked:[
    {title:'Walk past two power takeoffs',prompt:'A steady shaft turns at +600 rpm. The left motor delivers 9.425 kW. The next station extracts 3.142 kW and the last takes the balance. Neglect losses. Find both internal torques and the rotation of the right end relative to the left if each span has torsional stiffness 3000 N·m/rad.',steps:[
      {text:'The speed is 20π rad/s. Divide the station powers by this value. The three external couples are approximately +150, −50 and −100 N·m.'},
      {text:'The first left-hand free body needs an internal −150 N·m. Past the first takeoff it needs −100 N·m.'},
      {text:'Sum the internal torques divided by their span stiffnesses. The right end lags by 0.0833 rad, or about 4.77°.'},
    ],check:'The two ends rotate at the same steady angular speed. The lag is a constant difference in their angular positions.'},
    {title:'Divide torque between restrained ends',prompt:'A rigid disk is mounted between two shafts anchored to fixed walls. Their stiffnesses are 4 and 6 kN·m/rad. A +200 N·m couple acts on the disk. Find the disk rotation and the torque each shaft exerts on it.',steps:[
      {text:'Turning the disk positively winds up both shafts. Each opposes this motion. Write equilibrium using one common disk angle.',math:String.raw`200-(4000+6000)\phi=0`},
      {text:'The disk turns +0.0200 rad. The left shaft applies −80 N·m to the disk and the right shaft applies −120 N·m.'},
      {text:'Along the full left-to-right path the twists are +0.0200 and −0.0200 rad. Their sum gives zero relative rotation of the fixed walls.'},
    ],check:'The stiffer shaft carries more torque. Releasing it would more than double the disk rotation.'},
    {
      title:"A shaft with a sleeve and an end brake",
      prompt:"A 1.00 m solid circular shaft, 24 mm in diameter, is clamped at x = 0. A test sleeve applies a uniform +120 N·m of torque per meter along the shaft. An end brake applies −40 N·m at x = 1 m. Define positive rotation by the right-hand rule about increasing x. Use static elastic torsion with G = 80 GPa. Every section must stay within 9 mrad of the clamp, with nominal surface shear at most 32 MPa. Is an angle reading at the free end sufficient?",
      steps:[
        {text:"At a cut the torque driving the remaining right segment is the distributed contribution to its right plus the brake torque. Use this signed total in the twist law, with x in meters.",math:"T(x)=120(1-x)-40=80-120x\\quad(\\mathrm{N\\,m})"},
        {text:"The largest absolute torque is 80 N·m at the clamp. The shear screen passes.",math:"J=\\pi(0.024)^4/32,\\qquad \\tau_{\\max}=80(0.012)/J\\approx29.47\\ \\mathrm{MPa}"},
        {text:"Integrate from the fixed end. The rate of change of angle vanishes where the two right-side torques cancel, at x = 2/3 m.",math:"\\phi(x)=\\frac{80x-60x^2}{GJ},\\qquad GJ\\approx2605.76\\ \\mathrm{N\\,m^2}"},
        {text:"The free end rotates about 7.68 mrad, but the interior peak is about 10.23 mrad. The last third of the shaft twists back toward the clamp orientation. The full angle requirement fails."},
      ],
      check:"The positive triangle under the torque diagram has area 80/3 N·m². The negative triangle contributes −20/3 N·m². Their sum is only 20 N·m², explaining why the peak twist exceeds the end reading by a factor of 4/3.",
    },
  ],
  practice:[
    {kind:'number',prompt:'A 20 mm solid circular shaft carries 80 N·m in pure torsion. Find the magnitude of the nominal surface shear.',label:'Surface shear',unit:'MPa',value:50.92958,abs:.05,
      hint:'Convert the torque to N·mm and evaluate the stress at a radius of 10 mm.',slips:[{value:101.859,feedback:'The lever arm in Tr/J is the outside radius. The diameter is twice that length.'}],
      solution:[{text:'The polar second moment is π(20 mm)⁴/32 = 15708 mm⁴.'},{text:'Use 80000 N·mm times 10 mm divided by J to obtain 50.93 MPa.'}],check:'At a radius of 5 mm the same cut carries half that shear stress.'},
    {kind:'choice',prompt:'Only the shear modulus of a uniform solid shaft doubles. The same torque is applied by a dead weight and the opposite end stays fixed. Which statement follows within linear elasticity?',
      options:[{text:'Stress and twist both halve.',feedback:'Equilibrium still demands the same torque with the same geometry.'},{text:'Stress stays the same and twist halves.',feedback:'The shear strain falls by half at every radius. Multiplying it by twice the modulus preserves stress.'},{text:'Stress doubles while twist stays fixed.',feedback:'This would describe imposed rotation. Here the applied torque is prescribed.'}],correct:1,hint:'Identify whether the loading device prescribes torque or an angle.',
      solution:[{text:'For one shaft with a known torque the stress is Tr/J. The modulus cancels.'},{text:'The relative rotation is TL/(GJ), so it falls to half.'}],check:'The same conclusion need not hold for two shafts sharing a load if the modulus of only one changes.'},
    {kind:'number',prompt:'A tube has outside diameter 32 mm and bore 24 mm. Its outside shear magnitude is 48 MPa. Find the shear magnitude at the inner wall.',label:'Inner shear',unit:'MPa',value:36,abs:.02,
      hint:'Take a ratio of stresses at the same cut to cancel torque and polar moment.',slips:[{value:0,feedback:'There is no material at the center. The inner wall is still 12 mm from the center.'}],
      solution:[{text:'The ratio of inner to outer radii is 12/16.'},{text:'The stress at the bore is 48(12/16) = 36 MPa.'}],check:'As the bore approaches the outside radius, stresses at the two walls approach one another for a specified outside stress.'},
    {kind:'number',prompt:'Two adjacent segments have equal length 0.40 m and equal GJ of 1600 N·m². In left-to-right order internal torques are +100 and −60 N·m. Find the signed end rotation relative to the left end.',label:'Relative angle',unit:'rad',value:.01,abs:.00002,
      hint:'Compute each signed twist and add them in the same traversal direction.',slips:[{value:.04,feedback:'Adding twist magnitudes loses the reversal of torque at the junction.'}],
      solution:[{text:'The first segment contributes +0.0250 rad. The second contributes −0.0150 rad.'},{text:'The right end is +0.0100 rad ahead of the left end.'}],check:'The largest rotation relative to the left end occurs at the junction.'},
  ],
  assignment:{title:'Trade a solid shaft for a tube',brief:'A 750 mm shaft carries a constant 110 N·m between two couplings. Available sections in mm are a solid 24, a tube of outside diameter 26 with bore 16, and a tube of outside diameter 28 with bore 18. All have G = 78 GPa and density 7800 kg/m³. Use illustrative limits of 42 MPa nominal shaft shear and 1.30° total lag across the transmission. Treat the couplings as rigid until their measured lag is supplied. Ignore end details and shaft weight in the stress model.',
    deliverables:['Tabulate polar moment, outside shear, lag and mass for each option. Keep radians until the final comparison.','Recommend the lightest passing option. Identify the controlling requirement and find the maximum torque it permits under both checks.','State which conclusion changes if an additional 0.15° of coupling lag is measured at the design torque. Name a local effect still missing.'],
    review:[
      {text:'In the stated order J is about 32572, 38430 and 50038 mm⁴. The stresses are 40.53, 37.21 and 30.78 MPa. All three pass nominal shear.'},
      {text:'The lags are 1.861°, 1.577° and 1.211°. The masses are 2.646, 1.930 and 2.114 kg. Only the larger tube passes both checks. The lightest section on the list misses the lag limit.'},
      {text:'At fixed geometry both stress and twist scale with torque. For the larger tube multiply 110 N·m by the smaller of 42/30.78 and 1.30/1.211, using unrounded values. Lag limits it to about 118.1 N·m. The shear limit alone would allow about 150.1 N·m.'},
      {text:'At 110 N·m the measured coupling lag raises the total to about 1.361° for the larger tube. None meets the complete transmission limit. Stress concentration at a coupling shoulder remains unexamined.'},
    ]},
  readings:[
    {title:'MIT 2.001, torsion',url:'https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/resources/lec22/',lookFor:'Trace the circular section kinematics that connect strain and twist.'},
    {title:'University of Illinois, shear stress and strain in torsion',url:'https://mechref.engr.illinois.edu/sol/torsion.html',lookFor:'Compare a torque diagram with the accumulated angle from the same loads.'},
    {title:'MIT 3.11, shear and torsion',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_torsion/',lookFor:'Check the assumptions behind using a polar moment in a torsion calculation.'},
  ],
} satisfies Week
