import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Statics · Midterm A', minutes:100,
  description:'For each rigid body, choose a free body and label the unknown actions before reducing the loads. Treat ideal cables as massless and pins as frictionless. Use right-handed axes in space. Signed member forces are positive in tension.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A guy wire pulls a boom fitting at A toward anchor B with tension 490 N. A strain sensor responds to the signed component of this pull along the directed line from A to C. Find the component. Coordinates are in meters.',
      math:String.raw`A=(1,2,-1),\quad B=(3,-1,5),\quad C=(-3,5,-1)`,
      label:'Axial component', unit:'N', value:-238, abs:0.3,
      slips:[
        {value:238,feedback:'Check the positive sensing direction. The cable pulls toward increasing x and decreasing y, both opposite the directed sensor axis.'},
        {value:-1190,feedback:'The direction from A to C has length 5. A projection uses a unit vector along that line.'},
      ],
      hint:'Subtract the attachment coordinates first. Normalize both direction vectors, then project the tension.',
      solution:[
        {text:'The cable direction comes from the displacement to B. Its length is 7 m.',math:String.raw`\mathbf F=490\frac{(2,-3,6)}7=(140,-210,420)\ \mathrm N`},
        {text:'The sensor direction comes from C minus A. Normalize that direction separately from the cable. Both nonzero sensor components oppose the corresponding cable components, so the reading should be negative.',math:String.raw`\widehat{AC}=\frac{C-A}{|C-A|}=\frac{(-4,3,0)}5`},
        {text:'The sensor reads a scalar projection along its positive axis.',math:String.raw`F_{AC}=\mathbf F\cdot\frac{(-4,3,0)}5=\frac{-560-630}{5}=-238\ \mathrm N`},
      ],
      check:'The sensor lies in the xy plane. The 420 N vertical component cannot enter this reading. A magnitude below the horizontal pull of about 252 N is plausible.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'Three straight cables join a small ring and pull it along the directions shown. The ring also carries 560 N vertically down. In static equilibrium, what is the tension in cable C? Use z upward. Each listed vector points from the ring toward its own anchor.',
      math:String.raw`\mathbf d_A=(3,0,4),\qquad \mathbf d_B=(0,3,4),\qquad \mathbf d_C=(-3,-4,0)`,
      label:'Cable C tension', unit:'N', value:300, abs:0.4,
      slips:[
        {value:400,feedback:'This is the force in cable B. Its horizontal component balances only the y component of cable C.'},
        {value:350,feedback:'An equal split of vertical load would leave unequal horizontal components of C unbalanced.'},
      ],
      hint:'Each direction has length five. Express both inclined tensions in terms of the horizontal cable using x and y equilibrium.',
      solution:[
        {text:'Balance the ring in the horizontal plane.',math:String.raw`3T_A-3T_C=0,\qquad 3T_B-4T_C=0`},
        {text:'Only A and B support weight. Substitute their tensions into vertical equilibrium.',math:String.raw`\frac45\left(1+\frac43\right)T_C=560\quad\Rightarrow\quad T_C=300\ \mathrm N`},
      ],
      check:'The two inclined lines lift with 240 and 320 N. Their horizontal pulls, 180 and 240 N, combine to a 300 N resultant.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A shop replaces a pair of actuators on one rigid plate. The original forces are 90 N to the right at y = 0.30 m and 90 N to the left at y = 0.10 m. With x right and y up, which replacement is externally equivalent for every choice of moment center?',
      correct:2,
      options:[
        {text:'A single 90 N force to the right at y = 0.20 m.',feedback:'The original pair has zero net force. A single nonzero force would change translational equilibrium.'},
        {text:'A counterclockwise couple of 18 N·m at the lower actuator.',feedback:'Follow the upper force to the right. That motion turns the plate clockwise.'},
        {text:'A clockwise couple of 18 N·m applied elsewhere on the same plate.',feedback:'The force pair reduces to a free couple. Its net force and its moment agree about every point.'},
        {text:'A clockwise couple of 36 N·m at the coordinate origin.',feedback:'The perpendicular arm is the difference of the actuator heights, since the forces are opposite.'},
      ],
      hint:'Write the moment of each force about the origin, keeping its sign. Then shift the origin vertically.',
      solution:[
        {text:'The forces cancel. Their moments about the origin leave a clockwise couple.',math:String.raw`M_z=-90(0.30)+90(0.10)=-18\ \mathrm{N\,m}`},
        {text:'Moving a reference point changes moment by a term proportional to the resultant force.',math:String.raw`\mathbf M_Q=\mathbf M_O-\mathbf r_{OQ}\times\mathbf R=\mathbf M_O`},
      ],
      check:'The replacement reproduces reactions in rigid-body equilibrium. Local stresses at the attachment points can still differ.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A bent bracket has an ideal pin at A = (0, 0) and a smooth roller at B = (4, 1) m. The contact force on B points along the given unit normal. A 300 N downward load acts at x = 2 m and a clockwise 160 N·m couple acts on the bracket. Neglect weight. Find the signed horizontal reaction at A, positive right.',
      math:String.raw`\hat{\mathbf n}_B=(-3/5,4/5)`,
      label:'Pin force in x', unit:'N', value:120, abs:0.2,
      slips:[
        {value:142.5,feedback:'The horizontal roller component also has a moment about A because B lies above the pin.'},
        {value:-120,feedback:'The roller pushes left. The pin must oppose that horizontal component.'},
      ],
      hint:'Keep both terms of the moment of the roller force about the pin. The applied couple already has moment units.',
      solution:[
        {text:'Use counterclockwise moments as positive. The roller normal is the only unknown with a moment about A.',math:String.raw`\left[4\left(\frac45\right)-1\left(-\frac35\right)\right]R_B=300(2)+160`},
        {text:'The positive magnitude confirms that the roller can remain in contact. Balance the horizontal forces.',math:String.raw`R_B=200\ \mathrm N,\qquad A_x=\tfrac35R_B=120\ \mathrm N`},
      ],
      check:'The vertical pin reaction is 140 N. Taking moments about B then gives −560 + 120 + 600 − 160 = 0 N·m.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A rigid bracket has a ball joint at O and three ideal two-force links parallel to z. Their attachment points project onto noncollinear points in the xy plane. Each link can push or pull. Neglect weight. Which load acting alone makes static balance impossible?',
      correct:0,
      options:[
        {text:'A nonzero couple about z acting alone.',feedback:'A vertical force at any offset has zero moment about z. The joint contributes no couple.'},
        {text:'A horizontal force whose line passes through O.',feedback:'The joint can supply an equal and opposite force through O.'},
        {text:'A vertical force applied at one of the three link attachments.',feedback:'The link there can carry the opposite vertical force without any couple.'},
        {text:'A downward force applied at O.',feedback:'The joint can balance this force directly.'},
      ],
      hint:'Examine the moment about each axis through O before counting scalar unknowns.',
      solution:[
        {text:'A link at any position has only one force component. Its torque about O has no vertical component.',math:String.raw`(x,y,z)\times(0,0,T)=(yT,-xT,0)`},
        {text:'The ball joint can transmit three force components and no moment. A couple about z therefore survives every choice of support forces.'},
      ],
      check:'A small twist around z produces no first-order change in any vertical link length. The support geometry leaves that rotation unrestrained to first order.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A three-meter rail carries a downward distributed load over its full length. Measure x from the left end. The intensity rises quadratically from 1.00 kN/m at that end as shown. At which x should a single downward force act to reproduce both the total force and its moment?',
      math:String.raw`w(x)=\left[1+\frac12\left(\frac{x}{1\ \mathrm m}\right)^2\right]\ \mathrm{kN/m}`,
      label:'Resultant position', unit:'m', value:1.95, abs:0.002,
      slips:[
        {value:1.5,feedback:'The midpoint gives the centroid of only the uniform part. More intensity lies toward the right.'},
        {value:2.25,feedback:'This is the centroid of the quadratic part alone. The uniform part also contributes.'},
      ],
      hint:'Find both the area and the first moment of the load distribution. Use the same origin for each integral.',
      solution:[
        {text:'Use numerical x in meters. Integrate the intensity to recover total downward force.',math:String.raw`R=\int_0^3(1+x^2/2)\,dx=3+4.5=7.5\ \mathrm{kN}`},
        {text:'Equate the magnitude of the clockwise moment to force times lever arm.',math:String.raw`R\bar x=\int_0^3(x+x^3/2)\,dx=4.50+10.125=14.625\ \mathrm{kN\,m}`},
        {text:'Place the force at the lever arm that gives that same moment about the left end.',math:String.raw`\bar x=14.625/7.5=1.95\ \mathrm m`},
      ],
      check:'The uniform part acts at 1.50 m. The larger quadratic part acts at 2.25 m. The resultant at 1.95 m lies between those points and nearer the second.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A cut through a planar pin-jointed truss leaves a left portion with just two known external forces, 30 kN upward at x = 0 and 10 kN downward at x = 2 m. The cut crosses three bars. Two of their axes intersect at B = (3, 0) m. The third is a sloping top chord. Its axis passes through (3, 2) m and rises 3 m for every 4 m of travel to the right, toward the removed portion. Find the signed axial force in that chord, positive in tension.',
      label:'Top chord force', unit:'kN', value:-50, abs:0.05,
      slips:[
        {value:50,feedback:'A tensile pull upward and right through (3, 2) would turn clockwise about B. The known loads already have a clockwise resultant moment.'},
        {value:-40,feedback:'This is the horizontal component of the chord force. Include the slope when converting it to an axial force.'},
      ],
      hint:'Take moments about the intersection of the other two cut lines. Begin with the top chord in assumed tension.',
      solution:[
        {text:'Take moments about the intersection of the other two cut lines to remove their unknown forces. For a positive trial tension the remaining force points toward the removed truss, up and right.',math:String.raw`\mathbf F_{\rm chord}=N(4/5,3/5),\quad M_{B,{\rm chord}}=0 F_y-2F_x`},
        {text:'Use (3, 2) as a point on the sloped chord line. Its height above B gives the horizontal component a 2 m arm. The vertical component passes through B.',math:String.raw`\sum M_B=-30(3)+10(1)-2(4N/5)=0`},
        {text:'Solve using the stated tensile sign convention.',math:String.raw`N=-50\ \mathrm{kN}`},
        {text:'The negative sign indicates compression. The chord pushes down and left on the retained portion.'},
      ],
      check:'The 40 kN horizontal component produces +80 kN·m about B. That cancels the known −80 kN·m.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A ring carrying W > 0 hangs from equal straight cables rising to two fixed anchors at equal height. Shorten both cables symmetrically so their angle θ above horizontal tends to zero. What follows under ideal static balance?',
      correct:3,
      options:[
        {text:'The magnitude of each tension approaches W/2.',feedback:'Each cable always supplies W/2 vertically, but only part of its tension acts vertically.'},
        {text:'The magnitude of each tension approaches zero.',feedback:'A smaller vertical fraction requires a larger tension to carry the same weight.'},
        {text:'Each horizontal component approaches zero as the two cancel.',feedback:'The components are equal and opposite at every angle. Their individual magnitudes need separate evaluation.'},
        {text:'Each vertical component stays at W/2 as the tension grows without bound.',feedback:'Vertical equilibrium fixes each vertical component. The fraction of tension available vertically approaches zero.'},
      ],
      hint:'Resolve the two forces along and across the symmetry line. Consider what must stay fixed as the angle changes.',
      solution:[
        {text:'Symmetry gives equal tensions. Vertical force balance determines their common magnitude.',math:String.raw`2T\sin\theta=W,\qquad T=\frac W{2\sin\theta}`},
        {text:'The horizontal components grow while canceling one another.',math:String.raw`T\cos\theta=\frac W2\cot\theta\ \longrightarrow\ \infty\quad(\theta\to0^+)`},
      ],
      check:'At 30° each cable carries W. Halving a sufficiently small angle approximately doubles the tension.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A fixture applies the given force at P. A hinge axis runs from O toward Q. Compute the signed moment of the force about that directed axis. The coordinates are in meters, the force components in newtons.',
      math:String.raw`O=(1,2,1),\quad P=(3,1,1),\quad Q=(1,5,-3),\quad\mathbf F=(10,30,-20)`,
      label:'Moment about OQ', unit:'N·m', value:-32, abs:0.05,
      slips:[
        {value:70,feedback:'This number is the z component of moment. The hinge direction also contains a y component.'},
        {value:32,feedback:'Check the order of the cross product and the direction O toward Q. Reversing either changes the sign.'},
      ],
      hint:'Form a moment vector about any point on the hinge, then project that vector along the hinge.',
      solution:[
        {text:'Use the displacement from the hinge point O to the force point P.',math:String.raw`\mathbf M_O=(2,-1,0)\times(10,30,-20)=(20,40,70)\ \mathrm{N\,m}`},
        {text:'Project the moment onto the directed hinge line. The line lies in the yz plane, so the x moment cannot contribute. Reversing the hinge direction would reverse the scalar result.',math:String.raw`\hat{\mathbf e}_{OQ}=\frac{Q-O}{|Q-O|}=(0,3/5,-4/5)`},
        {text:'Use the unit vector along OQ to extract the required component.',math:String.raw`M_{OQ}=\frac{(0,3,-4)\cdot(20,40,70)}5=-32\ \mathrm{N\,m}`},
      ],
      check:'Starting instead at Q adds a moment perpendicular to OQ. It cannot change the scalar moment along the hinge.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A rigid test stand has a ball joint at O and three straight two-force links with spherical ends. In meters, the links attach at A = (2, 0, 0), B = (0, 2, 0) and C = (0, 0, 2). Positive link forces on the stand point along +y at A, +z at B and +x at C. A load acts at D as shown. With O the origin and stand weight neglected, find the signed force in the link at C.',
      math:String.raw`D=(1,-2,3)\ \mathrm m,\qquad \mathbf F_D=(-40,10,-60)\ \mathrm N`,
      label:'Link C force', unit:'N', value:30, abs:0.05,
      slips:[
        {value:60,feedback:'The horizontal load contributes a moment about y. So does the vertical load because D has nonzero x.'},
        {value:-30,feedback:'Balance the applied y moment with the opposite link moment. A positive x force at C gives a positive y moment.'},
      ],
      hint:'Take moments about the axis through O that removes both other links and all three force components of the ball joint.',
      solution:[
        {text:'Only C contributes a link moment about y. For the load at D, use the z offset of its horizontal component and x offset of its vertical component.',math:String.raw`(M_D)_y=3(-40)-1(-60)=-60\ \mathrm{N\,m}`},
        {text:'The 2 m vertical offset of C turns its x force into the balancing y moment.',math:String.raw`2F_C-60=0\quad\Rightarrow\quad F_C=+30\ \mathrm N`},
      ],
      check:'The other links independently control the z and x moments. The joint can then balance the residual force in all three directions.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'Replace a distributed downward load by a point force with the same total force and first moment on a rigid fixture. Its supports are a pin and a roller giving a vertical reaction at another x coordinate. What follows?',
      correct:1,
      options:[
        {text:'Every cut inside the loaded interval has the same shear as before.',feedback:'A cut can retain only part of a distributed load. A point force falls wholly on one side or the other.'},
        {text:'Both reactions stay fixed but internal forces may change.',feedback:'The complete free body sees identical force and moment. A portion isolated by a cut need not.'},
        {text:'The support nearer the concentrated force now carries the whole load.',feedback:'The other support still contributes the moment required by the original load position.'},
        {text:'The total reaction is fixed but its division is indeterminate.',feedback:'The unchanged first moment fixes the division for the stated determinate supports.'},
      ],
      hint:'Compare a free body of the complete fixture with a free body ending partway through the clamp.',
      solution:[
        {text:'For the complete fixture, the replacement preserves both conditions that determine the vertical reactions.',math:String.raw`R=\int w(x)\,dx,\qquad R\bar x=\int xw(x)\,dx`},
        {text:'At a cut inside the interval the retained load is a partial integral. A whole point force or no point force generally gives a different value.'},
      ],
      check:'A cut just outside the loaded interval includes either all or none of both load systems. There the replacement does preserve internal actions.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'In a planar pin-jointed truss, joint J connects only to K directly left and L directly below. A 6 kN force acts right at J. Joint K connects only to J, M directly left and N located 3 m left and 4 m above K. A 12 kN load acts down at K. Neither J nor K is a support. Find the signed force in KM, positive in tension. All loads act at joints.',
      label:'Force in KM', unit:'kN', value:-3, abs:0.02,
      slips:[
        {value:15,feedback:'The pull along KN has a 3–4–5 direction. Its full magnitude differs from the horizontal force required in KM.'},
        {value:3,feedback:'At K the diagonal pulls left more strongly than JK pulls right. KM must push K to restore balance.'},
      ],
      hint:'Start at J with positive tensile forces away from the pin. Carry the action on JK over to K with the opposite direction.',
      solution:[
        {text:'At J the vertical member carries zero and JK carries 6 kN of tension. At K that member pulls right.',math:String.raw`N_{JL}=0,\qquad N_{JK}=6\ \mathrm{kN}`},
        {text:'The diagonal supplies all vertical support at K. Its leftward component enters the remaining balance.',math:String.raw`\tfrac45N_{KN}=12,\qquad 6-\tfrac35(15)-N_{KM}=0`},
        {text:'The member to the left is in compression.',math:String.raw`N_{KM}=-3\ \mathrm{kN}`},
      ],
      check:'The two rightward forces on K are 6 kN from JK and 3 kN from KM. Together they match the diagonal’s 9 kN leftward pull.',
    }},
  ],
} satisfies Assessment
