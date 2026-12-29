import figures from '../figures/fracture/09'
import type {Week} from '../types'

export default {
  figures,
  id:'09', title:'Environment, wear and time-dependent failure',
  question:'A seized bushing shows scoring, deposits and a cracked flange. Which observations can distinguish wear, environmental damage and time under load?',
  goals:['Estimate sliding wear from a calibrated coefficient and separate it from localized damage.','Use condition changes to test environmental cracking and section loss.','Evaluate creep exposure with an explicit temperature scale and model range.'],
  needs:['Hardness as a pressure','Exponential temperature dependence','Strain rate and exposure time'],
  workshop:'11-02',
  sections:[
    {title:'Trace the contact and its history',steps:[
        {text:'First identify relative motion, normal load, lubrication, hardness, finish and debris. Long grooves aligned with sliding are compatible with abrasive action. Transferred material can suggest adhesive wear. Repeated small oscillations under contact pressure can cause fretting at a nominally stationary joint.'},
        {text:'For a preliminary mild sliding-wear estimate, a form of the Archard model relates removed volume V to normal force W, sliding distance s, hardness H and a dimensionless wear coefficient k. Use consistent force, pressure and length units.',math:String.raw`V=k\frac{Ws}{H}`},
        {text:'The coefficient must match the material pair, lubrication and operating regime. A tabulated dimensional specific wear rate may already include division by hardness. Use volume divided by contact area only as an average depth estimate. A localized groove can exceed that average.'},
        {text:'When contact changes through the duty, calculate separate exposure terms for supported regimes. A transition from lubricated to dry sliding can invalidate the original fit and alter temperature, debris and load sharing at the same time.'},
      ]},
    {title:'Separate metal loss from environment-assisted cracking',steps:[
        {text:'Uniform section loss increases nominal stress under the same force. A pit can introduce a local stress concentration and supply an initiation site. A deposit at a fracture surface may predate failure or may have formed during storage afterward. Document distribution and chemistry before drawing a chronology.'},
        {text:'A stress corrosion cracking hypothesis requires a susceptible material and condition, a relevant environment and tensile stress, which can include residual stress. Corrosion fatigue instead involves cyclic loading interacting with an environment. A dry-air fatigue curve need not reproduce either mechanism in service.'},
        {text:'Seek evidence capable of changing the diagnosis. Compare damaged and protected surfaces, manufacturing history and environmental records. Include unloaded or differently stressed controls where suitable. A crack near a deposit alone cannot distinguish chemical attack from a stress concentration beneath mechanically retained debris.'},
      ]},
    {title:'Account for dwell time and temperature',steps:[
        {text:'At sufficient temperature and stress, a component can accumulate strain during a stationary hold. A creep record can show a decreasing primary rate, an approximately steady secondary stage and accelerating tertiary deformation. A secondary-rate fit cannot be extended through all stages without evidence.'},
        {text:'One empirical steady-rate model combines a power of stress with a thermally activated term. Here R is the molar gas constant, Q is activation energy per mole and T is absolute temperature. The prefactor A carries units consistent with the chosen stress and time units.',math:String.raw`\dot\varepsilon=A\sigma^n e^{-Q/(RT)}`},
        {text:'At the same temperature a stress ratio enters as its nth power. At fixed stress the natural logarithm of the rate ratio at T₂ and T₁ is (Q/R)(1/T₁ − 1/T₂). For example, Q/R = 12,000 K and a shift from 600 to 630 K give a rate multiplier of exp(0.9524) ≈ 2.59 if the same fitted mechanism applies. Use the calibrated range and mechanism. Materials with different microstructures or phases can follow different laws.'},
      ]},
    {title:'Can lower stress offset a hotter dwell?',steps:[
      {text:'An illustrative secondary-creep law has stress exponent 4 and Q/R = 7000 K. Compare a steady tensile dwell at 100 MPa and 600 K with one at 80 MPa and 640 K. Assume the same calibrated mechanism and prefactor across these states.'},
      {text:'Divide the second rate by the first. The hot exponential is less negative, so the temperature factor must exceed one. Use absolute temperatures.',
        math:'r=(80/100)^4\\exp\\left[7000\\left(\\frac1{600}-\\frac1{640}\\right)\\right]'},
      {text:'The stress factor is 0.4096 and the temperature factor is 2.073. Together they give r ≈ 0.849. For equal durations, the cooler, more highly stressed hold produces more creep. At twice the duration the hotter hold would instead contribute about 1.70 times as much strain.'},
      {text:'As a sensitivity check, solving r = 1 at 80 MPa gives about 650 K. That crossover is an extrapolation unless the calibration extends there. The comparison addresses secondary strain, leaving rupture and transient response unresolved.'}
    ]},
  ],
  worked:[
    {title:'Predict a uniform loss and test the interpretation',prompt:'A representative sliding test gives k = 2 × 10⁻⁵ for a 300 N contact. Sliding distance is 2000 m, hardness is 2 GPa and apparent worn area is 600 mm². Estimate removed volume and average depth.',
      steps:[
        {text:'With SI units the volume is (2 × 10⁻⁵)(300)(2000)/(2 × 10⁹) = 6 × 10⁻⁹ m³.'},
        {text:'Convert to 6 mm³. Spread over 600 mm² the average depth would be 0.010 mm, or 10 μm.'},
        {text:'If the material were removed from only one fifth of the apparent area, its mean depth within that region would reach 50 μm.'},
      ],check:'An observed local groove of 40 μm does not by itself contradict the predicted volume. Compare a measured surface profile integrated over the whole track.'},
    {title:'Compare load and dwell',prompt:'A hot support shows a secondary creep rate of 2 × 10⁻⁷ per hour at 80 MPa. In a calibrated interval take n = 4 at constant temperature. Compare 1000 h at 80 MPa with 200 h at 120 MPa.',
      steps:[
        {text:'The lower stress contributes strain 1000(2 × 10⁻⁷) = 0.000200.'},
        {text:'The higher stress multiplies rate by (120/80)⁴ = 5.0625. In 200 h it contributes 0.0002025.'},
        {text:'The shorter high-stress period produces slightly more secondary strain than the much longer low-stress period.'},
      ],check:'These contributions assume the rate law remains valid across the change. Transient response after a load change and tertiary creep are outside this estimate.'},
    {
      title:"How does a spring change the wear history?",
      prompt:"A guided rubbing pad wears uniformly over 100 mm². Its spring supplies 300 N initially and loses 1000 N per millimeter of pad wear. Assume constant hardness 2000 N/mm² and a dimensionless wear coefficient of 0.000020. Apply the sliding wear law incrementally over 5 km, starting with zero wear. Does the predicted depth exceed 0.13 mm?",
      steps:[
        {text:"Write removed volume as contact area times depth h. With sliding distance s in millimeters, use the force still carried at each instant.",math:"100\\frac{dh}{ds}=\\frac{0.000020}{2000}(300-1000h)"},
        {text:"Separate the variables. The no-contact depth is 0.300 mm. The remaining spring compression decays exponentially under this ideal law.",math:"\\frac{dh}{ds}=10^{-7}(0.300-h),\\qquad h(s)=0.300\\left(1-e^{-10^{-7}s}\\right)"},
        {text:"At five million millimeters of travel the predicted depth stays below the limit. The pad still carries about 182 N, so the assumption of contact is consistent.",math:"h\\approx0.1180\\ \\mathrm{mm},\\qquad F\\approx181.96\\ \\mathrm N"},
      ],
      check:"Holding the initial 300 N throughout predicts 0.150 mm and reverses the decision. The constant-force result bounds wear from above only while spring unloading reduces force and the wear coefficient remains fixed.",
    },
  ],
  practice:[
    {kind:'number',label:'Wear volume',unit:'mm³',value:4,abs:0.005,slips:[
        {value:0.004,feedback:'A distance of 1000 m is one million millimetres. Use a consistent length with the hardness unit.'},
      ],prompt:'Take dimensionless k = 10⁻⁵, normal load 400 N, sliding distance 1000 m and hardness 1 GPa. Find the predicted wear volume in mm³.',hint:'Express distance in mm and hardness in N/mm² so the output is directly in cubic millimetres.',
      solution:[
        {text:'The hardness is 1000 N/mm². The load divided by hardness is 0.4 mm².'},
        {text:'The removed volume is 10⁻⁵(0.4)(1000000) = 4 mm³.'},
      ],check:'At half the sliding distance, the same calibrated law predicts 2 mm³.'},
    {kind:'number',label:'Nominal tensile stress',unit:'MPa',value:160,abs:0.05,slips:[
        {value:142.857,feedback:'This subtracts loss from one broad face only.'},
      ],prompt:'A 25 mm wide strip originally 5 mm thick has lost 0.50 mm from each of its two broad faces. Under 16 kN axial tension, find the remaining nominal stress assuming uniform loss.',hint:'There are two exposed thickness surfaces in this description.',
      solution:[
        {text:'The new thickness is 5 − 2(0.50) = 4 mm. Area is 100 mm².'},
        {text:'Tension produces 16000/100 = 160 MPa.'},
      ],check:'The original stress would have been 128 MPa. A 20% area loss raises it by 25%.'},
    {kind:'choice',correct:2,options:[
        {text:'Document metal corrosion in unrelated environments.',feedback:'A broad possibility does not identify the actual susceptible combination.'},
        {text:'Reconstruct the number of start and stop cycles.',feedback:'Cycle count can matter for corrosion fatigue but leaves the chemistry and sustained stress unresolved.'},
        {text:'Establish susceptibility under tension at the origin.',feedback:'The hypothesis requires a susceptible material state in this environment and a tensile stress at the origin. General corrosion evidence alone does not identify that mechanism.'},
      ],prompt:'A cracked part carries a corrosive deposit and experienced tensile loading. What would most strengthen a specific stress corrosion cracking hypothesis?',hint:'Look for the combination of material condition, environment and sustained tensile stress.',
      solution:[
        {text:'Preserve samples and compare elemental or environmental evidence with manufacturing and exposure records.'},
        {text:'Check sustained applied and residual stresses and investigate whether cyclic loads can explain the growth features.'},
      ],check:'A compatible environment supports plausibility. A competing load path or a post-event deposit must still be considered.'},
    {kind:'number',label:'Rate ratio',unit:'',value:1.728,abs:0.001,slips:[
        {value:1.2,feedback:'This is the stress ratio before applying the nonlinear exponent.'},
      ],prompt:'At unchanged temperature, a steady creep fit with n = 3 applies from 100 to 120 MPa. Find the rate at 120 MPa divided by the rate at 100 MPa.',hint:'The fitted temperature factor cancels in this comparison.',
      solution:[
        {text:'The rate ratio is (120/100)³.'},
        {text:'Cubing 1.2 gives 1.728.'},
      ],check:'The rise in rate is about 72.8%, much larger than the 20% stress rise.'},
  ],
  assignment:{title:'Separate sliding wear from dwell damage',brief:'A sliding spacer has a 500 mm² contact track and hardness 1500 N/mm². Under 250 N it travels 3000 m in a verified regime with dimensionless k = 1.2 × 10⁻⁵. The measured lost volume is 7 ± 2 mm³ and the deepest groove is 45 μm. A separate 100 mm support accumulates compressive secondary creep during a stationary hot hold at a measured magnitude of 3 × 10⁻⁷ per hour for 400 h. Define clearance change as final gap minus initial gap. In this arrangement both wear and support shortening increase the gap. Hold load, lubrication, temperature and material state fixed in the comparison.',
    deliverables:['Compare the wear-volume estimate and average depth with the supplied profile data.','Estimate the contribution of support shortening and a combined mean clearance change. Explain why that mean need not predict a local loss of function.','A second unit has the same travel but twice the hot hold duration. Predict what should change under each hypothesis and propose distinguishing measurements.'],
    review:[
        {text:'Use distance 3000000 mm to get volume 6 mm³, within the measured interval. Mean predicted depth is 6/500 = 0.012 mm, or 12 μm. The measured 5–9 mm³ corresponds to a track-average depth of 10–18 µm. The 45 µm maximum is at least 2.5 times this mean. It cannot be extrapolated across the whole track.'},
        {text:'Creep strain magnitude is 0.00012. Support shortening is 100(0.00012) = 0.012 mm. The model gives a combined mean clearance increase of 24 μm. Using the measured volume bounds instead gives a mean increase of 22–30 µm at the same assumed creep rate.'},
        {text:'Doubling the dwell with unchanged rate doubles shortening to 24 μm, making the combined mean estimate 36 μm if the wear volume stays the same. An actual local contact can be governed by the groove geometry or changed load distribution.'},
        {text:'Map the worn track and independently measure support length at a common reference temperature. Check material condition, contact load and lubrication to determine whether the two presumed mechanisms remain independent.'},
      ]},
  readings:[
    {title:'MIT 2.800, introduction to wear',url:'https://ocw.mit.edu/courses/2-800-tribology-fall-2004/resources/ch4a_wear_intro/',lookFor:'Identify the assumptions behind a sliding-wear coefficient and its units.'},
    {title:'MIT 2.002, creep and stress relaxation',url:'https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/resources/lec14/',lookFor:'Separate the transient, approximately steady and accelerating portions of a creep record.'},
    {title:'US Department of Energy, Materials Science, volume 1',url:'https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1017-93_VOL1.pdf',lookFor:'Examine the conditions under which localized corrosion and stress can interact.'},
  ],
} satisfies Week
