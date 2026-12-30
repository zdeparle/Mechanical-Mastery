import figures from '../figures/solids/06'
import type {Week} from '../types'

export default {
  figures,
  id:'06', title:'Flexure and composite sections',
  question:'A bonded strip has two materials of equal thickness. Where does the axial strain vanish when it bends?',
  goals:['Derive the flexure law using strain compatibility and section equilibrium.','Locate the elastic neutral axis of a layered beam and recover the actual stress on both sides of a bond.','Check limits on both faces when the material or the cross section is asymmetric.'],
  needs:['Centroid and parallel-axis theorem','Small elastic axial strain','Signed bending moments'],workshop:'06-02',
  sections:[
    {title:'Roll two neighboring sections through a small angle',steps:[
      {text:'Use x along a slender beam and y upward in the plane of bending. Choose positive bending to compress the top fibers. In the Euler–Bernoulli model a plane section stays plane and normal to the deformed centerline. The difference in path length between two fibers is their separation times the small change of section angle.'},
      {text:'Let κ be the curvature and y₀ the height where axial strain vanishes. For a linearly elastic beam without initial or thermal strain, the stress follows by multiplying by the modulus of the local material.',math:String.raw`\varepsilon_x=-\kappa(y-y_0),\qquad \sigma_x=-E(y)\kappa(y-y_0)`},
      {text:'Assume no net axial force and symmetry about the vertical plane of loading so that bending does not couple into the other plane. Set the integral of axial stress over the cross section to zero. For nonzero curvature this fixes the neutral axis.',math:String.raw`0=\int_A \sigma_x\,dA,\qquad y_0=\frac{\int_A E y\,dA}{\int_A E\,dA}`},
    ]},
    {title:'Recover the moment from the stress distribution',steps:[
      {text:'A tensile force at negative height relative to the neutral axis contributes positive bending. Integrating the stress times its signed moment arm gives the flexural rigidity D.',math:String.raw`M=-\int_A(y-y_0)\sigma_x\,dA=D\kappa,\qquad D=\int_A E(y-y_0)^2\,dA`},
      {text:'With one homogeneous material the modulus cancels out of the neutral axis and stress calculations. Use the area centroid and the second moment I about its horizontal axis. A point twice as far from the neutral axis sees twice the stress magnitude.',math:String.raw`D=EI,\qquad \sigma_x=-\frac{M(y-y_0)}{I}`},
      {text:'A section modulus S = I/c uses a particular extreme distance c. An asymmetric section can have two different section moduli. Check each face under all relevant moment signs when the tensile and compressive limits differ.'},
    ]},
    {title:'Transform geometry for calculation and restore material stresses',steps:[
      {text:'For perfectly bonded layers choose any reference modulus Eᵣ. Multiply the widths by nᵢ = Eᵢ/Eᵣ while keeping every actual height. This makes the transformed centroid the same as the stiffness-weighted centroid of the original beam.'},
      {text:'Use the parallel-axis theorem on each transformed piece. With original areas and centroidal inertias, weight the whole contribution by nᵢ. The transformed stress must then be multiplied by the local modular ratio.',math:String.raw`I_*=\sum_i n_i[I_i+A_i(y_i-y_0)^2],\qquad \sigma_i=-n_i\frac{M(y-y_0)}{I_*}`},
      {text:'Axial strain is continuous at a perfect interface. Axial stress can jump because the two moduli differ. This stress acts on a cross section cutting across the layers. The shear traction along the bond is a separate quantity. Partial slip changes the strain constraint and invalidates the fully bonded stiffness.'},
    ]},
    {title:'Restore the stresses on both sides of a bond',steps:[
      {text:'A beam has a lower strip 30 mm wide and 8 mm deep with E = 50 GPa. A centered upper strip 20 mm wide and 4 mm deep has E = 150 GPa. Assume perfect bonding and pure elastic bending with no initial strain or axial load. Take y upward from the bottom.'},
      {text:'Use the lower material as reference. The upper strip becomes 60 mm wide in the calculation. The transformed areas are both 240 mm², with centroids at 4 and 10 mm. Hence the neutral axis is at 7 mm. Shift both inertias to this axis.',
        math:'\\begin{aligned}I_*&=\\frac{30(8)^3+60(4)^3}{12}+2(240)(3)^2\\\\&=5920\\,\\mathrm{mm^4}\\end{aligned}'},
      {text:'Use the reference modulus to get D = 50000(5920) = 296 × 10⁶ N·mm². At +29.6 N·m, dividing 29600 N·mm by D gives κ = 10⁻⁴ mm⁻¹. At the bond, y = 8 mm, both strips shorten by 100 microstrain. Their actual stresses follow from their own moduli.',
        math:'\\sigma_{\\rm lower}=-5\\,\\mathrm{MPa},\\qquad \\sigma_{\\rm upper}=-15\\,\\mathrm{MPa}'},
      {text:'At the bottom the stress is +35 MPa, and at the top it is −75 MPa. Check force balance using the real areas. Each linear stress profile has mean equal to its two end values averaged.',
        math:'\\tfrac12(35-5)(240)+\\tfrac12(-15-75)(80)=0\\,\\mathrm N'},
      {text:'Multiplying the real upper stress by the fictitious 60 mm width would count its extra stiffness twice.'}
    ]},
  ],
  worked:[
    {title:'Turn a flat bar on edge',prompt:'A homogeneous rectangle is 40 mm wide by 10 mm deep. A positive 30 N·m moment acts about the horizontal centroidal axis. Find the top stress and the change after the bar is turned so that it is 40 mm deep under the same moment.',steps:[
      {text:'For a rectangle I = bh³/12 and c = h/2. The top stress is −6M/(bh²). With M = 30000 N·mm the original top stress is −45.0 MPa.'},
      {text:'With b = 10 and h = 40 mm the top stress becomes −11.25 MPa. I grows by a factor of 16 while the extreme distance grows by a factor of four.'},
      {text:'For a fixed material the curvature falls to one sixteenth. Stress and curvature change by different factors because the extreme fiber has moved.'},
    ],check:'In each orientation the stress varies linearly from compression to tension over a constant width. Its two triangular areas cancel in the axial force integral.'},
    {title:'Find the controlling face of a channel section',prompt:'A homogeneous channel has its web across the top and its two legs pointing down. It is symmetric about the vertical loading plane. At one cut I = 180000 mm⁴ about the horizontal centroidal axis, which lies 15 mm below the top and 35 mm above the bottom. Use illustrative compression and tension limits of 60 and 84 MPa respectively. Find the largest positive moment by nominal flexure alone.',steps:[
      {text:'Positive bending compresses the top. Its moment limit is 60(180000)/15 = 720000 N·mm.'},
      {text:'The bottom sees tension. It permits 84(180000)/35 = 432000 N·mm. The lower value governs, giving +432 N·m.'},
      {text:'On reversal the bottom face enters compression. Its boundary is 60(180000)/35 N·mm, or 2160/7 N·m in magnitude. That rounds to 308.6 N·m, just above the limit. At 0.1 N·m increments the largest permissible magnitude is 308.5 N·m. Top tension would permit 1008 N·m.'},
    ],check:'The larger material limit on the tension side does not compensate fully for its longer lever arm.'},
    {
      title:"Can two strain readings distinguish bending from heating?",
      prompt:"Two longitudinal gauges on the upper and lower faces of a homogeneous beam report total surface strains of −400 and +200 microstrain, respectively. The beam is 30 mm wide and 20 mm deep with E = 70 GPa and expansion coefficient 20 μm/(m·K). Temperature change is uniform but initially unknown. Assume plane sections, small elastic strains, no slip and gauges corrected for their own temperature response. Find the bending moment, positive when it compresses the top. Can you also infer axial force? A later reading confirms a uniform 10 K rise.",
      steps:[
        {text:"At height y above the centroid write total strain as a uniform part minus curvature times y. Subtracting the top reading from the bottom eliminates the uniform axial and thermal strains together.",math:"\\kappa=\\frac{600\\times10^{-6}}{20\\ \\mathrm{mm}}=3.00\\times10^{-5}\\ \\mathrm{mm^{-1}}"},
        {text:"The section moment is 20,000 mm⁴. Uniform thermal strain contributes no bending moment about the centroid.",math:"M=EI\\kappa=70000(20000)(3\\times10^{-5})=42000\\ \\mathrm{N\\,mm}=42\\ \\mathrm{N\\,m}"},
        {text:"The mean strain is −100 microstrain. The axial force depends on the mechanical part of that mean. Its value cannot be recovered until the thermal change or an equivalent independent constraint is known."},
        {text:"A 10 K rise supplies +200 microstrain. The mechanical mean is −300 microstrain. Tension positive, the axial load is compressive.",math:"N=70000(600)(-300\\times10^{-6})=-12600\\ \\mathrm N"},
      ],
      check:"Removing free expansion gives surface stresses of −42 MPa at the top and zero at the bottom. The triangular stress block has resultant −12.6 kN at 20/6 mm above the center. Its bending effect is +42 N·m.",
    },
  ],
  practice:[
    {kind:'number',label:'Signed top stress',unit:'MPa',value:30,abs:.02,
      prompt:'A homogeneous beam has I = 120000 mm⁴. Its top is 20 mm above the centroid. At a cut the moment is −180 N·m with positive bending defined to compress the top. Determine top stress with tension positive.',
      hint:'Insert the signed moment in N·mm and a positive top coordinate.',slips:[{value:-30,feedback:'A negative bending moment reverses the face in compression. Here the top is stretched.'}],
      solution:[{text:'The moment is −180000 N·mm. The top fiber has y − y₀ = +20 mm.'},{text:'Use −M(y − y₀)/I to find +30.0 MPa.'}],check:'Changing the moment sign would reverse the stress sign without changing its magnitude.'},
    {kind:'number',label:'Neutral axis above bottom',unit:'mm',value:7.5,abs:.005,
      prompt:'Two equal-width layers, each 6 mm thick, form a perfectly bonded beam under pure bending. The upper modulus is three times the lower modulus. Find the neutral-axis height above the bottom.',
      hint:'Use the modulus-weighted areas at the two layer centroids.',slips:[{value:6,feedback:'That is the geometric centroid. The upper layer has three times the axial stiffness.'}],
      solution:[{text:'The individual centroids are 3 and 9 mm above the bottom.'},{text:'Their relative weights are 1 and 3. The mean is (3 + 27)/4 = 7.50 mm.'}],check:'The axis moves toward the stiff layer while staying between the two layer centroids.'},
    {kind:'number',label:'Stress on stiff side',unit:'MPa',value:42,abs:.02,
      prompt:'At a perfectly bonded interface in pure bending the 70 GPa layer carries +14 MPa of axial stress. The other layer has E = 210 GPa. Assume uniaxial elastic response with no initial strains. Find the axial stress just across the interface.',
      hint:'Evaluate material stress from the common axial strain at the same height.',slips:[{value:14,feedback:'A perfect bond imposes the same axial strain at the interface. The moduli differ.'}],
      solution:[{text:'The common interface strain is 14/70000 = +0.000200.'},{text:'Multiplying by 210000 MPa gives +42.0 MPa.'}],check:'Both sides lie on the same side of the neutral axis and have the same stress sign.'},
    {kind:'choice',prompt:'A fully bonded pair is recalculated using a reference modulus twice as large. Which result changes?',
      options:[{text:'The transformed second moment halves.',feedback:'Every transformed width halves. The product of reference modulus and transformed second moment is unchanged.'},{text:'The physical curvature halves.',feedback:'Choosing a new reference does not change the actual section or its flexural rigidity.'},{text:'The neutral axis moves toward the stiffer layer.',feedback:'The weights of both layers are scaled by the same factor. Their ratio is unchanged.'}],correct:0,
      hint:'Track both the modular ratios and the reference modulus in the same expression.',
      solution:[{text:'Every nᵢ becomes half as large. The transformed area and second moment both halve about the unchanged weighted centroid.'},{text:'Multiplying the halved inertia by twice the modulus recovers the original D and curvature.'}],check:'A physically measurable stress cannot depend on an arbitrary reference material.'},
  ],
  assignment:{title:'Check both sides of a bonded leaf',brief:'A 30 mm wide beam has a lower 10 mm layer with E = 70 GPa and an upper 10 mm layer with E = 210 GPa. Apply +130 N·m of pure bending in the symmetry plane. Use illustrative absolute axial stress limits of 55 and 95 MPa in the lower and upper materials. Assume linear elasticity.',
    deliverables:['Find the neutral-axis height, flexural rigidity and curvature with a perfect bond.','Report the four signed axial stresses at the two outside faces and both sides of the interface. Check the limits and find the governing moment.','Suppose the layers can slide freely but are held to equal curvature with zero axial force in each. Compute the new rigidity and curvature under the same total moment. Explain the change.'],
    review:[
      {text:'Refer to the lower material. The neutral axis lies 12.5 mm above the bottom. Each layer has area 300 mm² and centroidal I = 2500 mm⁴. Relative to the weighted centroid their offsets are −7.5 and +2.5 mm. The transformed inertia is (2500 + 300 × 7.5²) + 3(2500 + 300 × 2.5²) = 32500 mm⁴. D = 2.275 × 10⁹ N·mm² and κ = 5.714 × 10⁻⁵ mm⁻¹.'},
      {text:'From bottom to top the stresses are +50, +10, +30 and −90 MPa. Both layers pass. The lower allows 143 N·m and the upper about 137.2 N·m, which governs.'},
      {text:'With free slip each layer bends about its own centroid. Adding only the centroidal rigidities gives 7.00 × 10⁸ N·mm² and κ = 1.857 × 10⁻⁴ mm⁻¹. Each carries zero net axial force, so the pair of equal and opposite layer forces that contributed a moment in the bonded beam disappears.'},
      {text:'Under free slip the upper layer alone reaches about 195 MPa at its extreme fibers under the assumed elastic calculation. This exceeds its stated limit and calls for a new design or material model.'},
    ]},
  readings:[
    {title:'MIT 2.001, pure bending',url:'https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/resources/lec18/',lookFor:'Relate the linear strain profile to rotation between neighboring cross sections.'},
    {title:'University of Illinois, beams in bending',url:'https://mechref.engr.illinois.edu/sol/bending.html',lookFor:'Work through the neutral axis and transformed properties of a composite in bending.'},
    {title:'MIT 3.11, stresses in beams',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_bstress/',lookFor:'Follow the moment equilibrium step that determines the stress scale.'},
  ],
} satisfies Week
