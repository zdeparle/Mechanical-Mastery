import {reported} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Mechanics of materials · Midterm B', minutes:100,
  description:'Use small deformations and ideal connections as described. Keep axial thrust, torque and transverse load separate in each free body. Use positive normal stress for tension.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A flat splice transfers an axial 28 kN pull from one central strip into two overlapping covers. One cover carries 60% of the load through a 30 mm by 50 mm bonded patch. The other carries the rest through a 25 mm by 32 mm patch. Neglect peel. Find the larger of the two average adhesive shear stresses.',
      label:'Larger shear magnitude', unit:'MPa', value:14, abs:0.02,
      slips:[
        {value:11.2,feedback:'That is the stress on the larger patch. Calculate the force per area independently for both bonds.'},
        {value:28000/2300,feedback:'Pooling areas assumes the same stress on both patches. The force split has been specified separately.'},
      ],
      hint:'Write the two force shares in newtons before comparing their ratios to area.',
      solution:[
        {text:'The first interface spreads the larger share over a larger patch.',math:String.raw`\tau_1=\frac{0.60(28000)}{30(50)}=11.2\ \mathrm{MPa}`},
        {text:'The second interface carries less force but has much less area.',math:String.raw`\tau_2=\frac{0.40(28000)}{25(32)}=14.0\ \mathrm{MPa}`},
      ],
      check:'The recovered bond forces sum to 28 kN. Edge concentrations still cannot be recovered from these averages.',
    }},
    {week:'02',task:reported({
      kind:'number',
      prompt:'At the top of a uniaxial cycle, a 250 mm gauge length has extended 0.425 mm and the engineering stress is 210 MPa. A straight unloading trace reaches 90 MPa at 0.275 mm extension and continues with that slope to zero stress. Find the residual engineering strain in microstrain.',
      label:'Residual strain', unit:'με', value:650, abs:1,
      slips:[
        {value:1050,feedback:'That is the recovered part of the strain on unloading all the way from 210 MPa.'},
        {value:1100,feedback:'The second reading still includes a recoverable extension under 90 MPa.'},
      ],
      hint:'Determine the slope from the two unloading readings. Extrapolate to zero stress before dividing by the gauge length.',
      solution:[
        {text:'The measured extension decreases linearly with stress. The inverse slope includes the gauge length.',math:String.raw`\frac{\Delta L}{\Delta\sigma}=\frac{0.425-0.275}{210-90}=0.00125\ \mathrm{mm/MPa}`},
        {text:'At the lower reading the coupon still carries 90 MPa. Continue along the same unloading line until stress is zero. Only the remaining extension at that intercept is permanent.',math:String.raw`\Delta L_{\rm recovered}=90(0.00125)=0.1125\ \mathrm{mm}`},
        {text:'Subtract the remaining elastic recovery from the lower reading.',math:String.raw`\varepsilon_r=\frac{0.275-90(0.00125)}{250}=0.000650=650\ \mu\varepsilon`},
      ],
      check:'The unloading modulus is 200 GPa. Restoring a stress of 210 MPa would add 1050 microstrain to the residual.',
    },'length ratio')},
    {week:'03',task:{
      kind:'choice',
      prompt:'A stress-free uniform straight bar has constant positive thermal expansion coefficient. The left end is fixed and the right slides without axial resistance. Cross sections warm uniformly, with temperature change rising linearly from zero on the left to 40 K on the right. With no axial loads, what does the one-dimensional model predict?',
      correct:1,
      options:[
        {text:'The moving end induces a uniform tensile stress.',feedback:'A free end with no end force requires zero axial resultant there. Equilibrium makes that resultant constant.'},
        {text:'Axial stress stays zero and displacement varies quadratically with distance.',feedback:'The local free thermal strain grows linearly. Its integral is quadratic and the left end fixes the translation.'},
        {text:'Displacement varies linearly and a compressive stress grows toward the right end.',feedback:'A varying axial stress in this uniform section would require a distributed axial load.'},
        {text:'The fixed end prevents all expansion and stress follows the local temperature.',feedback:'One restraint fixes only translation. There is no second end restraint to enforce zero elongation.'},
      ],
      hint:'Separate what axial equilibrium determines from what the local strain law determines.',
      solution:[
        {text:'The free-end force and equilibrium fix the internal force everywhere.',math:String.raw`N(L)=0,\qquad dN/dx=0\quad\Rightarrow\quad N(x)=0`},
        {text:'Integrate thermal strain from the fixed end with temperature change measured in kelvins.',math:String.raw`u(x)=\int_0^x\alpha\,40s/L\,ds=20\alpha x^2/L`},
      ],
      check:'The total elongation is the same as for a uniform 20 K rise, even though the displacement profile differs.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A rigid bar carries a downward 15 kN load at x = 2 m. Three initially unstressed vertical rods support it from above at x = 0, 1 and 3 m with stiffnesses 10, 30 and 20 kN/mm respectively. A horizontal guide prevents sideways drift only. With small rotation and negligible bar weight, find the intermediate rod force at x = 1 m.',
      label:'Force at x = 1 m', unit:'kN', value:6, abs:0.015,
      slips:[
        {value:7.5,feedback:'This divides by total stiffness as if the rail could only translate. The load is offset from the elastic center.'},
        {value:5,feedback:'Equal force sharing satisfies vertical balance alone. Test moments and compatibility with a rigid tilted bar.'},
      ],
      hint:'Use vertical displacement a at x = 0 and slope b in mm per meter. Deflections at the rods are a, a + b and a + 3b.',
      solution:[
        {text:'A rigid bar can translate and rotate. Let a be its downward motion at x = 0 and b its slope in mm/m. Each rod extends by the local bar motion, then pulls upward in proportion to its stiffness.',math:String.raw`u(x)=a+bx,\qquad F_0=10a,\quad F_1=30(a+b),\quad F_3=20(a+3b)`},
        {text:'Write force balance in kN and moment balance about the left end in kN·m.',math:String.raw`60a+90b=15,\qquad 90a+210b=30`},
        {text:'The solution gives a = 0.10 mm and b = 0.10 mm/m. The x = 1 rod follows the bar at that point.',math:String.raw`F_1=30(a+b)=6.00\ \mathrm{kN}`},
      ],
      check:'The outer rods carry 1 and 8 kN. All three add to 15 kN and give 6 × 1 + 8 × 3 = 30 kN·m about the left end.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A 32 mm outside diameter tube with a 24 mm bore transmits 18 kW at 900 rpm, steadily and without losses. Find the maximum torsional shear stress magnitude in the circular section.',
      label:'Outer shear stress', unit:'MPa', value:600000/(Math.PI**2*1400), abs:0.06,
      slips:[
        {value:600000/Math.PI/(Math.PI*32**3/16),feedback:'That treats the tube as solid. The bore removes material from the polar moment.'},
        {value:600000/(Math.PI**2*1400)*.75,feedback:'That is the bore stress. The linear shear profile reaches its largest magnitude at the outside.'},
      ],
      hint:'Find the torque from power and angular speed in radians per second. Convert torque to N·mm for the section calculation.',
      solution:[
        {text:'The shaft turns 15 times per second. Torque is the rate of work divided by angular speed.',math:String.raw`T=18000/(30\pi)=190.99\ \mathrm{N\,m}`},
        {text:'The torsion formula for a circular annulus uses its polar moment and outside radius.',math:String.raw`\tau_{\max}=\frac{190986(16)}{\pi(32^4-24^4)/32}=43.423\ \mathrm{MPa}`},
      ],
      check:'The bore radius is three quarters of the outside radius. At equal torque the stress rises over a solid shaft by the factor 1/[1 − (3/4)⁴].',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A narrow beam in pure bending has gauges at heights 10 and 50 mm from the bottom. They read +300 and −100 microstrain, with tension positive. Assume plane sections, no thermal strain and linear elasticity. Which conclusion holds even with different unknown moduli at the two gauges?',
      correct:3,
      options:[
        {text:'The zero-strain line lies at 30 mm and the top gauge has the higher stress magnitude.',feedback:'A midpoint zero would need equal and opposite strains. Stress also depends on local modulus.'},
        {text:'The zero-strain line lies at 20 mm and the lower gauge is in compression.',feedback:'The lower gauge is extending. A zero crossing must be closer to the smaller magnitude reading.'},
        {text:'The zero-strain line lies at 40 mm and the lower stress magnitude is three times the upper.',feedback:'That stress ratio also requires equal local moduli, which the description does not ensure.'},
        {text:'The zero-strain line lies at 40 mm and the stress ratio needs both local moduli.',feedback:'A linear strain profile fixes the zero. The stress at each gauge also depends on the local material.'},
      ],
      hint:'Interpolate the two strains linearly. Ask what extra material information is needed to compare stresses.',
      solution:[
        {text:'The strain decreases by 400 microstrain over 40 mm.',math:String.raw`\varepsilon_x(y)=[300-10(y-10)]10^{-6}\quad (y\ \mathrm{in\ mm})`},
        {text:'At 40 mm the strain vanishes. The stress magnitude ratio is the strain ratio multiplied by a modulus ratio.',math:String.raw`\frac{|\sigma_{10}|}{|\sigma_{50}|}=3E_{10}/E_{50}`},
      ],
      check:'If the upper material were four times as stiff as the lower one, its stress magnitude would be greater despite the smaller strain.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A box beam has identical left and right webs. The top flange carries a compressive axial resultant of 55 kN at one station and 31 kN at a station 400 mm farther along. No other axial force enters the flange in between. With symmetric sharing and no torsion, what is the average longitudinal shear flow magnitude at each flange-to-web seam?',
      label:'Average flow per seam', unit:'N/mm', value:30, abs:0.04,
      slips:[
        {value:60,feedback:'This flow accounts for the entire flange. Two symmetric seams act simultaneously.'},
        {value:107.5,feedback:'The sum of the two compression magnitudes is not their change. Use signed axial resultants at the stations.'},
      ],
      hint:'Draw the isolated portion of flange. Compare the two end actions before dividing by a seam length.',
      solution:[
        {text:'The compression decreases, so the two seams together transfer 24 kN along the segment.',math:String.raw`|\Delta F|=|(-31000)-(-55000)|=24000\ \mathrm N`},
        {text:'Symmetry divides that transfer between two seams of equal length.',math:String.raw`\bar q=\frac{24000}{2(400)}=30.0\ \mathrm{N/mm}`},
      ],
      check:'The estimate fixes a length average. A concentrated load could still produce unequal flow at the two stations along one seam.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A tension coupon traces a closed cycle of nominal stress against engineering strain. Deformation is uniform and stored energy is the same at both endpoints. What does the positive area within the loop measure?',
      correct:0,
      options:[
        {text:'Cyclic energy loss per unit initial volume',feedback:'The closed integral of engineering stress against engineering strain gives net mechanical work per reference volume.'},
        {text:'Peak recoverable energy per unit original volume',feedback:'The area enclosed by the loop subtracts the work recovered. Peak recoverable energy depends on the return path.'},
        {text:'Total energy dissipated in the coupon per cycle',feedback:'The same loop can occur in a coupon twice as long. Total energy would also depend on its original volume.'},
        {text:'Residual engineering strain after a cycle',feedback:'Returning to the initial gauge strain leaves no cycle-to-cycle change in that strain. The area has stress units.'},
      ],
      hint:'Relate force times an increment of extension to the product of nominal stress and an increment of gauge strain.',
      solution:[
        {text:'Normalize work by initial cross section and length.',math:String.raw`\frac{P\,dL}{A_0 L_0}=\sigma_{\rm eng}\,d\varepsilon_{\rm eng}`},
        {text:'Integrate around one cycle. Stored energy is the same at both ends, leaving the positive net mechanical input as dissipation.'},
      ],
      check:'One pascal is one joule per cubic meter. The loop area has units of energy density.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A clamped rod and an axial spring are arranged in series between two fixed supports. They fit exactly with no force at the reference temperature. The rod then expands freely by 0.36 mm if released. Its axial stiffness is 60 kN/mm. The spring has stiffness 20 kN/mm and no thermal expansion. Both can carry compression. Find the magnitude of the resulting compressive reaction.',
      label:'Reaction magnitude', unit:'kN', value:5.4, abs:0.012,
      slips:[
        {value:21.6,feedback:'A perfectly rigid second restraint would require that load. Here the spring moves.'},
        {value:7.2,feedback:'The rod also shortens mechanically. The entire free growth does not go into spring compression.'},
      ],
      hint:'Use one common force and sum the amounts by which that force compresses the two elements.',
      solution:[
        {text:'The series pair shortens mechanically by the free growth, since total length stays constant.',math:String.raw`P/60+P/20=0.360\ \mathrm{mm}\quad(P\ \mathrm{in\ kN})`},
        {text:'The series stiffness is the reciprocal of total compliance.',math:String.raw`k_{\rm eq}=15\ \mathrm{kN/mm},\qquad P=15(0.36)=5.40\ \mathrm{kN}`},
      ],
      check:'Rod shortening of 0.09 mm and spring compression of 0.27 mm absorb all 0.36 mm of growth.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A fixed-end elastic circular shaft has two spans in series and a free right tip. The first span is 0.50 m long with GJ = 3000 N·m² and the second is 0.80 m long with GJ = 2400 N·m². A +180 N·m couple acts at the junction. What signed tip couple makes the tip rotation zero relative to the fixed left end?',
      label:'Tip couple', unit:'N·m', value:-60, abs:0.08,
      slips:[
        {value:-180,feedback:'This makes the first span torque vanish. The second would still twist under the tip couple.'},
        {value:-90,feedback:'This balances the junction-only twist against a tip couple acting on the second span alone. That couple also acts through the first.'},
      ],
      hint:'Cut each span and keep all applied torques to its right. The two signed twist contributions must cancel.',
      solution:[
        {text:'Cut one span at a time and keep the part to the right. The tip torque crosses both cuts. The junction couple crosses only the cut inside the first span.',math:String.raw`T_1-T_2=180\ \mathrm{N\,m},\qquad T_2=T`},
        {text:'Call the tip couple T. The internal torque driving the first span is 180 + T, and the second span carries T.',math:String.raw`\phi=\frac{(180+T)0.50}{3000}+\frac{T(0.80)}{2400}`},
        {text:'Set the total twist to zero. Collect all contributions of the tip couple.',math:String.raw`0=0.030+0.00050T\quad\Rightarrow\quad T=-60.0\ \mathrm{N\,m}`},
      ],
      check:'The two relative twists are +0.020 and −0.020 rad. Zero rotation of the tip does not imply zero stress along the shaft.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A homogeneous I-beam carries nonzero vertical shear. Compare levels just above and below the junction of a wide top flange and a narrow web. In the elementary section-average formula, what happens to magnitudes as the cut moves into the web? Ignore corner fields.',
      correct:2,
      options:[
        {text:'Flow falls in proportion to width. Average stress is continuous.',feedback:'The upper cap loses no finite area at this boundary. Its first moment is continuous.'},
        {text:'Flow falls to zero. Average stress also falls to zero.',feedback:'The upper flange has a finite first moment at the junction, and the web transmits its shear.'},
        {text:'Flow is continuous. Average stress rises as the section narrows.',feedback:'V, Q and I have the same limiting values. Dividing that flow by a smaller width increases average stress.'},
        {text:'Flow rises as the section narrows. Average stress rises by that same factor.',feedback:'The width enters the section-average stress expression after the calculation of flow.'},
      ],
      hint:'Track the limiting first moment of the cap, followed by the local width available to carry the flow.',
      solution:[
        {text:'Across a step in width the area added over an infinitesimal depth tends to zero. The cap first moment therefore approaches the same value.',math:String.raw`q=VQ/I`},
        {text:'The average stress is flow divided by the width at that level.',math:String.raw`\bar\tau_{\rm web}/\bar\tau_{\rm flange}=b_{\rm flange}/b_{\rm web}`},
      ],
      check:'This comparison of width averages leaves the detailed stress field near the reentrant corner unresolved.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A homogeneous, symmetric thin leaf spring has width 25 mm, thickness 4 mm and uniform elastic modulus 80 GPa. In pure bending, two marks 200 mm apart along the neutral line undergo a relative rotation of 0.060 rad. Find the bending moment magnitude about the axis parallel to the width. Assume constant curvature and negligible axial strain on the neutral line.',
      label:'Moment magnitude', unit:'N·m', value:3.2, abs:0.006,
      slips:[
        {value:6.4,feedback:'The surface distance is half the thickness. Using the full thickness doubles the stress inferred from curvature.'},
        {value:125,feedback:'The thickness is the dimension normal to this bending axis. Cubing the width would describe bending in the other plane.'},
      ],
      hint:'Infer curvature from the change in direction per unit neutral-line length, then apply the bending constitutive law.',
      solution:[
        {text:'Measure length in mm. The section inertia uses the cube of the thickness.',math:String.raw`\kappa=0.060/200=0.000300\ \mathrm{mm^{-1}},\qquad I=25(4^3)/12=133.33\ \mathrm{mm^4}`},
        {text:'Multiply by the flexural rigidity in N·mm².',math:String.raw`M=EI\kappa=80000(133.33)(0.000300)=3200\ \mathrm{N\,mm}=3.20\ \mathrm{N\,m}`},
      ],
      check:'The outer strain is 600 microstrain. A 48 MPa surface stress acting with the section modulus I/(2 mm) gives the same moment.',
    }},
  ],
} satisfies Assessment
