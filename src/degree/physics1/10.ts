import {area} from '../entry/bridges/physics1'
import figures,{model} from '../figures/physics1/10'
import type {Week} from '../types'

export default {
  figures,model,
  preparation:[area],
  id:'10', title:'Rigid-body equilibrium and elasticity',
  question:'Three hangers carry one centered load. Can equilibrium alone tell you which hanger stretches furthest?',
  goals:[
    'Place support reactions and equivalent distributed loads on a free-body diagram.',
    'Use moments and force balance to test competing limits such as slip and lift-off.',
    'Calculate small axial, shear and volume changes from the appropriate elastic modulus.',
    'Recover a missing force equation from deformation compatibility when a support has clearance.',
  ],
  needs:['Force components, signed moments and friction limits','The first moment of a distribution','Conversion of square millimeters and megapascals','A downward 10 N force at the end of a 2 m arm angled 60° above horizontal has a horizontal lever arm of 1 m. Check that its moment magnitude is 10 N·m.'],
  workshop:'05-01',
  sections:[
    {title:'What the supports can transmit',steps:[
      {text:'A rigid frame at rest in a plane must have zero net force and zero net moment. A body already translating uniformly can also satisfy a zero force balance. Establish rest and absence of spin separately when claiming static equilibrium.',math:String.raw`\sum F_x=0,\qquad\sum F_y=0,\qquad\sum M_O=0`},
      {text:'An ideal pin supplies two force components and permits rotation. A smooth roller supplies one normal reaction. A fixed support can supply two components and a moment. A cable pulls along its line and cannot push. Draw only the reactions allowed by the support.'},
      {text:'Take moments about a point through which several unknown forces pass. Their moments vanish there. After solving, check another point. Once the force balance holds, the moment balance about a second point is a check rather than a new independent equation.'},
      {text:'For a parallel downward load with intensity w(x) in N/m, the net load comes from its integral. Place the resultant so it has the same moment as all the distributed forces. This replacement preserves external equilibrium. Internal loading along the span can still differ.',math:String.raw`W=\int w(x)\,dx,\qquad x_W=\frac{\int xw(x)\,dx}{W}\quad(W>0)`},
    ]},
    {title:'A reaction must fit inside its contact',steps:[
      {text:'Think of the floor under a crate as many small upward pushes. Their resultant can move across the footprint as a horizontal push creates an overturning moment. For ordinary dry contact the floor cannot pull the opposite edge down.'},
      {text:'For centered weight W, base width b along the push, and a horizontal force P at height h, moment balance about the base center places the normal resultant at offset e toward the leading edge.',math:String.raw`We=Ph,\qquad e\leq b/2`},
      {text:'Also test the friction bound P ≤ μₛW. The smaller limiting force governs the first departure from equilibrium when the load grows slowly. At equality of the limits both constraints become active together. The subsequent motion requires dynamics.'},
    ]},
    {title:'How much does the material change shape?',steps:[
      {text:'For a short piece of a straight member carrying a centered axial force N, define average normal stress σ and axial strain ε. Use tension and extension as positive. In the small, linear elastic range one Young’s modulus E relates them.',math:String.raw`\sigma=N/A,\qquad \varepsilon=\Delta L/L,\qquad \sigma=E\varepsilon`},
      {text:'A uniform member then acts like an axial spring of stiffness EA/L. For changing area, force or modulus, add extensions of short slices. Use a model valid away from local stress concentrations and check stability before applying a compression result to a slender bar.',math:String.raw`\Delta L=\int_0^L\frac{N(x)}{E(x)A(x)}\,dx`},
      {text:'Suppose the area of a slender tie grows from A₀ at the left to 2A₀ at the right. Take A(x) = A₀(1 + x/L), with E constant and a tensile end force P. Each cut transmits the same P. The narrow end stretches more per unit length.',math:String.raw`\Delta L=\frac P{EA_0}\int_0^L\frac{dx}{1+x/L}=\frac{PL}{EA_0}\ln 2`},
      {text:'A tie of area A₀ throughout would stretch by PL/(EA₀). A tie of twice that area would stretch half as much. The factor ln 2, about 0.693, lands between those limits. On a hanging member, draw a free body below each cut as in week 3. The axial force itself may vary along the member.'},
      {text:'A bonded pad in ideal uniform shear changes angle. For small sideways offset d across thickness t, engineering shear strain γ is approximately d/t. Multiply by shear modulus G to obtain shear stress τ. Over a bonded area A, uniform shear stress transmits a tangential force of magnitude |τ|A along the face.',math:String.raw`\tau=G\gamma\approx Gd/t`},
      {text:'Uniform pressure instead changes volume. For a small pressure increase Δp and bulk modulus B, volume decreases. The fractional volume change is signed.',math:String.raw`\frac{\Delta V}{V}\approx-\frac{\Delta p}{B}`},
      {text:'All three moduli have pressure units, yet each relates a different stress state to its deformation. Recoverable deformation can extend beyond a linear range. Permanent set after unloading is evidence that a purely elastic description has failed.'},
    ]},
    {title:'When equilibrium runs out of equations',steps:[
      {text:'A rigid spreader with three vertical hangers has three unknown tensions. In this loading, the horizontal force equation adds no information. Vertical force and moment balance supply just two independent equations.'},
      {text:'A rigid spreader remains straight. At equal spacing, the middle attachment’s vertical movement equals the average of the outer movements. Assume a small motion, initially vertical hangers and fixed top anchors. To first order the downward movement of each taut attachment equals its hanger extension. A connector with a clearance g first takes up that gap.',math:String.raw`T=k\max(0,\delta-g),\qquad k=EA/L`},
      {text:'Use geometry to relate the movements, and the force law to relate movement to tension. Solve one assumed set of engaged hangers, then test each clearance. Equilibrium alone could admit a distribution that the actual stiffnesses cannot produce.'},
    ]},
  ],
  worked:[
    {title:'Check a pin and a diagonal cable',prompt:'A 2.00 m horizontal bracket is pinned at its left end. A cable at the right tip pulls up and left at 30° above horizontal. The bracket weighs 100 N uniformly and carries a 300 N load 1.50 m from the pin. Find the cable tension and the pin reaction.',steps:[
      {text:'The uniform weight acts at 1.00 m for external balance. Take counterclockwise moments about the pin. The horizontal cable component has no lever arm there.',math:String.raw`2T\sin30^\circ=100(1)+300(1.5)`},
      {text:'The cable tension is 550 N, giving 275 N upward. The pin must supply the remaining 125 N upward and balance the full leftward cable component.'},
      {text:'The horizontal pin reaction is 550 cos 30° = 476.3 N to the right. A moment check about the tip uses the vertical pin reaction and both downward forces.',math:String.raw`-125(2)+100(1)+300(0.5)=0`},
    ],check:'Making the cable shallower increases tension while leaving its required vertical component fixed. A pin can carry a much larger horizontal load than the vertical calculation suggests.'},
    {title:'Which comes first, sliding or tipping?',prompt:'A 600 N crate with centered weight has a base 0.800 m wide along the push. A slowly increasing horizontal force acts 1.20 m above a level floor with static coefficient 0.400. Compare the two limits.',steps:[
      {text:'Static friction can reach 240 N for this horizontal push. The normal resultant reaches the leading edge when the overturning moment equals the stabilizing moment from weight.',math:String.raw`P_{\rm tip}=\frac{600(0.400)}{1.20}\,\mathrm N=200\,\mathrm N`},
      {text:'The crate reaches lift-off of the trailing edge first. At that instant the friction ratio is 200/600, below the available 0.400.'},
    ],check:'Lowering the push height to 1.00 m would make the two limits coincide. Below that height sliding would occur first under these assumptions.'},
    {title:'Add extensions in a stepped tie',prompt:'Two sections of a horizontal tie carry the same 6.00 kN tension. The first is 400 mm long with area 80.0 mm² and E = 200 GPa. The second is 200 mm long with area 120 mm² and E = 70.0 GPa. Ignore the short joint region. Estimate total extension.',steps:[
      {text:'Use newtons and millimeters. One N/mm² is one MPa. The two stresses are 75.0 and 50.0 MPa. Divide by the respective moduli in MPa to find the strains.'},
      {text:'The first section extends 0.150 mm. The second extends 0.14286 mm even though its length and stress are both smaller, because it has a smaller modulus.',math:String.raw`\Delta L=\left[\frac{75(400)}{200000}+\frac{50(200)}{70000}\right]\mathrm{mm}`},
      {text:'The total extension is about 0.2929 mm. The common force follows from equilibrium of the unloaded junction. The two lengths change in series.'},
    ],check:'Replacing the second material with the stiffer one would reduce its extension to 0.050 mm without changing either axial force.'},
    {title:'Where can the test weight sit?',prompt:'A uniform 1.00 m bar weighing 100 N leans up to the right at 60° to a horizontal floor. Its top touches a smooth vertical stop. Its foot rests on the floor with static friction coefficient 0.300. A fixed 80.0 N weight can be placed anywhere along the bar. Treat both contacts as points. How far along the bar from the foot may the weight sit in static equilibrium?',steps:[
      {text:'The smooth stop pushes left with force H. Floor friction must point right and equal H. The floor supports all 180 N vertically. That leaves at most 54.0 N of horizontal friction.',math:String.raw`0\le H=f\le \mu_s N=0.300(180\,\mathrm N)`},
      {text:'Take moments about the foot with counterclockwise positive. The stop force uses vertical height. The two weights use horizontal distances. Let s be distance along the bar.',math:String.raw`HL\sin\theta=\left[(100\,\mathrm N)\frac L2+(80\,\mathrm N)s\right]\cos\theta`},
      {text:'The required H increases linearly with s. Substitute its largest permissible value. Use θ = 60° and L = 1.00 m.',math:String.raw`\frac{s_{\max}}L=\frac{54\tan60^\circ-50}{80}\approx0.54413`},
      {text:'Any placement from the foot through the exact limiting distance is feasible in this model. At 0.500 m the required friction is 51.96 N. At 0.600 m it reaches 56.58 N, beyond the available force.'},
    ],check:'At the foot the test weight adds no moment about that point but still increases the normal reaction. Sliding it upward changes the moment while leaving the floor’s friction limit fixed.'},
  ],
  practice:[
    {kind:'number',label:'Upward reaction at the right support',unit:'N',value:430,abs:0.5,
      prompt:'A light horizontal beam has a pin at its left end and a roller on level ground at the right, 3.00 m away. A downward load rises linearly from zero on the left to 400 N/m on the right. A second downward force of 180 N acts 0.500 m from the left. Find the right reaction.',
      hint:'Replace the triangular load by its area acting at its centroid. Which side carries the greater load intensity?',
      slips:[{value:330,feedback:'This centers the triangular resultant at midspan. Calculate its first moment or use the triangle centroid.'},{value:400,feedback:'That reaction balances the triangular load alone. Add the moment of the 180 N point force.'}],
      solution:[
        {text:'The triangular load totals 600 N. Its centroid lies 2.00 m from the zero-intensity end. The point force adds 90 N·m to the clockwise moment.'},
        {text:'Take moments about the left pin and divide by the 3.00 m span.',math:String.raw`R_R=\frac{600(2)+180(0.5)}{3}\,\mathrm N=430\,\mathrm N`},
      ],check:'The left support carries 350 N, giving the correct 780 N total.'},
    {kind:'choice',prompt:'Three taut vertical hangers of known axial stiffness support a light rigid horizontal beam at its ends and midpoint. A small centered load is added. Top anchors stay fixed. After vertical force balance and one moment balance, which relation closes the incremental system?',
      options:[
        {text:'The sum of moments about another point vanishes.',feedback:'With force balance and one moment balance satisfied, changing the moment origin supplies no new independent condition.'},
        {text:'Each hanger takes one third of the added load.',feedback:'That would require appropriate stiffness and extension conditions. A stiffer central member could take more.'},
        {text:'Midpoint deflection equals the mean end deflection.',feedback:'Straightness gives compatibility. Stiffness converts those related movements into tension increments.'},
        {text:'The three tension increments sum to the added load.',feedback:'That is the force equilibrium already used. A third independent relation is still needed.'},
      ],correct:2,hint:'Ask what the rigid beam requires of the three vertical movements. Then connect those movements to forces.',
      solution:[
        {text:'All external forces are vertical to first order, so only two scalar equilibrium equations are available for the three unknown tension changes.'},
        {text:'The rigid beam constrains the vertical displacements. With each extension written as a tension increment divided by stiffness, the midpoint condition supplies the remaining relation.'},
      ],check:'An extremely soft central hanger can stretch with the beam yet take very little added force.'},
    {kind:'number',label:'Shear force magnitude',unit:'N',value:108,abs:0.01,
      prompt:'A bonded elastic pad is 8.00 mm thick with loaded area 1200 mm². Its upper face moves sideways 0.240 mm while the bottom stays fixed. Assume uniform small shear and G = 3.00 MPa. What horizontal force is required?',
      hint:'Find shear strain from offset over thickness. Express G as N/mm² to keep the area in mm².',
      slips:[{value:0.09,feedback:'That value describes shear stress in MPa. Use the bonded face area to obtain a force.'}],
      solution:[
        {text:'The approximate shear strain is 0.240/8.00 = 0.0300. This gives a shear stress of 0.0900 MPa.'},
        {text:'Multiply 0.0900 N/mm² by 1200 mm² to get 108 N.'},
      ],check:'The equivalent shear stiffness GA/t is 450 N/mm. Multiplying by 0.240 mm gives the same force.'},
    {kind:'number',label:'Signed volume change',unit:'mL',value:-18,abs:0.1,
      prompt:'A fixed mass of liquid initially occupies 1.50 L. Its pressure increases uniformly by 18.0 MPa at constant temperature. Estimate final volume minus initial volume for a constant effective bulk modulus of 1.50 GPa, using the small-change approximation.',
      hint:'An increase in pressure reduces volume. Convert both pressures to the same units before taking the ratio.',
      slips:[{value:18,feedback:'That is the magnitude of the volume loss. The requested final minus initial change is signed.'}],
      solution:[
        {text:'The fractional change is −18/1500 = −0.0120. The starting volume is 1500 mL.'},
        {text:'Multiplying by the initial volume yields approximately −18.0 mL. This first-order model uses the initial volume in the denominator.'},
      ],check:'An estimate of 1482 mL for the final volume is consistent with a 1.2% compression.'},
    {kind:'number',label:'Required area',unit:'mm²',value:75,abs:0,context:'specified limit',
      prompt:'A straight tie of uniform cross section must extend by at most 0.200 mm under a centered 5.00 kN tension over a 600 mm length. Assume linear elasticity with E = 200 GPa. What minimum area satisfies this displacement criterion alone?',
      hint:'Rearrange the axial extension relation. The modulus is 200000 N/mm².',
      slips:[{value:15,feedback:'This equals FL/E in cubic millimeters. Divide by the allowed extension to get area.'}],
      solution:[
        {text:'The required stiffness is 5000 N divided by 0.200 mm, or 25000 N/mm.'},
        {text:'Set EA/L equal to that stiffness and solve.',math:String.raw`A=\frac{25000(600)}{200000}\,\mathrm{mm^2}=75.0\,\mathrm{mm^2}`},
      ],check:'The implied stress is about 66.7 MPa. Checking strength would require separate material limits and a load specification.'},
  ],
  assignment:{
    title:'Specify the center hanger clearance',
    brief:'A rigid, light spreader has two identical vertical outer hangers at equal distances from its center. A third vertical hanger at the center takes tension only after a clearance g closes. Each outer hanger has length 1.00 m, area 50.0 mm² and E = 100 GPa. The center hanger has length 1.00 m, area 60.0 mm² and E = 200 GPa. The top anchors are fixed. Both outer hangers start taut with zero tension. Apply a centered 3.20 kN load gradually. Assume small linear elastic extensions and no connector compliance. Limit each average tensile stress to 25.0 MPa and the spreader drop to 0.250 mm.',
    deliverables:[
      'Derive the load at which the center hanger engages. Write the drop and three tensions on each side of engagement.',
      'With g = 0.150 mm, report the three tensions, stresses and spreader drop. Check force and moment balance.',
      'If g can range from 0.100 to 0.200 mm, test both constraints over that interval. Keep the 0.100 mm minimum and specify the greatest permissible upper limit for g, rounded down to 0.01 mm.',
    ],
    review:[
      {text:'With E in kN/mm², the outer stiffnesses EA/L are 100 × 50/1000 = 5.00 kN/mm each. The center gives 200 × 60/1000 = 12.0 kN/mm. Symmetry and the matching outer stiffnesses keep the spreader level. For load P in kN and lengths in mm, the outer pair alone supports the load until P = 10g.',math:String.raw`\delta=\begin{cases}P/10&P\leq10g\\(P+12g)/22&P>10g\end{cases}`},
      {text:'At P = 10g both drop formulas give δ = g and the center tension is still zero. The force is continuous, while the load needed per additional millimeter rises from 10 to 22 kN/mm. Each outer tension is 5δ kN. Center tension is 12 times the positive part of δ − g in kN. At the nominal gap the drop is 0.22727 mm. The outer tensions are 1.13636 kN each and the middle one is 0.92727 kN. They sum to 3.20 kN within rounding and the outer moments cancel.'},
      {text:'Nominal stresses are 22.73 MPa in each outer hanger and 15.45 MPa in the center. At 3.20 kN the center engages for the entire gap range because even the latest engagement occurs at 10(0.200) = 2.00 kN. Drop increases with g, while center extension δ − g = (3.20 − 10g)/22 in mm decreases. The smallest gap therefore maximizes center load at 1.20 kN or 20.0 MPa. The largest gap gives the greatest drop, 0.25455 mm, and the largest outer stress, 25.45 MPa. Both limits fail there.'},
      {text:'The outer stress bound also imposes δ ≤ 0.250 mm. Substituting this into the engaged branch gives g ≤ 0.19167 mm approximately. Specify 0.19 mm as the upper limit. At that gap the model gives 0.24909 mm drop and 24.91 MPa in the outer hangers.'},
    ],
  },
  readings:[
    {title:'OpenStax University Physics I, 12.1 Conditions for Static Equilibrium',url:'https://openstax.org/books/university-physics-volume-1/pages/12-1-conditions-for-static-equilibrium',lookFor:'Examine why the moment balance can be taken about a convenient origin.'},
    {title:'OpenStax University Physics I, 12.2 Examples of Static Equilibrium',url:'https://openstax.org/books/university-physics-volume-1/pages/12-2-examples-of-static-equilibrium',lookFor:'Identify which reactions are removed by the chosen moment point in each example.'},
    {title:'OpenStax University Physics I, 12.3 Stress, Strain, and Elastic Modulus',url:'https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus',lookFor:'Compare the geometry and sign convention in axial, shear and bulk deformation.'},
  ],
} satisfies Week
