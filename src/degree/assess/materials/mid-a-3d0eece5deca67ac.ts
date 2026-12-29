import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Materials science · Midterm A', minutes:100,
  description:'Use the supplied specimen and model data, with composition on the stated mass or atomic basis. State the loading direction, phase region or measurement assumption on your scratch paper before using a property value.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A straight tensile link 800 mm long must carry 12 kN in a model with nominal tensile stress at most 160 MPa. The total elastic travel limit is 0.90 mm, of which the end fittings already contribute 0.18 mm at that load. The link modulus along the load is 125 GPa. Ignoring stress concentrations, what is the minimum continuous area satisfying both requirements?',
      label:'Minimum area', unit:'mm²', value:12000*800/(125000*.72), abs:0.14,
      slips:[
        {value:75,feedback:'This meets the nominal stress condition. Also check the link extension after reserving travel for the fittings.'},
        {value:12000*800/(125000*.90),feedback:'This assigns the full travel budget to the link and leaves no displacement for the fittings.'},
      ],
      hint:'Calculate the area needed for strength and the area needed to limit the link’s own displacement. Both lower bounds must hold.',
      solution:[
        {text:'The fitting travel leaves 0.72 mm available. Use the modulus in N/mm².',math:String.raw`A_\sigma=12000/160=75.0\ \mathrm{mm^2},\qquad A_\delta=\frac{12000(800)}{125000(0.90-0.18)}=106.67\ \mathrm{mm^2}`},
        {text:'Select the larger lower bound. The minimum area in the continuous model is 106.67 mm².'},
      ],
      check:'The nominal stress at that area is 112.5 MPa, below the stated limit. Its link travel of 0.72 mm plus the fitting travel reaches the budget.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A cubic phase gives a first-order diffraction peak indexed as (220) at a reported scattering angle 2θ = 60.0°. The incident wavelength is 0.150 nm. Infer the cubic lattice edge. Assume the indexing and wavelength calibration are correct.',
      label:'Lattice edge', unit:'nm', value:.15*Math.sqrt(8), abs:0.00055,
      slips:[
        {value:0.15,feedback:'This is the (220) plane spacing. The cubic lattice edge exceeds it by the norm of the Miller indices.'},
        {value:.15*Math.sqrt(8)/(2*Math.sin(Math.PI/3)),feedback:'The reported scattering angle is twice the Bragg angle. Halve it before taking the sine.'},
      ],
      hint:'Recover the interplanar spacing from the peak, then use the cubic spacing formula to infer the edge.',
      solution:[
        {text:'The Bragg angle is 30°. At first order the wavelength is twice the spacing times the sine of this angle.',math:String.raw`d_{220}=\frac{0.150}{2\sin30^\circ}=0.150\ \mathrm{nm}`},
        {text:'For a cubic crystal the edge is the plane spacing times the length of the index vector.',math:String.raw`a=d_{220}\sqrt{2^2+2^2+0^2}=0.42426\ \mathrm{nm}`},
      ],
      check:'The same cubic cell would have (110) spacing 0.300 nm. A diffraction peak there would additionally require an allowed reflection.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A microscope resolves a line around which crystalline slip has occurred. A separate image shows a broad boundary between grains with different orientations. A bulk density measurement also suggests missing atomic sites. Which classification is consistent with the dimensions of these defects?',
      correct:1,
      options:[
        {text:'The line is a grain boundary, the broad interface a vacancy, and the missing sites dislocations.',feedback:'A boundary between grains extends as an interface through the solid. A vacancy is localized near a missing site.'},
        {text:'The line is a dislocation, the boundary a planar defect and isolated missing sites vacancies.',feedback:'These correspond to line, surface and point defects in a three-dimensional crystal.'},
        {text:'The line is a vacancy, the interface a dislocation, and the missing sites pores.',feedback:'A dislocation extends along a line. A density deficit on its own cannot distinguish isolated vacancies from pores.'},
        {text:'The line and interface are point defects if they appear as dots in section.',feedback:'A two-dimensional image can intersect a line at a point or an interface along a trace. Classification uses the three-dimensional defect.'},
      ],
      hint:'Classify a defect by its extent within the bulk crystal. A sectioning plane can show a lower-dimensional trace.',
      solution:[
        {text:'An isolated empty lattice site is a point defect. A crystal dislocation extends along a line associated with a slip displacement.'},
        {text:'An interface between grains extends across a surface. The apparent width or length of its trace in one image does not establish its three-dimensional area.'},
      ],
      check:'The density record may motivate a vacancy hypothesis, but porosity and changes in composition can also affect measured density.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A single crystal in a tensile model is loaded along cubic direction [1, 2, 0] at +150 MPa. For the candidate shear system with plane normal [1, 1, 0] and positive slip direction [1, −1, 0], compute the signed resolved shear stress. Use normalized directions.',
      label:'Signed resolved shear', unit:'MPa', value:-45, abs:0.055,
      slips:[
        {value:45,feedback:'The chosen slip direction has a negative projection on the tensile axis. The magnitude alone loses that sign.'},
        {value:-90,feedback:'The plane normal and slip direction each have norm √2. Include both in the projection product.'},
      ],
      hint:'Check that slip lies in the specified plane. Take two signed dot products with the unit tensile axis.',
      solution:[
        {text:'The normal and slip direction are perpendicular. With e along the load the normalized dot products have opposite signs.',math:String.raw`\mathbf e\cdot\mathbf n=3/\sqrt{10},\qquad \mathbf e\cdot\mathbf s=-1/\sqrt{10}`},
        {text:'The tensile traction across the chosen plane points along the loading axis. Its projection onto the positive slip direction is negative. Reversing the specified slip direction would reverse only this signed component.',math:String.raw`\mathbf t=(150\ \mathrm{MPa})(\mathbf e\cdot\mathbf n)\mathbf e,\qquad \tau_R=\mathbf s\cdot\mathbf t`},
        {text:'The shear component of the uniaxial traction is the product of axial stress and both projections.',math:String.raw`\tau_R=150(3/\sqrt{10})(-1/\sqrt{10})=-45.0\ \mathrm{MPa}`},
      ],
      check:'The magnitude of the Schmid factor is 0.30, within the geometric upper bound of 0.50. Reversing the specified slip direction would reverse the sign.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A steady one-dimensional transport model has two solid layers in series. The first is 1.0 mm thick with diffusivity 2.0 × 10⁻¹⁰ m²/s and the second is 2.0 mm thick with diffusivity 1.0 × 10⁻¹⁰ m²/s. Outer concentrations are 10 and 2 mol/m³ respectively. Concentration is continuous at the interface, with no reaction or storage. What is the interfacial concentration?',
      label:'Interface concentration', unit:'mol/m³', value:8.4, abs:0.009,
      slips:[
        {value:6,feedback:'A midpoint concentration would require equal diffusion resistances. Compare each layer’s thickness divided by its diffusivity.'},
        {value:3.6,feedback:'This exchanges the concentration drops across the two layers. The thinner, faster first layer has the smaller resistance.'},
      ],
      hint:'Write the flux on both sides using the unknown interface concentration. Equate those signed fluxes at steady state.',
      solution:[
        {text:'The second layer is twice as thick and half as diffusive. Its diffusion resistance is four times as large, so it must carry four times the concentration drop for the same flux.',math:String.raw`\frac{L_2/D_2}{L_1/D_1}=4,\qquad \Delta c_j=J\,L_j/D_j`},
        {text:'For interface value c and positive transport from the first to the second layer, both layers carry the same flux.',math:String.raw`\frac{2\times10^{-10}}{0.001}(10-c)=\frac{10^{-10}}{0.002}(c-2)`},
        {text:'Divide by the smaller coefficient. The result is a linear balance for c.',math:String.raw`4(10-c)=c-2,\qquad c=8.40\ \mathrm{mol/m^3}`},
      ],
      check:'The concentration drops are 1.6 and 6.4 mol/m³. Their 1 to 4 ratio agrees with the two diffusion resistances.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A binary alloy at equilibrium reaches a eutectic temperature from a region containing primary α plus liquid. At that instant the liquid mass fraction is 0.35. It all transforms to a fine α + β mixture in the invariant reaction. Neglect subsequent redistribution. Which statement follows without the phase compositions?',
      correct:3,
      options:[
        {text:'The final β phase fraction is 0.35.',feedback:'The eutectic liquid produces both α and β. Only part of its mass becomes β.'},
        {text:'The final α phase fraction is 0.65.',feedback:'There is also α in the newly formed mixture, beyond the original primary α.'},
        {text:'The final α and β phase fractions must both equal 0.50.',feedback:'A two-phase reaction does not impose equal masses. Those proportions require a component balance.'},
        {text:'The eutectic constituent is 0.35 by mass.',feedback:'The mass of liquid entering the invariant reaction fixes the packet of eutectic material. The tie line determines its internal fractions.'},
      ],
      hint:'Separate material that existed as primary solid before the reaction from the material that formed together from the remaining liquid.',
      solution:[
        {text:'On a unit mass basis, 0.65 is primary α and 0.35 is the material converted from liquid.',math:String.raw`f_{\rm eutectic}=f_L^-=0.35`},
        {text:'If the β fraction inside the eutectic is b, then total β is 0.35b and total α is 0.65 + 0.35(1 − b). The internal fraction b still needs composition data.'},
      ],
      check:'The phase fractions sum to one for every admissible value of b. The constituent fraction alone cannot fix either final phase fraction.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A supplied end-quench hardness record has 52 HRC at 8 mm from the cooled end and 40 HRC at 20 mm. Interpolate linearly in distance. At each location the reported hardness can overstate actual hardness by at most 2 HRC. What is the greatest equivalent distance in this interval whose lower-bound hardness is at least 44 HRC?',
      label:'Limiting equivalent distance', unit:'mm', value:14, abs:0.018,
      slips:[
        {value:16,feedback:'This uses the nominal curve at 44 HRC. The required lower bound must include the possible overstatement.'},
        {value:18,feedback:'If a reading overstates true hardness, the required nominal value must be higher than the target.'},
      ],
      hint:'Turn the lower-bound condition into a nominal hardness requirement. Apply the measured slope within the supplied interval.',
      solution:[
        {text:'The lower-bound reading is nominal hardness minus two, so nominal hardness must be at least 46 HRC.',math:String.raw`H_{\rm nom}(d)=52-\frac{52-40}{20-8}(d-8)\quad(d\ \mathrm{in\ mm})`},
        {text:'Every extra millimeter from the cooled end costs one point of hardness on this segment. At 8 mm the guaranteed hardness is 50 HRC, leaving six points to spend.',math:String.raw`H_{\rm low}(8)=52-2=50,\qquad H_{\rm low}(8)-44=6`},
        {text:'Solve for the farthest point on this decreasing segment.',math:String.raw`52-(d-8)=46\quad\Rightarrow\quad d=14.0\ \mathrm{mm}`},
      ],
      check:'At 14 mm the nominal value is 46 HRC and its lower bound is 44 HRC. A location on an actual part would need an independent mapping to equivalent cooling conditions.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A cubic crystal has a plane with intercepts a along x, 2a along y and no finite z intercept. Which of these directions lies in that plane? Use a cubic coordinate basis.',
      correct:0,
      options:[
        {text:'[1, −2, 1]',feedback:'The plane indices are (210). The dot product with this direction is 2 − 2 + 0 = 0.'},
        {text:'[2, 1, 0]',feedback:'This vector is the plane normal in a cubic crystal. It points across the plane.'},
        {text:'[2, −1, 0]',feedback:'The direct intercepts need to be inverted before identifying the normal. This direction has dot product three with [210].'},
        {text:'[1, 2, −1]',feedback:'The z component cannot cancel an in-plane projection because the plane is parallel to z. The other components have positive dot product with the normal.'},
      ],
      hint:'Take reciprocal intercepts in lattice units, clear the denominator, and test candidate directions against the resulting plane normal.',
      solution:[
        {text:'The reciprocals are 1, 1/2 and zero. The integer plane normal is parallel to [2, 1, 0].',math:String.raw`(hkl)=(210)`},
        {text:'For a cubic basis a direction [u, v, w] parallel to this plane obeys 2u + v = 0. Only [1, −2, 1] satisfies it.'},
      ],
      check:'Changing the third component alone cannot change this plane-membership test because the plane contains the z direction.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'An equilibrium model for a dilute vacancy population predicts one vacant site per 10,000 lattice sites at 900 K. At 750 K the same model predicts one per 100,000. Assume a temperature-independent prefactor A and molar formation enthalpy Q. Use R = 8.314 J/(mol·K). Infer Q.',
      math:String.raw`f_v=Ae^{-Q/(RT)}`,
      label:'Formation enthalpy', unit:'kJ/mol', value:8.314*Math.log(10)/(1/750-1/900)/1000, abs:0.15,
      slips:[
        {value:-8.314*Math.log(10)/(1/750-1/900)/1000,feedback:'The higher-temperature fraction is larger. Use the colder reciprocal temperature minus the hotter one for this ratio.'},
        {value:8.314*Math.log(1e4)*900/1000,feedback:'A single fraction would determine Q only after fixing the prefactor. Take a ratio of the two measurements.'},
      ],
      hint:'Divide the hotter fraction by the colder fraction and take the natural logarithm. The common prefactor cancels.',
      solution:[
        {text:'The vacant-site fraction increases tenfold. The reciprocal-temperature form gives a positive formation enthalpy.',math:String.raw`\ln10=\frac Q{8.314}\left(\frac1{750}-\frac1{900}\right)`},
        {text:'The temperature difference in the denominator is 1/4500 K⁻¹. Convert the result from J/mol.',math:String.raw`Q=8.314(4500)\ln10=86.15\ \mathrm{kJ/mol}`},
      ],
      check:'Inserting the fitted Q into the two-temperature ratio reproduces ten. A quenched specimen could retain a different vacancy population than this equilibrium prediction.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'Two batches of the same alloy have measured mean grain sizes 20 and 10 μm. The smaller-grained batch yields at a higher tensile stress but was also cold worked more heavily. A report attributes the full difference to a grain-size strengthening law. Which assessment best follows?',
      correct:2,
      options:[
        {text:'Fitting two coefficients identifies the grain-size law that caused the yield increase.',feedback:'An exact two-point fit has no independent check and cannot isolate the change in deformation history.'},
        {text:'Heavier cold work removes the strengthening contribution of the grain boundaries.',feedback:'The two mechanisms can coexist. Additional dislocations can interact with each other and with grain boundaries.'},
        {text:'Grain refinement and cold work remain confounded in the measured yield difference.',feedback:'Both the boundary spacing and dislocation population could affect yield. A matched history or independent variation is needed.'},
        {text:'The yield increase implies the same percentage increase in Young’s modulus.',feedback:'The onset of plasticity and the slope of elastic response describe different phenomena.'},
      ],
      hint:'List the variables that changed between batches. Decide whether the comparison can separate their effects on the onset of slip.',
      solution:[
        {text:'A positive Hall–Petch coefficient predicts increasing yield stress as the grain size falls.',math:String.raw`\sigma_y=\sigma_0+k_y d^{-1/2}`},
        {text:'Prior plastic deformation can independently increase the obstacle density for glide. Vary grain size at comparable dislocation density and loading orientation to estimate its contribution.'},
      ],
      check:'A fit that reproduces the two measurements is numerically possible. Its extrapolation to another process would require additional evidence.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A concentration threshold in a constant-surface diffusion model lies 0.36 mm below the surface after 4.0 h at one temperature. In a second record the diffusivity is 2.25 times as large, with the same normalized threshold and semi-infinite geometry. How long would it take to reach that threshold at 0.81 mm depth?',
      label:'Time', unit:'h', value:9, abs:0.015,
      slips:[
        {value:4,feedback:'This scales time linearly with depth. The fixed similarity coordinate makes time proportional to depth squared.'},
        {value:20.25,feedback:'This accounts for the larger depth at unchanged diffusivity. The second diffusivity is greater.'},
      ],
      hint:'At a fixed normalized threshold the argument of the complementary error function is unchanged across the two records.',
      solution:[
        {text:'Equate the two ratios of depth to diffusion length. The factor of two cancels.',math:String.raw`\frac{x_1}{\sqrt{D_1t_1}}=\frac{x_2}{\sqrt{D_2t_2}}`},
        {text:'Square both sides and solve for the unknown duration.',math:String.raw`t_2=4.0(0.81/0.36)^2/2.25=9.00\ \mathrm h`},
      ],
      check:'The ratio of the two diffusion lengths is √(2.25 × 9/4) = 2.25. This agrees with the ratio of the requested depths.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A 2.00 kg binary alloy at equilibrium contains 1.40 kg α and 0.60 kg β. Overall composition is 32.0% B by mass. A microanalysis places α at 14.0% B by mass. Assuming only those two phases, what B mass percentage must the β phase contain?',
      label:'B content in β', unit:'%', value:74, abs:0.09,
      slips:[
        {value:30,feedback:'This is the mass fraction of β in the specimen. The target is the composition within β.'},
        {value:22.2,feedback:'This expresses the B mass in β relative to the whole specimen. Use the β mass alone as the final denominator.'},
      ],
      hint:'Make a ledger for the mass of B. Subtract the B stored in α before dividing by the mass of β.',
      solution:[
        {text:'The alloy contains 0.640 kg B. The α phase contains 0.196 kg of it.',math:String.raw`m_{B,\beta}=2.00(0.320)-1.40(0.140)=0.444\ \mathrm{kg}`},
        {text:'The remaining B occupies the 0.60 kg of β.',math:String.raw`100w_{B,\beta}=100(0.444/0.600)=74.0\%`},
      ],
      check:'The overall composition lies between 14 and 74%. Weighting those endpoint values by 0.70 and 0.30 reproduces 32%.',
    }},
  ],
} satisfies Assessment
