import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Mechanics of materials · Midterm A', minutes:100,
  description:'Use small strains, linear elastic properties and nominal section values unless a prompt states otherwise. Draw a cut before selecting the area or inertia. Report tension as positive.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A scarf joint in a compression strut lies in a region of uniform uniaxial stress. A centered 36 kN compression acts on the 375 mm² transverse section. The normal to the glued plane makes 60° with the strut axis. Find the signed normal stress on the glue.',
      label:'Glue normal stress', unit:'MPa', value:-24, abs:0.04,
      slips:[
        {value:-48,feedback:'One projection resolves the force. The inclined glue area is also larger than the transverse area.'},
        {value:-72,feedback:'The angle is measured to the plane normal. Check the projected area when that angle tends to zero.'},
      ],
      hint:'Calculate both the area of the inclined face and the force normal to it.',
      solution:[
        {text:'A straight section carries 96 MPa in compression. Tilting the normal changes both the area resisting load and the component of load normal to that area. Expect two factors of the direction cosine.',math:String.raw`\sigma_x=-36000/375=-96\ \mathrm{MPa}`},
        {text:'The actual glued area projects to the given transverse area.',math:String.raw`A_g=375/\cos60^\circ=750\ \mathrm{mm^2}`},
        {text:'The compressive normal force is half the axial force. Divide it by the full glued area.',math:String.raw`\sigma_n=\frac{-36000\cos60^\circ}{750}=-24\ \mathrm{MPa}`},
      ],
      check:'The inclined traction also has shear. Its normal part alone does not transmit the full axial force.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'Two marks on a sheet start at (60, 0) and (0, 40) mm relative to a third mark at the origin. Relative to that third mark, the first moves 0.120 mm upward and the second moves 0.120 mm rightward with no other displacement. Treat the field as affine. Take +x right, +y up and positive engineering shear to close the angle from +x to +y. Which engineering shear and mean in-plane rotation follow to first order?',
      options:[
        {text:'Shear +0.0010 and rotation 0.0025 rad clockwise', feedback:'A small shear and a large rotation would require both edges to turn in the same sense. Here one edge rises and the other tilts to the right.'},
        {text:'Shear +0.0050 and rotation 0.0005 rad counterclockwise', feedback:'The angle change fits. The vertical edge has the shorter lever arm, so its clockwise turn dominates the average.'},
        {text:'Shear +0.0050 and rotation 0.0005 rad clockwise', feedback:'Both turns close the right angle. Their signed average is clockwise because the shorter edge turns farther.'},
        {text:'Shear +0.0025 and rotation 0.0005 rad clockwise', feedback:'The rotation fits. The off-diagonal strain tensor entry is half the engineering shear requested here.'},
      ],
      correct:2,
      hint:'Use each original separation as a lever arm. Give the two edge turns signs in a common counterclockwise convention.',
      solution:[
        {text:'The horizontal edge turns counterclockwise. The shorter vertical edge turns farther in the clockwise direction for the same transverse shift.', math:'\\delta\\theta_x=0.120/60=0.002,\\quad\\delta\\theta_y=-0.120/40=-0.003'},
        {text:'The right angle closes by the difference between the turns. Their average gives the local rotation.', math:'\\gamma_{xy}=0.002-(-0.003)=0.005,\\qquad \\omega_z=(0.002-0.003)/2=-0.0005'},
      ],
      check:'An equal rigid rotation added to both edges would change their average while leaving the angle between them unchanged. Equal tip shifts alone do not imply opposite turns of equal size.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A tensile tie has a 400 mm segment with area 200 mm² in series with a 600 mm segment of area 300 mm². Both have E = 100 GPa and expansion coefficient 15 μm/(m·K). Only the longer segment cools by 30 K. Under a maintained 12 kN tension, what is the signed change in total length from the original unloaded, warm state?',
      label:'Length change', unit:'mm', value:0.21, abs:0.0008,
      slips:[
        {value:0.48,feedback:'That is the purely mechanical extension. Only the longer segment also cools.'},
        {value:0.03,feedback:'The temperature change applies over 600 mm. The remaining 400 mm stays at its original temperature.'},
      ],
      hint:'Add the mechanical and free thermal extensions segment by segment.',
      solution:[
        {text:'A common force passes through both sections. Their mechanical compliances happen to be equal.',math:String.raw`\delta_e=\frac{12000}{100000}\left(\frac{400}{200}+\frac{600}{300}\right)=0.480\ \mathrm{mm}`},
        {text:'Cooling contracts just the second segment. The end force stays fixed.',math:String.raw`\delta_T=15(10^{-6})(-30)(600)=-0.270\ \mathrm{mm},\qquad\delta=+0.210\ \mathrm{mm}`},
      ],
      check:'The long segment alone shortens by 0.030 mm. The other segment still elongates by 0.240 mm.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'Two vertical linear-elastic wires support a rigid horizontal rail at different points. A frictionless guide allows vertical translation but prevents rotation. A is twice as stiff axially as B. Add a downward force midway between the wires, keeping both in tension. How is this added load balanced?',
      correct:0,
      options:[
        {text:'A carries two thirds of the load. The guide supplies a couple.',feedback:'Both wires extend equally. Their unequal forces have a resultant offset from the midpoint.'},
        {text:'A and B carry equal loads. The guide supplies no couple.',feedback:'Equal wire forces would give unequal extensions at the two ends of this guided rail.'},
        {text:'B carries two thirds of the load. The guide supplies a couple.',feedback:'At a prescribed extension the stiffer wire develops the greater force.'},
        {text:'A carries two thirds of the load. No guide couple is needed.',feedback:'The unequal reactions would rotate the rail unless the guide supplies a balancing moment.'},
      ],
      hint:'Identify the allowed rigid-body motion and write the moment equation about the load point.',
      solution:[
        {text:'Common extension gives a 2 to 1 force split. The guide is free in the vertical direction.',math:String.raw`F_A=2F_B,\quad F_A+F_B=P\quad\Rightarrow\quad F_A=2P/3`},
        {text:'For wire spacing s the reaction imbalance gives a moment about the center. The guide opposes it.',math:String.raw`|M_g|=|F_A-F_B|s/2=Ps/6`},
      ],
      check:'Removing the guide would permit rotation and return the two-force split to one half each.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'Between two markers 0.80 m apart on a circular tube, torque increases linearly from 40 to 160 N·m with the same sign throughout. The tube has constant G = 75 GPa and J = 42,000 mm⁴. What is the relative twist magnitude in degrees?',
      label:'Relative twist', unit:'°', value:80/3150*180/Math.PI, abs:0.003,
      slips:[
        {value:128/3150*180/Math.PI,feedback:'The larger endpoint torque acts at only one section. Integrate along the length.'},
        {value:48/3150*180/Math.PI,feedback:'The triangular part gives the increase above 40 N·m. Include the constant base as well.'},
      ],
      hint:'Sketch the area under the torque diagram. Use one system of length units throughout.',
      solution:[
        {text:'For constant torsional stiffness, integrate the torque diagram by its average height.',math:String.raw`\int T\,dx=\tfrac12(40+160)(0.80)=80\ \mathrm{N\,m^2}`},
        {text:'The polar moment is 4.2 × 10⁻⁸ m⁴. Convert the resulting radians to degrees.',math:String.raw`\phi=\frac{80}{75(10^9)\,42(10^{-9})}=0.025397\ \mathrm{rad}=1.455^\circ`},
      ],
      check:'The value lies midway between twists for uniform torques of 40 and 160 N·m over this same length.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'Two strips of equal width form a 30 mm deep perfectly bonded beam. A 20 mm deep lower layer has modulus 60 GPa. A 10 mm upper layer has modulus 180 GPa. In pure bending about a horizontal axis with zero axial resultant, find the neutral-axis height from the bottom face.',
      label:'Neutral-axis height', unit:'mm', value:19, abs:0.025,
      slips:[
        {value:15,feedback:'The geometric centroid gives a zero axial force only when the two materials have the same modulus.'},
        {value:21.25,feedback:'Weight each centroid by both modulus and area. The upper layer is only half as thick.'},
      ],
      hint:'At fixed curvature, the longitudinal force integral weights area by its elastic modulus.',
      solution:[
        {text:'The centroid heights are 10 and 25 mm. Divide all elastic area weights by the lower modulus and the common width.',math:String.raw`w_1=20,\qquad w_2=(180/60)10=30`},
        {text:'Set the weighted first moment about the neutral axis to zero.',math:String.raw`\bar y_E=\frac{20(10)+30(25)}{20+30}=19\ \mathrm{mm}`},
      ],
      check:'The weighted lever arms balance. The lower portion contributes 20 × 9 and the upper contributes 30 × 6 in opposite senses.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'For a continuous beam with a perfectly attached flange, calculate the signed change in total axial force in the flange from x = 0 to x = 0.60 m. Positive flow increases that force along x. Define Q = 72,000 mm³ and I = 18 million mm⁴ about the neutral axis. Use the stated sign convention for the shear diagram.',
      math:String.raw`q(x)=\frac{V(x)Q}{I},\quad V(x)=\left[24-48(x/0.60)^2\right]\ \mathrm{kN}\quad (x\ \text{in m})`,
      label:'Change in flange force', unit:'kN', value:19.2, abs:0.035,
      slips:[
        {value:0,feedback:'The end shears are equal and opposite, but the shear diagram is curved. The trapezoid rule misses its signed area.'},
        {value:57.6,feedback:'This uses the starting shear over the full interval. The flange force actually falls near the right end.'},
      ],
      hint:'Convert Q/I to inverse meters. Integrate the flow with its sign on the entire interval.',
      solution:[
        {text:'A short seam length dx changes the flange force by q dx. Keep the signs when summing. Beyond the zero of V, the seam starts undoing part of the earlier force transfer.',math:String.raw`\Delta F=\int q\,dx,\qquad V=0\ \text{at}\ x=0.60/\sqrt2\ \mathrm m`},
        {text:'Using meters, Q/I = 4 per meter. The quadratic term averages one third of its final magnitude.',math:String.raw`\int_0^{0.60}V(x)\,dx=0.60(24-48/3)=4.8\ \mathrm{kN\,m}`},
        {text:'The accumulated flow is the change in axial resultant on this side of the seam.',math:String.raw`\Delta F=4(4.8)=+19.2\ \mathrm{kN}`},
      ],
      check:'The flow reverses at about 0.424 m. The positive change in flange force can coexist with a locally negative end flow.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A pull tab of thickness t has a central circular hole of diameter d. Its center is distance e from the loaded end, with e greater than half the diameter. Suppose tearing proceeds along two straight, equally loaded shear ligaments between the hole and that end. A redesign halves the clear ligament length while doubling thickness at unchanged force. What follows in this model?',
      correct:3,
      options:[
        {text:'Average shear halves and the local peak halves.',feedback:'The thicker tab also loses half its clear ligament length. The model makes no peak prediction.'},
        {text:'Average shear doubles and the local peak doubles.',feedback:'A smaller ligament acts together with increased thickness. Evaluate their product before drawing conclusions.'},
        {text:'Average shear and local peak both stay fixed.',feedback:'The average is fixed but the changed geometry can redistribute stress near the hole.'},
        {text:'Average shear is fixed and peak shear is unknown.',feedback:'The resisting area stays constant. A local field or concentration model would be needed for peak stress.'},
      ],
      hint:'Write the resisting area in terms of clear length rather than center distance.',
      solution:[
        {text:'Both ligaments transmit the pull, giving the total nominal shear area.',math:String.raw`A_s=2t(e-d/2)=2t\ell`},
        {text:'The new area is 2 times 2t times half the old length. The nominal quotient P divided by area is unchanged.'},
      ],
      check:'Equal nominal areas can have different aspect ratios and different stress distributions.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A straight horizontal tow member is fixed at the left and unloaded at its right tip. It is pulled to the right along its full length by an axial force density that rises linearly toward the tip. Ignore weight. Find the rightward tip displacement.',
      math:String.raw`0\le x\le L,\quad p(x)=p_0x/L,\quad p_0=12\ \mathrm{N/mm},\quad L=900\ \mathrm{mm},\quad EA=36\ \mathrm{MN}`,
      label:'Tip displacement', unit:'mm', value:0.09, abs:0.00025,
      slips:[
        {value:0.135,feedback:'The fixed-end reaction acts as the internal force at x = 0 only. Force decreases toward the tip.'},
        {value:0.045,feedback:'A density that peaks at the support would give this smaller displacement. The given load grows toward the tip.'},
      ],
      hint:'Use the material to the right of a cut to find its axial force. Then integrate the strain.',
      solution:[
        {text:'The cut carries the force on the remaining length. It vanishes at the right end.',math:String.raw`N(x)=\int_x^L p(s)\,ds=\frac{p_0}{2L}(L^2-x^2)`},
        {text:'Each load element stretches only the length between its point of application and the fixed support. Integrating those contributions offers a second route to the same displacement.',math:String.raw`du_{\rm tip}=\frac{s\,p(s)\,ds}{EA},\qquad u_{\rm tip}=\frac{p_0}{LEA}\int_0^L s^2\,ds`},
        {text:'Sum the extensions of the loaded slices.',math:String.raw`u(L)=\int_0^L\frac{N(x)}{EA}\,dx=\frac{p_0L^2}{3EA}=0.0900\ \mathrm{mm}`},
      ],
      check:'An equivalent extension follows from the total 5400 N acting at its centroid 600 mm from the support, since the axial rigidity is constant.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A 500 mm metal spacer and a 300 mm ceramic spacer are fitted end to end between rigid walls, initially stress-free. Both warm by 40 K. Use the properties below and neglect lateral constraint. What signed axial stress develops in the ceramic?',
      math:String.raw`\begin{array}{c|ccc}&E\ (\mathrm{GPa})&A\ (\mathrm{mm^2})&\alpha\ (10^{-6}/\mathrm K)\\\hline \text{metal}&100&250&20\\\text{ceramic}&150&400&5\end{array}`,
      label:'Ceramic stress', unit:'MPa', value:-46, abs:0.05,
      slips:[
        {value:-30,feedback:'That would follow if the ceramic alone were fixed at both ends. Its neighbor changes the interface position.'},
        {value:-73.6,feedback:'The same axial force passes through both spacers. The ceramic area is 400 mm².'},
      ],
      hint:'Find the total free growth. A common compressive force must shorten the pair by that amount.',
      solution:[
        {text:'The free thermal extensions add. The mechanical compliances also add in series.',math:String.raw`\delta_T=0.400+0.060=0.460\ \mathrm{mm},\quad C=\frac{500}{100000(250)}+\frac{300}{150000(400)}=25(10^{-6})\ \mathrm{mm/N}`},
        {text:'The rigid walls forbid net growth. Divide the common force by the ceramic area.',math:String.raw`N=-\delta_T/C=-18400\ \mathrm N,\qquad \sigma_c=N/400=-46.0\ \mathrm{MPa}`},
      ],
      check:'The metal lengthens by 0.032 mm while the ceramic shortens by 0.032 mm. The sum is zero.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'An initially unstressed laminated strip bends under a nonzero constant moment. Plane sections remain plane, the bond is perfect and there is no free strain mismatch. At an interface away from the neutral axis, move from modulus E to 4E. What happens to axial strain and stress magnitude?',
      correct:1,
      options:[
        {text:'Strain falls to one quarter. Stress magnitude is continuous.',feedback:'Perfect bonding imposes continuity of longitudinal displacement and hence of axial strain along this interface.'},
        {text:'Strain is continuous. Stress magnitude quadruples.',feedback:'The two sides share their distance from the neutral axis. Their axial stress follows the local modulus.'},
        {text:'Strain quadruples. Stress magnitude quadruples.',feedback:'The curvature and distance to the neutral axis prescribe a common axial strain at the interface.'},
        {text:'Strain is continuous. Stress magnitude is continuous.',feedback:'The axial stress runs parallel to this interface. Interface traction continuity alone does not equate it across layers.'},
      ],
      hint:'Consider the length of one material line lying along the bond, then apply each layer’s constitutive law.',
      solution:[
        {text:'Both limiting strains are prescribed by the same curvature κ and the same signed distance y.',math:String.raw`\varepsilon_{x,1}=\varepsilon_{x,2}=-\kappa y`},
        {text:'The local axial constitutive law now gives different stress magnitudes.',math:String.raw`\sigma_{x,2}=4E\varepsilon_x=4\sigma_{x,1}`},
      ],
      check:'The exclusion of the neutral axis matters. At zero axial strain both axial stresses would be zero.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A 40 mm wide and 90 mm deep rectangular beam carries a vertical shear of 12 kN. An embedded probe above the neutral axis reads a transverse shear stress magnitude of 3.2 MPa. Under elementary beam theory, how far above the neutral axis is the probe?',
      label:'Height above neutral axis', unit:'mm', value:27, abs:0.02,
      slips:[
        {value:16.2,feedback:'The normalized stress loss is proportional to distance squared. Extract the square root before scaling.'},
        {value:36,feedback:'This uses the fraction of peak stress instead of the fraction lost from the peak.'},
      ],
      hint:'Relate the measured stress to the peak of the parabolic profile. A point on the upper surface must have zero shear stress.',
      solution:[
        {text:'The peak stress occurs at the center. The half-depth is 45 mm.',math:String.raw`\tau_0=\frac{3V}{2A}=\frac{3(12000)}{2(40)(90)}=5\ \mathrm{MPa}`},
        {text:'Invert the parabolic profile and use the positive root for a probe above the neutral axis.',math:String.raw`3.2=5\left[1-(y/45)^2\right]\ \Rightarrow\ y=45\sqrt{1-3.2/5}=27\ \mathrm{mm}`},
      ],
      check:'At this level the cap above the cut has Q = 40 × 18 × 36 mm³. Substitution in VQ/(Ib) gives 3.2 MPa.',
    }},
  ],
} satisfies Assessment
