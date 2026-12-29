import figures from '../figures/statics/11'
import type {Week} from '../types'

export default {
  figures,
  id:'11', title:'Friction, impending slip and tipping',
  question:'Will a cabinet slide or rock when pulled by an inclined strap at the back edge?',
  goals:[
    'Solve for the actual friction force and test its admissible interval.',
    'Track the center of normal pressure and identify first loss of support.',
    'Compare competing onset loads over a range of static friction coefficients.',
  ],
  needs:['Force components and moments about an edge','Inequalities with positive denominators'],
  workshop:'04-04',
  sections:[
    {title:'Friction is a response within a bound',steps:[
      {text:'Suppose a block remains at rest on a dry surface. Determine the tangential force required for that state before selecting its direction. It opposes the tendency for relative motion. With several contacts the tendency can differ from one contact to another.'},
      {text:'A simple static model places the total tangential force f and compressive normal force N inside the following limits. In a three-dimensional contact, test the magnitude of the tangential vector.',math:String.raw`|f|\leq\mu_s N,\qquad N\geq0`},
      {text:'Represent the contact by its resultant. Its angle to the surface normal cannot exceed the friction angle φ, with tan φ = μₛ. The same construction gives a cone in space. At impending sliding the force lies on its boundary.'},
      {text:'Equality is a limiting solution that can still be stationary. Once sliding starts, use an appropriate sliding law and examine acceleration. Setting every rough contact to its limiting force at once can create an inconsistent solution.'},
    ]},
    {title:'Put the normal force in the right place',steps:[
      {text:'Replace the contact pressure under a level base by a resultant N at horizontal offset e from the center. Under a centered weight W and a rightward horizontal pull P at height h, balance gives N = W and Ne = Ph. The floor friction force acts at base height.'},
      {text:'A nonadhesive floor can push only within the footprint. With base width b along the pull, a resultant beyond either edge is impossible. At an edge all compressive reaction must be concentrated there in the ideal rigid model. The resultant alone cannot tell us where contact pressure first fell to zero on a compliant base.',math:String.raw`-b/2\leq e\leq b/2`},
      {text:'If the pull has upward component Pᵧ and acts at signed horizontal coordinate xₚ relative to the base center, vertical balance and moment balance both change. A pull at the rear edge can lift that edge and help the cabinet rotate.',math:String.raw`N=W-P_y,\qquad Ne=hP_x-x_pP_y`},
      {text:'Check that N is positive before dividing by it. If it reaches zero, a dry surface cannot deliver any friction. A resultant location obtained from zero divided by zero carries no physical meaning.'},
    ]},
    {title:'Compare the possible first events',steps:[
      {text:'Increase one load parameter slowly from a known feasible state. Solve separately for first reaching a friction boundary, a footprint edge and any other stated limit. For each candidate verify all remaining inequalities.'},
      {text:'For centered weight and a purely horizontal pull, sliding requires P = μₛW and edge lift requires P = Wb/(2h). The crossover is independent of weight. Raising the handle lowers the tipping force without changing that ideal sliding threshold.'},
      {text:'If roughness is uncertain, test the range of credible coefficients. A rougher floor can increase the sliding threshold enough to make tipping govern. Weight cancels from some comparisons, while the height and footprint remain decisive.'},
    ]},
    {title:'Which limit is reachable under a downward push?',steps:[
      {text:'A rigid stand weighing 360 N rests on a level floor with static friction coefficient 0.40. Its centered base is 0.60 m wide in the plane of motion. At a point 0.90 m directly above the base center, increase a force P slowly in the direction (3, −4)/5. The weight acts over the base center.'},
      {text:'The push increases both the required friction magnitude and the normal reaction. The downward component has no moment about the base center. Measure the normal offset e to the right in meters and use newtons for forces.',
        math:'\\begin{aligned}N&=360+0.8P,\\qquad f=0.6P\\\\Ne&=0.90(0.6P)\\end{aligned}'},
      {text:'As P increases from zero, both f/N and e increase. Reaching the friction bound would require 0.6P = 0.40(360 + 0.8P), giving P ≈ 514 N. But at that bound the required offset would already be e = 0.90 f/N = 0.36 m, beyond the 0.30 m edge.'},
      {text:'Solve for the edge instead. At that load there must still be enough friction for rest.',
        math:'0.54P=0.30(360+0.8P)\\quad\\Rightarrow\\quad P=360\\,\\mathrm N'},
      {text:'At 360 N the normal is 648 N. The required friction is 216 N, below the available 259.2 N. The edge is reached first. The rigid model locates this limiting equilibrium without predicting how quickly the stand would fall or slide afterward.'}
    ]},
  ],
  worked:[
    {title:'Keep a package stationary on an incline',prompt:'A package weighs 400 N on a slope rising 3 units in every 4 horizontal units. A cord pulls directly uphill with tension T. With μₛ = 0.250, find the range of T that permits rest. Treat the package as a particle.',steps:[
      {text:'The 3–4–5 slope gives N = 320 N and downslope weight component 240 N. Static friction can reach 80 N in either direction.'},
      {text:'Take f positive uphill. Balance gives f = 240 − T in newtons. Solve the two-sided inequality.',math:String.raw`|240-T|\leq80\quad\Rightarrow\quad160\leq T\leq320\,\mathrm N`},
      {text:'At 160 N, friction acts uphill at its limit. At 240 N it vanishes. At 320 N it acts downhill at its limit.'},
    ],check:'Increasing tension can reverse the friction direction while the package stays still.'},
    {title:'Check a ladder against a smooth wall',prompt:'A uniform 240 N ladder reaches 4.00 m up a smooth wall. Its base is 3.00 m from the wall on a rough level floor. No other load acts. Find the least static coefficient needed at the floor.',steps:[
      {text:'The wall reaction is horizontal. Take moments about the foot. The weight acts at the midpoint, 1.50 m horizontally from the foot. A wall force of magnitude H acts 4.00 m above it.',math:String.raw`4H=240(1.50)\quad\Rightarrow\quad H=90\,\mathrm N`},
      {text:'Floor friction must equal 90 N toward the wall. With no vertical wall reaction the floor also carries 240 N upward. Their ratio is 0.375.'},
    ],check:'A rough wall could supply a vertical component and change the force split. The smooth-wall assumption makes this result determinate.'},
    {
      title:"Two sliding surfaces coupled by a cord",
      prompt:"A 150 N block rests on a 350 N sled on level ground. A light cord from the block runs horizontally right, around a smooth fixed pulley and horizontally back to the sled. A horizontal pull P acts left on the sled. Use static coefficients 0.30 between block and sled and 0.20 under the sled. Assume both bodies stay flat, with tipping excluded. What is the largest P consistent with rest? At P = 120 N is the cord tension fixed?",
      steps:[
        {text:"Let T be the common tension. On the upper block a leftward friction force T balances the rightward cord. The floor supports both weights. Let F be the rightward component of floor friction.",math:"0\\le T\\le0.30(150)=45\\ \\mathrm N,\\qquad |F|\\le0.20(500)=100\\ \\mathrm N"},
        {text:"The block exerts friction to the right on the sled. The lower cord end also pulls it right. These two actions have the same magnitude.",math:"P=2T+F\\quad\\Rightarrow\\quad P_{\\max}=2(45)+100=190\\ \\mathrm N"},
        {text:"A leftward sled motion would pull the block right, so both limiting friction directions are compatible. At 120 N the interface forces may be below their limits. Intersect the allowed intervals.",math:"|120-2T|\\le100,\\qquad 0\\le T\\le45\\quad\\Rightarrow\\quad10\\le T\\le45\\quad(\\mathrm N)"},
        {text:"Equilibrium and the static friction bounds leave many possible tensions. A load measurement or information about how the cord and contacts deform could select one."},
      ],
      check:"Treat block and sled as one system. Both external cord pulls remain while the internal friction pair cancels. At 120 N the two admissible splits (T, F) = (10, 100) and (45, 30) N both balance the pull.",
    },
  ],
  practice:[
    {kind:'number',label:'Signed friction, right positive',unit:'N',value:45,abs:0.1,
      prompt:'A 300 N box rests on a horizontal floor with μₛ = 0.300. Two horizontal pulls at base level exert 65 N right and 110 N left. What friction force acts on the box? Ignore tipping.',
      hint:'Compute the force needed for equilibrium and compare its magnitude with the available limit.',
      slips:[{value:90,feedback:'That is the available maximum. The unbalanced applied pull demands less.'},{value:-45,feedback:'The two pulls alone give this net value. Floor friction must cancel it.'}],
      solution:[
        {text:'The applied horizontal resultant is −45 N, so equilibrium needs +45 N friction.'},
        {text:'The available limit is 0.300 × 300 = 90 N. The required rightward force fits.'},
      ],check:'The friction ratio actually used is 0.150, half the available coefficient.'},
    {kind:'number',label:'Pull at impending rightward slip',unit:'N',value:200,abs:0.1,
      prompt:'A low sled weighing 520 N rests on a level floor. A strap pulls rightward and upward in the direction (4, 3). Use μₛ = 0.400 and assume tipping cannot occur. Find the strap tension at impending slip.',
      hint:'The upward component reduces the normal force as the pull grows.',
      slips:[{value:260,feedback:'That assumes the normal force stays at the full weight. The strap lifts part of the load.'}],
      solution:[
        {text:'The horizontal demand is 0.8P and the available friction is 0.4(520 − 0.6P). Set them equal.'},
        {text:'Solving 1.04P = 208 N gives P = 200 N. The floor still supplies 400 N of compression.'},
      ],check:'The 160 N horizontal pull equals 40% of the remaining normal force.'},
    {kind:'choice',prompt:'A horizontal push on a tall cabinet would cause tipping at 180 N. A separate sliding calculation gives 150 N for the original surface and 220 N after adding a rough mat. The mat changes only the static coefficient. Which comparison follows for slowly increasing load?',
      options:[
        {text:'Tipping occurs first on either surface.',feedback:'On the original floor the friction limit arrives below the tipping threshold.'},
        {text:'Sliding occurs first on the floor, tipping on the mat.',feedback:'The earlier admissibility boundary changes when the friction limit crosses 180 N.'},
        {text:'Both thresholds rise by 70 N with the mat.',feedback:'The geometry and weight setting the tipping moment have not changed.'},
      ],correct:1,hint:'Check the smaller candidate load separately for each surface.',
      solution:[
        {text:'On the original floor, 150 N reaches the friction boundary before the contact resultant reaches the edge.'},
        {text:'With the mat, 180 N reaches the edge while friction can still support the horizontal demand. The subsequent motion requires a new model.'},
      ],check:'The larger theoretical threshold on either surface describes a state the original static branch cannot reach.'},
    {kind:'number',label:'Offset toward the front',unit:'mm',value:125,abs:0.2,
      prompt:'A 1000 N cabinet with centered weight and a 400 mm base is pushed horizontally to the right by 250 N at height 500 mm. The floor coefficient is 0.400. Find the normal resultant offset from the center of the base while at rest.',
      hint:'Take moments about the base center. Floor friction has no moment about that point.',
      slips:[{value:200,feedback:'This is the edge location. Determine the offset required by the applied moment at the specified push.'}],
      solution:[
        {text:'The clockwise push moment is 125000 N·mm. The 1000 N upward reaction must balance it.'},
        {text:'Its offset is 125 mm toward the right. This fits the 200 mm half-width and the 250 N friction demand fits the 400 N limit.'},
      ],check:'A push of 400 N at the same height would bring both limits to equality.'},
  ],
  assignment:{
    title:'Move the strap attachment',
    brief:'A rigid 900 N cabinet has centered weight and a base 0.800 m wide. A strap at the rear edge, x = −0.400 m, pulls upward and to the right with components (0.8P, 0.6P). Its height h is initially 0.900 m. The floor is level and its static coefficient lies from 0.300 to 0.400. Use a rigid planar model. Increase the pull quasistatically to first slip or impending tip, defined here by the floor resultant reaching the front edge.',
    deliverables:[
      'Derive the force for impending slip as a function of coefficient. Derive the separate tipping threshold by moments about the front edge.',
      'At the initial height, compare the first events at both ends of the coefficient range. Find the crossover coefficient.',
      'Choose the greatest whole-centimeter height that makes sliding occur strictly before tipping for every coefficient in the range. Check that the normal force is positive and quantify the closest approach of the floor resultant to the edge.',
    ],
    review:[
      {text:'The normal force is 900 − 0.6P in newtons. Set the horizontal demand equal to the limiting friction. About the leading edge both the upward component at the back and the horizontal component above the base tip the cabinet.',math:String.raw`P_s=\frac{900\mu_s}{0.8+0.6\mu_s},\qquad P_t=\frac{360}{0.8h+0.48}`},
      {text:'At h = 0.900 m the tipping threshold is 300 N. Sliding thresholds are 275.51 and 346.15 N. The lower coefficient gives slip first and the higher one gives tipping first. At P = 300 N the friction ratio is 240/720 = 1/3.'},
      {text:'About the base center, Ne = 0.8Ph + 0.400(0.6P). At impending slip, 0.8P = μₛN. Combining gives e = μₛ(h + 0.300) in meters. This offset increases with the coefficient, so testing 0.400 covers the full interval. To keep this strictly below 0.400 m requires h < 0.700 m. At 0.70 m the largest coefficient would give simultaneous onset. Choose 0.69 m, where the tipping threshold is 348.84 N, above the largest sliding threshold.'},
      {text:'At μₛ = 0.400 the offset becomes 0.396 m, only 4 mm inside the edge. The remaining normal force is about 692.31 N. This is the closest approach in the stated model. Surface compliance or placement error could matter at that scale.'},
    ],
  },
  readings:[
    {title:'Engineering Statics, 9.1, Dry Friction',url:'https://engineeringstatics.org/Chapter_09-dry-friction.html',lookFor:'Compare the admissible static region with the special limit of impending motion.'},
    {title:'Engineering Statics, 9.2, Slipping vs. Tipping',url:'https://engineeringstatics.org/Chapter_09-slipping-vs--tipping.html',lookFor:'Check the position of the normal resultant for each candidate onset force.'},
  ],
} satisfies Week
