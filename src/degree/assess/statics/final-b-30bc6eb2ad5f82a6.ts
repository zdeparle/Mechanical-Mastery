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
        {text:'The positive normal points up and left. Its projection gives the required shear component.',math:String.raw`\hat n=(-3,4)/5,\qquad \mathbf F_{\rm cut}\cdot\hat n=\frac{1350+720}{5}=414\ \mathrm N`},
      ],
      check:'The tangent projection is −252 N. Combining it with the transverse component recovers the magnitude of the original cut force.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A force transducer reports the direction angles of a cable with the positive x and y axes as 60° and 120° respectively, using angles measured from 0° to 180°. The cable pulls toward increasing z. What angle does the pull make with the positive z axis?',
      correct:3,
      options:[
        {text:'0°, since the two reported cosines cancel.',feedback:'Direction cosines combine by the sum of their squares. Opposite signs on different axes do not cancel.'},
        {text:'60°, by symmetry between the three axes.',feedback:'Three components of magnitude one half would give a squared length of only three quarters.'},
        {text:'135°, since the y component is negative.',feedback:'The magnitude of the remaining component permits this branch, but the given z direction excludes it.'},
        {text:'45°, since the remaining direction cosine is positive and equals 1/√2.',feedback:'Squaring the x and y direction cosines accounts for half the squared length. The sign of z picks the correct root.'},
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
      prompt:'A continuous straight beam is pinned at x = 0 and rests on a vertical roller at x = 4 m. It extends to x = 5 m. A downward 3 kN/m uniform load covers only the first 4 m. A downward 6 kN load acts at the free tip. Find the greatest absolute bending moment along the beam, including the support sections. No hinge cuts the beam over the roller.',
      label:'Largest absolute moment', unit:'kN·m', value:6, abs:0.008,
      slips:[
        {value:3.375,feedback:'That is the largest sagging moment in the loaded span. Compare the hogging moment over the roller.'},
        {value:0,feedback:'A roller supplies no external couple. The continuous material above it can still carry an internal bending moment.'},
      ],
      hint:'Find the interior shear zero, then compare its moment with the moment at each end and at the shear jump over the roller.',
      solution:[
        {text:'Whole-beam moments give the roller reaction. The left reaction follows from vertical force balance.',math:String.raw`4B_y=12(2)+6(5),\qquad B_y=13.5,\quad A_y=4.5\ \mathrm{kN}`},
        {text:'On the first span, shear changes sign at x = 1.50 m. Integrate or take moments at the cut.',math:String.raw`V=4.5-3x,\quad M=4.5x-1.5x^2,\quad M(1.5)=3.375\ \mathrm{kN\,m}`},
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
        {text:'It points downhill throughout because the rope always pulls uphill.',feedback:'At 0.300W the rope alone cannot balance the downhill component of gravity.'},
        {text:'It reverses through zero at 0.500W, with no sliding needed over this interval.',feedback:'The force needed from friction changes sign, and its magnitude stays below 0.400W cos 30°.'},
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
      prompt:'An open frame encloses a cutout. Its net area is A, with centroid G. The area moment about the horizontal line through G is I. Keeping the same material and location, the analyst moves the horizontal reference line up by d, then to a line d below G. Which statement holds for d greater than zero?',
      correct:0,
      options:[
        {text:'Both shifted moments equal I + Ad², even if one line crosses the opening.',feedback:'The transfer uses net area and distance from its centroid. Squaring the offset removes the direction.'},
        {text:'The upper line gives I + Ad² and the lower line gives I − Ad².',feedback:'For parallel axes the first moment about the centroid vanishes and the remaining shift term is quadratic.'},
        {text:'Both moments are smaller than I if the reference lines pass through more material than the centroidal line.',feedback:'The centroidal axis minimizes the area moment over the entire parallel family.'},
        {text:'The two shifts match only when the frame is symmetric about its centroidal line.',feedback:'The condition needed for the linear cross term to vanish is zero first moment, which every centroidal line satisfies.'},
      ],
      hint:'Measure vertical position y from the centroid. Expand the two squared distances before integrating over the remaining material.',
      solution:[
        {text:'Expand the integrand for either direction of shift.',math:String.raw`I_{\pm d}=\int_A(y\mp d)^2\,dA=I\mp2d\int_A y\,dA+Ad^2`},
        {text:'The first moment is zero by definition at G. The remaining positive increment is the same on either side.',math:String.raw`\int_A y\,dA=0\quad\Rightarrow\quad I_{\pm d}=I+Ad^2`},
      ],
      check:'An opening changes A, G and I together. Subtracting the opening once in each of those quantities gives the same transfer as integrating over the frame.',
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
        {text:'Its direction lies along OA because A is the only structural attachment besides O.',feedback:'The applied weight supplies a third force. A two-force member argument does not apply to the entire boom.'},
        {text:'Its line of action passes through both O and Q.',feedback:'Taking moments about Q eliminates the cable and the weight. The pin force must have zero moment about Q.'},
        {text:'It acts vertically since the only applied load is a weight.',feedback:'The nonvertical cable also pulls horizontally and must be balanced.'},
        {text:'Its horizontal component can be chosen freely if the vertical component balances the weight.',feedback:'Both force components are fixed by equilibrium once the cable force is known.'},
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
        {text:'Both pin forces are directed along PQ.',feedback:'Collinear forces through the two pins have no moment about either pin and cannot balance the motor couple.'},
        {text:'The pin forces have different magnitudes to create the required moment.',feedback:'The applied couple has zero resultant force. The pin forces must sum to zero.'},
        {text:'One pin transmits the full motor moment and the other is unloaded.',feedback:'An ideal pin transmits force while allowing relative rotation. It cannot supply an independent reaction couple.'},
        {text:'The pin forces are equal and opposite, with separated parallel lines that supply a counter-couple.',feedback:'A pure moment requires zero net force and a nonzero lever arm between the two balancing actions.'},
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
      prompt:'A rigid test platform is hinged along the x axis. The ideal hinge can transmit forces and transverse moments but no moment about its own axis. A stay from A = (1, 2, 0) m pulls toward Q = (−2, 2, 4) m. A 300 N downward force acts at (1, 0.800, 0) m and a 100 N downward force at A. A motor supplies a +100 N·m couple about x. Use z upward. With no other loads, what is the stay tension?',
      label:'Stay tension', unit:'N', value:212.5, abs:0.2,
      slips:[
        {value:170,feedback:'This is the vertical component of stay tension. The cable also pulls toward negative x.'},
        {value:275,feedback:'The motor assists the stay. Include its signed couple in the hinge-axis balance.'},
      ],
      hint:'Resolve the stay along AQ and take the component of moment about the hinge axis. The hinge cannot contribute there.',
      solution:[
        {text:'The 3–4–5 stay provides an upward component 4T/5. Its x component has zero moment about x.',math:String.raw`\sum M_x=2(4T/5)+100-300(0.800)-100(2)=0`},
        {text:'The two downward forces require +440 N·m in total. The stay must provide the part left after the motor.',math:String.raw`T=\frac{440-100}{1.60}=212.5\ \mathrm N`},
      ],
      check:'The cable carries 170 N vertically. Its 2 m offset gives 340 N·m, which together with the motor balances the loads.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A thin vertical cut through a beam moves from just left to just right of a point where a clockwise couple of 10 kN·m is applied. There is no concentrated force there and any distributed load stays finite. Use the left piece at each cut and report the counterclockwise-positive physical moment on its right face. What changes in the limit of zero separation?',
      correct:2,
      options:[
        {text:'The shear jumps by 10 kN and the cut moment stays continuous.',feedback:'A couple has units of force times distance. It supplies no resultant force to cause a shear jump.'},
        {text:'The cut moment decreases by 10 kN·m and the cut force is continuous.',feedback:'Adding a clockwise external couple to the left body requires a counterclockwise increase in the balancing cut action.'},
        {text:'The cut moment increases by 10 kN·m and the cut force is continuous.',feedback:'The newly included clockwise couple contributes −10 kN·m. The exposed moment must change by +10 kN·m.'},
        {text:'Both cut actions stay continuous because the loaded interval shrinks to zero.',feedback:'A point couple retains its full magnitude over an arbitrarily small interval containing it.'},
      ],
      hint:'Compare the same side of both cuts in fixed coordinates. The only finite new action between them is the applied couple.',
      solution:[
        {text:'The force over a vanishing span of bounded distributed load tends to zero. The physical cut force therefore approaches the same value from either side.',math:String.raw`\mathbf F^+-\mathbf F^-=\mathbf0`},
        {text:'In moment balance the added clockwise couple remains finite. The change in arm of other bounded forces tends to zero.',math:String.raw`M^+-M^--10=0\quad\Rightarrow\quad M^+-M^-=+10\ \mathrm{kN\,m}`},
      ],
      check:'Replacing the couple by a downward point force would instead give a jump in shear and continuity of moment at that point.',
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
      check:'The answer must fall between zero and 120 N·m. It approaches zero as friction disappears and the two tensions become equal.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'An unsymmetric section has the given properties about perpendicular axes through its area centroid. Find the smallest area moment of inertia among all in-plane axes through that centroid.',
      math:String.raw`I_x=17\ \mathrm{cm^4},\qquad I_y=33\ \mathrm{cm^4},\qquad I_{xy}=\int xy\,dA=-6\ \mathrm{cm^4}`,
      label:'Weak-axis moment', unit:'cm⁴', value:15, abs:0.015,
      slips:[
        {value:17,feedback:'The two supplied axes are not principal because the product of inertia is nonzero. A rotation can reduce the smaller value.'},
        {value:35,feedback:'This is the larger principal moment. Check which sign in the principal-value pair gives the minimum.'},
      ],
      hint:'Find the mean of the two moments and the radius of the inertia circle. A nonzero product makes the radius larger than half the coordinate difference.',
      solution:[
        {text:'The two principal moments lie symmetrically about the mean. Compute their offset from it.',math:String.raw`\bar I=(17+33)/2=25,\qquad R=\sqrt{\left[(17-33)/2\right]^2+(-6)^2}=10\ \mathrm{cm^4}`},
        {text:'Choose the smaller of the pair.',math:String.raw`I_{\min}=\bar I-R=15\ \mathrm{cm^4}`},
      ],
      check:'The principal values have product 15 × 35 = 525 cm⁸. The same invariant is 17 × 33 − 6² in the original axes.',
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
        {text:'A transverse motion of the joint changes neither bar length to first order. The count misses an infinitesimal mechanism.',feedback:'The length change of each incident bar is the projection of the joint displacement on its own axis. Both projections vanish for a transverse motion.'},
        {text:'Every member force is unique because the count is exact.',feedback:'An equal equation and unknown count does not establish independence of the equations.'},
        {text:'Both collinear bars must have zero axial force, which makes the remainder automatically stable.',feedback:'The bars may carry equal axial force. Equilibrium of this joint cannot test a transverse displacement.'},
        {text:'The joint can balance an arbitrary transverse test force because the neighboring members can change from tension to compression.',feedback:'Reversing an axial force on either bar leaves its transverse component zero.'},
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
      label:'Minimum tension', unit:'N', value:480, abs:0.5,
      slips:[
        {value:600,feedback:'This is the pull for a horizontal rope. An upward component can reduce the required friction.'},
        {value:384,feedback:'This is the forward component at the best angle. Include the upward pull when reporting the total rope tension.'},
      ],
      hint:'At incipient sliding include the upward component of tension in the normal force. Maximize the resulting angular factor multiplying tension.',
      solution:[
        {text:'Vertical equilibrium gives N = W − T sin θ. The horizontal component just balances limiting friction.',math:String.raw`T(\cos\theta+0.750\sin\theta)=0.750(800)`},
        {text:'The bracket is largest when the unit direction aligns with (1, 0.750), an admissible angle.',math:String.raw`\tan\theta=0.750,\qquad T_{\min}=\frac{600}{\sqrt{1+0.750^2}}=480\ \mathrm N`},
      ],
      check:'At this angle the pull is 384 N forward and 288 N upward. The normal reaction is 512 N and its friction limit is 384 N.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A massless 1.00 m arm with a 50 N weight at its tip pivots in a vertical plane. The angle θ is measured counterclockwise from straight down. A constant horizontal 80 N force acts right at the tip, and a linear torsional spring of stiffness k is relaxed at θ = 0. The arm is in equilibrium at 30°. Find the curvature of total potential energy there, including the spring. Enter the numerical value in joules per radian squared.',
      math:String.raw`x=(1.00\ \mathrm m)\sin\theta,\quad y=-(1.00\ \mathrm m)\cos\theta`,
      label:'Energy curvature in J per radian squared', unit:'', value:6*(40*Math.sqrt(3)-25)/Math.PI+25*Math.sqrt(3)+40, abs:0.2,
      slips:[
        {value:6*(40*Math.sqrt(3)-25)/Math.PI,feedback:'This is the spring coefficient alone. The changes in both force moment arms also affect local stability.'},
        {value:25*Math.sqrt(3)+40,feedback:'This is the curvature from the two tip forces. Use equilibrium to infer the spring coefficient as well.'},
      ],
      hint:'Build the potential from gravity, the constant horizontal force and the spring. Set its first derivative to zero before evaluating the second.',
      solution:[
        {text:'With θ in radians the potential contains the horizontal force term −80x. Use equilibrium to identify k.',math:String.raw`U=-50\cos\theta-80\sin\theta+\tfrac12k\theta^2,\quad 0=25-40\sqrt3+k\pi/6`},
        {text:'Differentiate again. The positive value implies local stability in this coordinate.',math:String.raw`U''(\pi/6)=25\sqrt3+40+\frac{6(40\sqrt3-25)}{\pi}\approx167.87\ \mathrm{J/rad^2}`},
      ],
      check:'An infinitesimal positive rotation must produce a negative change in net torque. Its slope is the negative of this positive curvature.',
    }},
  ],
} satisfies Assessment
