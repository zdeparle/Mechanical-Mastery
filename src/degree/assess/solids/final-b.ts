import {reported} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Mechanics of materials · Final B', minutes:160,
  description:'Work from the load path to the requested measurement. Keep engineering shear strain distinct from tensor shear, and distinguish a material limit from loss of stability. Use small-strain linear elasticity where applicable.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'A straight beam spans level simple supports. Under proportional loading its sag profile scales linearly. With x from the left and displacement positive upward, the slope is negative up to 0.44L and positive beyond. The largest bending moment occurs at 0.35L. Where is first contact with a horizontal obstruction beneath the full span?',
      correct:1,
      options:[
        {text:'At 0.35L, where the sagging moment is greatest',feedback:'The greatest sagging moment gives the largest positive curvature. A deflection extremum requires a slope condition.'},
        {text:'At 0.44L, where slope changes sign',feedback:'The change in slope sign locates the lowest point. Proportional loading scales the elastic shape until contact.'},
        {text:'At 0.50L, midway between the simple supports',feedback:'Equal support elevations do not guarantee symmetric loading or a symmetric deflection curve.'},
        {text:'At whichever support carries the greater reaction',feedback:'The ideal supports prevent vertical displacement there. The obstruction sits below the original span.'},
      ],
      hint:'A horizontal obstruction first meets the lowest point on the scaled curve. Check the signs on either side of each candidate.',
      solution:[
        {text:'The displacement decreases up to 0.44L and increases afterward. That gives the global minimum for the measured shape.',math:String.raw`y'(0.44L)=0,\qquad y(0.44L)<y(0)=y(L)`},
        {text:'Under proportional loading the minimum remains at this coordinate until contact changes the support conditions. The moment locates curvature through EI.'},
      ],
      check:'A tilted obstruction would require minimizing the clearance between two profiles. Its contact point could shift.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'An otherwise unloaded cantilever of length 1.5 m and EI = 45 kN·m² carries a downward point force of 4 kN at x = 1.0 m from the clamp. A rigid prop at the tip initially has a 3 mm gap below the beam. By compatibility using bending flexibility alone, find the positive upward reaction after loading.',
      label:'Prop reaction', unit:'kN', value:(4*3.5/(6*45)-.003)*3*45/1.5**3, abs:0.004,
      slips:[
        {value:4*3.5/(6*45)*3*45/1.5**3,feedback:'This holds the tip at its original elevation. It may travel down through the gap before contact.'},
        {value:4/1.5,feedback:'That moment balance omits the clamp moment. Prop force follows from closure of the gap.'},
      ],
      hint:'Release the prop. A unit tip load extends the virtual moment diagram to the tip, while the real moment vanishes beyond the load.',
      solution:[
        {text:'The released tip displacement follows from the product of the real and unit-load diagrams over the first meter.',math:String.raw`\delta_0=\frac{4}{45}\int_0^1(1-x)(1.5-x)\,dx=0.051852\ \mathrm m`},
        {text:'Contact occurs. The tip flexibility is L³/(3EI). The reaction removes only the displacement in excess of the gap.',math:String.raw`R=\frac{0.051852-0.003}{1.5^3/(3\cdot45)}=1.954\ \mathrm{kN}`},
      ],
      check:'The reaction is positive and smaller than the applied force. The net downward tip movement is 3 mm.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A clevis transfers 36 kN from its central lug to two cheeks through a 20 mm pin. The left and right cheeks are 4 and 8 mm thick. Strain measurements establish that the thinner cheek receives 40% of the force. Using projected bearing area only, by how much does its compressive bearing magnitude exceed the thicker cheek’s?',
      label:'Difference in bearing magnitudes', unit:'MPa', value:45, abs:0.06,
      slips:[
        {value:112.5,feedback:'Equal splitting of total load conflicts with the measured partition.'},
        {value:180,feedback:'This is the thinner cheek pressure alone. Subtract the compressive magnitude on the thicker cheek.'},
      ],
      hint:'For each side, use its measured share and its own projected bearing area. Compare the two positive magnitudes.',
      solution:[
        {text:'The thin cheek carries 14.4 kN while the thick cheek carries 21.6 kN.',math:String.raw`p_L=\frac{14400}{20(4)}=180\ \mathrm{MPa},\quad p_R=\frac{21600}{20(8)}=135\ \mathrm{MPa}`},
        {text:'The difference is positive even though the thin cheek takes less load.',math:String.raw`p_L-p_R=180-135=45\ \mathrm{MPa}`},
      ],
      check:'Multiplying each pressure by its projected area and summing gives the measured total of 36 kN.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'In plane stress, σx = 30 MPa and σy = −90 MPa. The normal of the larger principal stress lies 15° clockwise from +x. Find the signed τxy, with positive shear on the positive x face acting toward +y.',
      label:'Shear stress', unit:'MPa', value:-60/Math.sqrt(3), abs:0.055,
      slips:[
        {value:60/Math.sqrt(3),feedback:'A clockwise angle is negative in this axis convention. The shear sign tracks the double-angle sine.'},
        {value:-60*Math.tan(Math.PI/12),feedback:'Stress transformation uses twice the physical rotation angle.'},
      ],
      hint:'The rotated face carries no tangential traction. Set that expression to zero at the signed angle.',
      solution:[
        {text:'The principal direction is a plane normal. A clockwise rotation makes its signed angle negative. Project the traction onto the perpendicular tangent and set that component to zero.',math:String.raw`n=(\cos\theta,\sin\theta),\qquad s=(-\sin\theta,\cos\theta),\quad s^T\boldsymbol\sigma n=0`},
        {text:'Let θ = −15°. In the rotated axes, the transformed shear must vanish.',math:String.raw`0=-\frac{\sigma_x-\sigma_y}{2}\sin2\theta+\tau_{xy}\cos2\theta`},
        {text:'The coefficient of sine is 60 MPa in magnitude. Solve for the signed shear.',math:String.raw`\tau_{xy}=60\tan(-30^\circ)=-34.64\ \mathrm{MPa}`},
      ],
      check:'The rotated normal stress is −30 + √(60² + 34.64²) ≈ 39.28 MPa, above both original normal stresses.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'Four strain grids sample the same uniform small in-plane strain state. Their readings at 0°, 90°, +45° and −45° are +260, −40, +350 and −50 microstrain respectively. Every grid has the same unknown additive offset. Only the +45° channel may have a further additive error. What signed correction must be added to its reading to restore consistency while retaining the common offset?',
      options:[
        {text:'+40 microstrain', feedback:'The diagonal mean already exceeds the axial mean by 40 microstrain. A positive correction would increase that discrepancy.'},
        {text:'−40 microstrain', feedback:'The mean error is 40 microstrain. Changing just one of the two diagonal readings by −40 changes their mean by only −20.'},
        {text:'+80 microstrain', feedback:'This is the excess in the recorded sum. To restore the trace, add the opposite of that excess.'},
        {text:'−80 microstrain', feedback:'Only one diagonal reading is in error beyond the shared shift. The entire excess in the diagonal sum must come out of that channel.'},
      ],
      correct:3,
      hint:'Compare the sums from two perpendicular directions before and after rotating the axes. How many copies of the common offset appear in each sum?',
      solution:[
        {text:'For a small-strain tensor the two normal strains on any orthogonal axes sum to its trace. Each pair of readings adds the same two copies of the offset b.', math:'r_0+r_{90}=\\varepsilon_x+\\varepsilon_y+2b=220\\ \\mu\\varepsilon'},
        {text:'Let c denote the correction to add to the suspect channel. The diagonal pair must give that same sum.', math:'350+c-50=220\\quad\\Rightarrow\\quad c=-80\\ \\mu\\varepsilon'},
      ],
      check:'After correction the diagonal readings are +270 and −50 microstrain. Both perpendicular pairs now average +110 microstrain. The true mean strain still depends on the common offset.',
    }},
    {week:'02',task:reported({
      kind:'number',
      prompt:'A 75 mm extensometer spans two zones of a coupon. One 15 mm zone averages 2200 microstrain and the rest averages 450 microstrain. Both ends also translate to the right by the same rigid-body movement of 0.30 mm. Find the strain indicated by the extensometer in microstrain.',
      label:'Gauge strain', unit:'με', value:800, abs:1,
      slips:[
        {value:1325,feedback:'This averages two strain readings without accounting for the different zone lengths.'},
        {value:4800,feedback:'The same rigid translation of both ends cancels in the measured separation.'},
      ],
      hint:'Calculate each zone’s contribution to the change of separation, then divide the sum by the full original gauge length.',
      solution:[
        {text:'The short zone contributes 0.033 mm and the long zone contributes 0.027 mm.',math:String.raw`\Delta L=(15\cdot2200+60\cdot450)10^{-6}=0.060\ \mathrm{mm}`},
        {text:'The rigid-body movement is common to both ends. Only the relative motion changes the length.',math:String.raw`\bar\varepsilon=0.060/75=0.000800=800\ \mu\varepsilon`},
      ],
      check:'Although the short zone occupies only one fifth of the length, it supplies over half the gauge extension.',
    },'length ratio')},
    {week:'12',task:{
      kind:'number',
      prompt:'A thin cylinder with closed ends has mean radius 60 mm, thickness 1.5 mm and pressure difference 2 MPa, larger inside. The barrel carries all end thrust. A torque also creates 15 MPa in-plane shear between axial and hoop directions. Find the larger in-plane principal stress in the wall away from end effects. Ignore radial stress.',
      label:'Larger principal stress', unit:'MPa', value:85, abs:0.08,
      slips:[
        {value:80,feedback:'The hoop stress is a normal component. The added torsional shear changes the principal directions and magnitudes.'},
        {value:95,feedback:'Principal stress uses the radius of the stress circle. Adding shear directly to the hoop stress ignores the axial component.'},
      ],
      hint:'Recover the two membrane stresses first. Use them as the diagonal entries of one plane stress tensor.',
      solution:[
        {text:'Split the shell lengthwise to expose the pressure on a projected rectangle. Then cut across the circumference to balance the pressure on an end disk. Both use thin-wall areas.',math:String.raw`2tL\sigma_\theta=2prL,\qquad 2\pi rt\sigma_z=p\pi r^2`},
        {text:'The longitudinal cut gives the hoop component. End equilibrium gives half that amount axially.',math:String.raw`\sigma_\theta=pr/t=80\ \mathrm{MPa},\qquad \sigma_z=pr/(2t)=40\ \mathrm{MPa}`},
        {text:'The stress circle has mean 60 MPa and radius 25 MPa.',math:String.raw`\sigma_1=60+\sqrt{20^2+15^2}=85.0\ \mathrm{MPa}`},
      ],
      check:'The other in-plane principal stress is 35 MPa. Their product is the determinant 80 × 40 − 15² in squared megapascals.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A straight tension tie spans two supports. During a uniform temperature rise, a positioning system increases the support separation by exactly the tie’s free thermal growth. The tie began stress-free and remains aligned. What happens to its total and mechanical axial strains? Assume small changes and a positive expansion coefficient.',
      correct:2,
      options:[
        {text:'Total strain is zero. Mechanical strain is zero.',feedback:'The ends move apart. Their separation change gives a positive total engineering strain.'},
        {text:'Total strain is the free thermal strain. Mechanical strain has that same value.',feedback:'Mechanical strain is only the part left after subtracting the free thermal contribution.'},
        {text:'Total strain is the free thermal strain. Mechanical strain is zero.',feedback:'The supports prescribe precisely the unconstrained growth, so no elastic extension must be supplied.'},
        {text:'Total strain is zero. Mechanical strain cancels the free thermal strain.',feedback:'That cancellation would require fixed separation. The supports here move apart.'},
      ],
      hint:'Compare the actual change in support separation with the change that the released tie would undergo.',
      solution:[
        {text:'The prescribed elongation divided by initial length is the total strain.',math:String.raw`\varepsilon_{\rm tot}=\Delta L/L=\alpha\Delta T`},
        {text:'Mechanical strain is the difference between the total and free components.',math:String.raw`\varepsilon_{\rm mech}=\varepsilon_{\rm tot}-\alpha\Delta T=0,\quad \sigma=0`},
      ],
      check:'If the supports instead moved only half as far, a tie able to sustain compression would develop negative mechanical strain.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'At a point on the free surface of a loaded member the plane stress components are σx = 150 MPa, σy = 50 MPa and τxy = 50 MPa. All loads will be scaled by the same positive factor. With a tensile yield strength of 300 MPa, what factor gives first yield at this point according to von Mises?',
      label:'Load multiplier', unit:'', value:300/Math.sqrt(25000), abs:0.003,
      slips:[
        {value:2,feedback:'This compares the largest original normal component with the yield strength. The other normal stress and the shear enter the criterion.'},
        {value:300/(100+Math.sqrt(5000)),feedback:'The largest principal stress here also gives the largest principal separation from zero. That separation is the Tresca measure.'},
      ],
      hint:'Construct the plane-stress equivalent stress. Under proportional loading every component scales by the same factor.',
      solution:[
        {text:'Use consistent stress units in the quadratic invariant.',math:String.raw`\sigma_{\rm v}^2=150^2-150(50)+50^2+3(50)^2=25000\ \mathrm{MPa^2}`},
        {text:'The positive square root scales linearly with applied load.',math:String.raw`\lambda=300/\sqrt{25000}\approx1.8974`},
      ],
      check:'A multiplier of 1.8973 gives a local von Mises stress just under 300 MPa. At 1.8974 it is already above yield. A different point or load sequence could govern the member.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A perfectly straight pin-ended column has Euler stress 110 MPa for its first mode. A proposal cuts its length in half without changing material or section. The material is linear elastic to 260 MPa. Local wall effects are excluded. Which conclusion survives the change?',
      correct:0,
      options:[
        {text:'The 440 MPa elastic estimate lies outside the material model.',feedback:'Halving length raises the elastic expression fourfold, past the stated proportional limit.'},
        {text:'The new elastic instability stress is 220 MPa, inside the linear range.',feedback:'Euler stress varies inversely with length squared.'},
        {text:'The actual column first loses stability at precisely 260 MPa.',feedback:'The proportional limit says where the constant-modulus assumption fails. It gives no instability eigenvalue for the nonlinear response.'},
        {text:'The initially straight column has a new critical stress of 440 MPa.',feedback:'Straightness removes an imperfection, but it does not maintain the elastic stress–strain relation beyond its stated range.'},
      ],
      hint:'Scale the ideal elastic result by the change in effective length. Compare the result with the constitutive range.',
      solution:[
        {text:'For a given section and modulus the length enters quadratically.',math:String.raw`\sigma_{\rm E,new}=110(L/(L/2))^2=440\ \mathrm{MPa}`},
        {text:'The predicted elastic bifurcation lies above 260 MPa. Further prediction requires material response beyond that point.'},
      ],
      check:'A valid scaling of the mathematical expression can produce a value outside the physical range of that expression.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'Two parallel linear elastic bars run from a fixed wall to a rigid plate. A guide allows only axial translation and carries no axial force. Bar A has stiffness 18 kN/mm and tensile preload 2.5 kN. Bar B has stiffness 42 kN/mm and compressive preload 2.5 kN. Pull the plate away from the wall with 12 kN. Both bars remain attached and stable. Find the final force in B, positive in tension.',
      label:'Final force in B', unit:'kN', value:5.9, abs:0.008,
      slips:[
        {value:8.4,feedback:'That is the tensile increment in B. Its initial compressive force still enters the final resultant.'},
        {value:10.9,feedback:'The starting force in B is negative in the specified convention.'},
      ],
      hint:'Apply the common increment of displacement to both bars and add each signed preload afterward.',
      solution:[
        {text:'The original forces balance. The additional 12 kN acts against the sum of the two incremental stiffnesses.',math:String.raw`\Delta=\frac{12}{18+42}=0.200\ \mathrm{mm}`},
        {text:'The increment in B first removes its compression and then develops tension.',math:String.raw`F_B=-2.50+42(0.200)=+5.90\ \mathrm{kN}`},
      ],
      check:'Bar A finishes at 6.10 kN tension, so the two final forces add to the applied 12 kN.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'A beam spans 1.2 m from a fixed-height pin on the left to a roller on the right. Both supports start level. The roller settles 2 mm. Take x positive to the right and y positive upward. In small-deflection theory, pure bending then gives a constant curvature κ = d²y/dx² = +0.012 m⁻¹. Find the signed height of the midpoint relative to the original support line.',
      label:'Midpoint displacement', unit:'mm', value:-3.16, abs:0.005,
      slips:[
        {value:-2.16,feedback:'This gives the midpoint displacement relative to the settled chord. Include the movement of that chord.'},
        {value:1.16,feedback:'Positive curvature puts a sagging interior below the chord when displacement is positive upward.'},
      ],
      hint:'Superpose a straight line through the settled supports and the constant-curvature displacement relative to that line.',
      solution:[
        {text:'The chord has a midpoint elevation of −1 mm. A constant curvature contributes a parabola with zero displacement at both chord endpoints.',math:String.raw`y(x)=-0.002x/L+\tfrac12\kappa x(x-L)\quad (\mathrm m)`},
        {text:'Evaluate at half span and convert to millimeters.',math:String.raw`y(L/2)=-0.001-0.012(1.2)^2/8=-0.00316\ \mathrm m=-3.16\ \mathrm{mm}`},
      ],
      check:'The linear settlement term has zero curvature. It changes the beam elevation without altering the prescribed moment.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'Double the diameter of a solid circular shaft in elastic torsion, keeping free length, shear modulus and nonzero relative end rotation fixed. How do the required torque and maximum shear stress magnitudes change?',
      correct:2,
      options:[
        {text:'Torque increases eightfold and shear stress stays fixed.',feedback:'A fixed stress limit would yield that scaling. Here the prescribed quantity is rotation.'},
        {text:'Torque increases sixteenfold and shear stress falls by a factor of eight.',feedback:'The one-over-diameter-cubed stress scaling assumes unchanged torque. Torque changes in this test.'},
        {text:'Torque increases sixteenfold and shear stress doubles.',feedback:'Twist per length stays fixed. The polar moment rises sixteenfold and strain at the doubled radius doubles.'},
        {text:'Torque increases fourfold and shear stress doubles.',feedback:'Torque stiffness uses the polar moment, which scales with the fourth power of diameter.'},
      ],
      hint:'Use the prescribed twist per unit length to write torque and surface strain separately.',
      solution:[
        {text:'A solid circular section has polar moment proportional to the fourth power of diameter.',math:String.raw`T=GJ\phi/L,\qquad T_2/T_1=2^4=16`},
        {text:'At fixed rotation the outside displacement per unit length scales with radius.',math:String.raw`\tau_{\max}=G(d/2)\phi/L,\qquad\tau_2/\tau_1=2`},
      ],
      check:'Inserting the new torque and radius into Tr/J gives the same doubling of surface stress.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A thin component has σx = +80 MPa and σy = −20 MPa in plane stress. A measurement gives the larger in-plane principal stress as 95 MPa. Recover the magnitude of τxy.',
      label:'Shear stress magnitude', unit:'MPa', value:Math.sqrt(1725), abs:0.06,
      slips:[
        {value:65,feedback:'This is the circle radius. It includes the half-difference of the two normal stresses as well as shear.'},
        {value:15,feedback:'The increase over σx is not the shear component. The principal value depends on the square root of a sum of squares.'},
      ],
      hint:'Locate the center of the in-plane stress circle. Use the known principal value to find its radius.',
      solution:[
        {text:'The mean normal stress is 30 MPa. The radius extends to the measured principal value.',math:String.raw`R=95-(80-20)/2=65\ \mathrm{MPa}`},
        {text:'Subtract the squared half-difference before taking the positive root.',math:String.raw`|\tau_{xy}|=\sqrt{65^2-50^2}=\sqrt{1725}=41.53\ \mathrm{MPa}`},
      ],
      check:'The other in-plane principal stress is −35 MPa. Either sign of shear preserves both principal values.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A homogeneous rectangular section of width 30 mm and depth 60 mm carries compression and bending about its horizontal centroidal axis. The measured longitudinal stress is −54 MPa at the top and +18 MPa at the bottom. Assume a linear stress profile. Find the bending moment magnitude about that centroidal axis.',
      label:'Moment magnitude', unit:'N·m', value:648, abs:0.6,
      slips:[
        {value:972,feedback:'The top stress includes uniform compression. Use only the part antisymmetric about the centroid for bending.'},
        {value:1296,feedback:'The surface-to-surface difference is twice the bending component at one face.'},
      ],
      hint:'Separate the mean of the face stresses from their half-difference. Only one part creates a moment about the centroid.',
      solution:[
        {text:'The uniform stress is −18 MPa. The bending stress reaches 36 MPa in magnitude at each face.',math:String.raw`|\sigma_b|=(18-(-54))/2=36\ \mathrm{MPa}`},
        {text:'Multiply this component by the elastic section modulus.',math:String.raw`M=|\sigma_b|\frac{bh^2}{6}=36\frac{30(60)^2}{6}=648000\ \mathrm{N\,mm}=648\ \mathrm{N\,m}`},
      ],
      check:'The uniform component corresponds to 32.4 kN compression. Adding it back to ±36 MPa restores the measured face stresses.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'An isotropic plate under plane stress has known elastic constants. A rosette measures strains along 0°, 90° and 180° relative to x, with no thermal strains. What remains undetermined by those measurements?',
      correct:0,
      options:[
        {text:'The in-plane shear stress',feedback:'Opposite gauge directions sample the same normal strain. These grids have zero coefficient on the engineering shear.'},
        {text:'The normal stress along x',feedback:'Both axial and transverse normal strains are known. The coupled isotropic plane-stress law fixes σx.'},
        {text:'The sum of the in-plane principal strains',feedback:'That invariant equals the measured trace εx + εy.'},
        {text:'The normal strain along negative x',feedback:'Normal strain is unchanged by reversing both direction cosines. The 180° gauge repeats the 0° measurement.'},
      ],
      hint:'Substitute each of the three gauge angles into the shear coefficient of the strain transformation.',
      solution:[
        {text:'For the three readings, the shear multiplier vanishes.',math:String.raw`\varepsilon_\theta=\varepsilon_x\cos^2\theta+\varepsilon_y\sin^2\theta+\tfrac12\gamma_{xy}\sin2\theta`},
        {text:'Mechanical normal strains determine the two normal stresses under the stated hypotheses. The missing shear strain leaves τxy undetermined.',math:String.raw`\tau_{xy}=G\gamma_{xy}`},
      ],
      check:'A grid at 45° would supply an independent equation. A third grid at 180° can check consistency but cannot recover shear.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'The shear force carried at a beam section is 32 kN. At the neutral axis the width available for vertical shear is a single web of thickness 8 mm. The section has I = 8.80 million mm⁴. The upper flange has area 1200 mm² with centroid 58 mm above that axis. A further 8 mm by 50 mm portion of web lies above the axis and touches it. There is no other material above. Estimate the neutral-axis shear stress magnitude.',
      label:'Web shear stress', unit:'MPa', value:32000*79600/(8.8e6*8), abs:0.018,
      slips:[
        {value:32000*69600/(8.8e6*8),feedback:'This uses only the flange. Include the first moment of the upper half-web.'},
        {value:32000*79600/8.8e6,feedback:'This is the shear flow in N/mm. Divide by the local thickness to get stress.'},
      ],
      hint:'Add first moments of both pieces of the upper cap about the neutral axis, then use the actual web thickness at the cut.',
      solution:[
        {text:'The web portion has centroid 25 mm above the cut.',math:String.raw`Q=1200(58)+8(50)(25)=79600\ \mathrm{mm^3}`},
        {text:'Recover average stress across the single web width.',math:String.raw`\tau=\frac{VQ}{Ib}=\frac{32000(79600)}{8.80(10^6)(8)}=36.182\ \mathrm{MPa}`},
      ],
      check:'Multiplying the stress by 8 mm gives the local flow of about 289.5 N/mm.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A thin spherical shell and a thin closed cylindrical shell each contain the same positive pressure difference and have equal mean radius and thickness. The cylindrical wall carries the full end thrust. Compare their ideal membrane stresses away from discontinuities.',
      correct:1,
      options:[
        {text:'Sphere stress equals cylinder hoop stress and exceeds cylinder axial stress.',feedback:'A hemispherical cut has a circular resisting area proportional to 2πrt. Its membrane stress is half the cylinder hoop value.'},
        {text:'Sphere stress equals cylinder axial stress and is half the cylinder hoop stress.',feedback:'A hemisphere and a cylinder end transmit the same pressure force through the same circumferential resisting area.'},
        {text:'Sphere stress equals half the cylinder axial stress and a quarter of the hoop stress.',feedback:'Balancing a single hemisphere leaves only one circular cut across which the shell transmits force.'},
        {text:'Sphere stress and both cylinder stresses are equal.',feedback:'The longitudinal split of a cylinder has different force balance from the transverse end cut.'},
      ],
      hint:'Balance a hemisphere, the end of the cylinder and a longitudinally split cylinder on separate free bodies.',
      solution:[
        {text:'Both transverse cuts transmit pressure force on a projected disk through a circular wall area.',math:String.raw`\sigma_{\rm sphere}=\sigma_{z,\rm cyl}=\frac{p\pi r^2}{2\pi rt}=\frac{pr}{2t}`},
        {text:'The longitudinal split instead balances pressure on a projected rectangle.',math:String.raw`2tL\sigma_{\theta,\rm cyl}=2prL,\qquad \sigma_{\theta,\rm cyl}=pr/t`},
      ],
      check:'The two spherical principal membrane stresses are equal by symmetry. A cylindrical barrel has two different principal membrane values.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A smooth component cycles in uniaxial tension with minimum stress fixed at 30 MPa. The exercise gives fully reversed strength 150 MPa at the target life and ultimate strength 600 MPa. Under the linear Goodman rule, what peak stress gives utilization exactly one?',
      label:'Peak stress', unit:'MPa', value:258, abs:0, context:'specified limit',
      limitFeedback:{
        below:"A lower admissible peak leaves unused Goodman margin. Hold the minimum fixed and change both the amplitude and mean stress until their weighted sum reaches unity.",
        above:"This peak pushes the Goodman sum above unity. Form the amplitude from half the range and the mean from half the sum, then check each strength denominator."
      },
      slips:[
        {value:240,feedback:'This result corresponds to zero minimum stress. The specified minimum changes both the mean and the amplitude.'},
        {value:330,feedback:'This uses the alternating strength alone and ignores the tensile mean penalty.'},
      ],
      hint:'Write the amplitude and mean as functions of the unknown maximum, keeping the minimum fixed.',
      solution:[
        {text:'Keep the minimum fixed when changing the peak. The amplitude is half the range while the mean is halfway between the endpoints. Only the amplitude term uses the fully reversed strength.',math:String.raw`\sigma_a=(S-30)/2,\qquad \sigma_m=(S+30)/2`},
        {text:'Let S denote the peak in MPa. The two normalized terms sum to one at the boundary.',math:String.raw`\frac{S-30}{2(150)}+\frac{S+30}{2(600)}=1`},
        {text:'Multiply by 1200 to isolate the peak.',math:String.raw`4(S-30)+(S+30)=1200\quad\Rightarrow\quad S=258\ \mathrm{MPa}`},
      ],
      check:'The amplitude is 114 MPa and mean is 144 MPa. Their normalized contributions are 0.76 and 0.24.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A 2 m vertical column of constant section is pinned at both ends. Its weak-axis inertia is 16,000 mm⁴ and strong-axis inertia 40,000 mm⁴. An ideal lateral brace at midheight prevents only weak-axis mode displacement there, without resisting rotation. For this calculation use effective lengths 1 m for weak-axis bending and 2 m for strong-axis bending. With E = 200 GPa, by what percentage does the lower of the two ideal Euler loads increase when the brace is installed? Before bracing both effective lengths are 2 m. Assume the material remains linear and exclude other modes.',
      label:'Increase in first ideal load', unit:'%', value:150, abs:0.15,
      slips:[
        {value:300,feedback:'This is the increase for the weak-axis mode alone. Compare the strong-axis prediction before reporting the increase of the lower load.'},
        {value:250,feedback:'The new load is 250% of the old one. An increase compares the change with the old value.'},
      ],
      hint:'Make one Euler calculation for each bending direction. Pair each inertia with the effective length that applies to it.',
      solution:[
        {text:'Use 200,000 N/mm² for the modulus. The brace gives an effective 1000 mm weak-axis length.',math:'P_w=\\frac{\\pi^2(200000)(16000)}{1000^2}\\ \\mathrm N\\approx31.58\\ \\mathrm{kN}'},
        {text:'For the stronger section direction, the longer effective length dominates the comparison.',math:'P_s=\\frac{\\pi^2(200000)(40000)}{2000^2}\\ \\mathrm N\\approx19.74\\ \\mathrm{kN}<P_w'},
        {text:'Before bracing both directions have the same effective length, so the smaller inertia controls. Compute the increase relative to that first load.',math:'P_0=P_w/4,\\qquad \\frac{P_s}{P_0}-1=2.50-1=1.50=150\\%'},
      ],
      check:'The mode changes from weak-axis bending to strong-axis bending. The factor of 2.5 equals the ratio of the two inertias here because the new governing length equals the original one.',
    }},
  ],
} satisfies Assessment
