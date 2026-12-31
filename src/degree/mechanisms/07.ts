import figures from '../figures/mechanisms/07'
import type {Week} from '../types'

export default {
  figures,
  id:'07', title:'Gear tooth bending and contact screens',
  question:'A wider gear passes a tooth-root calculation. Does the same increase in width protect the flanks by the same factor?',
  goals:['Derive the scaling in a Lewis-type tooth bending calculation.','Use a local elastic line-contact model to estimate peak pressure.','Screen both members and test the consequence of nonuniform face loading.'],
  needs:['Elastic beam stress','Spur gear force components','Force per length and square-root scaling'],
  workshop:'04-04',
  sections:[
    {title:'Treat a tooth root as a short cantilever',steps:[
        {text:'At one critical mesh position a tangential tooth force bends the tooth at its root. Imagine a rectangular root section of face width b and thickness t with effective arm h. Elementary flexure gives the stress scale below. Real teeth vary in depth and have curved fillets.',math:String.raw`\sigma\sim\frac{6F_t h}{bt^2}`},
        {text:'For geometrically similar profiles the arm and root thickness scale with module m. Group the geometry into a supplied dimensionless form factor Y. Use the following convention throughout this lesson. A factor K applied once to load represents specified overload or distribution effects.',math:String.raw`\sigma_F=\frac{K F_t}{b m Y}`},
        {text:'Some references define a factor with circular pitch in place of module. The two conventions differ by π. Use a factor matched to the stated equation and evaluate pinion and gear separately. The smaller Y gives the larger stress for otherwise identical terms.'},
        {text:'This nominal beam analogy omits several local and dynamic effects. Tooth-root stress concentration, residual stress, life, reliability and manufacturing errors require data consistent with a selected rating method. The teaching limits here are hypothetical.'},
      ]},
    {title:'Model the contact patch separately',steps:[
        {text:'At one instant approximate two outward-curving tooth flanks by parallel elastic cylinders with local radii ρ₁ and ρ₂. Combine their curvature and compliance. The curvature radii at contact generally differ from the gear pitch radii.',math:String.raw`\frac1{R^*}=\frac1{\rho_1}+\frac1{\rho_2},\qquad \frac1{E^*}=\frac{1-\nu_1^2}{E_1}+\frac{1-\nu_2^2}{E_2}`},
        {text:'Use the normal load per effective face length w = KFₙ/b. In the Hertz line-contact approximation the half-width a and maximum pressure p₀ are as follows. This assumes a narrow elastic patch, negligible friction, uniform loading along the width and small strains.',math:String.raw`a=\sqrt{\frac{4wR^*}{\pi E^*}},\qquad p_0=\frac{2w}{\pi a}=\sqrt{\frac{wE^*}{\pi R^*}}`},
        {text:'For the ideal contact strip, p(x) = p₀√[1 − (x/a)²] between −a and +a. Its integral is the half-ellipse area πap₀/2, equal to w. The mean pressure is w/(2a) = πp₀/4. At fixed geometry, doubling face width halves nominal root stress but lowers peak pressure only by a factor of √2.'},
        {text:'A contact pressure comparison is a surface-durability screen. Pitting, scuffing, lubrication-film behavior, sliding velocity and edge contact need separate evidence. Comparing Hertz pressure directly to a uniaxial tensile yield value would ignore the multiaxial state below the surface.'},
      ]},
    {title:'Turn the screens into design bounds',steps:[
        {text:'For an illustrative root limit S and a matching pressure limit H, solve each inequality for the width. Use the largest bound over the two roots and the common contact. If profile curvature changes along the path, evaluate the relevant load and curvature together at each position.',math:String.raw`b_F\ge\frac{K F_t}{mYS},\qquad b_H\ge\frac{K F_n E^*}{\pi R^*H^2}`},
        {text:'If only a fraction of the face carries the assumed load, replace b with an appropriate effective width for a first sensitivity study. Do not count that same reduction again through K.'},
        {text:'A design with larger width and unchanged alignment may actually have larger shaft deflection or edge loading. A useful selection records both the numerical bound and the mechanical assumptions that keep it meaningful.'},
      ]},
  ],
  worked:[
    {title:'Compare both roots',prompt:'A gear pair carries 900 N tangentially with module 2.5 mm and width 20 mm. For this equation use form factors 0.30 and 0.40. Apply a load factor of 1.25. Compare nominal bending stresses.',
      steps:[
        {text:'The effective load is 1125 N. The two denominator areas are 20(2.5)(0.30) = 15 mm² and 20(2.5)(0.40) = 20 mm².'},
        {text:'The estimated stresses are 75.0 and 56.25 MPa. If both had an illustrative limit of 70 MPa the smaller factor would govern.'},
        {text:'That member requires b ≥ 1125/[2.5(0.30)(70)] = 21.43 mm. A 22 mm width would clear this root check alone.'},
      ],check:'The same mesh force acts on both members. Different form factors account for the differing stress estimates.'},
    {title:'Check the footprint of a line contact',prompt:'Two convex profiles of radii 20 and 30 mm have effective elastic modulus 110000 MPa. The already factored normal load is 1500 N uniformly distributed over 25 mm. Estimate the peak pressure and full strip width.',
      steps:[
        {text:'The effective radius is 12 mm and w = 60 N/mm.'},
        {text:'The half-width is √[4(60)(12)/(π × 110000)] = 0.0913 mm. Full strip width is about 0.183 mm.'},
        {text:'The peak pressure is 2(60)/(π × 0.0913) ≈ 418 MPa. It exceeds the mean pressure across the strip as expected.'},
      ],check:'The contact half-width is small compared with the two curvature radii, consistent with the local geometric approximation.'},
    {
      title:"The lighter-loaded tooth can have higher contact pressure",
      prompt:"Two tooth pairs A and B share a total normal force of 1800 N at a single mesh pose. Model their normal compliances as unilateral linear springs with stiffnesses 100 and 200 N/μm. Represent the common normal approach by a rigid plate that slides in a frictionless guide without tilting. Pair A touches at zero approach, while B begins to carry force after 6 μm. Both contacts span 20 mm. Their effective curvature radii are 10 and 4 mm respectively, and E* = 100,000 MPa for both. Using the elastic line-contact approximation, which pair exceeds an illustrative 550 MPa pressure limit? Apply no extra load factors.",
      steps:[
        {text:"If A alone carried 1800 N, its approach would be 18 μm. That would close the gap at B, so both must contribute. The guide resists the moment from unequal spring forces while leaving the plate free to translate. For a common approach d in μm, balance normal forces.",math:"100d+200(d-6)=1800\\qquad\\Rightarrow\\qquad d=10\\ \\mathrm{\\mu m}"},
        {text:"A carries 1000 N and B carries 800 N. Divide each by its face width to obtain line load w. The pressure law depends on that load relative to curvature radius.",math:"w_A=50\\ \\mathrm{N/mm},\\quad w_B=40\\ \\mathrm{N/mm},\\qquad p_0=\\sqrt{\\frac{E^*w}{\\pi R^*}}"},
        {text:"Pair A reaches about 399 MPa, below the limit. Pair B reaches about 564 MPa and exceeds it. The smaller effective radius on B narrows its load-bearing patch enough to outweigh its smaller load."},
      ],
      check:"The pressure ratio B to A is √[(40/4)/(50/10)] = √2. Using that ratio with the result for A recovers the result for B. Their computed compressions differ by exactly the 6 μm gap.",
    },
  ],
  practice:[
    {kind:'number',label:'Nominal bending stress',unit:'MPa',value:100,abs:0.05,slips:[
        {value:30,feedback:'This uses width and module without the supplied shape factor.'},
      ],prompt:'A spur gear has tangential load 1200 N, module 2 mm, effective face width 20 mm and Lewis factor Y = 0.30 in the module convention. Use K = 1. Find nominal root stress.',hint:'Combine width and module in millimeters. Include the stated form factor once.',
      solution:[
        {text:'The denominator is 20(2)(0.30) = 12 mm².'},
        {text:'Dividing 1200 N by 12 mm² gives 100 MPa.'},
      ],check:'The dimensions are force divided by area, independent of the particular unit system.'},
    {kind:'number',label:'Effective radius',unit:'mm',value:6,abs:0.005,slips:[
        {value:25,feedback:'A sum of radii gives a center spacing. Contact flattening depends on relative curvature.'},
      ],prompt:'Two convex cylindrical surfaces have local radii 10 and 15 mm. Find the relative radius R* for their line contact.',hint:'The relative curvatures add for convex external contact.',
      solution:[
        {text:'The combined inverse radius is 1/10 + 1/15 = 1/6 per mm.'},
        {text:'Its reciprocal is 6.0 mm.'},
      ],check:'The effective radius is smaller than either positive radius in this external contact.'},
    {kind:'choice',correct:2,options:[
        {text:'Root stress and peak pressure both quadruple.',feedback:'The line-contact pressure varies as the square root of load per unit length.'},
        {text:'Root stress and peak pressure both double.',feedback:'The root stress has a first-power dependence on inverse width.'},
        {text:'Root stress quadruples and peak pressure doubles.',feedback:'The bending area falls to a quarter. Line load grows fourfold under the pressure square root.'},
      ],prompt:'Effective tooth face width drops to one quarter. Keep total force, module, tooth shape and materials fixed. What happens to the root bending stress and peak line-contact pressure?',hint:'Track the width exponent in each formula with all other terms fixed.',
      solution:[
        {text:'The root estimate scales as 1/b and the contact pressure as 1/√b.'},
        {text:'At fixed contact curvature, replacing face width b by b/4 multiplies the nominal root stress by four and the peak contact pressure by two.'},
      ],check:'This simplified width reduction cannot resolve an actual localized edge-pressure profile.'},
    {kind:'number',label:'Peak pressure',unit:'MPa',value:500,abs:0.2,slips:[
        {value:250000,feedback:'This is the calculated pressure squared. Take its positive square root.'},
      ],prompt:'A line-contact model uses w = 25π N/mm, effective modulus 100000 MPa and effective radius 10 mm. Find peak pressure.',hint:'Substitute the load per unit length directly in the Hertz pressure expression.',
      solution:[
        {text:'The squared pressure is 25π(100000)/(π × 10) = 250000 MPa².'},
        {text:'Its square root is 500 MPa.'},
      ],check:'Increasing load fourfold would double this calculated peak.'},
  ],
  assignment:{title:'Select a face width under uncertain alignment',brief:'A spur pair has module 3 mm and transmits 1200 N tangentially at a working pressure angle of 20°. Use a single service load factor K = 1.50, excluding alignment. Pinion and gear form factors are 0.32 and 0.40. Illustrative root limits are 100 and 90 MPa respectively. Use E* = 115000 MPa, R* = 8 mm and hypothetical pressure limit 650 MPa. Available widths are 18, 24 and 30 mm.',
    deliverables:['Determine the minimum effective width from each root and the contact screen. Compare the nominal options.','Repeat with only 80% of each face carrying the full load. Recommend the narrowest listed option satisfying both scenarios.','Explain why replacing the normal force by the tangential force or treating the pressure limit as a bending limit would distort the choice.'],
    review:[
        {text:'Factored tangential force is 1800 N and factored normal force is 1800/cos 20° = 1915.5 N. The root width bounds are 18.75 and 16.67 mm. The contact bound is about 20.75 mm.'},
        {text:'At full width, 18 mm clears the gear root but misses the pinion and pressure limits. With 80% coverage the same part offers 14.4 mm effective width, below all three bounds. At 24 mm root stresses are 78.13 and 62.50 MPa and peak pressure is 604.3 MPa. This is the narrowest nominal pass.'},
        {text:'With 80% effective width the 24 mm option has only 19.2 mm working width. Pressure rises to 675.6 MPa, while both roots still pass. A 30 mm nominal width provides 24 mm effective width and meets these screens.'},
        {text:'With 80% contact, divide the effective width bound by 0.80. The result is about 25.93152 mm. A face width of 25.93 mm gives 650.019 MPa, just above the limit. The first passing width in 0.01 mm increments is 25.94 mm. Substituting the smaller tangential force for the normal load would understate the contact-width requirement by a factor cos 20°. The pressure screen addresses surface contact while the form factor controls nominal root bending. The width recommendation remains conditional on the assumed contact and alignment model.'},
      ]},
  readings:[
    {title:'Union College MER 419, spur gear bending stress',url:'https://rbb.union.edu/courses/MER419/content/data/Lectures/MER419%20L19%20Spur%20Gear%20Bending%20Stress.pdf',lookFor:'Check the convention used for the tooth form factor and applied tangential load.'},
    {title:'University of Utah ME 7960, contact stresses and deformation',url:'https://my.mech.utah.edu/~me7960/lectures/Topic7-ContactStressesAndDeformations.pdf',lookFor:'Follow the pressure distribution and contact half-width for parallel cylinders.'},
    {title:'MIT 2.611, gear contact and bending',url:'https://ocw.mit.edu/courses/2-611-marine-power-and-propulsion-fall-2006/6fcf427f31fad85679d804368004b58f_24gear_notes.pdf',lookFor:'Compare local gear contact geometry with the bending model at the tooth root.'},
  ],
} satisfies Week
