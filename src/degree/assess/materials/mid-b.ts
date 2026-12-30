import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Materials science · Midterm B', minutes:100,
  description:'Treat all quantitative properties and process records as classroom data for the stated conditions. Identify the active design constraint, conserve each component across phase changes, and check the length scale in every fit.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'An axial link has fixed length L and carries specified tensile force P. Cross-sectional area can be varied continuously. A stiffness limit on elastic extension is active, while stress and all other limits are inactive. Let density be ρ, Young’s modulus E and price per unit mass c. Which material index should be maximized to minimize material cost?',
      correct:3,
      options:[
        {text:'E/ρ',feedback:'This minimizes mass for the stated extension constraint. Different prices per unit mass also enter the cost comparison.'},
        {text:'Strength divided by cρ',feedback:'Strength is inactive here. The required section is set by elastic extension.'},
        {text:'√E divided by cρ',feedback:'The square-root dependence arises in some bending problems. A straight tensile link has stiffness proportional to area.'},
        {text:'E divided by cρ',feedback:'The minimum area is inversely proportional to E. Multiplying by length, density and price gives cost proportional to cρ/E.'},
      ],
      hint:'Express the least permitted area using the displacement limit, then substitute it into cost equal to unit price times mass.',
      solution:[
        {text:'At the active limit the required area is set by axial compliance.',math:String.raw`A=P L/(E\delta_{\max})`},
        {text:'A constant factor contains the load, length and displacement constraint. The material cost factor is cρ/E.',math:String.raw`C=c\rho LA=\frac{P L^2}{\delta_{\max}}\frac{c\rho}{E}`},
      ],
      check:'If the section were selected from discrete stock sizes, a real part could miss this continuous optimum. Each available size would need its own constraint check.',
    }},
    {week:'02',task:discrete({
      kind:'number',
      prompt:'A cubic crystal has lattice edge 0.420 nm. A measured plane spacing is 0.140 nm. Assume the plane indices obey the ordinary cubic spacing relation. If h = 2 and k = 2, find the nonnegative third index ℓ.',
      label:'Third index ℓ', unit:'count', value:1, abs:0.001,
      slips:[
        {value:3,feedback:'This is the length of the index vector. Its first two components already account for eight units of squared length.'},
        {value:0,feedback:'A zero third index would give squared norm eight rather than the value implied by the measured spacing.'},
      ],
      hint:'Square the ratio of lattice edge to interplanar spacing. Subtract the two known squared indices before choosing the nonnegative root.',
      solution:[
        {text:'The reciprocal-spacing relation fixes the squared index length.',math:String.raw`h^2+k^2+\ell^2=(a/d)^2=(0.420/0.140)^2=9`},
        {text:'Only one squared unit remains after removing both contributions of 2².',math:String.raw`\ell=\sqrt{9-4-4}=1`},
      ],
      check:'The plane (221) has the stated spacing. Spacing alone would not uniquely select this plane without the supplied first two indices.',
    },{count:['index','Miller index']})},
    {week:'03',task:{
      kind:'number',
      prompt:'Elongated grains fill a region of volume 2.00 cm³ as identical rectangular boxes, 8.00 μm by 12.0 μm by 24.0 μm. Use the boundary area per unit volume of a periodic array and neglect edge effects. Find the total internal boundary area in the region, counting each shared face once.',
      label:'Boundary area', unit:'m²', value:0.5, abs:0.001,
      slips:[
        {value:1,feedback:'That counts each interface once from either grain. A single boundary has two owners.'},
        {value:0.75,feedback:'A cube of side 8 μm would give this answer. The elongated boxes have fewer interfaces perpendicular to the two longer directions.'},
      ],
      hint:'Treat each family of parallel interfaces separately. Count faces per length measured normal to that family.',
      solution:[
        {text:'One box has two faces of each area. Counting this whole surface for every box would count each internal boundary from both adjacent grains.',math:String.raw`S_{\rm assigned}=\tfrac12(2ab+2bc+2ca)`},
        {text:'Each box contributes one face per direction after shared faces are divided by two.',math:String.raw`S_V=\frac{ab+bc+ca}{abc}=\frac1a+\frac1b+\frac1c`},
        {text:'Convert the volume to m³ and each inverse spacing to m⁻¹.',math:String.raw`S=(2.00\times10^{-6})(10^6)(1/8+1/12+1/24)=0.500\ \mathrm{m^2}`},
      ],
      check:'The interfaces normal to the shortest edge contribute half the total area. If all edges matched, the expression would reduce to three divided by that edge.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A slip system has plane normal [1, 1, 1] and slip direction [1, −1, 0] in a cubic crystal. A uniaxial tensile load points along [1, 1, 1]. Which statement describes the resolved shear stress?',
      correct:1,
      options:[
        {text:'It equals the axial stress because the plane normal is parallel to the load.',feedback:'The first projection is one, but the direction of slip lies perpendicular to the load.'},
        {text:'It vanishes because the plane carries normal traction with no tangential component.',feedback:'The slip direction is perpendicular to the plane normal. With the load along that normal the tangential component vanishes.'},
        {text:'It equals half the axial stress because this direction maximizes the Schmid factor.',feedback:'The maximum value requires a special pair of projections. A valid in-plane direction can still receive zero shear.'},
        {text:'The calculation is invalid because the slip direction is outside the plane.',feedback:'The direction dot product with [1, 1, 1] is 1 − 1 + 0 = 0. It lies in the plane.'},
      ],
      hint:'Check the slip direction against the plane normal. Then project the applied uniaxial stress onto both directions.',
      solution:[
        {text:'The direction lies in the plane, and the tensile axis e is parallel to n.',math:String.raw`\mathbf e\cdot\mathbf n=1,\qquad\mathbf e\cdot\mathbf s=(1-1+0)/\sqrt6=0`},
        {text:'The resolved component is the product of the two projections and the tensile stress.',math:String.raw`\tau_R=\sigma(1)(0)=0`},
      ],
      check:'This is a statement about the specified system. Other planes and directions in the same crystal could carry shear.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A one-dimensional diffusion profile near x = 0 is measured as shown, with x in meters and c in mol/m³. Diffusivity is constant at 5.0 × 10⁻¹⁰ m²/s and there are no sources. Find the instantaneous concentration rate at the origin.',
      math:String.raw`c(x)=12+400x-3.0\times10^6x^2`,
      label:'Concentration rate', unit:'mol/(m³·s)', value:-0.003, abs:0.000004,
      slips:[
        {value:-0.0015,feedback:'The second derivative of a quadratic has a factor of two.'},
        {value:-2e-7,feedback:'That is the numerical value of the local flux in mol/(m²·s). The accumulation rate depends on the flux gradient.'},
      ],
      hint:'Combine Fick’s first law with local conservation. At constant diffusivity the concentration rate depends on curvature.',
      solution:[
        {text:'The source-free balance is minus the derivative of flux. For constant D it reduces to the diffusion equation.',math:String.raw`J=-D c_x,\qquad c_t=-J_x=D c_{xx}`},
        {text:'The linear gradient contributes to flux but vanishes on the second derivative.',math:String.raw`c_t=(5.0\times10^{-10})(-6.0\times10^6)=-0.00300\ \mathrm{mol/(m^3\,s)}`},
      ],
      check:'Negative curvature makes the concentration fall locally despite a nonzero gradient. A linear profile alone would give nonzero flux and zero accumulation.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'Just above its eutectic temperature, a binary alloy has 40% liquid of composition 55% B and 60% primary α of composition 15% B. During the eutectic reaction, that liquid transforms completely to α of 15% B and β of 75% B. All percentages are by mass. Ignore subsequent redistribution. Find the fraction of the whole specimen that is newly formed eutectic α, expressed as a percentage.',
      label:'New α fraction', unit:'%', value:40/3, abs:0.025,
      slips:[
        {value:100/3,feedback:'This is the α percentage within the converted liquid. Use the fraction of the original specimen that entered the reaction.'},
        {value:220/3,feedback:'This includes the primary α that existed before the reaction. The requested fraction forms during the reaction only.'},
      ],
      hint:'Apply the lever rule within the last liquid packet first. Then express its α contribution on the basis of the whole specimen.',
      solution:[
        {text:'Take just one gram of the final liquid before transformation. If x grams become α, the remaining 1 − x grams become β. The primary α sits outside this balance.',math:String.raw`0.15x+0.75(1-x)=0.55`},
        {text:'The fraction of α within the eutectic packet follows from the B balance.',math:String.raw`f_{\alpha|E}=(75-55)/(75-15)=1/3`},
        {text:'Only 40% of the specimen was liquid when this reaction began.',math:'f_{\\alpha,\\rm new}=0.40\\left(\\frac13\\right)\\approx13.333\\%'},
      ],
      check:'Total α is 73.333% and β is 26.667%. Combining those with 15 and 75% B gives 31% B overall, matching the initial mixture.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A transformation chart records 5% and 95% transformed at 2 and 18 s during an isothermal hold at 570 °C. A different trace passes through 570 °C six seconds after continuous cooling starts at the same initial austenite condition. Which conclusion follows from these data alone?',
      correct:0,
      options:[
        {text:'The hold timings leave the fraction at the crossing undetermined.',feedback:'The fraction depends on the temperature history. A time measured at a fixed temperature does not describe that path.'},
        {text:'At six seconds the log-time midpoint gives 50% transformation during cooling.',feedback:'Six seconds is the log-time midpoint of this hold interval. That position does not determine the transformed fraction even during a hold.'},
        {text:'At the crossing, the two hold readings bound the fraction between 5% and 95%.',feedback:'Those limits describe a specimen held at 570 °C, whereas the other specimen reaches the temperature at six seconds.'},
        {text:'At the crossing, a two-second delay begins before transformation can start.',feedback:'The specimen continues to cool after the crossing. The induction time recorded at constant temperature need not apply.'},
      ],
      hint:'Identify what starts each clock and what happens to temperature after it starts.',
      solution:[
        {text:'Six seconds lies midway on the logarithmic axis of the hold record.',math:String.raw`\sqrt{(2)(18)}=6\ \mathrm s`},
        {text:'The other clock includes time at higher temperatures. A matched continuous cooling record or path-dependent kinetic law is needed to assign a fraction.'},
      ],
      check:'A time axis tells where to read the chart. Its spacing alone supplies no interpolation rule for transformation fraction.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'An axial specimen 0.55 m long must have stiffness at least 14 MN/m. Its longitudinal modulus is 70 GPa and density is 2600 kg/m³. Available solid circular diameters are 10, 12 and 14 mm. Neglect end effects. Find the minimum specimen mass among those meeting the stiffness requirement.',
      label:'Mass', unit:'kg', value:2600*.55*Math.PI*.006**2, abs:0.0003,
      slips:[
        {value:0.1573,feedback:'That is the continuous-area bound. Select a listed diameter before computing mass.'},
        {value:2600*.55*Math.PI*.007**2,feedback:'The largest stock meets the requirement but a smaller listed diameter does too.'},
      ],
      hint:'Work out the required area in mm², compare the disk areas and convert to m² only for the mass calculation.',
      solution:[
        {text:'The required stiffness sets the area threshold.',math:String.raw`A\ge \frac{kL}{E}=\frac{(14\times10^6)(0.55)}{70\times10^9}\ \mathrm{m^2}=1.10\times10^{-4}\ \mathrm{m^2}=110\ \mathrm{mm^2}`},
        {text:'Ten millimeters gives 78.54 mm². Twelve gives 113.10 mm² and is the lightest feasible diameter.',math:String.raw`m=\rho L\pi r^2=2600(0.55)\pi(0.006)^2=0.16173\ \mathrm{kg}`},
      ],
      check:'The selected stiffness is 14.39 MN/m. The slightly heavier mass than the continuous bound is the cost of the available size increments.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'The same indexed diffraction peak from a cubic phase shifts from 2θ = 46.0° to 45.8° after a specimen is heated under load. Wavelength and instrument calibration stay fixed. The specimen can expand thermally. What does this measurement establish?',
      correct:2,
      options:[
        {text:'The spacing sampled along the scattering direction decreased.',feedback:'The decrease in angle reduces its sine. The spacing must increase at fixed order and wavelength.'},
        {text:'Axial tensile stress increased during the measurement.',feedback:'A thermal expansion could also increase the spacing. The measurement direction and reference state matter.'},
        {text:'The spacing sampled along the scattering direction increased.',feedback:'Bragg’s relation fixes the direction of change. A stress-free spacing at the same temperature would help separate the contributions.'},
        {text:'The cell expanded by the same fraction along all three axes.',feedback:'One spacing is a directional observation. Applied load can distort a previously cubic lattice.'},
      ],
      hint:'Compare the sines of the two Bragg angles. Then identify everything that might change the spacing.',
      solution:[
        {text:'At fixed wavelength and order, the spacing ratio is the inverse sine ratio.',math:String.raw`\frac{d_2}{d_1}=\frac{\sin 23.0^\circ}{\sin22.9^\circ}>1`},
        {text:'Expansion and elastic strain can both contribute. The experiment supplies only one directional shift.'},
      ],
      check:'An unloaded heated specimen with the same shift is consistent with these readings. Mechanical stress cannot be determined uniquely.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A fit to a single alloy in one processing condition gives yield stresses 230 MPa at 36 μm and 290 MPa at 9 μm. Within this grain-size interval use the stated relation. At what mean size does the fitted stress reach 270 MPa? Use d in μm.',
      math:String.raw`\sigma_y=\sigma_0+k d^{-1/2}`,
      label:'Mean size', unit:'μm', value:12.96, abs:0.025,
      slips:[
        {value:18,feedback:'That linearly interpolates in grain size. The fitted stress is linear in the inverse square root.'},
        {value:3.6,feedback:'That is the square root of the mean size expressed using micrometers. Square once more.'},
      ],
      hint:'Interpolate the variable that actually appears linearly in the supplied law.',
      solution:[
        {text:'The target lies two thirds of the way from 230 to 290 MPa.',math:String.raw`d^{-1/2}=\tfrac16+\frac{270-230}{290-230}\left(\tfrac13-\tfrac16\right)=\tfrac5{18}`},
        {text:'Invert and square to recover the grain size.',math:String.raw`d=(18/5)^2=12.96\ \mathrm{\mu m}`},
      ],
      check:'The limiting fit is 170 + 360/√d in MPa with d in μm. Substituting 12.96 gives exactly 270 MPa inside the calibration interval.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A batch of 3.00 kg contains 24% B by mass. It is mixed with pure B without loss. At the chosen hold temperature the two equilibrium phase compositions are 18% B and 68% B by mass. How much pure B must be added to put 60% of the final mass into the richer phase?',
      label:'Added mass', unit:'kg', value:(.48-.24)*3/.52, abs:0.002,
      slips:[
        {value:0.72,feedback:'The added B increases the total mass as well as the B inventory. Retain the new denominator.'},
        {value:2.7,feedback:'That targets 60% B overall. The 60% refers to the mass of the richer phase.'},
      ],
      hint:'Find the overall composition of the desired equilibrium mixture before setting up the addition balance.',
      solution:[
        {text:'The desired mixture contains 40% lean phase and 60% rich phase.',math:String.raw`c_f=0.40(0.18)+0.60(0.68)=0.48`},
        {text:'An addition x increases the B inventory and total mass by the same amount.',math:String.raw`0.72+x=0.48(3+x)\quad\Rightarrow\quad x=0.72/0.52=1.3846\ \mathrm{kg}`},
      ],
      check:'The host mass remains 2.28 kg. At 52% host the mixture weighs 4.3846 kg, matching the addition balance.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A steel model contains 64% pearlite and 36% proeutectoid ferrite by mass. Within pearlite, the mean carbon content is 0.76 wt% and its only phases are ferrite of 0.02 wt% carbon and cementite of 6.67 wt% carbon. Find the total ferrite mass percentage of the steel.',
      label:'Ferrite fraction', unit:'%', value:36+64*(6.67-.76)/(6.67-.02), abs:0.025,
      slips:[
        {value:36,feedback:'This leaves out ferrite inside the pearlite.'},
        {value:100*(6.67-.76)/(6.67-.02),feedback:'This is the ferrite percentage within pearlite alone. The rest of the steel is already ferrite.'},
      ],
      hint:'Track cementite first. All of it lies inside one constituent in this model.',
      solution:[
        {text:'Apply carbon conservation within pearlite to find its cementite fraction.',math:'f_{\\theta|P}=\\frac{0.76-0.02}{6.67-0.02}\\approx0.11128'},
        {text:'Only 64% of the steel is pearlite. All mass outside cementite is ferrite.',math:'f_\\alpha=1-0.64 f_{\\theta|P}\\approx92.878\\%'},
      ],
      check:'The total exceeds the proeutectoid 36% because most pearlite is also ferrite by mass. Pearlite is a mixture of phases.',
    }},
  ],
} satisfies Assessment
