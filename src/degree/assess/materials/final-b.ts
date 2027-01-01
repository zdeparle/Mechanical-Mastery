import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Materials science · Final B', minutes:160,
  description:'Check dimensions, loading direction, temperature and specimen condition before transferring a result. Keep thermal, elastic and permanent strains separate. The supplied records support comparisons under stated conditions.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'A stress–strain record has a smooth transition to plastic flow and no distinct yield plateau. A report specifies the 0.2% offset proof stress using the initial elastic modulus. Which construction implements that definition?',
      correct:2,
      options:[
        {text:'Read the curve at total strain ε = 0.002.',feedback:'At that point part or all of the total strain can be elastic. The offset refers to the intercept of a reference line.'},
        {text:'Take the stress σ = 0.998 times the recorded peak stress.',feedback:'The specified offset is a strain increment, independent of the peak stress.'},
        {text:'Find where the curve intersects σ = E(ε − 0.002).',feedback:'The shifted line preserves the measured elastic slope and fixes the offset on the strain axis.'},
        {text:'Use the first point where the tangent slope equals 0.998E.',feedback:'A slope-change criterion depends on the derivatives of a noisy record and has a different definition.'},
      ],
      hint:'Locate the offset on the strain axis and ask which measured slope the reference line retains.',
      solution:[
        {text:'The original elastic line passes through zero. Shift it to the right by 0.002 in strain.',math:String.raw`\sigma_{\rm line}=E(\varepsilon-0.002)`},
        {text:'Read the stress where this shifted line meets the recorded loading curve. The convention supplies a reproducible comparison when no plateau is visible.'},
      ],
      check:'If unloading follows the original slope, the intersection would leave about 0.2% permanent strain. The construction itself uses the loading record.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A through crack in a wide plate has total length 2a = 5.0 ± 0.4 mm. The nominal tensile stress is 160 ± 10 MPa. Treat the bounds as independent. Use an opening geometry factor of 1.08 throughout and assume linear elasticity. Find the largest possible mode I stress intensity.',
      math:String.raw`K_I=Y\sigma\sqrt{\pi a}`,
      label:'Largest intensity', unit:'MPa·√m', value:1.08*170*Math.sqrt(Math.PI*.0027), abs:0.025,
      slips:[
        {value:1.08*170*Math.sqrt(Math.PI*.0054),feedback:'The report gives the length from tip to tip. Use the half-length in the formula.'},
        {value:1.08*160*Math.sqrt(Math.PI*.0025),feedback:'The midpoint estimate leaves both upward deviations unused.'},
      ],
      hint:'Check monotonicity in stress and size, then identify exactly how the report defines crack length.',
      solution:[
        {text:'Intensity increases with both positive inputs. The largest half-length and stress can occur together.',math:String.raw`a_{\max}=(5.0+0.4)/2=2.7\ \mathrm{mm},\quad \sigma_{\max}=170\ \mathrm{MPa}`},
        {text:'Convert size to meters for the requested intensity unit.',math:String.raw`K_{\max}=1.08(170)\sqrt{\pi(0.0027)}\approx16.91\ \mathrm{MPa}\sqrt{\mathrm m}`},
      ],
      check:'The nominal case gives about 15.31 MPa·√m. In the upper case, 16.90 MPa·√m would understate the maximum. A two-place upper bound is 16.91 MPa·√m. The input length spans both crack tips.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A flat tensile specimen has original area 15.0 mm² and gauge length 75 mm. In its linear range, raising the load from 0.90 to 2.70 kN increases the measured grip travel from 0.090 to 0.210 mm. The calibrated grip and frame compliance outside the gauge is 0.010 mm/kN, with an unknown but constant travel zero. Estimate the longitudinal modulus.',
      label:'Modulus', unit:'GPa', value:1.8*75/(15*.102), abs:0.1,
      slips:[
        {value:75,feedback:'This uses the complete grip travel increment. Remove the frame and grip contribution.'},
        {value:2.7*75/(15*.183),feedback:'A single end reading is sensitive to the unknown zero. Differences remove that offset.'},
      ],
      hint:'Subtract the two records so the unknown zero drops out. Remove the compliance contribution at that force difference.',
      solution:[
        {text:'The unknown zero adds the same travel at both loads. Subtract the readings to remove it. The fixture still stretches as load rises, so its compliance remains in the difference.',math:String.raw`\Delta L_{\rm read}=\Delta L_g+C_{\rm fixture}\Delta P`},
        {text:'The measured travel increases by 0.120 mm across a load change of 1.80 kN.',math:String.raw`\Delta L_g=0.120-0.010(1.80)=0.102\ \mathrm{mm}`},
        {text:'The modulus is the ratio of the stress and strain increments.',math:String.raw`E=\frac{1.80/15}{0.102/75}=88.235\ \mathrm{kN/mm^2}=88.235\ \mathrm{GPa}`},
      ],
      check:'The corrected gauge compliance is 0.05667 mm/kN. Adding the known 0.010 recovers the measured slope of 0.06667 mm/kN.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A tensile stress cycle has ratio R = σmin/σmax = 0.20 and amplitude 72 MPa. A model crack of depth 0.80 mm has constant geometry factor 1.15. Neglect closure. Determine the mean opening intensity over the cycle, defined as the midpoint of its maximum and minimum.',
      math:String.raw`K_I=Y\sigma\sqrt{\pi a}`,
      label:'Mean intensity', unit:'MPa·√m', value:1.15*108*Math.sqrt(Math.PI*.0008), abs:0.01,
      slips:[
        {value:1.15*144*Math.sqrt(Math.PI*.0008),feedback:'This uses the stress range. The requested midpoint depends on the sum of the extremes.'},
        {value:1.15*180*Math.sqrt(Math.PI*.0008),feedback:'This is the peak intensity. Average both stress extremes.'},
      ],
      hint:'The stress amplitude is half of the peak-to-valley difference. Use the ratio to recover both endpoints.',
      solution:[
        {text:'The given amplitude is half the stress range. Use the ratio to express both endpoints in terms of the maximum. Their midpoint stays positive because the cycle remains tensile.',math:String.raw`2\sigma_a=\sigma_{\max}-\sigma_{\min}=(1-R)\sigma_{\max}`},
        {text:'Solve for the stress extremes.',math:String.raw`\sigma_{\max}=\frac{2(72)}{1-0.2}=180,\quad \sigma_{\min}=36\quad(\mathrm{MPa})`},
        {text:'Intensity is proportional to the stress at fixed crack size. Use the mean stress of 108 MPa.',math:String.raw`K_m=1.15(108)\sqrt{\pi(0.00080)}=6.2265\ \mathrm{MPa}\sqrt{\mathrm m}`},
      ],
      check:'The minimum is 20% of the maximum, so the mean intensity must be 60% of the peak. This midpoint definition applies even if the waveform has unequal dwell times.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'Under one fixed temperature and constant stress, successive equal intervals of a creep test add strains of 0.12%, 0.08%, 0.08%, 0.09%, 0.16% and 0.30%. An analyst extends the 0.08% rate indefinitely to predict rupture. Which assessment best fits the record?',
      correct:3,
      options:[
        {text:'The larger initial rate sets a ceiling for later strain.',feedback:'The last two strain increments already exceed the initial one. There is no such bound.'},
        {text:'The strain has reached equilibrium by the third interval.',feedback:'A repeated positive increment means strain is still increasing. Equilibrium would require a vanishing rate.'},
        {text:'The two equal increments identify the stress exponent of a steady creep law.',feedback:'A stress exponent needs comparison across stress levels. This record samples only one stress.'},
        {text:'Later acceleration challenges the nearly steady extrapolation.',feedback:'Increasing increments in equal durations show a rising rate. Rupture prediction needs evidence beyond the steady segment.'},
      ],
      hint:'Compare increments of strain per equal duration. A constant rate and a constant strain have different signatures.',
      solution:[
        {text:'The second and third mean rates match. By the sixth interval the rate is much larger.',math:String.raw`\dot{\varepsilon}_6/\dot{\varepsilon}_3=0.30/0.08=3.75`},
        {text:'The later acceleration could reflect damage or localization. The observations show the change in rate without identifying a unique mechanism or failure strain.'},
      ],
      check:'A steady-rate estimate can describe the central interval. No rupture criterion is supplied by those two equal increments.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'In a cubic coordinate system a tensile measurement is made along [2, 1, −2]. Find the acute angle between this line and the plane (1, 2, 0), in degrees.',
      label:'Line-to-plane angle', unit:'°', value:Math.asin(4/(3*Math.sqrt(5)))*180/Math.PI, abs:0.06,
      slips:[
        {value:Math.acos(4/(3*Math.sqrt(5)))*180/Math.PI,feedback:'That is the angle to the normal. The line-to-plane angle is its complement.'},
        {value:Math.asin(4/(3*Math.sqrt(5))),feedback:'This is the angle in radians. The requested unit is degrees.'},
      ],
      hint:'In a cubic basis the plane indices give a normal. Distinguish the angle to the plane from the angle to this normal.',
      solution:[
        {text:'In a cubic basis the plane indices give a normal direction. The angle to the plane complements the acute angle to this normal. Reversing the line direction must leave the answer unchanged.',math:String.raw`\phi=90^\circ-\angle_{\rm acute}(\mathbf v,\mathbf n),\qquad\mathbf n=(1,2,0)`},
        {text:'The projection onto the unit normal divided by line length is the sine of the acute line-to-plane angle.',math:String.raw`\sin\phi=\frac{|(2,1,-2)\cdot(1,2,0)|}{3\sqrt5}=\frac4{3\sqrt5}`},
        {text:'Take the positive acute angle and report it in degrees.',math:String.raw`\phi=\sin^{-1}(4/(3\sqrt5))=36.60^\circ`},
      ],
      check:'A line with zero normal projection would lie parallel to the plane and give zero here. That limit distinguishes the sine from the cosine convention.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'At one observation temperature a polymer has fitted relaxation time 8.0 s. At a new temperature the time is reduced by a factor of 20. An event at the first temperature lasts 1.6 s. How long must the new event last to preserve the same ratio of relaxation time to observation duration? Use this single-time-scale model only.',
      label:'New duration', unit:'ms', value:80, abs:0.1,
      slips:[
        {value:400,feedback:'This is the new relaxation time itself. The original event duration was shorter than its relaxation time.'},
        {value:32000,feedback:'That lengthens the event while the material relaxes faster. Preserve the direction of both changes.'},
      ],
      hint:'Use the original dimensionless time ratio as the target at the new temperature.',
      solution:[
        {text:'The original relaxation time spans five event durations.',math:String.raw`De_1=8.0/1.6=5,\qquad \tau_2=8.0/20=0.40\ \mathrm s`},
        {text:'Match the ratio and convert to milliseconds.',math:String.raw`t_2=\tau_2/De_1=0.40/5=0.080\ \mathrm s=80\ \mathrm{ms}`},
      ],
      check:'Both time scales shrink by a factor of 20. Agreement in this single ratio would not establish equal response for a broad spectrum of relaxation modes.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A polished section shows smaller grain profiles after a processing change. The alloy contains elongated grains. The earlier section was parallel to the long axis and the later one was transverse to it. What interpretation is best supported?',
      correct:0,
      options:[
        {text:'Compare like section orientations before inferring refinement.',feedback:'A change in cutting direction can change the profile distribution even if the grain shapes stay fixed.'},
        {text:'The smaller profiles establish that the three-dimensional grain volume decreased.',feedback:'An unchanged elongated grain can produce a smaller transverse section. Two-dimensional profiles do not settle this comparison.'},
        {text:'Boundary area per unit volume increases in proportion to the profile count.',feedback:'Profile count depends on orientation and size distribution. There is no universal direct proportionality.'},
        {text:'Matching composition is enough to compare the two profile sizes as bulk grain diameters.',feedback:'Chemistry does not remove the geometric dependence on the section direction.'},
      ],
      hint:'Imagine cutting the same elongated box first along its length and then across it.',
      solution:[
        {text:'A rectangular grain with dimensions a by a by L has two different central areas.',math:String.raw`A_\parallel=aL,\quad A_\perp=a^2,\quad A_\parallel/A_\perp=L/a`},
        {text:'The profiles change with orientation while the volume stays fixed. Comparable sampling or a three-dimensional measurement is needed to isolate refinement.'},
      ],
      check:'For equiaxed cubes this particular orientation effect could be small. The record explicitly describes elongated grains.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A two-layer specimen is loaded normal to the layers. Neglect lateral constraint and interface compliance. Each layer carries the same uniaxial stress over the same area. A 0.60 mm layer of modulus 6 GPa is bonded to a 1.40 mm layer of modulus 70 GPa. Under a total thickness increase of 0.0040 mm, what stress acts in the stiffer layer?',
      label:'Layer stress', unit:'MPa', value:4/(.60/6+1.40/70), abs:0.04,
      slips:[
        {value:140,feedback:'That gives the stiff layer the same strain as the whole thickness. The layers are in series.'},
        {value:101.60000000000001,feedback:'The arithmetic average of moduli would apply at equal strain. In this geometry stresses match.'},
      ],
      hint:'Add extensions, each equal to its layer thickness times the common stress divided by its modulus.',
      solution:[
        {text:'Write both layer moduli in MPa. The compliance per unit stress is the sum of the two contributions.',math:String.raw`C=0.60/6000+1.40/70000=0.000120\ \mathrm{mm/MPa}`},
        {text:'Divide the total extension by this compliance.',math:String.raw`\sigma=0.0040/0.000120=33.333\ \mathrm{MPa}`},
      ],
      check:'The soft layer contributes 0.003333 mm and the stiff layer 0.000667 mm. Both forces match because area and stress are the same.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A support member passes a nominal stress check. A prototype extension measured across the end fittings exceeds the allowable total extension. A strain gauge on the straight member agrees with the member-only model under the measured load. What measurement would most directly test for unmodeled motion at the joints?',
      correct:1,
      options:[
        {text:'The yield stress measured on a separate tension coupon',feedback:'It would refine a stress limit. It cannot locate the observed displacement.'},
        {text:'Relative displacement across each fitting at the same force levels in the cycle',feedback:'Local displacement records permit a series-motion balance against the measured total.'},
        {text:'The straight member’s density measured before loading',feedback:'Density matters to mass but does not directly identify the location of the excess motion.'},
        {text:'Axial strain from a second gauge beside the first on the straight section',feedback:'This checks repeatability at that location but leaves joint motion unobserved.'},
      ],
      hint:'Partition the measured displacement into contributions with clearly defined endpoints.',
      solution:[
        {text:'For a series path the end-to-end displacement includes every region between the measurement points.',math:String.raw`\delta_{\rm total}=\delta_{\rm member}+\delta_{\rm joint\,1}+\delta_{\rm joint\,2}+\delta_{\rm other}`},
        {text:'Measure the missing terms across the joints at the same force. Compare their sum with the discrepancy before assigning a cause.'},
      ],
      check:'A residual after accounting for the joints would justify checking fixture motion, measurement alignment or nonuniform strain in the member.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'Grain refinement and cold work together raise the measured yield stress of an alloy by 92 MPa. The grain size d falls from 64 to 16 μm at fixed solute content. Use an additive model with grain-size term k/√d, where k = 240 MPa·√μm. How much of the increase does this model attribute to cold work?',
      label:'Cold-work increment', unit:'MPa', value:62, abs:0.08,
      slips:[
        {value:32,feedback:'This subtracts the full final grain-size term. The initial specimen also had a grain-size contribution.'},
        {value:30,feedback:'This is the increment from grain refinement. The requested term is what remains.'},
      ],
      hint:'Calculate the grain-size term in both states. How much of the measured increase does the change in that term explain?',
      solution:[
        {text:'The grain-size term rises from 30 to 60 MPa. Subtract its initial value to isolate the contribution from refinement.',math:String.raw`\Delta\sigma_g=240(1/\sqrt{16}-1/\sqrt{64})=30\ \mathrm{MPa}`},
        {text:'The model assigns the rest of the measured increase to cold work.',math:String.raw`\Delta\sigma_{\rm cw}=92-30=62\ \mathrm{MPa}`},
      ],
      check:'The two changes recover 92 MPa. The attribution depends on the stipulated additive model and exclusion of other mechanisms.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'A uniform tensile specimen initially has diameter 8.00 mm. Before necking it carries 14.0 kN at a measured true axial strain of 0.180. Approximate its deformation as volume preserving. What is its true tensile stress at this point?',
      label:'True stress', unit:'MPa', value:14000*Math.exp(.18)/(16*Math.PI), abs:0.4,
      slips:[
        {value:14000/(16*Math.PI),feedback:'This uses the original area and gives engineering stress.'},
        {value:14000*1.18/(16*Math.PI),feedback:'An increase by the factor 1.18 would describe engineering strain of 0.18. The given strain is logarithmic.'},
      ],
      hint:'Convert true strain to stretch and use the constant-volume relation between current and initial area.',
      solution:[
        {text:'The initial radius is 4 mm. Under uniform volume preservation, area decreases inversely with stretch.',math:String.raw`\lambda=e^{0.180},\qquad A=16\pi/e^{0.180}\ \mathrm{mm^2}`},
        {text:'Divide force by current area.',math:String.raw`\sigma_{\rm true}=14000 e^{0.180}/(16\pi)=333.45\ \mathrm{MPa}`},
      ],
      check:'The stretch is about 1.197. The true stress exceeds the engineering value by this same factor while the uniform deformation assumption holds.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'Two stationary concentration readings are taken just inside adjoining solid layers carrying one-dimensional steady diffusion. Both layers have finite positive diffusivities. The interface contains no reaction or storage but permits partitioning, so concentrations on the two sides can differ. What must match across it?',
      correct:2,
      options:[
        {text:'The concentrations, regardless of partition behavior',feedback:'A partition relation can prescribe different equilibrium concentrations on the two sides.'},
        {text:'The concentration gradients along the common coordinate',feedback:'Different diffusivities can require different gradients for the same flux.'},
        {text:'The normal molar fluxes measured in a common direction',feedback:'A flux imbalance would accumulate or remove solute at the interface. Neither is allowed.'},
        {text:'The diffusivities, even if the two solids differ',feedback:'Diffusivity is a transport property. Conservation constrains the transported rate instead.'},
      ],
      hint:'Draw a very thin control volume around the interface and account for every possible source or sink.',
      solution:[
        {text:'Use a common positive x direction through both layers. The inventory of the interface cannot change.',math:String.raw`0=J_1-J_2\quad\Rightarrow\quad -D_1c_1^\prime=-D_2c_2^\prime`},
        {text:'A separate interfacial relation fixes how the two concentrations compare. Flux continuity alone does not impose concentration continuity.'},
      ],
      check:'For a nonzero common flux, doubling diffusivity halves the magnitude of the required gradient. Unequal gradients therefore satisfy the balance.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A fitted model gives crack growth da/dN = B a² with a in mm, B = 0.0020 mm⁻¹ per cycle, and N in cycles. It represents one intermediate growth regime under a fixed loading history. Estimate the number of cycles between a = 0.10 mm and 0.25 mm. Use the continuous model throughout that interval.',
      label:'Cycles', unit:'load cycles', value:3000, abs:2,
      slips:[
        {value:7500,feedback:'This holds the initial growth rate constant. The rate rises with depth.'},
        {value:1200,feedback:'This uses the final growth rate throughout. The early portion is slower.'},
      ],
      hint:'Integrate the reciprocal rate with respect to depth. The integrand is proportional to the inverse square of depth.',
      solution:[
        {text:'Separate cycle count from crack depth.',math:String.raw`N=\frac1B\int_{0.10}^{0.25}a^{-2}\,da=\frac1B[-1/a]_{0.10}^{0.25}`},
        {text:'The reciprocal-depth difference is positive for a growing crack.',math:String.raw`N=(10-4)/0.0020=3000\ \text{cycles}`},
      ],
      check:'The constant endpoint-rate estimates bound the result between 1200 and 7500 cycles. Nothing here specifies a fracture threshold.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A two-phase alloy is measured to have 60% α by volume and 40% β by volume. Densities are 3 and 9 g/cm³ respectively. The phase assays are 12% B by mass in α and 51% B by mass in β. Neglect porosity. Find the bulk mass percentage of B.',
      label:'Bulk composition', unit:'%', value:38, abs:0.04,
      slips:[
        {value:27.6,feedback:'This weights the assays by volume fractions. The assays are given on a mass basis.'},
        {value:25,feedback:'This swaps the phase mass fractions. β is denser and contributes the larger mass.'},
      ],
      hint:'Choose a unit volume. Compute phase masses before taking the weighted mean of their compositions.',
      solution:[
        {text:'Take one cubic centimeter. The two masses are 1.8 and 3.6 g.',math:String.raw`w_\alpha=\frac{0.60(3)}{0.60(3)+0.40(9)}=\tfrac13,\qquad w_\beta=\tfrac23`},
        {text:'Average the mass percentages with the converted weights.',math:'c_B=\\tfrac13(0.12)+\\tfrac23(0.51)=0.38=38\\%'},
      ],
      check:'A 1 cm³ portion contains 2.052 g of B in 5.40 g of alloy. The bulk mass percentage lies closer to the β assay because the denser β phase carries more mass.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A study compares matched pairs of uncoated glass strips with the same elastic modulus and dimensions. One strip per pair has a scratch on one face. Separate pairs are loaded to fracture in four-point bending with the scratched face in tension or compression. What finding would most directly support an opening-flaw explanation for a lower breaking load?',
      correct:1,
      options:[
        {text:'The scratched and intact strips have equal elastic slopes at low load.',feedback:'A small flaw can have little effect on overall compliance. Equal slopes alone do not locate a fracture origin.'},
        {text:'Lower-load fractures start at the scratch when it lies on the tensile face.',feedback:'The load reversal changes opening stress at the flaw. The observed fracture origins link the effect to those flaws.'},
        {text:'Scratch density tracks strip mass more closely than loading direction.',feedback:'Mass does not identify whether the flaw opens at the fracture origin.'},
        {text:'The scratched and intact strips have equal bulk thermal expansion coefficients.',feedback:'Bulk expansion can be unchanged even when a local crack changes breaking load.'},
      ],
      hint:'Which comparison changes the opening stress on the suspect surface while controlling the rest of the specimen?',
      solution:[
        {text:'A tensile surface stress can open a suitably oriented scratch. Its driving intensity scales with the tensile stress and square root of flaw size.',math:String.raw`K_I\sim Y\sigma_{\rm tensile}\sqrt{\pi a}`},
        {text:'Putting that surface in compression suppresses direct opening. Fracture origins at the scratches strengthen this interpretation when tensile-side failures occur earlier.'},
      ],
      check:'Destructive outcomes require separate matched specimens and replication. Equal elastic slopes would be compatible with both strong and weak specimens.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Two steel tests use matched starting conditions and the same end-quench procedure. At 10 and 25 mm from the cooled end, hardness readings for steel A are 56 and 35 HRC. Steel B gives 48 and 42 HRC. Assume straight segments between the measured points. At what test-bar distance are their hardness readings equal?',
      label:'Distance', unit:'mm', value:18, abs:0.025,
      slips:[
        {value:8,feedback:'This is the distance beyond the 10 mm measurement. Use the cooled end as the origin.'},
        {value:17.5,feedback:'That is the midpoint between measurements. The hardness difference changes from +8 to −7, which is asymmetric.'},
      ],
      hint:'Interpolate the difference between curves and locate its zero inside the common interval.',
      solution:[
        {text:'At 10 mm the A minus B difference is +8. At 25 mm it is −7. Its slope is −1 HRC per mm.',math:String.raw`\Delta H(x)=8-(x-10)`},
        {text:'Set that difference to zero with x measured from the cooled end.',math:String.raw`x=10+8=18\ \mathrm{mm}`},
      ],
      check:'At 18 mm both readings interpolate to 44.8 HRC. Equal hardness at this point does not establish equal toughness or hardenability across the record.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'For a subcritical flaw, the geometry factor Y is positive and increases strictly with crack size. Hold tensile stress and toughness constant. One estimate freezes Y at its starting value, and the other uses the full Y(a). Both reach the toughness threshold in the rising interval. How does the frozen-factor critical crack size compare?',
      math:String.raw`K_I(a)=Y(a)\sigma\sqrt{\pi a}`,
      correct:3,
      options:[
        {text:'The frozen estimate is smaller. It reaches the toughness threshold first.',feedback:'At any later size the frozen calculation gives the smaller driving intensity. It reaches the criterion later.'},
        {text:'The sizes match. The square-root term already includes the geometry change.',feedback:'The factor multiplies the square-root term and changes independently with geometry.'},
        {text:'The sign of the difference requires a numerical value for toughness.',feedback:'The common toughness level is enough. Compare both intensities at either later critical size.'},
        {text:'The frozen estimate is larger. It predicts too little intensity as the flaw grows.',feedback:'The full increasing-factor curve reaches the same threshold at a smaller size.'},
      ],
      hint:'Compare intensities at the same later size first. Then infer which increasing curve reaches the threshold earlier.',
      solution:[
        {text:'At any later size the true model intensity exceeds the frozen-factor value.',math:String.raw`a>a_0\quad\Rightarrow\quad Y(a)\sigma\sqrt{\pi a}>Y(a_0)\sigma\sqrt{\pi a}`},
        {text:'Both curves increase for positive stress and positive geometry factor. The full model crosses the common toughness level first, at a smaller size.'},
      ],
      check:'If Y were constant, both predictions would coincide. The direction of bias relies on the stated increasing trend.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A Maxwell element at fixed total strain relaxes from 28 MPa at t = 6 min to 7 MPa at t = 30 min. Keep its parameters constant throughout. How many minutes after the original time origin does the stress reach 3.5 MPa?',
      label:'Elapsed time', unit:'min', value:42, abs:0.06,
      slips:[
        {value:36,feedback:'This is time since the first reading. The first reading itself occurs at six minutes.'},
        {value:12,feedback:'This is one half-life. Three such intervals are needed from the first reading.'},
      ],
      hint:'Infer the decay over the difference in observation times. Keep the time origin separate from the first observation.',
      solution:[
        {text:'A factor of four over 24 minutes corresponds to two successive halvings for an exponential.',math:String.raw`e^{-24/\tau}=7/28=1/4,\quad t_{1/2}=\tau\ln 2=12\ \mathrm{min}`},
        {text:'The target is half the second reading.',math:String.raw`t=30+12=42\ \mathrm{min}`},
      ],
      check:'At the intermediate time of 18 minutes the model predicts 14 MPa. Equal time increments give equal ratios throughout the check.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A two-segment axial member in series has a fixed 200 mm segment with area 100 mm² and modulus 100 GPa. The second segment has length 400 mm, modulus 70 GPa and selectable area in multiples of 10 mm². At 8 kN, total segment extension may not exceed 0.60 mm and nominal stress in either segment may not exceed 100 MPa. Neglect joint motion. Find the smallest available area for the second segment.',
      label:'Stock area', unit:'mm²', value:110, abs:0, discrete:'ten-square-mm',
      slips:[
        {value:80,feedback:'This clears the stress limit only. Both segments share the total extension budget.'},
        {value:100,feedback:'This rounds the continuous extension bound down. Check the total at this size.'},
      ],
      hint:'Allocate extension to the fixed segment first and apply both remaining constraints to the variable segment.',
      solution:[
        {text:'Segment one carries 80 MPa and extends 0.16 mm, leaving 0.44 mm for segment two.',math:String.raw`\delta_1=\frac{8000(200)}{100(100000)}=0.160\ \mathrm{mm}`},
        {text:'Both segments carry the full force. Divide force by allowable stress for one lower area bound. Divide force times length by modulus and the remaining travel for the other. The larger bound controls.',math:String.raw`\frac{P}{A_2}\le100\ \mathrm{MPa},\qquad\frac{P L_2}{E_2 A_2}\le0.44\ \mathrm{mm}`},
        {text:'Find both area bounds and round upward to the next available size.',math:String.raw`A_2\ge\max\left(\frac{8000}{100},\frac{8000(400)}{70000(0.44)}\right)=103.90\ \mathrm{mm^2}\quad\Rightarrow\quad 110\ \mathrm{mm^2}`},
      ],
      check:'The selected area gives about 0.576 mm total extension. The next smaller area gives 0.617 mm and exceeds the limit.',
    }},
  ],
} satisfies Assessment
