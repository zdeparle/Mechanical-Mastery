import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Materials science · Final A', minutes:160,
  description:'Distinguish a measured response from an assumed material law. Use the stated crack convention, stress basis and time scale. Limits apply only to the simplified screening models in this paper.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A tensile coupon has original gauge length 50.0 mm and area 32.0 mm². At 14.4 kN the crosshead has moved 1.00 mm. The grips and frame together contribute 0.025 mm/kN to that motion. Use engineering stress and strain, uniform elongation and linear unloading with modulus 180 GPa. Estimate the permanent gauge extension after complete unloading.',
      label:'Permanent extension', unit:'mm', value:0.515, abs:0.001,
      slips:[
        {value:0.64,feedback:'This is the gauge extension under load. The elastic part will recover.'},
        {value:0.875,feedback:'The crosshead includes the motion outside the specimen. Correct the displacement before subtracting springback.'},
      ],
      hint:'Allocate the measured travel among the frame, the springback of the gauge length and the residual extension.',
      solution:[
        {text:'Subtract compliance external to the gauge.',math:String.raw`\Delta L_g=1.00-0.025(14.4)=0.640\ \mathrm{mm}`},
        {text:'Motion within the gauge still includes recoverable stretch. Draw back along the unloading slope to zero stress. This removes an elastic strain σ/E over the original gauge length.',math:String.raw`\Delta L_g=\Delta L_p+L_0\sigma/E`},
        {text:'Unload along the modulus using the original-area stress and engineering strain.',math:String.raw`\sigma=14400/32=450\ \mathrm{MPa},\quad \Delta L_p=0.640-50(450/180000)=0.515\ \mathrm{mm}`},
      ],
      check:'The recovered 0.125 mm and retained 0.515 mm add to 0.640 mm. With the frame contribution they account for all measured travel.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A thin coupon and a thick panel share an alloy and test temperature. A thin-coupon report lists a critical opening intensity under low constraint. A model of the thick panel predicts high constraint near a sharp flaw. Which use of the report is justified?',
      correct:0,
      options:[
        {text:'Use the coupon result for low constraint and seek data matching the panel.',feedback:'Constraint can alter the critical intensity. A transfer needs evidence for the target condition.'},
        {text:'Use the coupon result as a lower bound on the panel’s critical intensity.',feedback:'Greater constraint can reduce the apparent toughness. No lower-bound guarantee was established.'},
        {text:'Scale the coupon result by the ratio of panel to coupon thickness.',feedback:'Intensity is defined by the local stress field. A thickness ratio does not convert apparent toughness.'},
        {text:'Convert the coupon result to energy and use that critical energy for the panel.',feedback:'The energy relation converts driving measures for one elastic state. It does not establish identical critical energies.'},
      ],
      hint:'Separate evaluation of the driving force from selection of the material resistance.',
      solution:[
        {text:'A geometry model computes a driving intensity for the panel.',math:String.raw`K_I=Y\sigma\sqrt{\pi a}`},
        {text:'The critical intensity comes from a compatible fracture test. Neither a shared alloy name nor a shared temperature establishes the same crack-tip constraint.'},
      ],
      check:'A valid high-constraint toughness result would address this gap. Thickness alone cannot establish its validity.',
    }},
    {week:'10',task:discrete({
      kind:'number',
      prompt:'A repeated loading record has two segments. Segment 1 has 6000 cycles at a level with life 150,000 cycles. Segment 2 has 9000 cycles at a level with life 450,000 cycles. Under linear damage addition, a specimen has already accumulated 0.23 damage. How many complete additional records can be counted without exceeding a model budget of 0.80? Return an integer.',
      label:'Complete records', unit:'count', value:9, abs:0.001,
      slips:[
        {value:9.5,feedback:'Half of a record cannot be credited as complete.'},
        {value:13,feedback:'The 0.80 budget includes the damage already accumulated.'},
      ],
      hint:'Compute usage per full record and divide the remaining budget by that usage.',
      solution:[
        {text:'One record consumes the sum of its two life fractions.',math:String.raw`D_b=6000/150000+9000/450000=0.060`},
        {text:'The remaining 0.57 permits only the integer part of the continuous quotient.',math:String.raw`n=\left\lfloor(0.80-0.23)/0.060\right\rfloor=\lfloor9.5\rfloor=9`},
      ],
      check:'Nine complete records reach 0.77 and ten reach 0.83. The budget is a model marker and gives no probability of failure.',
    },{count:['record','records','block','blocks']})},
    {week:'11',task:{
      kind:'number',
      prompt:'Two short constant-load records at the same temperature give steady creep rates of 1.6 × 10⁻⁷ s⁻¹ at 50 MPa and 1.28 × 10⁻⁶ s⁻¹ at 100 MPa. Assume constant stress and a single power law across that interval. At 75 MPa how long would it take to accumulate 0.27% additional steady creep strain? Ignore primary and tertiary stages.',
      math:String.raw`\dot{\varepsilon}_s=B\sigma^n`,
      label:'Duration', unit:'s', value:5000, abs:2,
      slips:[
        {value:3750,feedback:'This assumes a straight line between the rate values. The power law is linear on logarithmic axes.'},
        {value:500000,feedback:'The target is stated as a percentage. Convert it to a strain fraction.'},
      ],
      hint:'A rate ratio removes the coefficient B. After estimating the exponent, compute the rate at the specified stress.',
      solution:[
        {text:'Divide the two rate equations to eliminate the unknown constant B. Because stress remains within the fitted interval, use the resulting exponent to interpolate the steady rate.',math:String.raw`\frac{\dot\varepsilon_{100}}{\dot\varepsilon_{50}}=\left(\frac{100}{50}\right)^n=\frac{1.28\times10^{-6}}{1.6\times10^{-7}}`},
        {text:'Doubling stress raises the rate by a factor of eight.',math:String.raw`n=\ln8/\ln2=3,\quad \dot\varepsilon_s=1.6\times10^{-7}(75/50)^3=5.40\times10^{-7}\ \mathrm{s^{-1}}`},
        {text:'Divide the required steady strain by this rate.',math:String.raw`t=0.0027/(5.40\times10^{-7})=5000\ \mathrm{s}`},
      ],
      check:'The duration lies between the endpoint predictions of 2109 and 16875 seconds. Extending the power law beyond the measured interval would require evidence.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A supplier reports a tensile modulus of 48 GPa along the rolling direction of a sheet and a tensile strength of 420 MPa across it. A transverse strip is proposed to limit small elastic motion. What single measurement most directly supplies the missing input?',
      correct:3,
      options:[
        {text:'The maximum transverse force at fracture',feedback:'This still describes failure load. The displacement limit is in the elastic range.'},
        {text:'The displacement remaining after a transverse tensile overload',feedback:'A permanent set measures irreversible deformation rather than the initial elastic response.'},
        {text:'The initial axial slope of a longitudinal strip from the same batch',feedback:'This repeats the direction already characterized. The sheet may have different transverse stiffness.'},
        {text:'The transverse stress–strain slope over the operating range',feedback:'The required elastic property is directional and must describe the relevant range.'},
      ],
      hint:'Identify the material parameter multiplying strain in the elastic force law, then identify the working direction.',
      solution:[
        {text:'For an axial elastic strip, the deflection depends on the modulus along the strip.',math:String.raw`\delta=FL/(A E_{\rm transverse})`},
        {text:'The longitudinal result is transferable only if suitable symmetry or measured agreement supports it. The transverse strength does not supply a slope.'},
      ],
      check:'Two materials can have equal peak stress with very different initial slopes. Test geometry must also convert force and extension into stress and strain.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A short ceramic insert and its mounting frame are stress free at the reference temperature. The frame kinematically imposes its own free axial strain on the insert as temperature rises 50 K. Their constant expansion coefficients are 11 and 6 μm/(m·K) respectively for frame and insert. The insert has modulus 220 GPa. Assuming linear uniaxial response with perfect attachment, find its signed stress. Tension is positive.',
      label:'Insert stress', unit:'MPa', value:55, abs:0.08,
      slips:[
        {value:-55,feedback:'The faster-expanding frame pulls the insert beyond its free length when heated.'},
        {value:-66,feedback:'That corresponds to a fixed gap. This gap expands with the frame.'},
      ],
      hint:'Compute the imposed strain and the insert’s stress-free thermal strain separately.',
      solution:[
        {text:'Imagine the two parts warming separately. The frame would grow 550 microstrain, while the insert would grow only 300. Attachment stretches the insert beyond its own free length.',math:String.raw`\varepsilon_{\rm imposed}=550\times10^{-6},\qquad\varepsilon_{\rm free}=300\times10^{-6}`},
        {text:'Subtract free insert expansion from the actual change imposed by the frame.',math:String.raw`\varepsilon_e=(11-6)10^{-6}(50)=250\times10^{-6}`},
        {text:'Only the elastic part produces stress.',math:String.raw`\sigma=220000(250\times10^{-6})=+55\ \mathrm{MPa}`},
      ],
      check:'The free insert strain of 300 microstrain plus 250 microstrain elastic matches the imposed 550 microstrain. Attachment compliance would change the result.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A cubic crystal has lattice edge 0.36 nm before uniform dilation. A calibrated measurement gives spacing 0.1818 nm for the (200) planes after dilation. Determine the percentage change in the unit cell volume. Use the finite volume change.',
      label:'Volume change', unit:'%', value:100*(1.01**3-1), abs:0.004,
      slips:[
        {value:1,feedback:'This is the percentage change along one edge. All three edges dilate.'},
        {value:3,feedback:'This is the small-strain approximation. Keep the product of all three stretches.'},
      ],
      hint:'Convert the spacing to an edge length using the index. Compare cubes of edge lengths.',
      solution:[
        {text:'The spacing has half the cubic edge in this plane family.',math:String.raw`a_2=2d_{200}=0.3636\ \mathrm{nm},\quad a_2/a_1=1.01`},
        {text:'Cubing this ratio gives the final volume relative to the original.',math:'(1.01)^3-1=0.030301=3.0301\\%'},
      ],
      check:'The finite result exceeds three times the linear percentage because the quadratic and cubic terms are positive. The uniform dilation premise is essential.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'Continuous aligned fibers and a matrix form a void-free coupon. Rigid end plates impose a common axial extension over the same initial gauge length, parallel to the fibers. Both phases remain linear elastic and bonded. Which statement about an increase in load follows?',
      correct:2,
      options:[
        {text:'Common extension imposes equal axial stress increments on the two phases.',feedback:'Equal strain gives different stresses when the moduli differ.'},
        {text:'Each phase receives a share of the load increment proportional to its mass.',feedback:'Density can convert a mass ratio to volume. The phase stresses depend on stiffness.'},
        {text:'Each phase receives a share of the load increment proportional to its axial rigidity EA.',feedback:'A common strain makes phase force proportional to axial rigidity.'},
        {text:'The added extension of each phase varies inversely with its modulus.',feedback:'That rule is associated with equal stress in series. The common plate motion fixes both extensions.'},
      ],
      hint:'Write the constitutive relation inside each phase and convert the resulting stress to force.',
      solution:[
        {text:'The two phases have the same strain. Their individual forces follow from Hooke’s law.',math:String.raw`F_f=E_f A_f\varepsilon,\qquad F_m=E_m A_m\varepsilon`},
        {text:'Divide by the sum to obtain the fiber share.',math:String.raw`\frac{F_f}{F}=\frac{E_f A_f}{E_f A_f+E_m A_m}`},
      ],
      check:'Equal moduli would reduce these shares to area fractions. They sum to one at every nonzero load under these assumptions.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'An alloy contains 20% solute by mass. The host and solute have molar masses 48 and 64 g/mol respectively. At the test temperature 0.10% of normal lattice sites are vacant, and every atom occupies one normal site. What percentage of all normal sites is occupied by solute?',
      label:'Solute site fraction', unit:'%', value:99.9*3/19, abs:0.003,
      slips:[
        {value:20,feedback:'Mass fractions do not count sites. The two species have different molar masses.'},
        {value:100*3/19,feedback:'This is the fraction among atoms. Include vacant sites in the denominator.'},
      ],
      hint:'Use a 100 g basis to count moles, then distinguish the occupied population from all possible sites.',
      solution:[
        {text:'The solute fraction among atoms is the solute mole fraction.',math:String.raw`x_s=\frac{20/64}{20/64+80/48}=\frac3{19}`},
        {text:'Only 99.90% of sites are occupied. Apply the atomic fraction to this subset.',math:'f_s=0.9990\\left(\\frac{3}{19}\\right)\\approx15.7737\\%'},
      ],
      check:'The heavier solute occupies fewer sites than its mass percentage suggests. Host and solute contributions together must fill 99.90% of sites.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'An ideal axial-member model gives a required interval of 84 to 95 mm² after enforcing stress, extension and packaging. Stock U has nominal area 86 mm² with independent permitted variation ±4 mm². Stock V has nominal area 91 mm² with variation ±3 mm². Every area in the specified stock tolerance must qualify. Which conclusion follows?',
      correct:1,
      options:[
        {text:'Both qualify because both nominal areas are inside the required interval.',feedback:'The guaranteed area of U can fall below the minimum. A nominal comparison misses that condition.'},
        {text:'Only V qualifies over its full permitted range.',feedback:'Its complete interval lies within the two limits. U can be too small.'},
        {text:'Only U qualifies because V has the higher maximum area.',feedback:'Compare the maximum with the packaging limit. V remains below it.'},
        {text:'Neither qualifies until both nominal areas equal the interval midpoint.',feedback:'Centering is sufficient only with appropriate tolerances. Any contained interval meets these area checks.'},
      ],
      hint:'Use the minimum actual area for stress and extension, then use the maximum actual area for packaging.',
      solution:[
        {text:'Propagate the manufacturing tolerances to actual areas.',math:String.raw`U:[82,90],\quad V:[88,94]\quad(\mathrm{mm^2})`},
        {text:'The lower endpoint of U violates 84. Both endpoints of V stay within the required interval.'},
      ],
      check:'V has 4 mm² lower margin and 1 mm² upper margin. These area checks alone cannot establish connection strength or service life.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'An elastic calibration of a crystal at 50 MPa uniaxial tension gives resolved shears of +21 MPa on system A and −16 MPa on system B. During proportional tension both shear components scale linearly with applied stress until first slip. Slip can start in either sense and no other system competes. If A has a critical shear magnitude of 35.7 MPa, what critical shear magnitude on B would give simultaneous first slip?',
      label:'Critical shear magnitude on B', unit:'MPa', value:27.2, abs:0.1,
      slips:[
        {value:85, feedback:'This is the applied tensile stress at activation. Resolve it onto system B using the calibration.'},
        {value:-27.2, feedback:'That is the signed shear on B at activation. A threshold that applies in either shear sense is a positive magnitude.'},
      ],
      hint:'Find the load multiplier that brings A to its threshold. Apply the same multiplier to the signed shear on B before taking its magnitude.',
      solution:[
        {text:'The orientation factors stay fixed while the response is elastic. Raising A from 21 to 35.7 MPa requires a factor of 1.70 on the tensile load.', math:'\\sigma_*=50(35.7/21)=85.0\\ \\mathrm{MPa}'},
        {text:'At that tensile stress the shear on B acts opposite to its positive direction. Its magnitude sets the required threshold.', math:'\\tau_B=-16(1.70)=-27.2\\ \\mathrm{MPa},\\qquad \\tau_{c,B}=27.2\\ \\mathrm{MPa}'},
      ],
      check:'If the critical magnitude for B were lower, B would activate first. If it were higher, A would activate first. The model makes no claim about redistribution after slip.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A tensile test reports original area and original gauge length. After a neck forms, only force and overall gauge length are tracked. What remains directly obtainable from these readings?',
      correct:1,
      options:[
        {text:'The true stress at the minimum section using uniform volume conservation',feedback:'Global elongation does not determine the minimum local area after necking.'},
        {text:'The engineering stress as a function of overall engineering strain',feedback:'Both quantities use the original dimensions and the recorded global measurements.'},
        {text:'The maximum local axial strain from the logarithm of the gauge stretch',feedback:'The logarithm of overall stretch averages deformation over a gauge that now contains different local stretches.'},
        {text:'The local uniaxial flow curve from load divided by original area',feedback:'A neck has changing local area and can develop multiaxial stress. This division gives a nominal stress.'},
      ],
      hint:'Check the definitions for which quantities use current local dimensions and which use only the starting geometry.',
      solution:[
        {text:'Engineering quantities remain definable from the recorded variables.',math:String.raw`\sigma_e=F/A_0,\qquad e=(L-L_0)/L_0`},
        {text:'A neck concentrates strain into a shorter region. Several local profiles can give the same gauge extension and different minimum areas.'},
      ],
      check:'Replacing the original area by a uniform-volume estimate after localization would introduce an unverified assumption.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A diffusion record has two uniform-temperature stages lasting 90 and 30 min. The second stage has four times the diffusivity of the first. Assume a semi-infinite region, unchanged surface and initial concentrations, and a time-dependent but spatially uniform diffusivity. A reference exposure of 60 min entirely at the first diffusivity reaches a given normalized threshold at 0.28 mm. Predict its depth after the two stages.',
      math:String.raw`\xi=\frac{x}{2\sqrt{\int_0^t D(u)\,du}}`,
      label:'Threshold depth', unit:'mm', value:.28*Math.sqrt(3.5), abs:0.0007,
      slips:[
        {value:0.98,feedback:'The accumulated diffusivity-time ratio multiplies depth squared.'},
        {value:.28*Math.sqrt(2),feedback:'This uses clock time alone. The second stage has a higher diffusivity.'},
      ],
      hint:'For a fixed normalized concentration the similarity coordinate stays fixed. Express both histories in equivalent minutes at the lower diffusivity.',
      solution:[
        {text:'At the reference diffusivity the two stages provide 210 equivalent minutes.',math:String.raw`\int D\,dt=D_1(90+4\times30)=210D_1\ \mathrm{min}`},
        {text:'Scale the reference depth by the square root of the exposure ratio.',math:String.raw`x=0.28\sqrt{210/60}=0.52383\ \mathrm{mm}`},
      ],
      check:'Despite lasting only 30 min, the higher-diffusivity stage contributes more to the integral than the 90 min stage. The result exceeds the prediction using clock time alone.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'An isotropic elastic panel with E = 72 GPa and Poisson ratio 0.30 has a mode-I intensity of 18 MPa·√m. For plane strain, find the corresponding energy release rate in J/m². Use the effective modulus for this constraint.',
      label:'Energy release rate', unit:'J/m²', value:4095, abs:3,
      slips:[
        {value:4500,feedback:'This is the plane-stress result. Plane strain increases the effective modulus.'},
        {value:4500/.91,feedback:'The factor 1 − ν² increases the energy denominator through its reciprocal.'},
      ],
      hint:'Write the effective modulus first. Check that stress squared times length divided by stress yields energy per area.',
      solution:[
        {text:'The effective modulus under plane strain exceeds the ordinary Young’s modulus.',math:String.raw`E'=E/(1-\nu^2)=72/0.91=79.12\ \mathrm{GPa}`},
        {text:'An intensity squared has units of stress squared times length. Dividing by the effective modulus leaves stress times length. That is energy per new crack area.',math:String.raw`\frac{(\mathrm{Pa}\sqrt{\mathrm m})^2}{\mathrm{Pa}}=\frac{\mathrm N}{\mathrm m}=\frac{\mathrm J}{\mathrm{m^2}}`},
        {text:'Use consistent pascals for both intensity and modulus.',math:String.raw`G=K_I^2/E'=(18\times10^6)^2(0.91)/(72\times10^9)=4095\ \mathrm{J/m^2}`},
      ],
      check:'This is 91% of the plane-stress energy release rate for the same intensity. It gives a driving measure without asserting fracture.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A pore-free alloy contains 34 wt% solute. At equilibrium its only phases are α at 10 wt% solute and β at 70 wt% solute, with densities 5.0 and 7.5 g/cm³ respectively. Assume phase volumes add and the sections sample the material uniformly without preparation bias. What percentage of section area should β occupy on average, to the nearest 0.1 percentage point?',
      options:[
        {text:'40.0%', feedback:'This is the mass fraction from the solute balance. Each gram of β occupies less space than a gram of α.'},
        {text:'69.2%', feedback:'This is the fraction occupied by α. Check which phase volume appears in the numerator.'},
        {text:'50.0%', feedback:'Multiplying masses by densities makes the two products equal. Volume is mass divided by density.'},
        {text:'30.8%', feedback:'The mass balance gives 40 g of β per 100 g. That mass occupies 4 of every 13 volume shares, giving the same mean area fraction.'},
      ],
      correct:3,
      hint:'Use a 100 g sample to assign the solute to the two phases. Which quantity is proportional to the chance that a randomly sampled point lies in β?',
      solution:[
        {text:'Writing the mass fraction of β as w, the solute balance gives 40 g of β and 60 g of α per 100 g.', math:'34=10(1-w)+70w\\quad\\Rightarrow\\quad w=0.40'},
        {text:'Convert each phase mass to volume before forming the fraction sampled by random points.', math:'V_\\alpha=60/5=12\\ \\mathrm{cm^3},\\qquad V_\\beta=40/7.5=16/3\\ \\mathrm{cm^3}'},
        {text:'The expected section area fraction equals the volume fraction under this sampling model.', math:'\\frac{V_\\beta}{V_\\alpha+V_\\beta}=\\frac4{13}\\approx30.8\\%'},
      ],
      check:'Because β is denser than α, its volume fraction must be smaller than its 40% mass fraction. Individual fields can differ from this expectation.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A crack-growth rate is proportional to the cube of the stress-intensity range. A tensile cycle with stress range 80 MPa produces growth of 0.012 μm/cycle at depth 0.50 mm. A second cycle has stress range 60 MPa at depth 1.125 mm. Both are in the fitted regime with unchanged material coefficient and geometry factor. Neglect closure. Find the second growth rate.',
      math:String.raw`\Delta K=Y\Delta\sigma\sqrt{\pi a}`,
      label:'Growth rate', unit:'μm/cycle', value:.012*(.75*1.5)**3, abs:0.00003,
      slips:[
        {value:.012*.75**3,feedback:'This changes stress range alone. The second crack is deeper.'},
        {value:0.0135,feedback:'That applies the intensity ratio directly to the rate. The law uses its cube.'},
      ],
      hint:'Calculate one ratio for intensity range. Apply the exponent after combining stress and depth.',
      solution:[
        {text:'Both geometry factors and π cancel in the intensity ratio.',math:String.raw`\Delta K_2/\Delta K_1=(60/80)\sqrt{1.125/0.50}=1.125`},
        {text:'The coefficient cancels in the ratio of growth rates.',math:String.raw`r_2=0.012(1.125)^3=0.017086\ \mathrm{\mu m/cycle}`},
      ],
      check:'The increase in square root of depth outweighs the decrease in stress range. This comparison gives a local rate, with no extrapolation to failure.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'An isothermal chart labels two times at the same temperature, 0.20 s and 125 s. A third measured mark is 40% of the horizontal distance from the earlier mark toward the later one on a logarithmic time axis. Read its time.',
      label:'Time', unit:'s', value:.2*625**.4, abs:0.004,
      slips:[
        {value:50.12,feedback:'This uses linear spacing in time. Interpolate the logarithm.'},
        {value:5,feedback:'The geometric mean is the halfway position. Here the mark is only 40% along.'},
      ],
      hint:'Compute a dimensionless ratio of the two times. A fixed fraction of log-axis distance gives a power of that ratio.',
      solution:[
        {text:'Measure logarithmic displacement from the first time.',math:String.raw`\ln(t/0.20)=0.40\ln(125/0.20)`},
        {text:'Exponentiate and restore the initial time scale.',math:String.raw`t=0.20(625)^{0.40}=2.6265\ \mathrm s`},
      ],
      check:'The result is before the log midpoint of 5 s. This coordinate does not itself give a transformed fraction.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A material follows an ideal spring and dashpot in series. A constant tensile stress is maintained for a finite hold and then removed instantaneously. Assume zero strain before loading. Which response follows after unloading?',
      correct:0,
      options:[
        {text:'The spring recovers at once. The dashpot keeps its accumulated strain.',feedback:'On unloading the common stress becomes zero. The dashpot then has zero strain rate.'},
        {text:'The entire strain decays gradually on the stress relaxation timescale.',feedback:'Exponential stress decay applies at imposed constant strain. This experiment prescribes stress.'},
        {text:'Equal series stress makes both elements recover immediately.',feedback:'The dashpot accumulates extension over the hold and cannot undo it in an instantaneous stress step.'},
        {text:'The strain continues to grow at the rate measured during the hold.',feedback:'The ideal dashpot rate is proportional to its current stress, which is now zero.'},
      ],
      hint:'Separate the algebraic spring strain from the time integral of the dashpot strain rate.',
      solution:[
        {text:'After a hold of duration T under stress σ the total strain is the sum of two contributions.',math:String.raw`\varepsilon(T^-)=\sigma/E+\sigma T/\eta`},
        {text:'Once the stress drops to zero, only the integrated viscous strain remains.',math:String.raw`\varepsilon(T^+)=\sigma T/\eta,\qquad \dot\varepsilon(t>T)=0`},
      ],
      check:'A hold approaching zero duration leaves vanishing viscous strain. Real materials with delayed recovery need more elements.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A void-free, aligned composite carries axial load along continuous fibers. The fiber and matrix moduli are 120 and 4 GPa. A mass assay gives 60% fiber. Fiber and matrix densities are 1800 and 1200 kg/m³. For perfect bonding and equal axial strain, what average axial stress produces 800 microstrain?',
      label:'Average stress', unit:'MPa', value:49.6, abs:0.05,
      slips:[
        {value:58.88,feedback:'This uses mass fraction as volume fraction. Convert each mass to volume first.'},
        {value:96,feedback:'This is the fiber stress alone. Include the matrix area and its stress.'},
      ],
      hint:'Normalize volumes on a common mass basis, then average the phase stresses over area.',
      solution:[
        {text:'Equal constituent volumes follow from the mass and density ratios.',math:String.raw`V_f=\frac{0.60/1800}{0.60/1800+0.40/1200}=0.50`},
        {text:'The continuous phases have equal length, so volume fractions also give area fractions. Add the forces from the two phases at the same imposed strain and divide by total area.',math:String.raw`\bar\sigma=\frac{E_fA_f\varepsilon+E_mA_m\varepsilon}{A_f+A_m}`},
        {text:'Average the phase moduli for the specified parallel loading.',math:String.raw`\bar\sigma=[0.50(120000)+0.50(4000)](800\times10^{-6})=49.6\ \mathrm{MPa}`},
      ],
      check:'The phase stresses are 96 and 3.2 MPa. The average is exactly halfway between them because their cross-sectional areas are equal.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A straight tension member of length 0.60 m must fit within a total mass budget of 0.320 kg. Fittings account for 0.050 kg. The member has density 2500 kg/m³, modulus 80 GPa and nominal stress limit 120 MPa. The fittings add 0.015 mm/kN of elastic compliance. Size the member continuously up to the mass limit. What maximum tensile force satisfies both the stress limit and total extension limit of 0.85 mm?',
      label:'Force', unit:'kN', value:15, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Use the largest area allowed after removing the fittings’ mass. Check the force limits from stress and total stretch before choosing the smaller one.",
        above:"Even the largest allowed section cannot hold the assembly within the extension limit. Add the fittings’ displacement to the member’s elastic extension."
      },
      slips:[
        {value:21.6,feedback:'This is the stress limit at the largest permitted area. Check total extension.'},
        {value:20.4,feedback:'That uses the compliance of the member alone. Add the fittings in series.'},
      ],
      hint:'The largest allowed area improves both limits. After finding it, compare the stress capacity with the force allowed by the combined compliance.',
      solution:[
        {text:'Subtract fitting mass before sizing. The maximum area gives the highest allowable load.',math:String.raw`\begin{aligned}A&=\frac{0.320-0.050}{2500(0.60)}\ \mathrm{m^2}=180\ \mathrm{mm^2}\\F_\sigma&=(120\ \mathrm{N/mm^2})(180\ \mathrm{mm^2})=21600\ \mathrm N\end{aligned}`},
        {text:'Express both displacements per kN on the same basis. The extension limit governs.',math:String.raw`F_\delta=\frac{0.85}{0.015+1000(600)/(80000\cdot180)}=15.0\ \mathrm{kN}`},
      ],
      check:'At 15 kN the bar extends 0.625 mm and fittings extend 0.225 mm. The nominal stress is 83.33 MPa, below the stated limit.',
    }},
  ],
} satisfies Assessment
