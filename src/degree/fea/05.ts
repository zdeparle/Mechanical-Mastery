import figures from '../figures/fea/05'
import type {Week} from '../types'

export default {
  figures,
  id:'05', title:'Plane trusses and coordinate changes',
  question:'Why does a stiff axial member offer little resistance to some directions of motion at a joint?',
  goals:['Project nodal motion onto an inclined bar and recover signed force.','Construct and assemble a planar truss stiffness using a direction vector.','Identify mechanisms and sensitivity to nearly parallel supports.'],
  needs:['Vector projection and direction cosines','Axial member stiffness','Solving a two-by-two system'],
  workshop:'04-02',
  sections:[
    {title:'Measure extension along the member',steps:[
        {text:'A planar truss node has two translations. For a straight bar from i to j, define c and s as the horizontal and vertical coordinate differences divided by its original length L. The unit vector points from i to j. Pin joints transmit no moment in this idealization.'},
        {text:'Only relative displacement projected along that vector changes length to first order. A small transverse motion can change the length at second order, which the linearized model neglects.',math:String.raw`\mathbf d=[u_i,v_i,u_j,v_j]^T,\quad b=[-c,-s,c,s],\qquad \Delta L=b\mathbf d`},
        {text:'Multiplying extension by EA/L gives axial force, positive in tension. The local force appears in the global equations through its components at the two ends. Reversing node order consistently changes the direction vector and the ordering of unknowns, leaving physical extension and tension unchanged.'},
      ]},
    {title:'When can a small motion give the wrong sign of strain?',steps:[
      {text:'A horizontal 300 mm truss member has a fixed left end. Prescribe motion of the right end by −0.050 mm along the member and +6.0 mm transverse to it. Its transverse motion is just 2% of the original length. Does the bar shorten?'},
      {text:'Let a denote the signed axial increment and h the transverse shift. The linear element keeps only a. Squaring the new length shows what this drops.',
        math:'L_{\\rm new}^2-L^2=2La+a^2+h^2'},
      {text:'Here the axial term contributes −30 mm² and the transverse square contributes +36 mm². The exact member length increases. Dividing the squared difference by the sum of lengths gives an extension of about +0.0100 mm.'},
      {text:'The leading omitted term in extension is approximately h²/(2L), or 0.060 mm. Compare that correction with the projected motion when judging the strain. For an applied force instead of prescribed motion, this diagnostic flags a need to solve again with updated geometry.'}
    ]},
    {title:'Build the element as an outer product',steps:[
        {text:'The energy of one truss element is one half its axial rate times extension squared. Differentiating with respect to nodal displacements gives the holding forces. A second derivative gives the four-by-four stiffness.',math:String.raw`U_e=\tfrac12\frac{EA}{L}(b\mathbf d)^2,\qquad K_e=\frac{EA}{L}b^Tb`},
        {text:'A single bar contributes a matrix of rank one. If its first node is fixed, the other end has a two-by-two stiffness with off-diagonal entries kcs. An oblique member can couple horizontal and vertical motion even when its axial law is linear.'},
        {text:'Predict the stiffness for a bar pointing up and left from a fixed support. A negative cross term is physically possible in a positive semidefinite matrix.',program:{source:String.raw`n = [-0.6, 0.8]
k = 1000
row = [round(k*n[0]*v) for v in n]
print(row)`,output:'[360, -480]',explain:'The two direction cosines have opposite signs. A positive vertical movement asks for a leftward horizontal holding force.'}},
      ]},
    {title:'Check the independent directions at a joint',steps:[
        {text:'Two axial bars with fixed outer ends and a common free node give a stiffness that is the sum of two directional outer products. With rates k₁ and k₂ and included angle θ, its determinant is proportional to the square of the sine of that angle.',math:String.raw`K=\sum_i k_i\mathbf n_i\mathbf n_i^T,\qquad \det K=k_1k_2\sin^2\theta`},
        {text:'Parallel or antiparallel members cannot restrain the common node in the perpendicular direction. Nearly collinear bars can admit a unique linear solution with extremely large transverse displacement. Check displacement against the geometry used in linearizing the problem.'},
        {text:'An arbitrary weak spring can hide a mechanism. Identify the real restraint, prestress or load path first. A cable that would enter compression should be removed from the assumed active set and equilibrium reconsidered.'},
      ]},
  ],
  worked:[
    {title:'Project a displacement measurement',prompt:'A member joins (0,0) to (300,400) mm. The first node is fixed. The second moves (+0.20, −0.10) mm. Use EA = 5 MN. Find extension and signed axial force.',
      steps:[
        {text:'Length is 500 mm and the direction vector is (0.6,0.8).'},
        {text:'Extension is 0.6(0.20) + 0.8(−0.10) = 0.040 mm. Axial stiffness is 5000000/500 = 10000 N/mm.'},
        {text:'The member is in 400 N tension. The holding force at the second end is (+240,+320) N.'},
      ],check:'Its dot product with the displacement is 48 − 32 = 16 N·mm, equal to axial force times extension. Half of this is stored energy.'},
    {title:'Find the soft direction of a symmetric pair',prompt:'Two equal 1000 N/mm bars run from fixed supports to a free pin with direction vectors (0.8,0.6) and (−0.8,0.6). A downward force of 360 N acts on the pin. Which direction is more compliant, how far does the pin move and what forces do the bars carry?',
      steps:[
        {text:'Off-diagonal terms cancel. The horizontal stiffness is 2(1000)(0.8²) = 1280 N/mm and the vertical stiffness is 720 N/mm.'},
        {text:'The pin moves vertically by −360/720 = −0.50 mm, with zero horizontal displacement.'},
        {text:'Each bar shortens 0.30 mm and carries 300 N compression. Check the separate buckling requirement before choosing a real member.'},
      ],check:'Each bar pushes upward on the free node with component 300(0.6) = 180 N. Their sum balances the load.'},
    {
      title:"Which of three ties actually carries tension?",
      prompt:"A free pin is connected to three fixed anchors by straight ties. Unit directions from anchors toward the pin are (1,0), (0,1) and (0.6,0.8). Each tie has stiffness 1000 N/mm in extension and carries no compression. With zero preload and a (+30,+120) N force on the pin, find the small displacement and identify the slack tie. Use the initial directions throughout.",
      steps:[
        {text:"First assume every tie carries tension. Add the direction outer products times their stiffnesses. Solving the tentative system gives a negative x displacement.",math:"1000\\begin{bmatrix}1.36&0.48\\\\0.48&1.64\\end{bmatrix}u=\\begin{bmatrix}30\\\\120\\end{bmatrix},\\qquad u=(-0.0042,0.0744)\\ \\mathrm{mm}"},
        {text:"The horizontal tie would have to push. Remove its stiffness and balance forces with the two remaining directions. The diagonal must supply 30 N horizontally, so its tension is 50 N. Its vertical contribution leaves 80 N for the vertical tie."},
        {text:"Convert tension to extension along each active axis, then solve for the pin coordinates.",math:"u_y=0.0800,\\qquad0.6u_x+0.8u_y=0.0500\\quad\\Rightarrow\\quad u_x\\approx-0.02333\\quad(\\mathrm{mm})"},
      ],
      check:"The horizontal projection remains negative after the second solve, and both retained tensions are positive. Their stiffness directions are independent. The two active ties store 4.45 N·mm, equal to half of the applied force dotted with the displacement.",
    },
  ],
  practice:[
    {kind:'number',label:'Signed extension',unit:'mm',value:-0.08,abs:0.0005,slips:[
        {value:-0.1,feedback:'This is the full relative vertical displacement. Project it along the member.'},
      ],prompt:'A pin-ended member points from i to j along (0.6,0.8). End motions in mm are (0.10,0.05) and (0.10,−0.05), respectively. Find first-order extension.',hint:'First subtract the displacement vectors. Common horizontal translation should disappear.',
      solution:[
        {text:'Relative motion is (0,−0.10) mm.'},
        {text:'The projection is 0.6(0) + 0.8(−0.10) = −0.080 mm.'},
      ],check:'The shortening magnitude is below the relative motion magnitude, consistent with projection.'},
    {kind:'number',label:'Coupling stiffness',unit:'N/mm',value:-240,abs:0.05,slips:[
        {value:240,feedback:'The horizontal direction cosine is negative. The off-diagonal term is kcs, an ordinary product of the two signed direction cosines and the axial stiffness.'},
      ],prompt:'A 500 N/mm axial member runs from a fixed end to a free node in direction (−0.6,+0.8). Find the x row, y column entry at the free node.',hint:'For unit positive vertical displacement, find the required horizontal holding force.',
      solution:[
        {text:'A 1 mm positive vertical movement extends the bar by 0.8 mm.'},
        {text:'The required axial holding force is 400 N with x component −240 N. The matrix entry is −240 N/mm.'},
      ],check:'The transposed entry is identical because the elastic stiffness is symmetric.'},
    {kind:'choice',correct:1,options:[
        {text:'Whether the bar moduli should be increased.',feedback:'Raising positive axial stiffness cannot remove a direction of zero linear extension.'},
        {text:'Whether any physical feature supplies missing transverse restraint.',feedback:'The transverse motion has zero first-order projection on either bar.'},
        {text:'Whether a stricter solver tolerance will produce a unique position.',feedback:'A numerical tolerance does not determine the missing physical stiffness.'},
      ],prompt:'Two straight pin-ended bars meet at a free planar joint. Both outer ends are fixed and the three nodes are collinear. The linear truss solution is singular. What should be inspected first?',hint:'Construct a joint displacement perpendicular to both original bar axes.',
      solution:[
        {text:'Each axial element contributes stiffness along the same line. Their sum still has rank one at the free joint.'},
        {text:'The missing direction could be controlled by a real guide, an additional member or a different physical idealization involving bending or prestress.'},
      ],check:'A transverse test movement produces zero linear element energy, directly exposing the mechanism.'},
    {kind:'number',label:'Vertical movement',unit:'mm',value:-0.25,abs:0.001,slips:[
        {value:-0.2,feedback:'One direction cosine enters extension and a second enters vertical force.'},
      ],prompt:'Two bars each have axial stiffness 800 N/mm and unit directions (0.6,0.8) and (−0.6,0.8) from fixed ends to a free pin. Apply −256 N vertically. Find signed vertical displacement.',hint:'Project the vertical movement into the bars and then project their forces back onto the vertical direction.',
      solution:[
        {text:'The vertical stiffness is 2(800)(0.8²) = 1024 N/mm. Symmetry removes coupling.'},
        {text:'Vertical displacement is −256/1024 = −0.250 mm.'},
      ],check:'Both members shorten by 0.200 mm and each supplies an upward 128 N component.'},
  ],
  assignment:{title:'Check a carriage with unequal diagonal supports',brief:'Two axial elements connect fixed supports to a free planar carriage. Unit directions toward the carriage are (1,0) and (0.6,0.8), with stiffnesses 600 and 1000 N/mm. Apply a force (+120,−160) N. Assume small motion and allow compression.',
    deliverables:['Assemble the free two-by-two stiffness, solve for both movements and recover each axial force.','Check external work and element energy under proportional loading. Verify the vector balance independently.','Replace the oblique direction by (√0.99,0.10) while keeping the axial rate. Find the new forces and displacements. Both members are 300 mm long. Evaluate the linearization.'],
    review:[
        {text:'The free matrix has rows (960,480) and (480,640) N/mm. Vertical force balance requires −200 N in the oblique member and horizontal balance requires +240 N in the other.'},
        {text:'Their extensions are −0.200 and +0.400 mm. The horizontal extension directly gives u = +0.400 mm. Use the oblique projection 0.6u + 0.8v = −0.200 mm to find v = −0.550 mm. Stored energy is 48 + 20 = 68 N·mm, matching half the external load dot displacement.'},
        {text:'With a vertical direction cosine of 0.10, the oblique force becomes −1600 N. Horizontal force becomes 120 + 1600√0.99 ≈ 1712 N. The new motion is about (+2.853,−44.39) mm.'},
        {text:'A vertical movement near 15% of member length strongly challenges a small-displacement model. Add the predicted translation to the oblique vector (300√0.99, 30) mm and take its length. The resulting 301.69 mm implies 1.69 mm of extension, opposite to the linear prediction of 1.60 mm shortening. This is a check on the assumed geometry. Finding an equilibrium position requires a new solve with changing directions and an appropriate stability check.'},
      ]},
  readings:[
    {title:'University of Florida EML 4507, spring, bar and truss elements',url:'https://web.mae.ufl.edu/nkim/IntroFEA/Chapter1.pdf',lookFor:'Follow the transformation from a local bar force to four global end components.'},
    {title:'MIT 3.11, truss deformation',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_truss/',lookFor:'Compare assembly by compatibility and equilibrium with element stiffness assembly.'},
  ],
} satisfies Week
