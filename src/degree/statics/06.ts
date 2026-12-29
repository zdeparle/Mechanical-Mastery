import figures from '../figures/statics/06'
import type {Week} from '../types'

export default {
  figures,
  id:'06', title:'Centroids and distributed loading',
  question:'A gate widens toward the surface while the water pressure increases toward the bottom. Where will the combined force act?',
  goals:[
    'Choose the correct weight in a centroid, center-of-mass or pressure calculation.',
    'Replace a distributed load with equivalent force and moment while retaining its line of action.',
    'Integrate pressure over a changing width and test a latch limit over a range of liquid levels.',
  ],
  needs:['First moments and force–couple equivalence','Definite integrals of polynomials','Gauge pressure relative to a common atmosphere'],
  workshop:'06-02',
  sections:[
    {title:'What exactly is being averaged?',steps:[
      {text:'A balance point is a coordinate weighted by something physical. For a plane area, use each small piece of area. For a mass center, use its mass. For a weight center in parallel gravity, use its weight. Uniform thickness, density and gravity make the three locations coincide for a flat plate.'},
      {text:'The first moment of area about the y axis weights each piece by its x distance. Divide by total area to recover a length. The discrete form uses centroids of familiar component shapes.',math:String.raw`\bar x=\frac{\int x\,dA}{\int dA}=\frac{\sum_i x_i A_i}{\sum_i A_i}`},
      {text:'For a hole, subtract its area and subtract its first moment in the same coordinate system. Removing a hole shifts the centroid away from the hole center, relative to the original centroid. For example, if the original centroid is at −40 mm and the hole center is at −10 mm, the remaining centroid moves left even though both coordinates are negative. A centroid can lie outside the material of a concave shape.'},
      {text:'With variable thickness t and density ρ, the appropriate mass element is ρt dA. A heavy insert and a hole of the same outline can move the balance point in opposite directions.'},
    ]},
    {title:'Replace the load for a particular calculation',steps:[
      {text:'A line load w(x) has units of force per length. Slice a span into short intervals dx. Each slice contributes force w(x) dx and a moment x times that force about the origin. Take a downward load as positive in the two scalar integrals below.',math:String.raw`W=\int_a^b w(x)\,dx,\qquad x_R W=\int_a^b xw(x)\,dx`},
      {text:'For rightward x and upward y, the actual counterclockwise moment is the negative of that second integral. If w changes sign, preserve it throughout. When W = 0 a nonzero moment survives as a pure couple. Dividing by W would create a fictitious location.'},
      {text:'Replacing a full distribution by one resultant is useful for external reactions. A cut halfway along the span sees only its side of the distribution. Form a new resultant for that shorter piece.'},
    ]},
    {title:'Hydrostatic pressure is another distribution',steps:[
      {text:'In stationary liquid of constant specific weight γ, pressure increases by γ times vertical depth below a free surface. If the same atmosphere acts on both sides of a gate, use the pressure difference. A horizontal strip of width b and vertical thickness dz on a vertical gate contributes the following force.',math:String.raw`dF=\gamma(h-z)b(z)\,dz,\qquad 0\leq z\leq h`},
      {text:'Here z increases upward from the bottom and h locates the free surface. Multiply by z for the moment about a bottom hinge. Dividing the moment about the horizontal bottom hinge by the total force gives the height of the pressure center. For a gate symmetric about a vertical line, the pressure center lies on that line. Otherwise its lateral coordinate also needs a first moment.'},
      {text:'For an inclined plane, pressure still depends on vertical depth. The area element and moment arm may involve distance measured along the plane. Write each distance explicitly before integrating.'},
    ]},
    {title:'Separate the pressure depth from the hinge arm',steps:[
      {text:'A flat gate is 1.20 m wide and slopes down from the free surface to a horizontal bottom hinge. It drops 0.60 m vertically per meter along its 1.50 m face. The liquid has specific weight 10 kN/m³. The dry face and free surface share the same atmosphere.'},
      {text:'Measure s down the face from the waterline. Use meters for s. The vertical depth sets the pressure difference, while a strip of actual face area sets the force.',
        math:'\\begin{aligned}p(s)&=10(0.60s)=6s\\quad\\mathrm{in\\ kPa}\\\\dF&=(6s)(1.20)\\,ds=7.2s\\,ds\\quad\\mathrm{in\\ kN}\\end{aligned}'},
      {text:'The pressure acts normal to the face. Its perpendicular arm about the hinge is the remaining distance along that face. Integrate to get the force and the magnitude of its hinge moment.',
        math:'\\begin{aligned}F&=\\int_0^{1.50}7.2s\\,ds=8.10\\,\\mathrm{kN}\\\\M&=\\int_0^{1.50}(1.50-s)7.2s\\,ds=4.05\\,\\mathrm{kN\\,m}\\end{aligned}'},
      {text:'The resultant acts M/F = 0.50 m up the face from the hinge, at a vertical depth of 0.60 m. That is deeper than the area centroid at 0.45 m, as the lower strips carry more pressure.'},
      {text:'If the gate widens toward the hinge, put its local width inside both integrals. The triangular pressure profile alone would then give the wrong location for the force.'}
    ]},
  ],
  worked:[
    {title:'Locate a cut plate’s centroid',prompt:'A 300 mm wide, 200 mm tall rectangular plate loses a 100 mm wide, 80 mm tall rectangle from the upper-right corner. Take the original lower-left corner as the origin. Find the remaining area centroid.',steps:[
      {text:'Use the entire original plate once, then a negative area for the removed rectangle. The respective centroids are (150, 100) and (250, 160) mm.'},
      {text:'The net area is 52000 mm². The first moments give the two coordinates.',math:String.raw`\begin{aligned}\bar x&=\frac{60000(150)-8000(250)}{52000}=134.62\,\mathrm{mm}\\\bar y&=\frac{60000(100)-8000(160)}{52000}=90.77\,\mathrm{mm}\end{aligned}`},
    ],check:'Removing material from above and to the right moves the centroid below and to the left of the original center.'},
    {title:'Replace a trapezoidal load two ways',prompt:'A 3.00 m span carries a downward load increasing linearly from 1.00 kN/m at the left end to 7.00 kN/m at the right. Locate its resultant from the left.',steps:[
      {text:'With x in meters, integrate the intensity 1 + 2x and its first moment.',math:String.raw`W=\int_0^3(1+2x)\,dx=12\,\mathrm{kN},\quad Q=\int_0^3x(1+2x)\,dx=22.5\,\mathrm{kN\,m}`},
      {text:'Divide Q by W to obtain 1.875 m. Alternatively split the load into a 3 kN rectangle at 1.50 m and a 9 kN triangle at 2.00 m.'},
    ],check:'Their moment sum is 4.50 + 18.0 = 22.5 kN·m. The resultant lies between the component locations, closer to the larger triangular part.'},
    {
      title:"A pressure resultant above the panel",
      prompt:"A vertical panel 1.00 m wide forms part of the common wall of two separate tanks. It extends from z = 0 to z = 1.00 m. To its left, liquid of specific weight 10.0 kN/m³ has its free surface at z = 1.18 m. On the right, liquid of specific weight 13.0 kN/m³ reaches z = 1.00 m. Both surfaces see the same air pressure. Locate the horizontal resultant of the static pressures. Could a single horizontal jack acting directly on the panel reproduce it?",
      steps:[
        {text:"Use rightward positive. At the bottom the denser liquid pushes harder. At the top only the left liquid contributes. Subtract pressures at the same elevation, with z in meters.",math:"p(z)=10(1.18-z)-13(1-z)=-1.20+3z\\quad(\\mathrm{kPa})"},
        {text:"Each strip has area 1.00 m times dz. Use signed pressure for both its force and its first moment about the lower edge. Count a rightward push above that edge as positive moment.",math:"F=\\int_0^1 p\\,dz=0.300\\ \\mathrm{kN},\\qquad M=\\int_0^1 zp\\,dz=0.400\\ \\mathrm{kN\\,m}"},
        {text:"The resultant acts through the panel’s width midpoint at z = M/F = 4/3 m, above the panel. A jack applying 0.300 kN even at the top would supply only 0.300 kN·m. It would need an additional 0.100 kN·m couple in the same sense."},
      ],
      check:"Separate the diagram at z = 0.40 m. The lower triangle gives 0.24 kN left at z = 0.40/3 m. The upper triangle gives 0.54 kN right at z = 0.80 m. Their difference is only 0.30 kN, while their signed moments sum to 0.40 kN·m.",
    },
  ],
  practice:[
    {kind:'number',label:'Centroid coordinate from the left',unit:'mm',value:85,abs:0.1,
      prompt:'A rectangular sheet spans x = 0 to 200 mm and has total area 20000 mm². A hole of area 4000 mm² has centroid at x = 160 mm. Find the x coordinate of the remaining area centroid.',
      hint:'Use the same sign for the removed area in the numerator and denominator.',
      slips:[{value:110,feedback:'That treats the hole as extra material. Which side of the original center lost area?'}],
      solution:[
        {text:'The original first moment is 20000 × 100 mm³. Subtract the hole’s 4000 × 160 mm³.'},
        {text:'The remaining first moment is 1360000 mm³. Divide by 16000 mm² to obtain 85.0 mm.'},
      ],check:'The hole lies to the right of the old centroid, so the remaining centroid moves left.'},
    {kind:'number',label:'Distance from the left edge',unit:'m',value:3,abs:0.005,
      prompt:'A downward distribution varies as w(x) = Cx² from x = 0 to 4.00 m, with C positive and in N/m³. At what x should the single resultant act?',
      hint:'Integrate the first moment of the load, then divide by its area. The common scale C will cancel.',
      slips:[{value:8/3,feedback:'This location would suit a triangular load. The quadratic ramp puts a greater share near the right edge.'}],
      solution:[
        {text:'For length L the force is CL³/3 and its first moment is CL⁴/4.'},
        {text:'Dividing gives 3L/4, or 3.00 m from the left edge.'},
      ],check:'The location lies farther right than the two-thirds point for a linear ramp.'},
    {kind:'choice',prompt:'A light horizontal rail carries 100 N/m downward on the first meter from its left end and 100 N/m upward on the next meter to the right. What single external load system is equivalent?',
      options:[
        {text:'A 100 N·m counterclockwise couple',feedback:'The two opposing 100 N forces act a meter apart, with the right-hand force upward.'},
        {text:'No force and no moment',feedback:'The forces cancel as vectors. Their lines do not coincide.'},
        {text:'One 200 N downward force at the midpoint',feedback:'The two distributed loads have opposite signs. Check the vertical resultant before locating it.'},
      ],correct:0,hint:'Put each uniform resultant at the midpoint of its own meter, then take moments about the left end.',
      solution:[
        {text:'The first resultant produces −50 N·m. The second produces +150 N·m.'},
        {text:'The force sum vanishes but +100 N·m remains. Its value is unchanged by shifting the moment origin.'},
      ],check:'A single finite force cannot have both zero magnitude and nonzero moment.'},
    {kind:'number',label:'Depth below the free surface',unit:'m',value:1.6,abs:0.005,
      prompt:'A vertical rectangular gate has its top at the free surface and its lower edge 2.40 m below. Constant-density liquid acts on one side. The other side is at the same atmospheric pressure as the free surface. How deep is the center of pressure?',
      hint:'The effective pressure diagram is a triangle with its larger end at the bottom.',
      slips:[{value:1.2,feedback:'This is the area centroid. Deeper strips contribute more force per unit area.'},{value:0.8,feedback:'That measures up from the bottom. The requested datum is the free surface.'}],
      solution:[
        {text:'At depth d, force per unit depth is proportional to d. The first moment from the surface is proportional to the integral of d².'},
        {text:'The ratio gives two thirds of the submerged height.',math:String.raw`d_R=\frac{H^3/3}{H^2/2}=\frac{2H}{3}=1.60\,\mathrm m`},
      ],check:'The pressure center lies below the geometric midpoint and above the lower edge.'},
  ],
  assignment:{
    title:'Limit the liquid level behind a widening gate',
    brief:'A vertical gate is 2.00 m tall. Its horizontal bottom hinge can exert a force but no moment about its own axis. Its width in meters is b = 0.800 + 0.400z, where z is height in meters above the hinge. Water of specific weight 9.81 kN/m³ stands to height h between 1.20 and 1.60 m. A horizontal latch force normal to the gate at the top center opposes the water. The free surface and the entire dry side are exposed to the same atmosphere. Gate weight passes through the hinge line. Assume symmetry across the gate and limit the latch force to 3.50 kN.',
    deliverables:[
      'Derive the horizontal water force and moment magnitude about the hinge, using only the wetted area.',
      'At h = 1.50 m, find the pressure center height, latch force and horizontal hinge reaction. Compare with the center of pressure for a constant width.',
      'Test h = 1.60 m. Find the greatest admissible h in whole centimeters for the given latch limit. Justify why checking the upper level controls.',
    ],
    review:[
      {text:'Use a strip at height z. Integrate γ(h − z)(b₀ + sz) and the same force density times z from 0 to h. Here b₀ = 0.800 m and s = 0.400.',math:String.raw`\begin{aligned}F&=\gamma(b_0h^2/2+sh^3/6)\\M&=\gamma(b_0h^3/6+sh^4/12)\end{aligned}`},
      {text:'At 1.50 m, F = 11.03625 kN and M ≈ 6.06994 kN·m. Their ratio is 0.550 m above the hinge, higher than the 0.500 m for a constant-width gate because the upper strips are wider.'},
      {text:'The latch at a 2.00 m arm supplies 3.035 kN and the hinge supplies 8.001 kN, both against the water. At h = 1.60 m the latch demand rises to 3.7503 kN.'},
      {text:'Both terms in M increase with positive h. At 1.56 m the required latch force is about 3.4512 kN. At 1.57 m it is about 3.5243 kN. The monotonicity therefore makes 1.56 m the largest admissible whole-centimeter setting. Halving this bracket repeatedly to solve M = 7.00 kN·m gives h ≈ 1.56669 m. Any level measurement error would need its own allowance.'},
    ],
  },
  readings:[
    {title:'Engineering Statics, 7.5, Centroids using Composite Parts',url:'https://engineeringstatics.org/composite-parts.html',lookFor:'Use the same reference axes for every positive and negative component area.'},
    {title:'Engineering Statics, 7.8, Distributed Loads',url:'https://engineeringstatics.org/distributed-loads.html',lookFor:'Compare the resultant position for a uniform load and a varying load.'},
    {title:'Engineering Statics, 7.9, Fluid Statics',url:'https://engineeringstatics.org/Chapter_07-fluid-statics.html',lookFor:'Distinguish pressure at the area centroid from the location of the resultant force.'},
  ],
} satisfies Week
