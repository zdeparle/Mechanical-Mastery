import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Statics · Final B', minutes:160,
  description:'Choose force directions explicitly before solving each independent problem. Treat all joints and guides as ideal unless friction is specified. Use a planar x axis to the right and y upward, with positive counterclockwise moments. Spatial axes are right-handed.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A three-hinged arch consists of two rigid pieces joined at C = (2, 3) m. Ground pins are at A = (0, 0) m and B = (6, 0) m. The right piece carries an 18 kN downward load at x = 4 m. No other external loads act. Find the horizontal force on the arch at A, positive to the right.',
      label:'Horizontal thrust at A', unit:'kN', value:4, abs:0.005,
      slips:[
        {value:0,feedback:'The two horizontal ground reactions can oppose one another without vanishing. Use the moment balance for one arch piece.'},
        {value:8,feedback:'The 12 kN vertical reaction belongs at B. Find which vertical reaction acts on the unloaded left piece.'},
      ],
      hint:'Use the complete arch to find the vertical reactions. Cut at the crown pin and inspect the unloaded piece.',
      solution:[
        {text:'Moments about B eliminate both reaction components at B. The horizontal force at A has zero arm.',math:String.raw`6A_y=18(6-4)\quad\Rightarrow\quad A_y=6\ \mathrm{kN}`},
        {text:'For the left piece take moments about C. The pin transmits no couple.',math:String.raw`-2A_y+3A_x=0\quad\Rightarrow\quad A_x=+4\ \mathrm{kN}`},
      ],
      check:'Only two pin forces act on the left piece. At A the reaction (4, 6) kN points along the line from A to C, as required.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'At a cut through an inclined strut, the local positive tangent points 4 units right and 3 units up. The local positive normal is the tangent rotated 90° counterclockwise. The retained portion beyond the cut carries a known end force (450, −100) N, a downward 80 N weight and a 35 N·m couple. Determine the signed component of the cut force on this retained piece along the local positive normal.',
      label:'Local transverse force', unit:'N', value:414, abs:0.4,
      slips:[
        {value:-414,feedback:'This is the projection of the known forces. The exposed cut face must supply the opposite component.'},
        {value:180,feedback:'That is the vertical reaction in global coordinates. Resolve the complete reaction into local directions.'},
      ],
      hint:'Find the cut force using global force balance. Project it onto a unit vector normal to the strut.',
      solution:[
        {text:'The applied couple affects the cut moment only. The two applied forces determine the force at the cut.',math:String.raw`\mathbf F_{\rm cut}=-(450,-100-80)=(-450,180)\ \mathrm N`},
        {text:'Rotate the positive tangent counterclockwise by a quarter turn to obtain the positive normal. Both components of the cut force then have positive projections onto it.',math:String.raw`\hat t=(4/5,3/5),\qquad\hat n=(-t_y,t_x)`},
        {text:'The positive normal points up and left. Its projection gives the required shear component.',math:String.raw`\hat n=(-3,4)/5,\qquad \mathbf F_{\rm cut}\cdot\hat n=\frac{1350+720}{5}=414\ \mathrm N`},
      ],
      check:'The tangent projection is −252 N. Combining it with the transverse component recovers the magnitude of the original cut force.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A force transducer reports the direction angles of a cable with the positive x and y axes as 60° and 120° respectively, using angles measured from 0° to 180°. The cable pulls toward increasing z. What angle does the pull make with the positive z axis?',
      correct:3,
      options:[
        {text:'0°',feedback:'Direction cosines combine by the sum of their squares. Opposite signs on different axes do not cancel.'},
        {text:'60°',feedback:'Three components of magnitude one half would give a squared length of only three quarters.'},
        {text:'135°',feedback:'The magnitude of the remaining component permits this branch, but the given z direction excludes it.'},
        {text:'45°',feedback:'Squaring the x and y direction cosines accounts for half the squared length. The sign of z picks the correct root.'},
      ],
      hint:'Interpret the cosines as components of a unit vector and use the sign of the missing component.',
      solution:[
        {text:'The force unit vector has known components one half and minus one half.',math:String.raw`\cos^2\gamma=1-(1/2)^2-(-1/2)^2=1/2`},
        {text:'A pull toward increasing z implies an acute angle with that axis.',math:String.raw`\cos\gamma=+1/\sqrt2\quad\Rightarrow\quad\gamma=45^\circ`},
      ],
      check:'The horizontal projection has the same magnitude as the vertical projection. The line must make 45° to the vertical.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A continuous straight beam is pinned at x = 0 and rests on a roller with vertical reaction at x = 4 m. It extends to x = 5 m. A downward 3 kN/m uniform load covers only the first 4 m. A downward 6 kN load acts at the free tip. Find the greatest absolute bending moment along the beam, including the support sections. No hinge cuts the beam over the roller.',
      label:'Largest absolute moment', unit:'kN·m', value:6, abs:0.008,
      slips:[
        {value:3.375,feedback:'That is the largest sagging moment in the loaded span. Compare the hogging moment over the roller.'},
        {value:0,feedback:'A roller supplies no external couple. The continuous material above it can still carry an internal bending moment.'},
      ],
      hint:'Find the interior shear zero, then compare its moment with the moment at each end and at the shear jump over the roller.',
      solution:[
        {text:'Whole-beam moments give the roller reaction. The left reaction follows from vertical force balance.',math:String.raw`4B_y=12(2)+6(5),\qquad B_y=13.5,\quad A_y=4.5\ \mathrm{kN}`},
        {text:'On the first span, shear changes sign at x = 1.50 m. Integrate or take moments at the cut.',math:String.raw`V=4.5-3x,\quad M=4.5x-1.5x^2,\quad M(1.5)=3.375\ \mathrm{kN\,m}`},
        {text:'A roller supplies no applied couple, but the beam is continuous across it. Isolate the one-meter overhang. The interior section at the support must balance the tip load’s moment.',math:String.raw`|M(4)|_{\rm overhang}=(6\ \mathrm{kN})(1\ \mathrm m)`},
        {text:'The overhang load gives a negative moment over B, returning linearly to zero at the tip.',math:String.raw`M(4)=-6(1)=-6\ \mathrm{kN\,m},\qquad \max |M|=6\ \mathrm{kN\,m}`},
      ],
      check:'The left-span formula at x = 4 gives 18 − 24 = −6 kN·m. The moment matches across the roller because there is no point couple there.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A small block of weight W rests on a 30° slope. A rope parallel to the slope pulls uphill. The static friction coefficient is 0.400, and the tension rises slowly from 0.300W to 0.700W. Which description of friction on the block is consistent with equilibrium?',
      correct:2,
      options:[
        {text:'It stays at the static limit and points uphill throughout.',feedback:'At the starting tension the required uphill friction is only 0.200W. The static limit is larger.'},
        {text:'It points downhill throughout since tension is uphill.',feedback:'At 0.300W the rope alone cannot balance the downhill component of gravity.'},
        {text:'It reverses at 0.500W while the block remains at rest.',feedback:'The force needed from friction changes sign, and its magnitude stays below 0.400W cos 30°.'},
        {text:'It reaches the sliding limit exactly as the tension equals 0.500W.',feedback:'There the tension exactly supports the downslope weight component, leaving no friction demand.'},
      ],
      hint:'Let uphill friction be positive and solve for the friction required at each tension. Then test the inequality.',
      solution:[
        {text:'The rope is parallel to the surface and does not alter normal force.',math:String.raw`N=W\cos30^\circ,\qquad f=W\sin30^\circ-T=0.500W-T`},
        {text:'The required force changes from positive to negative over the ramp.',math:String.raw`|f|\le0.200W<0.400W\cos30^\circ\approx0.346W`},
      ],
      check:'The full range of possible static tension extends from about 0.154W to 0.846W, which contains both stated limits.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A wedge rests on a smooth horizontal floor. Its top surface falls 15° as it extends right. It is pushed right beneath a block of weight 3.00 kN held in frictionless vertical guides. The static coefficient between block and wedge is 0.200. Neglect wedge weight and tipping. Find the horizontal push at impending upward block motion.',
      label:'Wedge push', unit:'kN', value:3*Math.tan(Math.PI/12+Math.atan(.2)), abs:0.003,
      slips:[
        {value:3*Math.tan(Math.PI/12),feedback:'This is the ideal smooth-contact result. The block slides left relative to the wedge at impending lift.'},
        {value:3*Math.tan(Math.PI/12-Math.atan(.2)),feedback:'This friction sign would assist the block’s upward motion. Friction opposes its motion relative to the wedge.'},
      ],
      hint:'Find the direction of the block relative to the wedge. On the block, combine the inclined normal with limiting friction and separate the vertical and horizontal balances.',
      solution:[
        {text:'The block moves up the sloped surface toward the left relative to the wedge. Friction on it points down and right. The contact force’s upward component supports its weight.',math:String.raw`N(\cos15^\circ-0.200\sin15^\circ)=3.00\ \mathrm{kN}`},
        {text:'Resolve the contact force on the block before reversing it for the wedge. The normal points up and right. Limiting friction on the block adds to its rightward component and reduces its upward component.',math:String.raw`\mathbf F_{\rm contact}=N(\sin15^\circ,\cos15^\circ)+0.2N(\cos15^\circ,-\sin15^\circ)`},
        {text:'The floor contributes no horizontal force. The drive opposes the horizontal reaction on the wedge.',math:String.raw`P=N(\sin15^\circ+0.200\cos15^\circ)=3\tan(15^\circ+\arctan0.200)\ \mathrm{kN}`},
        {text:'The resulting horizontal demand includes the rubbing loss.',math:String.raw`P\approx1.483\ \mathrm{kN}`},
      ],
      check:'Setting friction to zero gives the virtual-work result P = W tan 15°. The real push must exceed that value.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A small collar slides freely on a fixed straight rod in space. The rod points along d. A cable pulls the collar along c. The only other force apart from the smooth rod reaction is the specified load F, which already includes weight. In static equilibrium, find the cable tension.',
      math:String.raw`\mathbf d=(2,-3,6),\quad\mathbf c=(-2,-1,2),\quad\mathbf F=(80,-100,-200)\ \mathrm N`,
      label:'Tension', unit:'N', value:2220/11, abs:0.23,
      slips:[
        {value:740/11,feedback:'The cable direction has length 3. A scalar tension must multiply a unit vector.'},
        {value:740/7,feedback:'This is the magnitude of the applied force projection along the rod. Only a fraction of cable tension lies along that rod.'},
      ],
      hint:'A frictionless rod has no reaction along itself. Project onto it so both unknown transverse components disappear.',
      solution:[
        {text:'The rod direction serves as the projection axis. Its common normalization cancels on both sides.',math:String.raw`\mathbf d\cdot\mathbf F=160+300-1200=-740\ \mathrm N,\quad\mathbf d\cdot\hat c=(-4+3+12)/3=11/3`},
        {text:'The cable must balance the negative component. Solve the scalar equation.',math:String.raw`-740+\tfrac{11}3T=0\quad\Rightarrow\quad T=201.82\ \mathrm N`},
      ],
      check:'The positive answer is compatible with a cable. The implied force supplied by the rod is perpendicular to d.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'A section has net area 6.0 cm². Its area moments about the horizontal lines y = +1 cm and y = −1 cm are 28 and 40 cm⁴, respectively. What are the signed centroid coordinate ȳ and the area moment I₀ about the horizontal line through that centroid?',
      options:[
        {text:'ȳ = +0.50 cm and I₀ = 26.5 cm⁴.', feedback:'The upper line has the smaller moment and lies closer to the centroid. Both parallel-axis equations give 26.5 cm⁴.'},
        {text:'ȳ = −0.50 cm and I₀ = 26.5 cm⁴.', feedback:'A negative centroid height would make the lower line closer and reverse the ordering of the readings.'},
        {text:'ȳ = +0.50 cm and I₀ = 29.5 cm⁴.', feedback:'A centroidal moment cannot exceed a parallel offset moment. Subtract the transfer term from the known reading.'},
        {text:'ȳ = +1.00 cm and I₀ = 28.0 cm⁴.', feedback:'If the upper line passed through the centroid, the lower line would be 2 cm away and give 52 cm⁴.'},
      ],
      correct:0,
      hint:'Subtract the two parallel-axis equations to eliminate the unknown centroidal moment.',
      solution:[
        {text:'Use centimeters for the coordinate. Taking the lower-line moment minus the upper-line moment leaves a term linear in centroid height.', math:'40-28=6[(\\bar y+1)^2-(\\bar y-1)^2]=24\\bar y'},
        {text:'The centroid lies 0.50 cm above the reference origin. Transfer the upper reading to that axis.', math:'I_0=28-6(0.50)^2=26.5\\ \\mathrm{cm^4}'},
      ],
      check:'The lower line lies 1.50 cm from the centroid. Adding 6(1.50)² to 26.5 returns 40 cm⁴.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A plate receives two forces. The first is (3, −4) kN at (0.200, 0.500) m and the second is (−3, 4) kN at (0.800, 0.300) m. A replacement wrench uses two equal and opposite forces of magnitude 8.00 kN each. What perpendicular separation between the two new force lines reproduces the original couple magnitude?',
      label:'Perpendicular separation', unit:'m', value:0.225, abs:0.0003,
      slips:[
        {value:0.36,feedback:'This is the perpendicular separation of the original force lines. The new forces have a larger magnitude.'},
        {value:0.375,feedback:'The two components of the couple from the offset have opposite signs. Check the cross product.'},
      ],
      hint:'Measure the second point from the first point. Match the couple using a perpendicular arm for each new force pair.',
      solution:[
        {text:'The net force vanishes. About the first application point, only the second force contributes.',math:String.raw`M=(0.600)(4)-(-0.200)(-3)=1.80\ \mathrm{kN\,m}`},
        {text:'The replacement pair must have the same sense and magnitude. Its force times perpendicular separation is its couple.',math:String.raw`d=\frac{1.80}{8.00}=0.225\ \mathrm m`},
      ],
      check:'The new separation is 5/8 of the original perpendicular distance. That inverse scaling keeps the moment fixed.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'Two massless bars of equal length 0.500 m meet at a frictionless apex pin carrying 1.20 kN downward. Their lower pins sit on one horizontal line, one fixed and one free to slide horizontally. A horizontal tie between the lower pins prevents spreading. Their current separation is 0.800 m. Find the tension in the tie. Use a small virtual increase in separation after replacing the tie with its force.',
      label:'Tie tension', unit:'kN', value:0.8, abs:0.001,
      slips:[
        {value:1.6,feedback:'The apex moves only half as far horizontally as the sliding foot. Differentiate the half-span in the height relation.'},
        {value:0.6,feedback:'Each bar contributes 0.600 kN vertically. The tie force equals the horizontal component at the sliding pin.'},
      ],
      hint:'Express the apex height in terms of the full base width. Differentiate that relation with both bar lengths fixed.',
      solution:[
        {text:'Let b be base width. The two equal lengths force the apex to remain above the midpoint.',math:String.raw`h=\sqrt{0.500^2-b^2/4}=0.300\ \mathrm m,\qquad \frac{dh}{db}=-\frac b{4h}`},
        {text:'The fixed pivot does no work. The tie resists spreading while the downward load releases potential energy.',math:String.raw`-T\,\delta b-1.20\,\delta h=0\quad\Rightarrow\quad T=1.20\frac{0.800}{4(0.300)}=0.800\ \mathrm{kN}`},
      ],
      check:'Joint equilibrium gives the same value. Each bar supports 0.600 kN vertically with a horizontal-to-vertical ratio of 4/3.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A planar rigid boom is pinned at O. A single cable attaches at A and pulls along a known line. The only other load is a point weight through G. The cable line and the weight line intersect at Q, distinct from O, and are nonparallel. Assume static equilibrium with nonzero tension. What must be true of the pin reaction?',
      correct:1,
      options:[
        {text:'The reaction line must pass through O and the attachment A.',feedback:'The applied weight supplies a third force. A two-force member argument does not apply to the entire boom.'},
        {text:'The reaction line must pass through O and the intersection Q.',feedback:'Taking moments about Q eliminates the cable and the weight. The pin force must have zero moment about Q.'},
        {text:'The reaction line must be vertical through O.',feedback:'The nonvertical cable also pulls horizontally and must be balanced.'},
        {text:'The horizontal reaction at O is free once its vertical part balances the weight.',feedback:'Both force components are fixed by equilibrium once the cable force is known.'},
      ],
      hint:'Choose a point about which two known force lines contribute zero moment. Determine what that requires of the third line.',
      solution:[
        {text:'Neither the cable nor the weight has a moment about Q. The only remaining moment there comes from the pin.',math:String.raw`\mathbf r_{QO}\times\mathbf R_O=\mathbf0`},
        {text:'The two nonparallel nonzero forces cannot have a zero resultant by themselves. The nonzero pin reaction must therefore lie along OQ.'},
      ],
      check:'The line direction alone does not determine the arrow sense. Close the triangle of forces to decide which way the pin pushes.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A link in a planar machine has frictionless end pins P and Q and negligible weight. A motor stator attached to the link exerts a prescribed nonzero pure couple on it. No other external loads act on the link. Which description of the pin forces is required by static equilibrium?',
      correct:3,
      options:[
        {text:'The pins exert collinear forces along the line PQ.',feedback:'Collinear forces through the two pins have no moment about either pin and cannot balance the motor couple.'},
        {text:'The pins exert forces of unequal magnitude to generate the moment.',feedback:'The applied couple has zero resultant force. The pin forces must sum to zero.'},
        {text:'One pin supplies a reaction couple while the other carries no load.',feedback:'An ideal pin transmits force while allowing relative rotation. It cannot supply an independent reaction couple.'},
        {text:'The pins exert equal and opposite forces on separated parallel lines.',feedback:'A pure moment requires zero net force and a nonzero lever arm between the two balancing actions.'},
      ],
      hint:'Use the force equation first, then the moment equation about P. Keep the applied motor couple on the free body.',
      solution:[
        {text:'Zero net force requires the pin actions to be opposite.',math:String.raw`\mathbf R_P=-\mathbf R_Q`},
        {text:'A nonzero motor moment fixes the transverse component at Q. The axial component can depend on the rest of the machine.',math:String.raw`\mathbf r_{PQ}\times\mathbf R_Q=-\mathbf M_{\rm motor}`},
      ],
      check:'Removing the motor moment would recover the two-force link rule. With the moment present, drawing both pin forces along the link would lose a real load.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'An ideal hinge supports a rigid platform along the x axis. It supplies forces and transverse moments, with no torque about x. A stay at A = (0.4,0.6,0.8) m pulls toward Q = (0.4,−2.4,4.8) m. A 300 N downward force acts at y = 0.40 m and a 120 N force along +y acts at z = 0.50 m. A drive supplies +36 N·m about x. Use right-handed coordinates with z upward. With no other loads, estimate the stay tension at equilibrium.',
      label:'Stay tension', unit:'N', value:150, abs:0.2,
      slips:[
        {value:300, feedback:'This omits one of the two equal cable moment contributions. The negative y force at positive height adds a positive x moment.'},
        {value:87.5, feedback:'The +y force at positive height produces a negative x moment. Include its 60 N·m contribution.'},
        {value:225, feedback:'The positive applied drive couple assists the stay. It reduces the tension needed for equilibrium.'},
      ],
      hint:'Project the moment equation along the hinge. Keep both terms yFz and −zFy for the cable.',
      solution:[
        {text:'The stay points along (0,−3,4) from the attachment. Its signed moment per unit tension is positive.', math:'\\frac{M_x}{T}=0.60\\frac45-0.80\\!\\left(-\\frac35\\right)=0.96\\ \\mathrm m'},
        {text:'The two applied forces both turn the platform about negative x. Balance them with the stay and drive.', math:'0.96T-300(0.40)-120(0.50)+36=0,\\qquad T=150\\ \\mathrm N'},
      ],
      check:'At 150 N the stay supplies two equal moment contributions of +72 N·m about x. This balances the applied −144 N·m exactly. Any lower tension leaves a negative moment that the hinge cannot resist.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A bracket applies a downward point force of 3 kN and a clockwise couple of 10 kN·m at the same station of a horizontal beam. Any distributed load stays bounded there. Move a cut from just left to just right of the bracket. On the right face of the left piece, what are the limiting changes in vertical force and moment? Take upward and counterclockwise as positive.',
      correct:2,
      options:[
        {text:'Force +3 kN, moment unchanged.',feedback:'The point force has vanishing arm about the cut. The bracket also transmits a couple, which keeps its full value.'},
        {text:'Force −3 kN, moment −10 kN·m.',feedback:'These are the added external actions on the left piece. Its cut actions must offset them to preserve equilibrium.'},
        {text:'Force +3 kN, moment +10 kN·m.',feedback:'The exposed face must supply an extra 3 kN upward and 10 kN·m counterclockwise to balance the added bracket loads.'},
        {text:'Force unchanged, moment +10 kN·m.',feedback:'An isolated couple would leave the cut force continuous. The downward point load also enters the left piece.'},
      ],
      hint:'Keep the left piece both times. Subtract its two force balances and its two moment balances about the bracket station, then shrink the spacing of the cuts.',
      solution:[
        {text:'Across a vanishing interval the bounded distributed load adds vanishing force. The point load remains. Subtract the earlier equilibrium equation from the later one.',math:String.raw`\Delta F_y-3=0\quad\Rightarrow\quad\Delta F_y=+3\ \mathrm{kN}`},
        {text:'About the bracket station the point force has no moment. The finite cut forces have arms tending to zero. The clockwise couple remains in the later balance.',math:String.raw`\Delta M-10=0\quad\Rightarrow\quad\Delta M=+10\ \mathrm{kN\,m}`},
      ],
      check:'Removing the point load would remove only the force jump. Removing the couple would remove only the moment jump.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A flat belt wraps a stationary pulley over 180°. The coefficient of static friction is 0.250 and pulley radius is 100 mm. The tight-side tension may be no more than 1200 N. The slack-side tension can be set to any positive value consistent with no slip. What is the largest torque magnitude the belt can hold? Neglect bending stiffness.',
      label:'Limiting torque', unit:'N·m', value:120*(1-Math.exp(-Math.PI/4)), abs:0.07,
      slips:[
        {value:120,feedback:'A zero slack tension cannot support a positive tight tension at a finite wrap and friction coefficient.'},
        {value:120*Math.exp(-Math.PI/4),feedback:'This is the moment of the minimum slack tension. The transmitted torque is the difference in the two moments.'},
      ],
      hint:'For a chosen tight tension, maximize its difference from the slack tension subject to the limiting ratio. Then examine the tight tension bound.',
      solution:[
        {text:'The smallest allowable slack tension is a fixed fraction of the tight tension.',math:String.raw`T_s\ge T_t e^{-\mu\beta},\qquad \mu\beta=0.250\pi`},
        {text:'The maximum difference increases with the tight tension. Use the 1200 N limit and the lower bound on slack tension.',math:String.raw`M_{\max}=0.100(1200)(1-e^{-\pi/4})\approx65.29\ \mathrm{N\,m}`},
      ],
      check:'The calculated maximum rounds to 65.29 N·m. That exact torque would require a larger tension difference than the belt can sustain. At hundredth increments, 65.28 N·m is attainable. With no friction the limiting torque falls to zero.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'The drawing axes for a 4.00 cm² section have origin O. Its centroid lies at (+1.00,−0.50) cm in those axes. The measurements below are about O. Find the smallest area moment among all in-plane axes through the centroid. Use the stated positive-product convention.',
      math:'I_{xO}=23\\ \\mathrm{cm^4},\\qquad I_{yO}=14\\ \\mathrm{cm^4},\\qquad I_{xyO}=\\int xy\\,dA=2\\ \\mathrm{cm^4}',
      label:'Weak-axis moment', unit:'cm⁴', value:8.78889744907202, abs:0.015,
      slips:[
        {value:13.575571099101948, feedback:'This minimizes over axes through the drawing origin. The requested family passes through the centroid.'},
        {value:9.67544467966324, feedback:'The two individual area moments have shifted. The product must be transferred to the same centroidal axes.'},
        {value:10, feedback:'This is the smaller of the horizontal and vertical centroidal moments. A nonzero product permits a further reduction by rotation.'},
      ],
      hint:'Translate the two moments and the product to parallel axes through the centroid before using the principal-value formula.',
      solution:[
        {text:'In cm⁴, subtract the parallel-axis terms. The product term uses a signed coordinate product.', math:'I_{xG}=23-4(0.50)^2=22,\\quad I_{yG}=14-4(1)^2=10,\\quad I_{xyG}=2-4(1)(-0.50)=4'},
        {text:'The mean of the centroidal moments is 16. The smaller principal value lies below that mean by the radius shown.', math:'I_{\\min}=16-\\sqrt{6^2+4^2}\\simeq8.789\\ \\mathrm{cm^4}'},
      ],
      check:'The principal moments have sum 32 cm⁴ and product 22(10) − 4² = 204 cm⁸. The smaller value lies below both centroidal coordinate moments.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A lightweight sign frame follows three straight segments joining A = (0, 0), B = (4, 0) and C = (4, 3) and returning to A. Coordinates are in meters. Each edge has uniform mass per length of 2.00 kg/m. A compact fitting of mass 6.00 kg is attached at A. Joints add no other mass. Find the x coordinate of the assembly’s center of mass.',
      label:'Mass center coordinate', unit:'m', value:2, abs:0.002,
      slips:[
        {value:2.5,feedback:'This is the x coordinate of the three frame edges without the fitting. Include its mass in the total.'},
        {value:8/3,feedback:'An average of the vertices locates the centroid of a uniform triangular lamina. This sign has mass along its edges and at A.'},
      ],
      hint:'Collapse each straight edge to a mass at its midpoint. The fitting adds mass even if its first moment vanishes.',
      solution:[
        {text:'Treat the frame as three uniform line masses. Each centroid is halfway between that edge’s endpoints. The diagonal therefore has the same x centroid as the lower edge, despite its greater length.',math:String.raw`x_{CA}=(4+0)/2,\qquad L_{CA}=\sqrt{4^2+3^2}\ \mathrm m`},
        {text:'The edge lengths are 4, 3 and 5 m. Their masses are 8, 6 and 10 kg at x coordinates 2, 4 and 2 m.',math:String.raw`\sum m_i x_i=8(2)+6(4)+10(2)+6(0)=60\ \mathrm{kg\,m}`},
        {text:'Include all four terms in the total mass.',math:String.raw`\bar x=\frac{60}{8+6+10+6}=2.00\ \mathrm m`},
      ],
      check:'The frame alone balances at x = 2.50 m. Adding 6 kg at x = 0 reduces the coordinate by the factor 24/30.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A designer counts m bars, j joints and r external reaction components in a planar pin-jointed truss. The count satisfies m + r = 2j. An unloaded interior joint has exactly two attached bars and their axes are collinear. No support restrains this joint. What does this imply in first-order truss analysis?',
      correct:0,
      options:[
        {text:'The joint has a transverse first-order mechanism.',feedback:'The length change of each incident bar is the projection of the joint displacement on its own axis. Both projections vanish for a transverse motion.'},
        {text:'The truss count establishes a unique set of bar forces.',feedback:'An equal equation and unknown count does not establish independence of the equations.'},
        {text:'The two bars are unloaded and the remaining structure is stable.',feedback:'The bars may carry equal axial force. Equilibrium of this joint cannot test a transverse displacement.'},
        {text:'Opposing tension and compression can balance a transverse force at the joint.',feedback:'Reversing an axial force on either bar leaves its transverse component zero.'},
      ],
      hint:'Imagine the neighbors held fixed. Give the suspect joint an infinitesimal displacement perpendicular to both bars.',
      solution:[
        {text:'The linearized length changes depend only on the displacement components along the bars.',math:String.raw`\delta L_i=\hat u_i\cdot\delta\mathbf r_J=0,\qquad i=1,2`},
        {text:'The transverse displacement survives every linearized bar constraint. The scalar count therefore hides a dependence in this geometry.'},
      ],
      check:'A small transverse test load at the joint would have no first-order axial force combination to balance it. Finite changes in geometry are outside this linear check.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A compact sled of weight 800 N rests on level ground. A rope pulls it at any angle θ from 0° up to but below 90° above horizontal. The coefficient of static friction is 0.750. Treat the sled as a particle and require positive normal force. Find the least rope tension, optimized over θ, that brings it to impending forward sliding.',
      label:'Minimum tension', unit:'N', value:480, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Even at the best pull angle, a smaller tension falls short. Combine the forward pull and the friction reduction from lifting, then maximize their sum per newton.",
        above:"This exceeds the least required pull. Find the direction that maximizes forward drive plus friction relief per newton and check for positive normal force there."
      },
      slips:[
        {value:600,feedback:'This is the pull for a horizontal rope. An upward component can reduce the required friction.'},
        {value:384,feedback:'This is the forward component at the best angle. Include the upward pull when reporting the total rope tension.'},
      ],
      hint:'At incipient sliding include the upward component of tension in the normal force. Maximize the resulting angular factor multiplying tension.',
      solution:[
        {text:'Vertical equilibrium gives N = W − T sin θ. The horizontal component just balances limiting friction.',math:String.raw`T(\cos\theta+0.750\sin\theta)=0.750(800)`},
        {text:'For a fixed tension, increasing the pull angle sacrifices some forward force but also reduces friction. The smallest tension comes from maximizing their combined effect per newton of pull.',math:String.raw`(\cos\theta,\sin\theta)\cdot(1,0.750)\le\sqrt{1+0.750^2}`},
        {text:'The bracket is largest when the unit direction aligns with (1, 0.750), an admissible angle.',math:String.raw`\tan\theta=0.750,\qquad T_{\min}=\frac{600}{\sqrt{1+0.750^2}}=480\ \mathrm N`},
      ],
      check:'At this angle the pull is 384 N forward and 288 N upward. The normal reaction is 512 N and its friction limit is 384 N.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A massless 1.00 m arm with a 50 N weight at its tip pivots in a vertical plane. The angle θ is measured counterclockwise from straight down. A constant horizontal 80 N force acts right at the tip, and a linear torsional spring of stiffness k is relaxed at θ = 0. The arm is in equilibrium at 30°. Find the curvature of total potential energy there, including the spring. Enter the numerical value in joules per radian squared.',
      math:String.raw`x=(1.00\ \mathrm m)\sin\theta,\quad y=-(1.00\ \mathrm m)\cos\theta`,
      label:'Energy curvature', unit:'J/rad²', value:6*(40*Math.sqrt(3)-25)/Math.PI+25*Math.sqrt(3)+40, abs:0.2,
      slips:[
        {value:6*(40*Math.sqrt(3)-25)/Math.PI,feedback:'This is the spring coefficient alone. The changes in both force moment arms also affect local stability.'},
        {value:25*Math.sqrt(3)+40,feedback:'This is the curvature from the two tip forces. Use equilibrium to infer the spring coefficient as well.'},
      ],
      hint:'Build the potential from gravity, the constant horizontal force and the spring. Set its first derivative to zero before evaluating the second.',
      solution:[
        {text:'With θ in radians the potential contains the horizontal force term −80x. Use equilibrium to identify k.',math:String.raw`U=-50\cos\theta-80\sin\theta+\tfrac12k\theta^2,\quad 0=25-40\sqrt3+k\pi/6`},
        {text:'The zero first derivative fixes the unknown stiffness at this particular angle. Keep that stiffness constant when differentiating again. The equilibrium relation need not hold at neighboring angles.',math:String.raw`U'=50\sin\theta-80\cos\theta+k\theta,\quad k=\frac{40\sqrt3-25}{\pi/6}`},
        {text:'Differentiate again. The positive value implies local stability in this coordinate.',math:String.raw`U''(\pi/6)=25\sqrt3+40+\frac{6(40\sqrt3-25)}{\pi}\approx167.87\ \mathrm{J/rad^2}`},
      ],
      check:'An infinitesimal positive rotation must produce a negative change in net torque. Its slope is the negative of this positive curvature.',
    }},
  ],
} satisfies Assessment
