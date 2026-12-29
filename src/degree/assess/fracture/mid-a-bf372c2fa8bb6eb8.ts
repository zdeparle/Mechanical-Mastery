import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Failure analysis and reliability · Midterm A', minutes:100,
  description:'Reconstruct events in synthetic classroom records and compare elastic, stress–life and crack-growth models. Use the assigned coupon data only over their stated intervals.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'Two synchronized records from a classroom fatigue tester place the first loss of measured stiffness in the interval [12.4,12.9] s and the drive current spike in [12.7,13.0] s. All timing uncertainty is included in those bounds. Which conclusion is supported?',
      correct:2,
      options:[
        {text:'The stiffness loss occurred first because its midpoint is earlier.',feedback:'Interval midpoints are estimates. A spike at 12.7 s and loss at 12.9 s would reverse that order.'},
        {text:'The current spike caused the loss because both events overlap.',feedback:'Timing overlap establishes neither event order nor a causal mechanism.'},
        {text:'Either event could occur first within these timing bounds.',feedback:'Both orderings fit the overlap between 12.7 and 12.9 s.'},
        {text:'The overlap establishes that the events were simultaneous.',feedback:'Intersecting bounds permit equal times and unequal times.'},
      ],
      hint:'Construct one admissible pair of event times for each possible order.',
      solution:[
        {text:'A loss at 12.5 s followed by a spike at 12.9 s fits the records. A spike at 12.7 s followed by loss at 12.8 s also fits.'},
        {text:'A shared trigger or higher-resolution independent record could narrow the event order. Causal interpretation would still require a physical explanation.'},
      ],
      check:'An ordered pair of disjoint intervals could establish precedence even without a precise timestamp for either event.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'For a teaching coupon immediately before final separation, the force is bounded by 11 to 13 kN and the intact ligament area by 42 to 50 mm². Use uniform uniaxial tension over the intact area and allow all endpoint combinations. Find the upper bound on the average tensile stress in that ligament.',
      label:'Upper stress', unit:'MPa', value:13000/42, abs:0.1,
      slips:[
        {value:260,feedback:'At fixed force the smaller intact area gives the larger stress. Use the adverse area endpoint.'},
        {value:12000/46,feedback:'Midpoint force and area give a nominal estimate, not an upper bound.'},
      ],
      hint:'Determine which direction each positive quantity moves the ratio force over area.',
      solution:[
        {text:'Average ligament stress is force divided by intact area. Increasing force raises this average. Increasing area lowers it. Since all combinations are allowed, reverse the choices of area endpoints when bounding the ratio.',math:String.raw`\frac{P_{\min}}{A_{\max}}\le\sigma_{\rm avg}\le\frac{P_{\max}}{A_{\min}}`},
        {text:'Largest force and smallest remaining area give the maximum stress.',math:String.raw`\sigma_{\max}=13\,000/42=309.52\ \mathrm{N/mm^2}`},
        {text:'One newton per square millimeter equals one megapascal. The upper bound on this average is 309.52 MPa.'},
      ],
      check:'The lower bound is 11 000/50 = 220 MPa. Both limits concern average stress. Neither resolves the local field at the crack tip or proves where damage began.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A synthetic central through-crack record gives a total end-to-end length of 5.0 mm. The supplied geometry calibration uses half-length a and a remote stress of 130 MPa. Find the opening intensity with Y = 1.12, using meters for a.',
      math:String.raw`K_I=Y\sigma\sqrt{\pi a}`,
      label:'Opening intensity', unit:'MPa·√m', value:1.12*130*Math.sqrt(Math.PI*.0025), abs:0.01,
      slips:[
        {value:1.12*130*Math.sqrt(Math.PI*.005),feedback:'This uses the full reported length. The supplied calibration takes the half-length.'},
        {value:1.12*130*Math.sqrt(Math.PI*2.5),feedback:'This numerical value corresponds to MPa times square-root millimeters. Convert a to meters or supply explicit matching units.'},
      ],
      hint:'Identify the dimension named by the calibration before placing a length inside the square root.',
      solution:[
        {text:'Convert the report to the model convention.',math:String.raw`a=(5.0/2)\ \mathrm{mm}=0.0025\ \mathrm m`},
        {text:'The coefficient Y is calibrated to the remote stress and half-length. The square root gives a length factor of √m. Using 2.5 directly would give MPa·√mm, a different unit with a different numerical value.',math:String.raw`\sqrt a=\sqrt{2.5\times10^{-3}\ \mathrm m}=0.050\sqrt{\mathrm m}`},
        {text:'Use the assigned remote stress once.',math:String.raw`K_I=1.12(130)\sqrt{\pi(0.0025)}=12.903\ \mathrm{MPa}\sqrt{\mathrm m}`},
      ],
      check:'Substituting total length instead would inflate the result by √2. This local intensity is distinct from a uniform tensile stress.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'In an ideal isotropic linear-elastic plane-strain coupon model, E = 200 GPa, Poisson ratio is 0.30 and the opening intensity is 40 MPa·√m. Find the energy release rate.',
      math:String.raw`G=K_I^2/E',\qquad E'=E/(1-\nu^2)`,
      label:'Energy release rate', unit:'J/m²', value:7280, abs:1,
      slips:[
        {value:8000,feedback:'This uses the plane-stress modulus E. Apply the assigned plane-strain factor.'},
        {value:8000/.91,feedback:'The effective modulus is larger in plane strain, so G is smaller for fixed K.'},
      ],
      hint:'Square the intensity in Pa·√m before dividing by the effective modulus in Pa.',
      solution:[
        {text:'Insert the plane-strain correction explicitly.',math:String.raw`G=\frac{(40\cdot10^6)^2(1-0.30^2)}{200\cdot10^9}`},
        {text:'The result is 7280 Pa·m, equivalent to 7280 J/m².'},
      ],
      check:'At the same intensity a plane-stress model gives 8000 J/m². The stated constraint reduces this number by 9%.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A stress–life curve was measured using the same notched geometry and surface finish as a proposed teaching coupon. It reports nominal stress amplitude based on gross area. The test and comparison cycles have the same stress ratio. What amplitude should be used to read that curve?',
      correct:0,
      options:[
        {text:'The matching nominal gross-area amplitude, within the curve’s stated range.',feedback:'The geometry and finish effects are already in the measured relationship at this stress definition.'},
        {text:'The nominal amplitude multiplied again by a fatigue notch factor.',feedback:'That would apply an additional notch penalty to data already measured with this notch.'},
        {text:'The elastic peak stress at the notch root from a different area reference.',feedback:'Switching stress definitions changes the horizontal comparison with the calibration.'},
        {text:'The full nominal stress range from minimum to maximum.',feedback:'The reported curve uses half-range amplitude. Reversal count and stress range serve different roles.'},
      ],
      hint:'Match geometry, finish, load ratio, stress definition and endpoint to the calibration before applying any correction.',
      solution:[
        {text:'Both the calibration and proposed comparison use the same notch and finish, so the measured life already reflects those features.'},
        {text:'Compute half the nominal gross-area stress range and compare at the matching stress ratio and endpoint. Document any condition that lies outside the tested range.'},
      ],
      check:'Corrections suitable for a smooth reference coupon can double count a feature already present in notched data.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A classroom variable-duty record contains 500 cycles at a high amplitude and 7500 cycles at a lower amplitude per block. Matched constant-amplitude tests gave 20 000 and 300 000 cycles respectively to the same endpoint. Use linear damage accumulation with reference sum 1. Find the model’s equivalent number of identical blocks from zero damage.',
      label:'Equivalent blocks', unit:'', value:20, abs:0.01,
      slips:[
        {value:40,feedback:'Each stress level contributes equal damage here. Including just one contribution doubles the predicted block count.'},
        {value:0.05,feedback:'This is the damage fraction in one block. Invert it to find the number of equal blocks for the reference sum.'},
      ],
      hint:'Divide each level’s applied cycles by its own endpoint life before adding.',
      solution:[
        {text:'The two terms contribute equally.',math:String.raw`D_b=500/20000+7500/300000=0.025+0.025=0.050`},
        {text:'Repeat the assigned block until the reference index is one.',math:String.raw`n_b=1/0.050=20`},
      ],
      check:'At twenty blocks each level contributes 0.5. The index does not represent sequence effects or a measured failure date.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A fitted teaching-coupon growth law reduces to da/dN = 6 × 10⁻⁵ a per cycle when a is in mm. The calibration covers 0.50 to 2.0 mm. Under unchanged duty, estimate cycles for growth from 0.50 to 2.0 mm. Treat N as continuous and report to the nearest cycle.',
      label:'Growth cycles', unit:'cycles', value:Math.log(4)/.00006, abs:0.51,
      slips:[
        {value:50000,feedback:'Using the starting rate throughout misses the acceleration as a increases.'},
        {value:12500,feedback:'Holding the final rate throughout understates the earlier slower portion.'},
      ],
      hint:'Separate the variables and integrate reciprocal growth rate over the supplied crack interval.',
      solution:[
        {text:'The inverse rate is proportional to 1/a.',math:String.raw`N=\int_{0.5}^{2.0}\frac{da}{6\cdot10^{-5}a}`},
        {text:'Use the dimensionless ratio of the endpoint lengths.',math:String.raw`N=\ln(2.0/0.50)/(6\cdot10^{-5})=23104.91`},
        {text:'Each doubling takes the same number of cycles because the fitted rate is proportional to depth. Two doublings take the crack from 0.50 to 2.0 mm. Round only their combined duration to the requested cycle.',math:String.raw`N=\frac{2\ln2}{6\times10^{-5}}\approx23\,105\ \text{cycles}`},
      ],
      check:'The modeled interval lies between estimates obtained by holding the initial or final rate constant. It does not cover earlier initiation.',
    }},
    {week:'01',task:discrete({
      kind:'number',
      prompt:'A drive logger records 960 shaft revolutions per minute for a 12-minute test. During 90 seconds within that interval the shaft continues to turn with the specimen disengaged. Each engaged shaft revolution produces two complete stress cycles at the observed point. Assume instantaneous engagement and no other exposure. How many complete loaded cycles occur?',
      label:'Loaded cycles', unit:'cycles', value:20160, abs:0,
      slips:[
        {value:23040,feedback:'This counts the 90-second disengaged period as loaded motion.'},
        {value:10080,feedback:'This counts engaged revolutions. The stated mechanism produces two stress cycles per revolution.'},
      ],
      hint:'Subtract the unloaded interval before mapping shaft motion to specimen exposure.',
      solution:[
        {text:'Engagement lasts 12 − 90/60 = 10.5 minutes.',math:String.raw`n_{\rm rev}=960(10.5)=10080`},
        {text:'Convert engaged shaft motion to complete stress cycles.',math:String.raw`n_{\rm cyc}=2(10080)=20160`},
      ],
      check:'The same count follows from 32 cycles per second for 630 engaged seconds.',
    },{count:['cycle','cycles','loaded cycles']})},
    {week:'02',task:{
      kind:'choice',
      prompt:'An educational fracture record shows a smooth region with nested bands beginning near one machined corner and a rough torn region over the remaining cross section. No high-resolution cycle record or validated band-to-cycle calibration exists. Which report is defensible?',
      correct:3,
      options:[
        {text:'Each visible band represents exactly one cycle, so the service life equals the band count.',feedback:'Bands may reflect changes in growth conditions across many cycles. A one-to-one timing relation is unverified.'},
        {text:'The rough region proves that a single overload initiated all damage.',feedback:'Final tearing may occur after earlier growth has reduced the remaining ligament.'},
        {text:'The smooth region proves the exact original defect size at installation.',feedback:'A fracture surface alone need not identify the size or date of the earliest defect.'},
        {text:'The corner is a possible origin for growth before the final tear.',feedback:'This account distinguishes stages without assigning exact cycle timing or a unique initiating cause.'},
      ],
      hint:'Separate observed surface features from proposed mechanisms and from a dated history.',
      solution:[
        {text:'Nested fronts are consistent with growth from the corner, while the remaining torn area is consistent with final ligament separation.'},
        {text:'Preserve the surfaces and compare the candidate origin with geometry, material records, loading chronology and independent observations before attributing cause.'},
      ],
      check:'A proposed growth direction can guide further examination without turning every band into a cycle count.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'For a synthetic edge-crack calibration assume a constant Y = 1.20 and tensile reference stress 155 MPa. The assigned opening intensity threshold is 25 MPa·√m. The relation is valid for 2 to 8 mm of edge depth. Find the model depth corresponding to that threshold.',
      math:String.raw`K=Y\sigma\sqrt{\pi a}`,
      label:'Threshold depth', unit:'mm', value:1000*(25/(1.2*155))**2/Math.PI, abs:0.005,
      slips:[
        {value:1000*(25/155)**2/Math.PI,feedback:'The geometry factor belongs inside the squared ratio.'},
        {value:1000*(25/(1.2*155))**2,feedback:'Squaring the intensity relation leaves π multiplying the crack depth. Divide by π.'},
      ],
      hint:'Isolate the square root of depth, square both sides, then convert from meters.',
      solution:[
        {text:'Solve the calibration for a.',math:String.raw`a=\frac{1}{\pi}\left(\frac{25}{1.20(155)}\right)^2=0.0057505\ \mathrm m`},
        {text:'The predicted 5.7505 mm falls inside the specified 2 to 8 mm calibration interval.'},
      ],
      check:'The depth varies inversely with the square of stress in this fixed-geometry-factor comparison. It is not a measured crack size.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'Two identical cracked, linearly elastic coupons start at the same positive tensile force and grip displacement. Compliance increases with crack length. One is kept at fixed force and the other at fixed grip displacement. What does a small increase in compliance do to the specimen held at fixed displacement?',
      correct:1,
      options:[
        {text:'Its applied force increases because the grips must supply extra deformation.',feedback:'At fixed displacement a more compliant specimen requires a smaller applied force.'},
        {text:'Its tensile force falls in inverse proportion to its compliance.',feedback:'Force is imposed displacement divided by compliance. The histories diverge as compliance changes.'},
        {text:'Its applied force remains fixed because the initial states were equal.',feedback:'Equal starting states do not impose both force and displacement along the growth path.'},
        {text:'Its energy release rate must be zero because no grip displacement occurs.',feedback:'Stored elastic energy can decrease and supply crack growth even without external motion.'},
      ],
      hint:'Use the definition of compliance and hold only the assigned control variable fixed.',
      solution:[
        {text:'At a fixed imposed displacement δ,',math:String.raw`P(a)=\delta/C(a),\qquad U(a)=\delta^2/[2C(a)]`},
        {text:'As compliance grows, load and elastic energy fall. The constant-force case still has external work as displacement grows.'},
      ],
      check:'At the initial common state the instantaneous energy release can agree. It is the subsequent loading path that differs.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A teaching dataset has stress amplitudes of 300 MPa at 10 000 cycles and 150 MPa at 1 000 000 cycles to first visible crack. The intervening relation is straight in log amplitude versus log cycles. Find the amplitude associated with 100 000 cycles on that same curve.',
      label:'Stress amplitude', unit:'MPa', value:Math.sqrt(300*150), abs:0.05,
      slips:[
        {value:225,feedback:'The arithmetic midpoint applies to a linear stress axis. Here both axes are logarithmic.'},
        {value:286.363636,feedback:'A direct line between the raw data pairs ignores the two logarithmic axes.'},
      ],
      hint:'Locate the target between the two lives on a logarithmic scale, then interpolate log amplitude.',
      solution:[
        {text:'The target is midway between 10⁴ and 10⁶ in log life.',math:String.raw`\ln S=\tfrac12(\ln300+\ln150)`},
        {text:'Take the exponential to recover the geometric mean.',math:String.raw`S=\sqrt{300(150)}=212.132\ \mathrm{MPa}`},
      ],
      check:'Equal decade steps give equal amplitude ratios. This estimate concerns the stated visible-crack endpoint only.',
    }},
  ],
} satisfies Assessment
