import figures from '../figures/solids/03'
import type {Week} from '../types'

export default {
  figures,
  id:'03', title:'Axial deformation and thermal strain',
  question:'A heated pushrod expands toward a stop. When does thermal expansion become a compressive load?',
  goals:[
    'Integrate local mechanical and thermal strain to obtain total length change.',
    'Account for changes in area, loading, modulus and temperature along one member.',
    'Switch between a free and a restrained expansion model at a known gap.',
  ],
  needs:['Internal axial force and uniaxial stress','The integral of a reciprocal linear function','Elastic strain and the sign of compression'],
  workshop:'12-04',
  onPaper: {
    after:"What changes along the bar?",
    title:"Shape a hanging tie for uniform tensile stress",
    ask:"A vertical tie 100 m long carries a 1.00 kN point load at the bottom and its own weight. Can varying its area maintain 10 MPa axial tension everywhere? Derive the profile, top area and elastic extension. Use density 2000 kg/m³, g = 10 m/s² and E = 20 GPa. Assume small strain, slow taper, uniform temperature and a one-dimensional axial stress model away from attachments.",
    steps:[
      {text:"Measure s upward from the load. Each additional slice adds its own weight to the internal tension N. Use the original area at that slice.",
        math:"\\frac{dN}{ds}=\\rho gA(s),\\qquad N(0)=1000\\ \\mathrm N"},
      {text:"Enforce a constant tensile stress σ. Since N = σA, the area grows in proportion to itself. The bottom area is 100 mm².",
        math:"\\frac{A'}A=\\frac{\\rho g}{\\sigma}=0.002\\ \\mathrm{m^{-1}},\\quad A(s)=\\frac{N(0)}{\\sigma}\\exp(\\rho gs/\\sigma)"},
      {text:"The top area is 100 exp(0.2) ≈ 122.1 mm². Although force and area both change, their ratio keeps the elastic strain uniform.",
        math:"\\delta=\\int_0^L\\frac{N}{EA}\\,ds=\\frac{\\sigma L}E=0.050\\ \\mathrm m"},
    ],
    verify:"Integrating ρgA over the tie gives about 221.4 N. The top section therefore carries about 1221.4 N, consistent with 10 N/mm² times its unrounded area. With negligible density the exponential tends to one.",
  },
  sections:[
    {title:'Start with a short piece',steps:[
      {text:'Let x follow the original axis of a straight, centered member. On a short segment dx the axial displacement changes by ε dx. For a small strain, a linear elastic material and a prescribed temperature change, split that strain into mechanical and free thermal parts.',math:String.raw`\frac{du}{dx}=\frac{N(x)}{E(x)A(x)}+\alpha(x)\Delta T(x)`},
      {text:'Take tension positive. The coefficient of thermal expansion α has units of inverse temperature and ΔT refers to the change from the stress-free reference. Temperature increments have the same numerical value in kelvins and Celsius degrees.'},
      {text:'Integrate along the member. In a piecewise uniform bar each segment contributes its own signed extension. Enforce displacement continuity at a perfectly joined interface. Strain can jump there even when displacement remains continuous.',math:String.raw`u_B-u_A=\int_A^B\frac N{EA}\,dx+\int_A^B\alpha\Delta T\,dx`},
      {text:'Use a one-dimensional model when temperature is roughly uniform across each section and any variation along the length is gradual enough for axial theory. A temperature gradient through the depth can also cause curvature.'},
    ]},
    {title:'What changes along the bar?',steps:[
      {text:'Axial force is piecewise constant only where no axial distributed load acts. For a vertical hanging bar, each cut supports the weight below. Choose the shorter free body and express N(x) before integrating.'},
      {text:'For a slowly tapered bar under constant tensile force P, thinner regions stretch more per unit length. The correct compliance is the integral of the reciprocal of EA. Using an arithmetic mean area usually underestimates extension.'},
      {text:'For constant E and unequal positive end areas, let A(x) = A₁ + (A₂ − A₁)x/L. Use dx = L dA/(A₂ − A₁) in the compliance integral. Integrating dA/A from A₁ to A₂ gives ln(A₂/A₁).',math:String.raw`\delta=\frac{PL}{E(A_2-A_1)}\ln\frac{A_2}{A_1}`},
      {text:'A circular bar with linearly varying diameter has a quadratic area variation. Write the actual area function before choosing an integral. In the equal-area limit the linear-area formula approaches PL/(EA).'},
    ]},
    {title:'Can a loaded rod keep its original length?',steps:[
      {text:'A straight rod of length L = 0.80 m is fixed only at its left end. Along it a rightward pull per unit length decreases linearly from 6000 N/m at the clamp to zero at the tip. A separate 600 N force pushes left at the tip. The rod stays straight and elastic. Let x run rightward from the clamp.'},
      {text:'Keep the portion to the right of a cut. The remaining distributed pull occupies a triangle of length L − x and height 6000(1 − x/L) N/m. On that piece a tensile cut force points left. Use newtons.',
        math:'N(x)=2400(1-x/L)^2-600'},
      {text:'At the clamp the signed internal force is +1800 N. At midspan it vanishes, then becomes compressive. For constant EA = 8.0 MN, integrate before deciding which sign wins. The average of the squared factor is one third.',
        math:'\\delta_m=\\frac{L}{EA}\\left(\\frac{2400}3-600\\right)=20\\,\\mu\\mathrm m'},
      {text:'Now cool the whole rod by 2 K while keeping the loads fixed. With α = 12.5 × 10⁻⁶ K⁻¹ the free thermal change is −20 μm. The tip returns to its unloaded position.'},
      {text:'No stop has acted. Force equilibrium still gives the same tensile and compressive regions. A single reading across the whole rod would miss both.'}
    ]},
    {title:'Let contact decide when stress begins',steps:[
      {text:'A fixed left end sets the displacement datum. A free right end can expand without compressive load. Add a rigid stop a distance g from that free end. Compare the integrated free expansion δₜ to g before solving for a reaction.'},
      {text:'If free expansion exceeds the gap, contact forces shorten the bar elastically until the total elongation is g. For a series assembly with no other axial loads the compression magnitude P is common to every segment.',math:String.raw`P=\frac{\max(0,\delta_T-g)}{\sum_i L_i/(E_iA_i)}`},
      {text:'A bare stop can push but cannot maintain tension on cooling. At first contact equality gives zero reaction. Restraint compliance, buckling or permanent deformation would change the post-contact law.'},
    ]},
  ],
  worked:[
    {title:'Integrate the self-weight of a hanging tie',prompt:'A uniform vertical rod hangs from its upper end. Its length is 10.0 m, density 7800 kg/m³ and modulus 200 GPa. With g = 9.80 m/s², estimate elongation under its own weight only.',steps:[
      {text:'Use coordinate x measured up from the free bottom. At a section the lower part weighs ρgAx. Tension is largest at the top and zero at the bottom.'},
      {text:'Divide by EA and integrate. Cross-sectional area cancels because a larger rod also weighs proportionally more.',math:String.raw`\delta=\int_0^L\frac{\rho gx}{E}\,dx=\frac{\rho gL^2}{2E}=0.01911\,\mathrm{mm}`},
    ],check:'The stress varies linearly. Half the top stress times L/E gives the same result. Assigning the full weight to the entire length would double it.'},
    {title:'Stretch a tapered strip',prompt:'A 500 mm strip of uniform thickness widens linearly so its area increases from 50.0 to 100 mm². It carries 10.0 kN tension and has E = 200 GPa. Estimate extension, ignoring end effects.',steps:[
      {text:'The area is linear in x. Use newtons and millimeters so E = 200000 N/mm². The area ratio is two.',math:String.raw`\delta=\frac{10000(500)}{200000(100-50)}\ln2\ \mathrm{mm}\approx0.34657\,\mathrm{mm}`},
      {text:'Replacing the section by its arithmetic mean area of 75 mm² would give 0.33333 mm. The thinner region contributes disproportionately to compliance.'},
    ],check:'Uniform sections at the two endpoint areas would stretch 0.500 and 0.250 mm respectively. The tapered result lies between them.'},
    {
      title:"A folded reference that cancels uniform heating",
      prompt:"Rod A runs 800 mm right from a fixed base to a rigid crosshead. Rod B runs 400 mm back toward the left from that crosshead to a probe. The parallel rods have axial rigidities EA of 20 MN and 10 MN, and expansion coefficients of 12 and 24 μm/(m·K), respectively. Ideal guides prevent rotation and buckling without axial reactions. Both rods start stress-free. Find the probe’s displacement, positive right, after both warm by 30 K and a 2.00 kN force pulls the probe right. What if B warms by only 25 K?",
      steps:[
        {text:"Reference the probe to the fixed base. Lengthening A moves the probe right. Lengthening B moves it left. Subtract the two signed length changes.",math:"x=L_A-L_B,\\qquad\\Delta x=\\Delta L_A-\\Delta L_B"},
        {text:"At 30 K both rods expand by 0.288 mm if unloaded. Those thermal changes cancel at the probe. The crosshead itself still moves.",math:"800(12\\times10^{-6})(30)=400(24\\times10^{-6})(30)"},
        {text:"Isolate the probe. B must push left, so B is in compression. It pushes the crosshead right and A takes tension. Their mechanical effects add at the probe.",math:"\\Delta x_m=\\frac{2000(800)}{20\\times10^6}-\\frac{-2000(400)}{10\\times10^6}=0.160\\ \\mathrm{mm}"},
        {text:"With equal warming the answer is +0.160 mm. At 25 K the return rod expands thermally by only 0.240 mm. The uncompensated 0.048 mm shifts the loaded probe to +0.208 mm."},
      ],
      check:"In the second trial the crosshead moves +0.368 mm. Rod B grows by 0.240 − 0.080 = 0.160 mm in total. Subtracting that growth from the crosshead motion recovers +0.208 mm.",
    },
  ],
  practice:[
    {kind:'number',label:'Free length change',unit:'mm',value:0.432,abs:0.0001,
      prompt:'An unrestrained 1.20 m bar experiences a uniform temperature rise of 30.0 K. Use constant α = 12.0 × 10⁻⁶ K⁻¹. What is its free elongation?',
      hint:'Multiply the dimensionless thermal strain by the original length in the requested unit.',
      slips:[{value:0.000432,feedback:'This numerical value corresponds to meters. Convert to millimeters for a bare entry.'}],
      solution:[
        {text:'Thermal strain is 12 × 10⁻⁶ times 30, or 360 microstrain.'},
        {text:'Multiplying by 1200 mm gives 0.432 mm. Without an axial restraint no mechanical stress is required.'},
      ],check:'A 0.036% length increase corresponds to 0.432 mm over 1200 mm.'},
    {kind:'number',label:'Signed axial stress',unit:'MPa',value:-60,abs:0.1,
      prompt:'A stress-free prismatic bar is restrained axially between immovable ends, with free lateral surfaces. It is heated uniformly by 25.0 K. With E = 200 GPa and α = 12 × 10⁻⁶ K⁻¹, find axial stress, tension positive. Assume elastic response and prevent buckling.',
      hint:'The zero total strain is the sum of mechanical strain and a positive thermal strain.',
      slips:[{value:60,feedback:'Expansion is blocked. The mechanical strain must counteract the positive free thermal strain.'},{value:0,feedback:'The total strain is zero. Mechanical and thermal parts can still be nonzero.'}],
      solution:[
        {text:'Set σ/E + αΔT = 0. Mechanical strain is −300 microstrain.'},
        {text:'Multiplication by 200000 MPa gives −60.0 MPa of compression.'},
      ],check:'Area would change the reaction magnitude but cancels from the stress for this prescribed restraint.'},
    {kind:'choice',prompt:'A circular rod has constant modulus E and a diameter d(x) that increases linearly along its length. It carries constant axial tension P. Let d̄ be the mean of the end diameters and Aₗ(x) the straight-line interpolant between the end areas. Which strain belongs in the one-dimensional extension integral?',
      options:[
        {text:'4P/(πE d̄²)',feedback:'The end average removes the variation of compliance and does not preserve the reciprocal area integral.'},
        {text:'P/[E Aₗ(x)]',feedback:'The section area varies with the square of diameter. Check what a linear diameter law implies.'},
        {text:'4P/[πE d(x)²]',feedback:'At each x the circle has area πd(x)²/4. The local strain follows from division by that actual area.'},
      ],correct:2,hint:'Write the circular area at x before taking the reciprocal in N/(EA).',
      solution:[
        {text:'For constant P and E the extension is the integral of 4P divided by πE times the square of the local diameter.'},
        {text:'For unequal end diameters, substitute dx = L dd/(d₂ − d₁). The integral of 1/d² from d₁ to d₂ gives 1/d₁ − 1/d₂. The factor d₂ − d₁ cancels, leaving the expression below for positive end diameters.',math:String.raw`\delta=\frac{4PL}{\pi E d_1d_2}`},
      ],check:'If d₁ equals d₂ the result reduces to PL/(EA) for a prismatic rod.'},
    {kind:'number',label:'Compressive force magnitude',unit:'kN',value:4,abs:0.01,
      prompt:'A bar with axial stiffness 50.0 kN/mm would expand 0.280 mm if free. A rigid stop sits 0.200 mm beyond the original end. The other end is fixed. Find the compression after heating, as a positive force magnitude.',
      hint:'Only expansion in excess of the gap must be canceled by mechanical shortening.',
      slips:[{value:14,feedback:'That force would cancel all free expansion. The first 0.200 mm is available without contact.'}],
      solution:[
        {text:'The free expansion exceeds the gap by 0.080 mm. The stop therefore engages.'},
        {text:'Multiply the required shortening by stiffness. Compression is 4.00 kN.'},
      ],check:'Free growth of 0.280 mm minus mechanical shortening of 0.080 mm leaves the exact available clearance.'},
  ],
  assignment:{
    title:'Set the cold clearance of a two-material pushrod',
    brief:'A straight pushrod has two bonded axial segments in series. Steel has length 400 mm, area 200 mm², E = 200 GPa and α = 12 × 10⁻⁶ K⁻¹. Aluminum has length 600 mm, area 300 mm², E = 70.0 GPa and α = 23 × 10⁻⁶ K⁻¹. The left end is fixed and the right end faces a rigid stop. At full temperature steel warms by 40.0 K and aluminum by 30.0 K. Both increments grow in proportion to the same heating fraction. Limit compression to 45.0 MPa in steel and 50.0 MPa in aluminum. Assume elastic axial motion, no buckling and no other loads.',
    deliverables:[
      'Determine free expansion, total axial compliance and the fraction of full heating at first contact for a cold gap of 0.250 mm.',
      'At full heating, find both signed stresses and the motion of the interface if steel is the left segment. Check total displacement.',
      'A specified gap can vary by ±0.030 mm. Find the smallest nominal gap in steps of 0.01 mm that meets both stress limits over the full heating range. Check that the stop is reached at full heating even at maximum gap.',
    ],
    review:[
      {text:'Steel contributes 0.192 mm and aluminum 0.414 mm of free growth. Their compliances sum to 0.0385714 mm/kN. At a 0.250 mm gap contact starts at 0.250/0.606 ≈ 0.41254 of full heating.'},
      {text:'Full heating requires 0.356 mm of elastic shortening. Compression is 9.22963 kN, giving stresses of −46.15 MPa in steel and −30.77 MPa in aluminum. Steel exceeds its limit.'},
      {text:'Steel shortens elastically by 0.09230 mm, so its end moves right by 0.09970 mm. Aluminum’s net extension is about 0.15030 mm. Their sum is 0.250 mm.'},
      {text:'Steel permits 9.00 kN and aluminum permits 15.0 kN. Maximum heating and minimum gap govern. The minimum actual gap is 0.606 − 9(0.010 + 1/35) mm = 453/1750 mm, about 0.25885714 mm. Keep the exact boundary until choosing the nominal setting. Add the 0.030 mm allowance and round upward to a 0.29 mm nominal gap.'},
      {text:'The 0.260 mm lower extreme gives about 8.970 kN. The next smaller nominal choice, 0.28 mm, permits an actual gap of 0.25 mm and repeats the earlier overload. The 0.320 mm upper extreme is still less than the 0.606 mm free expansion, so both extremes contact by full heating.'},
    ],
  },
  readings:[
    {title:'University of Illinois, axial loading and thermal effects',url:'https://mechref.engr.illinois.edu/sol/axial.html',lookFor:'Look for the compatibility step that connects expansion, restraint and force.'},
    {title:'MIT 3.11, elastic response',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_elas_1/',lookFor:'Compare local strain with extension of an entire bar.'},
  ],
} satisfies Week
