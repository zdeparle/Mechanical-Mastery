import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Statics · Midterm B', minutes:100,
  description:'Sketch the force lines on each isolated part. Check that a cable pulls and a smooth contact pushes. Take counterclockwise moments as positive in the plane, use right-handed spatial axes and give tensile bar forces positive signs.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A rigid die receives (2, −1, 2) kN at A = (40, 30, 20) mm. Replace this force with one straight cable under 3 kN tension, with no added couple. The available eyelets are B = (80, 10, 60) and C = (20, −10, 20) mm. Cable routes are unobstructed. Which eyelet and anchor preserve the force and every external moment?',
      options:[
        {text:'B with anchor (60, 20, 40) mm.', feedback:'B lies on the correct line. Its cable pulls back toward decreasing x, opposite the original force.'},
        {text:'B with anchor (100, 0, 80) mm.', feedback:'The shift from A to B is along the force, and the cable pulls from B in the positive force direction.'},
        {text:'C with anchor (40, −20, 40) mm.', feedback:'The pull has the correct direction and magnitude. The shift from A to C changes its line of action.'},
        {text:'C with anchor (0, 0, 0) mm.', feedback:'The cable pulls opposite the required vector and its line misses the original point.'},
      ],
      correct:1,
      hint:'Test the eyelet shift and the cable direction separately. A cable pulls from its attachment toward its anchor.',
      solution:[
        {text:'Moving the eyelet preserves all moments when its shift is parallel to the applied force. Only B meets this condition.', math:'B-A=(40,-20,40)=20(2,-1,2)\\quad(\\mathrm{mm})'},
        {text:'From B the anchor at (100,0,80) gives the correct unit direction. The prescribed tension then gives the original vector.', math:'\\hat u=\\frac{(20,-10,20)}{30},\\qquad 3\\hat u=(2,-1,2)'},
      ],
      check:'The pull line passes through A. Its moment about A is zero, just like the original force.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A light rope runs from one anchor down around a small smooth movable pulley and back up to another anchor. The left length rises 60° above horizontal toward the left. The right length rises 30° toward the right. The moving block carries 600 N downward, including its weight. A smooth vertical guide supplies a horizontal reaction through the pulley center. The downward load also passes through that center. Find the guide force on the block, positive to the right.',
      label:'Guide force', unit:'N', value:-600*(Math.sqrt(3)-1)/(Math.sqrt(3)+1), abs:0.3,
      slips:[
        {value:600*(Math.sqrt(3)-1)/(Math.sqrt(3)+1),feedback:'The shallower right segment pulls more strongly sideways. The guide must oppose that rightward resultant.'},
        {value:600/(Math.sin(Math.PI/3)+.5),feedback:'This is the rope tension. Resolve each side horizontally to determine the guide force.'},
      ],
      hint:'The same rope pulls both sides. Determine its tension from the vertical loads before using horizontal balance.',
      solution:[
        {text:'Isolate the pulley and block together. The same tension acts up each branch of one light rope. Horizontal components oppose, while both vertical components support the load.',math:String.raw`\mathbf T_L=T(-\cos60^\circ,\sin60^\circ),\quad\mathbf T_R=T(\cos30^\circ,\sin30^\circ)`},
        {text:'Equal tensions at unequal inclinations contribute different vertical components.',math:String.raw`T(\sin60^\circ+\sin30^\circ)=600\quad\Rightarrow\quad T=\frac{1200}{\sqrt3+1}\ \mathrm N`},
        {text:'The guide resists the difference in horizontal pulls.',math:String.raw`G_x=T(\cos60^\circ-\cos30^\circ)=-600\frac{\sqrt3-1}{\sqrt3+1}\approx-160.77\ \mathrm N`},
      ],
      check:'The 30° segment pulls right with about 380 N and the 60° segment pulls left with about 220 N. The guide must act left.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A rigid platform carries downward forces of 7 kN at x = 1 m and 5 kN at x = 5 m, an upward force of 4 kN at x = 4 m and a free counterclockwise couple of 6 kN·m. Find the x coordinate of a single vertical force equivalent to the complete load. Assume x points right.',
      label:'Line of action', unit:'m', value:1.25, abs:0.003,
      slips:[
        {value:2,feedback:'The applied couple contributes to moment even though it contributes no vertical force.'},
        {value:2.75,feedback:'A positive couple offsets some of the clockwise load moment. Check the sign with x directed right.'},
      ],
      hint:'Compute the signed resultant and the signed moment about x = 0 separately. Then place the resultant to match the moment.',
      solution:[
        {text:'Collect the vertical forces and all moments, including the free couple.',math:String.raw`R_y=-7-5+4=-8\ \mathrm{kN},\quad M_O=-7(1)-5(5)+4(4)+6=-10\ \mathrm{kN\,m}`},
        {text:'A downward force to the right of the origin gives the required clockwise moment.',math:String.raw`x=M_O/R_y=1.25\ \mathrm m`},
      ],
      check:'About x = 1.25 m the three forces alone have −6 kN·m of moment. The applied couple cancels this exactly.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A rigid planar body is pinned to ground at A and rests against a smooth inclined support at B. The normal through B passes exactly through A. A nonzero pure couple is then applied. Ignore gravity and other loads. What follows at the stated configuration?',
      correct:3,
      options:[
        {text:'Three reaction components give a unique static solution.',feedback:'The count alone misses the geometry. All three components act through A.'},
        {text:'Opposite forces at A and B can form a balancing couple.',feedback:'For two forces to balance a pure couple, their parallel lines must be separated. Here they would coincide.'},
        {text:'The pin can supply the required balancing moment by itself.',feedback:'An ideal planar pin allows rotation and supplies no reaction moment.'},
        {text:'No combination of those reactions can balance the applied couple.',feedback:'Every reaction has zero moment about A. The applied couple remains unopposed.'},
      ],
      hint:'Use A as a moment center. Decide which unknowns have nonzero arms.',
      solution:[
        {text:'Both the pin force and the roller normal pass through A.',math:String.raw`\sum M_A=(\mathbf r_{AB}\times N\hat{\mathbf n})_z+M=M`},
        {text:'The nonzero residual moment rules out equilibrium regardless of the magnitudes used in force balance.'},
      ],
      check:'Moving the contact line even a small distance away from A restores a moment arm, though the required force could be very large.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A horizontal spindle lies on the x axis. Ideal short journal bearings at x = 0 and x = 0.600 m exert only y and z forces and no couples. A collar at the first bearing can take axial thrust. There are two transverse forces on the centerline, with x in meters and components in newtons as shown. Neglect weight. Find the magnitude of the transverse force supplied by the second bearing.',
      math:String.raw`\mathbf F(0.150)=(0,-320,0),\qquad \mathbf F(0.450)=(0,0,-80)`,
      label:'Bearing force', unit:'N', value:100, abs:0.1,
      slips:[
        {value:140,feedback:'The y and z components are perpendicular. Combine them by vector magnitude.'},
        {value:80,feedback:'This accounts for the y reaction alone. Include the other transverse load as well.'},
      ],
      hint:'Resolve the bending moments about the two transverse axes at the first bearing. Each plane gives one component of the second reaction.',
      solution:[
        {text:'Moments about z determine the y force at B. Moments about y determine its z force.',math:String.raw`0.600 B_y=0.150(320),\qquad 0.600 B_z=0.450(80)`},
        {text:'The simultaneous components are 80 and 60 N.',math:String.raw`|\mathbf B|=\sqrt{80^2+60^2}=100\ \mathrm N`},
      ],
      check:'The first bearing carries 240 N along y and 20 N along z. Each component is larger at the support closer to its own applied load.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A uniform sheet occupies 0 ≤ x ≤ 160 mm and 0 ≤ y ≤ 80 mm. A complete circular opening of radius 20 mm has center (a,40) mm. The remaining area centroid must lie at x ≥ 76.0 mm. Estimate the coordinate a at which the centroid is exactly at this limit. Ignore the width of the cut.',
      label:'Hole center at the centroid limit', unit:'mm', value:116.74366543152522, abs:0.04,
      slips:[
        {value:140, feedback:'This just keeps the opening within the sheet. Check the remaining first moment at this location.'},
        {value:120.74366543152522, feedback:'The moment balance about x = 76 uses a − 76 as the removed area’s lever arm.'},
        {value:35.25633456847479, feedback:'A hole on the left moves the centroid to the right. To reach the lower allowed centroid, material must come from the right.'},
      ],
      hint:'Take the signed first moment of the remaining sheet about the intended limiting centroid.',
      solution:[
        {text:'The removed area stays fixed. Its subtracted first moment increases with a, so the remaining centroid decreases as the hole moves right.', math:'12800(80-76)-400\\pi(a-76)\\ge0'},
        {text:'For a complete opening the center lies between 20 and 140 mm. The centroid requirement reduces the upper bound. Keep the exact expression when comparing a proposed position with that bound.', math:'20\\le a\\le76+\\frac{128}{\\pi}\\quad(\\mathrm{mm}),\\qquad a_{\\max}\\simeq116.743665\\ \\mathrm{mm}'},
      ],
      check:'The limiting hole clears the right edge by about 23.26 mm. The centroid sets the limit first. At 116.75 mm the centroid would already fall below 76.0 mm.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A planar truss joint in equilibrium has no support reaction. Three weightless two-force bars meet there. L and R extend horizontally left and right. D extends up and right in direction (3,4). With +x right and +y up, the applied load is (+6,−8) kN. Denote the axial forces in kN by L, R and D, positive in tension. What follows from this joint alone?',
      options:[
        {text:'D = +10 and L − R = +12.', feedback:'The diagonal supplies +8 vertically and +6 horizontally. The left bar must offset the total rightward contribution.'},
        {text:'D = +10 and L − R = 0.', feedback:'The vertical balance is correct. The horizontal diagonal component reinforces the applied horizontal load.'},
        {text:'D = −10 and L − R = 0.', feedback:'Compression would push this joint down and left. The vertical component must oppose the downward load.'},
        {text:'D = +10 and L − R = −12.', feedback:'Both rightward contributions require a larger leftward bar force with the stated tensile convention.'},
      ],
      correct:0,
      hint:'Draw the three positive-tension arrows pointing away from the isolated joint. Use the vertical equation first.',
      solution:[
        {text:'The oblique member is the only bar with a vertical component.', math:'\\tfrac45D-8=0\\quad\\Rightarrow\\quad D=10\\ \\mathrm{kN}'},
        {text:'Insert its horizontal component in the other balance.', math:'-L+R+\\tfrac35D+6=0\\quad\\Rightarrow\\quad L-R=12\\ \\mathrm{kN}'},
      ],
      check:'Both (L,R) = (12,0) and (17,5) kN balance the same isolated joint. Additional joints would be needed to distinguish them.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A straight tether from a fitting to an anchor 6 m east, 2 m south and 3 m higher pulls the fitting. A guide is oriented horizontally along the line 4 units east and 3 units north. The tether must supply a 360 N component along that positive guide direction. Find the required tension.',
      label:'Tether tension', unit:'N', value:700, abs:0.3,
      slips:[
        {value:420,feedback:'This tension gives 360 N due east. The guide points partly north, and the southward tether component reduces the projection.'},
        {value:140,feedback:'Divide the guide direction by its length before computing the component. Its raw length is five.'},
      ],
      hint:'Compute the cosine between the guide and the full spatial tether. Take east, north and up as positive.',
      solution:[
        {text:'Both directions must be normalized even though only one is spatial.',math:String.raw`\hat t=(6,-2,3)/7,\qquad \hat g=(4,3,0)/5`},
        {text:'The vertical component does not project onto the guide. The north and south components enter with opposite signs.',math:String.raw`T\hat t\cdot\hat g=T\frac{24-6}{35}=360\quad\Rightarrow\quad T=700\ \mathrm N`},
      ],
      check:'At the fitting, the force components are 600 N east, 200 N south and 300 N up. The guide sees 480 − 120 = 360 N.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A rigid mast rises 4.00 m vertically from a pin on level ground. A taut stay runs from its top to an anchor 3.00 m to the left of the pin at ground level. A 300 N horizontal force acts right at a height of 2.50 m. A separate 150 N downward load acts on a short bracket 0.400 m to the right of the mast axis. Neglect all other weights. Find the stay tension in static equilibrium.',
      label:'Stay tension', unit:'N', value:337.5, abs:0.4,
      slips:[
        {value:202.5,feedback:'This is the horizontal component of stay tension. The stay also pulls downward.'},
        {value:312.5,feedback:'The downward force acts off the mast axis and contributes an additional clockwise moment.'},
      ],
      hint:'Take moments about the pin. Draw the sloping stay from the mast tip toward the anchor and find the component that rotates the mast.',
      solution:[
        {text:'Take moments about the base pin to eliminate both reactions. The anchor is left and below the mast tip. Its tension must create a counterclockwise moment to oppose the two loads.',math:String.raw`\mathbf T=T(-3/5,-4/5),\quad M_{\rm stay}=0\,T_y-4T_x`},
        {text:'The stay pulls the tip left with three fifths of its tension. Its vertical component passes through the pin.',math:String.raw`M_{\rm stay}=4(3/5)T`},
        {text:'Both prescribed loads turn clockwise. Solve the moment balance.',math:String.raw`T=\frac{300(2.50)+150(0.400)}{4(3/5)}=337.5\ \mathrm N`},
      ],
      check:'The stay line passes 2.40 m from the pin. Its tension gives 810 N·m, the required restoring moment.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'An ideal rigid mount has a ball joint at the origin and two additional short links with spherical ends. The links can carry independent axial forces of either sign. Their moment vectors about the origin per unit axial force are linearly independent. What can this mount resist in three dimensions?',
      correct:2,
      options:[
        {text:'An arbitrary resultant force and an arbitrary moment about the origin.',feedback:'The three joint reactions have no moment arm. The links must account for all load moments.'},
        {text:'Forces in the span of the link directions and arbitrary pure couples.',feedback:'The ball joint can balance any force resultant. Two independent link moments cannot span three moment directions.'},
        {text:'Arbitrary forces through the origin and moments in the span of the two link moments.',feedback:'Choose the link forces to cancel a moment in their span. The joint then cancels the remaining resultant force.'},
        {text:'Arbitrary forces through the origin and no independent moment about it.',feedback:'An individual link transmits an axial force that can have a nonzero moment about a distant point.'},
      ],
      hint:'First balance moments about the ball joint. Ask what combinations of the two moment vectors can occur.',
      solution:[
        {text:'Denote the two moment vectors per unit force by a and b. A static solution must satisfy a vector equation in three dimensions.',math:String.raw`T_1\mathbf a+T_2\mathbf b=-\mathbf M_O`},
        {text:'Those two independent vectors span a plane. After the moment equation is satisfied, the three independent joint reactions can absorb any remaining force.'},
      ],
      check:'A load couple parallel to the cross product of the two link moment vectors lies outside that plane and cannot be resisted.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A 5 m panel receives a downward line load of 4 kN/m over its first 2 m. Over the last 3 m an upward line load grows linearly from zero at x = 2 m to 4 kN/m at x = 5 m. Find the signed x coordinate of an equivalent single vertical force. Measure from the left end with x positive right. A line of action may be extended outside the panel.',
      label:'Resultant location', unit:'m', value:-8, abs:0.01,
      slips:[
        {value:8,feedback:'The residual force acts downward, while the net moment about x = 0 is counterclockwise. Check which side produces that moment.'},
        {value:16/7,feedback:'Using both areas as positive weights locates the resultant only if the loads act in the same direction.'},
      ],
      hint:'Reduce each patch to a signed area at its own centroid. Calculate the net force and moment before dividing.',
      solution:[
        {text:'The first patch contributes 8 kN downward at x = 1 m. The second contributes 6 kN upward two thirds of the way toward its high end.',math:String.raw`R_y=-8+6=-2\ \mathrm{kN},\qquad M_O=-8(1)+6(4)=16\ \mathrm{kN\,m}`},
        {text:'To match both, the downward force must act to the left of the panel.',math:String.raw`x_R=M_O/R_y=-8.00\ \mathrm m`},
      ],
      check:'The nearly canceling force pair leaves a sizeable moment. If the net force vanished entirely, a pure couple would remain.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A cut through three members of a planar truss retains the right side. Its known external forces are an upward roller reaction of 28 kN and a downward joint load of 16 kN. Two cut members are horizontal. The third runs from the retained joint to a removed joint 4 m left and 3 m below it. Find the signed force in this diagonal, positive for tension. Neglect member weight.',
      label:'Diagonal force', unit:'kN', value:20, abs:0.02,
      slips:[
        {value:12,feedback:'This is the vertical component required of the diagonal. Use the 3–4–5 geometry to obtain the axial force.'},
        {value:-20,feedback:'On the retained side a tensile force points toward the removed joint. That direction is downward and left.'},
      ],
      hint:'Choose the force equation that involves no unknown chord forces. Sketch the pull of the cut diagonal on the retained joint.',
      solution:[
        {text:'A unit tensile force toward the removed joint has components −4/5 and −3/5. Only the diagonal supplies a vertical cut force.',math:String.raw`\sum F_y=28-16-\tfrac35N=0`},
        {text:'Solve with the initial direction unchanged.',math:String.raw`N=(28-16)\frac53=+20\ \mathrm{kN}`},
      ],
      check:'The diagonal pulls left with 16 kN. The two horizontal cut actions together must provide 16 kN to the right.',
    }},
  ],
} satisfies Assessment
