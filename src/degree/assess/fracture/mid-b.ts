import {reported} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Failure analysis and reliability · Midterm B', minutes:100,
  description:'Test competing explanations for observations on teaching specimens. Distinguish an elastic screening calculation from a verified failure mechanism.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'In a synthetic test chronology clock A runs 3.0 to 3.4 s ahead of a shared reference and clock B runs 0.4 to 0.6 s behind it. A records first visible damage at 54.0 s. B records a stop at 51.6 s. Assume independent bounded offsets and no other timing errors. Find the smallest possible time from first visible damage to the stop.',
      label:'Minimum interval', unit:'s', value:1, abs:0.005,
      slips:[
        {value:1.6,feedback:'This pairs the earliest damage time with the latest stop. The question asks for the smallest possible gap.'},
        {value:-2.4,feedback:'The raw timestamps lie on different clocks. Correct both to the shared reference before subtracting.'},
      ],
      hint:'Translate both records to reference-time intervals, then choose the closest admissible event times.',
      solution:[
        {text:'Convert both observations to the common reference time before asking how close the events could be. A clock running ahead shows a larger reading for the same instant. A lagging clock shows a smaller one.',math:String.raw`t_A=t_{\rm ref}+\delta_A,\qquad t_B=t_{\rm ref}-\delta_B,\quad \delta_A,\delta_B>0`},
        {text:'Clock A is ahead, so damage lies in [50.6,51.0] s. Clock B is behind, so the stop lies in [52.0,52.2] s.',math:String.raw`t_D=54.0-\delta_A,\qquad t_S=51.6+\delta_B`},
        {text:'Use latest damage and earliest stop.',math:String.raw`\Delta t_{\min}=52.0-51.0=1.0\ \mathrm s`},
      ],
      check:'The records establish order under the stated bounds. They cannot time an earlier hidden initiation from first visibility alone.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A teaching specimen has gross area 80 mm². Immediately before final separation, an independently mapped earlier crack left 30 mm² intact. The recorded final force was 12 kN and a matched uniaxial reference strength is 350 MPa. In a uniform average-stress comparison only, which inference is warranted?',
      correct:1,
      options:[
        {text:'Average stress on the gross section exceeds 350 MPa.',feedback:'The gross stress is 12 000/80 = 150 MPa, below 350 MPa.'},
        {text:'Average stress on the remaining section exceeds 350 MPa.',feedback:'The intact ligament average is 400 MPa while the original gross average is 150 MPa.'},
        {text:'The final load identifies the mechanism that initiated the crack.',feedback:'Final ligament loading does not reconstruct the earlier initiation conditions.'},
        {text:'Gross stress below 350 MPa excludes overload on the ligament.',feedback:'A reduced load-bearing area changes the average stress on the material that remains.'},
      ],
      hint:'Compare the same load using both section areas and separate terminal overload from earlier damage.',
      solution:[
        {text:'Evaluate the two averages.',math:String.raw`\sigma_g=12000/80=150,\qquad \sigma_{\rm lig}=12000/30=400\quad\mathrm{MPa}`},
        {text:'Only the ligament average is above the assigned value. This supports a simplified terminal-load explanation while leaving the origin of earlier damage unresolved.'},
      ],
      check:'An actual crack-tip field and multiaxial ligament deformation may differ from this uniform-stress comparison.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A linear opening model with constant geometry factor gives intensity 18 MPa·√m at a measured edge depth of 2.0 mm and a specified tensile stress. For a comparison specimen at the same stress, the measured intensity is 27 MPa·√m. Assume the same geometry factor over the 1 to 6 mm interval. What depth is indicated?',
      label:'Edge depth', unit:'mm', value:4.5, abs:0.005,
      slips:[
        {value:3,feedback:'This scales depth directly with intensity. At fixed stress, intensity grows with the square root of depth.'},
        {value:2*(18/27)**2,feedback:'The larger intensity corresponds to a larger depth, not a smaller one. Check the order of the ratio.'},
      ],
      hint:'Take a ratio of two intensities with common stress and geometry.',
      solution:[
        {text:'The common normalization drops out.',math:String.raw`\frac{K_2}{K_1}=\sqrt{\frac{a_2}{a_1}}`},
        {text:'Square the intensity ratio and scale the known depth.',math:String.raw`a_2=2.0(27/18)^2=4.50\ \mathrm{mm}`},
      ],
      check:'The estimated depth is inside the stated calibration interval. A changing geometry factor would invalidate direct ratio scaling.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A linearly elastic laboratory coupon has thickness 10 mm. At one crack length, measured compliance changes by 0.40 μm/N for each millimeter of advance. With applied load 300 N, find the energy release rate for the supplied compliance formula. Use one projected extension area B da.',
      math:String.raw`G=\frac{P^2}{2B}\frac{dC}{da}`,
      label:'Release rate', unit:'J/m²', value:1800, abs:1,
      slips:[
        {value:1.8,feedback:'The measured compliance slope is per millimeter of advance. Convert that denominator to meters as well.'},
        {value:3600,feedback:'The linear strain-energy relationship supplies a factor of one half.'},
      ],
      hint:'Convert the derivative to inverse newtons and thickness to meters before substituting.',
      solution:[
        {text:'The slope uses two different length units.',math:String.raw`\frac{dC}{da}=\frac{0.40(10^{-6})}{10^{-3}}=4.0\cdot10^{-4}\ \mathrm{N^{-1}}`},
        {text:'Use the current load and thickness.',math:String.raw`G=\frac{300^2}{2(0.010)}(4.0\cdot10^{-4})=1800\ \mathrm{J/m^2}`},
      ],
      check:'For a small additional millimeter at the local derivative, the energy change scale is 0.018 J over 10⁻⁵ m² of projected area.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'Two signed stress records at the same material point have extrema (−80,+160) MPa and (+20,+260) MPa. Use the fatigue convention that cycle mean is the midpoint of the extrema. Which statement follows before applying any material-specific fatigue relation?',
      correct:0,
      options:[
        {text:'The mean increases by 100 MPa and the amplitude stays at 120 MPa.',feedback:'Each range is 240 MPa and the second cycle is shifted upward by 100 MPa.'},
        {text:'The mean and amplitude are both 120 MPa in both records.',feedback:'Half the range defines amplitude. The mean uses the sum of signed extrema.'},
        {text:'The second record adds 100 MPa to the first record’s amplitude.',feedback:'A translation of both extrema leaves the range unchanged.'},
        {text:'The two 240 MPa ranges imply equal lives to the fatigue endpoint.',feedback:'A fatigue relation can also depend on the mean stress, load ratio and other matched conditions.'},
      ],
      hint:'Compute the signed midpoint and half-range for each record independently.',
      solution:[
        {text:'Use two different combinations of the extrema.',math:String.raw`\sigma_m=(\sigma_{\max}+\sigma_{\min})/2,\quad\sigma_a=(\sigma_{\max}-\sigma_{\min})/2`},
        {text:'Both extrema move up by the same 100 MPa. The common shift survives when the extrema are added and vanishes when they are subtracted. An added steady stress changes the cycle mean without changing the amplitude.'},
        {text:'The two midpoints are 40 and 140 MPa. Both half-ranges are 120 MPa, but a shared life is not established.'},
      ],
      check:'The stress ratios are −0.50 and about +0.077, another indication that the conditions differ.',
    }},
    {week:'06',task:reported({
      kind:'number',
      prompt:'A stabilized uniaxial coupon loop has total strain range 0.012 and stress range 720 MPa. The elastic unloading modulus is 180 GPa. Find the plastic strain amplitude in microstrain, using total strain amplitude equal to elastic plus plastic amplitude.',
      label:'Plastic strain amplitude', unit:'με', value:4000, abs:1,
      slips:[
        {value:8000,feedback:'This is the plastic strain range. The requested amplitude is half that range.'},
        {value:2000,feedback:'This is the elastic amplitude from half the stress range divided by modulus. Subtract it from total amplitude.'},
      ],
      hint:'Put both measured ranges on the same half-range basis before subtraction.',
      solution:[
        {text:'The elastic amplitude uses the unloading slope.',math:String.raw`\varepsilon_{a,e}=720/[2(180000)]=0.002`},
        {text:'Subtract from total amplitude.',math:String.raw`\varepsilon_{a,p}=0.012/2-0.002=0.004=4000\ \mu\varepsilon`},
      ],
      check:'The 4000 microstrain plastic and 2000 microstrain elastic contributions recover the 6000 microstrain total amplitude.',
    },'length ratio')},
    {week:'07',task:{
      kind:'number',
      prompt:'An edge crack in a simulated coupon starts at depth a = 2.00 mm. A planned observation ends at 5.00 mm or when the intensity range first reaches 12 MPa·√m, whichever comes first. The fit below applies from 7 to 12 MPa·√m inclusive. Use a in meters, ΔK in MPa·√m and the given coefficient for growth in m per cycle. Duty stays fixed and no other endpoint intervenes. Estimate the propagation duration in load cycles up to that stopping point.',
      math:'\\frac{da}{dN}=2\\times10^{-11}(\\Delta K)^4,\\qquad \\Delta K=100\\sqrt{\\pi a}',
      label:'Propagation cycles', unit:'load cycles', value:14277.8693069806, abs:5,
      slips:[
        {value:15198.177546350666, feedback:'Integrating to 5 mm would extend the model beyond the stated upper intensity limit. Compare the two possible stopping depths.'},
        {value:32722.46606917463, feedback:'This duration fits growth frozen at its initial rate. The fourth power of the intensity range makes growth accelerate with depth.'},
      ],
      hint:'Find the depth at the upper calibration limit before setting the integration bounds. Check that the starting point lies inside the fit.',
      solution:[
        {text:'The intensity range rises from 7.93 MPa·√m at 2 mm to a projected 12.53 MPa·√m at 5 mm. The calibration boundary is reached first.', math:'a_*=\\frac{(12/100)^2}{\\pi}=0.00458366\\ \\mathrm m'},
        {text:'Substitution makes the rate proportional to depth squared. Integrate the reciprocal rate using the unrounded endpoint.', math:'N=\\frac{1}{2\\times10^{-11}(100)^4\\pi^2}\\int_{0.002}^{a_*}\\frac{da}{a^2}'},
        {text:'The smaller depth has the larger reciprocal. Subtract in that order to obtain a positive duration.', math:'N=\\frac{1/0.002-1/a_*}{0.002\\pi^2}\\approx14\\,278\\ \\text{cycles}'},
      ],
      check:'The rate rises throughout the observation. Freezing it at the first or last value gives about 32,722 or 6,230 cycles respectively, bracketing the integral. Growth beyond the stop would require further evidence.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'Two competing explanations for progressive drift in a classroom test are a moving sensor bracket and permanent change in a specimen. The apparatus is still assembled. Which immediate evidence strategy can best separate these accounts without first destroying the original alignment?',
      correct:3,
      options:[
        {text:'Remove and remount the sensor, then use the new zero as the historical reference.',feedback:'Remounting changes the suspected bracket condition before it has been documented.'},
        {text:'Replace the specimen and infer the original mechanism from the next specimen’s outcome.',feedback:'A replacement changes specimen conditions and may disturb alignment at the same time.'},
        {text:'Smooth the historical trace until one event dominates the record.',feedback:'Smoothing can change apparent timing and does not establish which physical coordinate moved.'},
        {text:'Check both locations against a stable datum before disassembly.',feedback:'Separate records of both coordinates can discriminate sensor motion from specimen change while preserving the original configuration.'},
      ],
      hint:'Identify the independent observations each proposed cause predicts.',
      solution:[
        {text:'Bracket motion should appear in its own position relative to a stable reference. Specimen deformation should also be observable through a separate measurement path.'},
        {text:'Record the existing state and timing before changing the setup. Preserve the raw data and note any resolution limits that prevent a firm conclusion.'},
      ],
      check:'Both effects can coexist. An independent datum lets the report bound each contribution instead of forcing a single cause.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A synthetic uniaxial tensile coupon had a 6 mm thickness and an initially intact width of 20 mm. A cross section now has a 7 mm deep through-thickness edge crack. Under a recorded 15.6 kN tension, estimate the average stress on the remaining ligament only. Assume uniform sharing over that rectangle.',
      label:'Ligament stress', unit:'MPa', value:200, abs:0.02,
      slips:[
        {value:130,feedback:'That is the stress based on the original uncracked area. The remaining width is smaller.'},
        {value:15600/42,feedback:'This uses the area of the cracked region. Load is carried by the remaining material.'},
      ],
      hint:'Subtract the cracked width before forming the load-bearing area.',
      solution:[
        {text:'The remaining rectangle is 13 mm by 6 mm.',math:String.raw`A_{\rm lig}=(20-7)6=78\ \mathrm{mm^2}`},
        {text:'Divide the tensile load by this area.',math:String.raw`\sigma_{\rm lig}=15600/78=200\ \mathrm{MPa}`},
      ],
      check:'The estimate exceeds the original 130 MPa gross value. It is an average over intact material and does not resolve the near-tip stress.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'For an illustrative plane-stress opening field use K = 36 MPa·√m and a yield scale of 480 MPa. Find the distance in mm at which the supplied elastic axial stress estimate reaches that yield scale. Treat it as a comparison length only.',
      math:String.raw`\sigma(r)=K/\sqrt{2\pi r}`,
      label:'Comparison length', unit:'mm', value:1000/(2*Math.PI)*(36/480)**2, abs:0.002,
      slips:[
        {value:1000/Math.PI*(36/480)**2,feedback:'The given near-tip field has 2πr under the square root. Keep the factor of two on inversion.'},
        {value:1000/(2*Math.PI)*(36/480),feedback:'The length follows from squaring the ratio of intensity and stress.'},
      ],
      hint:'Set the elastic estimate equal to the stated yield scale and isolate r in meters.',
      solution:[
        {text:'The ratio K divided by yield has dimensions square root of length.',math:String.raw`r=\frac{1}{2\pi}\left(\frac{36}{480}\right)^2=0.00089525\ \mathrm m`},
        {text:'Convert to 0.895 mm and compare only with lengths defined on a consistent geometric basis.'},
      ],
      check:'This axial field estimate does not describe the complete shape or extent of a plastic zone.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'Two classroom fatigue histories each contain four fully specified cycles at levels H and L, with matched lives of 2,000 and 8,000 cycles respectively. A runs H, L, L, H. B runs L, H, H, L. At an observation cut in each record, exactly two cycles and the first half of cycle three have elapsed. Count that open half as 0.5 of its listed cycle in the linear Miner sum. How do the damage estimates compare at the cut and at the end of each four-cycle record?',
      correct:2,
      options:[
        {text:'A is higher at the cut. The completed totals agree.',feedback:'The first two cycles give equal sums. A then starts a longer-life L cycle, so its extra half contributes less.'},
        {text:'The estimates agree at the cut and at completion.',feedback:'This comparison would hold if the cut stopped at the end of cycle two. The rule also counts half of the next cycle.'},
        {text:'B is higher at the cut. The completed totals agree.',feedback:'B has an open half of H where A has an open half of L. Each completed history still contains two cycles of each type.'},
        {text:'B is higher at the cut and remains higher at completion.',feedback:'The fourth cycle restores equal counts by level. Linear accumulation has no order correction for two fully matched records.'},
      ],
      hint:'Tabulate H and L exposures separately at the cut. Complete the open cycle only once when you later compute each full total.',
      solution:[
        {text:'Both records begin with one H and one L in opposite order. Only the two open halves differ at the cut.',math:String.raw`D_B-D_A=\frac12\left(\frac1{2000}-\frac1{8000}\right)=0.0001875`},
        {text:'After four cycles the two count vectors coincide. Each Miner sum then uses exactly two of each level.',math:String.raw`D_A=D_B=\frac2{2000}+\frac2{8000}=0.00125`},
      ],
      check:'At the cut A gives 0.0006875 and B gives 0.000875. The agreement at completion follows from this summation convention. Physical sequence effects would require other evidence.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A smooth-coupon stress–life curve is indexed by equivalent fully reversed amplitude. A classroom model supplies nominal amplitude 90 MPa, nominal tensile mean 100 MPa, ultimate stress parameter 500 MPa, concentration factor 2.0 and notch sensitivity 0.60. Apply the fatigue factor to amplitude only and use the nominal mean in the stated correction. Find the equivalent amplitude.',
      math:String.raw`K_f=1+q(K_t-1),\qquad S_{\rm eq}=\frac{K_f\sigma_a}{1-\sigma_m/S_u}`,
      label:'Equivalent amplitude', unit:'MPa', value:180, abs:0.02,
      slips:[
        {value:144,feedback:'This includes the fatigue concentration but leaves out the specified mean-stress correction.'},
        {value:225,feedback:'The elastic concentration is 2.0. Use the sensitivity-adjusted fatigue factor for the amplitude.'},
      ],
      hint:'Calculate the fatigue factor and mean correction as separate terms before combining them.',
      solution:[
        {text:'The assigned notch sensitivity gives a fatigue factor of 1.6.',math:String.raw`K_f=1+0.60(2-1)=1.60`},
        {text:'Use the prescribed nominal mean directly.',math:String.raw`S_{\rm eq}=1.60(90)/(1-100/500)=180\ \mathrm{MPa}`},
      ],
      check:'With zero tensile mean the equivalent amplitude would be 144 MPa. This calculation relies on the stated smooth reference curve and correction convention.',
    }},
  ],
} satisfies Assessment
