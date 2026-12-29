import figures from '../figures/fracture/04'
import type {Week} from '../types'

export default {
  figures,
  id:'04', title:'Energy release, toughness and validity',
  question:'Two fracture tests return different critical loads on specimens of the same alloy. When can they be compared through a material resistance?',
  goals:['Relate energy release to a measured compliance change.','Translate between energy release and opening intensity under a stated constraint.','Screen a proposed toughness interpretation against crack size, ligament and plasticity.'],
  needs:['Elastic energy and potential energy','Derivatives of compliance','Mode I stress intensity'],
  sections:[
    {title:'Track energy at a moving crack front',steps:[
        {text:'Define G as the decrease in total potential energy per increase in projected crack area, with the chosen external loading conditions held fixed. Use a single front of length B advancing by da across a specimen so that the increase in projected area is B da. The two newly exposed surfaces are represented by this one projected crack area convention.'},
        {text:'For a linearly elastic specimen with compliance C(a) = displacement divided by load, the strain energy at a fixed load P is P²C/2. External force potential contributes −P²C. Their sum decreases when the crack makes the specimen more compliant.',math:String.raw`G=-\frac{1}{B}\frac{d\Pi}{da}=\frac{P^2}{2B}\frac{dC}{da}`},
        {text:'Under prescribed displacement δ the stored energy is δ²/(2C). At fixed δ, differentiating δ²/(2C) gives −δ²(dC/da)/(2C²). Negating and dividing by B gives the same instantaneous G when P = δ/C. Holding displacement constant also means that the external load does no incremental work. As a crack advances, the load history differs between a fixed-force and a fixed-grip experiment.'},
        {text:'Keep the area convention aligned with the derivative. For example, simultaneous growth at both ends of a central through crack changes projected area by 2B da when a is the half-length.'},
      ]},
    {title:'How much area did two advancing fronts create?',steps:[
      {text:'A central through crack in a 12 mm thick linear elastic coupon advances 0.10 mm at each tip under constant 4 kN tension. Across this small interval assume a constant compliance slope of 0.003 (mm/kN) per millimeter of full tip-to-tip length.'},
      {text:'The full length increases 0.20 mm. Compliance increases by 0.0006 mm/kN, so the grips separate an additional 0.0024 mm. The load does 0.0096 J of work. Half increases stored elastic energy and half is released.'},
      {text:'Count projected extension area once, including both tips. Divide the released energy by 12(0.20) = 2.4 mm².',
        math:'G=\\frac{0.0048}{2.4\\times10^{-6}}=2000\\ \\mathrm{J/m^2}'},
      {text:'As an independent calculation, use half-length a. Then dC/da is 6 × 10⁻⁶ per newton, twice the original slope in SI units. The derivative of area also doubles.',
        math:'G=\\frac{4000^2(6\\times10^{-6})}{2(2)(0.012)}=2000\\ \\mathrm{J/m^2}'},
      {text:'The two descriptions agree. Counting the two newly exposed faces a second time would halve the reported value.'}
    ]},
    {title:'Connect energy and intensity',steps:[
        {text:'For isotropic linear elasticity under mode I, energy release equals the square of intensity divided by an effective modulus. Express K in Pa·√m and modulus in Pa for energy per area in J/m².',math:String.raw`G=\frac{K_I^2}{E'},\qquad E'=E\ \text{in plane stress},\qquad E'=\frac{E}{1-\nu^2}\ \text{in plane strain}`},
        {text:'At the same K, multiply the plane stress G by 1 − ν² to get the plane strain G. With ν = 0.30 the reduction is 9%. This elastic relation alone cannot predict how changing thickness affects a measured critical toughness. Local plastic deformation and constraint can also change fracture resistance.'},
        {text:'For stable ductile tearing the resistance R can rise with crack extension. At a crossing G = R, examine the slopes for the prescribed control mode. A small advance with G growing faster than R can drive further growth. A rising resistance can arrest a small advance when the driving force falls below it.'},
      ]},
    {title:'Check whether a single parameter can carry the result',steps:[
        {text:'Ahead of a mode I crack, a first estimate of the distance where a plane stress elastic opening field reaches uniaxial yield follows by equating K/√(2πr) to the yield strength Sᵧ. This is an order-of-magnitude scale. Actual plastic-zone boundaries depend on the full stress state.',math:String.raw`r_y=\frac{1}{2\pi}\left(\frac{K_I}{S_y}\right)^2`},
        {text:'Compare that scale with the crack length and remaining ligament. Through-thickness constraint requires further assessment. A thick specimen may support a plane strain region away from its free surfaces, while thin regions can yield through much of the thickness.'},
        {text:'A candidate critical intensity should be reported as conditional when geometry, load-displacement behavior, preparation or size checks remain unresolved. Reporting a valid plane strain fracture toughness requires meeting the applicable test procedure. Extensive plasticity can call for elastic-plastic measures such as J and a resistance curve.'},
      ]},
  ],
  worked:[
    {title:'Use a compliance calibration',prompt:'A specimen with a single front 10 mm long has dC/da = 2.0 × 10⁻⁶ per newton at the measured crack size, using metres for both extension and crack length. Find G at 5 kN.',
      steps:[
        {text:'The compliance derivative has units (m/N)/m = 1/N. Set B = 0.010 m.'},
        {text:'The release rate is 5000²(2.0 × 10⁻⁶)/(2 × 0.010) = 2500 J/m².'},
        {text:'If the load were halved at this same crack size, G would fall to 625 J/m².'},
      ],check:'The result has units N/m, dimensionally equal to J/m². An extra factor of two for the two faces would contradict the given area convention.'},
    {title:'Test whether the ligament is large relative to yielding',prompt:'At an estimated K of 40 MPa·√m, yield strength is 400 MPa. Compare the plane stress first-yield distance with a remaining ligament of 3 mm.',
      steps:[
        {text:'The ratio K/Sᵧ is 0.10 √m. Squaring and dividing by 2π gives 0.00159 m.'},
        {text:'The resulting 1.59 mm is more than half of the available ligament.'},
        {text:'This estimate challenges the assumption of a small nonlinear region. A linear elastic intensity alone is weak evidence for predicting final separation in this geometry.'},
      ],check:'The first-yield calculation uses a simplified stress component. Its value is useful for questioning scale separation, even though actual plastic flow redistributes stress.'},
    {
      title:"Which side of the resistance curve does the crack enter?",
      prompt:"In a linear elastic model a single 12 mm crack front carries 6 kN at an equilibrium point. Let x denote additional crack length in millimeters, from 0 to 0.10. The measured compliance in mm/kN is C = 0.010 + 0.0016x + 0.0002x². Assume resistance R = 2400 + 400x in J/m². Compare the driving force after 0.10 mm of hypothetical growth under fixed load and fixed grip displacement.",
      steps:[
        {text:"Differentiate the compliance fit first. One (mm/kN) per mm equals 0.001 per newton. At zero extension the two controls start at the same release rate and resistance.",math:"C'=(1.6+0.4x)10^{-6}\\ \\mathrm{N^{-1}},\\qquad G_0=\\frac{6000^2(1.6\\times10^{-6})}{2(0.012)}=2400\\ \\mathrm{J/m^2}"},
        {text:"At fixed load the increasing compliance slope raises the energy release rate faster than resistance. A positive driving excess remains at the trial extension.",math:"G_P=2460\\ \\mathrm{J/m^2},\\qquad R=2440\\ \\mathrm{J/m^2}"},
        {text:"At fixed grip displacement the specimen unloads as compliance grows. Scale the first result by the squared load ratio. Resistance now exceeds the available energy per area.",math:"G_\\delta=2460\\left(\\frac{0.010}{0.010162}\\right)^2\\approx2382\\ \\mathrm{J/m^2}"},
      ],
      check:"The grip displacement starts at 0.060 mm. Dividing by the final compliance gives about 5.90 kN. That small unloading reverses the comparison. Equality at the starting point alone does not decide the response to growth.",
    },
  ],
  practice:[
    {kind:'number',label:'Energy release rate',unit:'J/m²',value:2000,abs:0.3,slips:[
        {value:2,feedback:'This numerical value is in kJ/m². Convert it to joules per square metre.'},
      ],prompt:'In plane stress take K = 20 MPa·√m and E = 200 GPa. Find elastic energy release rate.',hint:'Convert both stress quantities to pascals before squaring K.',
      solution:[
        {text:'The effective modulus is 200 × 10⁹ Pa.'},
        {text:'Compute (20 × 10⁶)²/(200 × 10⁹) = 2000 J/m².'},
      ],check:'Doubling intensity at fixed modulus would quadruple the energy release.'},
    {kind:'number',label:'Plane strain release rate',unit:'J/m²',value:1820,abs:0.5,slips:[
        {value:2000,feedback:'This uses the plane stress modulus. Include the plane strain correction.'},
      ],prompt:'An isotropic material has E = 200 GPa and ν = 0.30. At K = 20 MPa·√m, find G for plane strain.',hint:'An increased effective modulus divides the same intensity squared.',
      solution:[
        {text:'The plane stress value would be 2000 J/m².'},
        {text:'Multiply by 1 − 0.30² = 0.91 to get 1820 J/m².'},
      ],check:'At a Poisson ratio of zero the two elastic formulas coincide.'},
    {kind:'choice',correct:1,options:[
        {text:'A transferable plane-strain toughness.',feedback:'The observed nonlinearity and missing validity checks undermine that interpretation.'},
        {text:'An estimate pending validity checks.',feedback:'The load and crack state may require a resistance-curve approach and a suitable testing procedure.'},
        {text:'A material yield strength.',feedback:'Stress intensity includes a square root of length and cannot be identified with a yield stress.'},
      ],prompt:'A specimen shows substantial stable extension and a large nonlinear load-displacement region before peak load. The laboratory has not checked size and validity requirements. What label is justified for an intensity calculated at peak load?',hint:'Distinguish a number calculated from load and geometry from a qualified material property.',
      solution:[
        {text:'The specimen response is evidence about this test under its own constraints.'},
        {text:'Review the crack length at the evaluation point and whether a single elastic parameter applies. Examine test validity before transferring a property.'},
      ],check:'Repeated measurements on identical invalid geometry can be precise while preserving the same interpretation error.'},
    {kind:'number',label:'First-yield scale',unit:'mm',value:0.397887,abs:0.001,slips:[
        {value:2.5,feedback:'This is the squared length scale in mm before the angular factor in the crack-tip field.'},
      ],prompt:'Use the plane stress first-yield estimate with K = 25 MPa·√m and Sᵧ = 500 MPa. Find the distance in mm.',hint:'Square the ratio of intensity to strength, divide by 2π and convert metres to millimetres.',
      solution:[
        {text:'The squared ratio is (25/500)² = 0.0025 m.'},
        {text:'Dividing by 2π gives about 0.0003979 m, or 0.398 mm.'},
      ],check:'The distance remains a screening scale. An actual plastic region requires a more detailed stress and yielding model.'},
  ],
  assignment:{title:'Compare load control with fixed grips',brief:'For a single 20 mm crack front, a locally linear compliance calibration gives 0.010, 0.012 and 0.014 mm/kN at crack sizes 9, 10 and 11 mm. At 10 mm the load is 8 kN. Compare maintaining that load with holding the corresponding displacement fixed as the crack extends to 11 mm. Use the same derivative throughout this interval. Illustrative resistance rises from 3200 to 3500 J/m².',
    deliverables:['Calculate dC/da in SI units and G at 10 mm.','At 11 mm determine force and G under both controls. Compare each with the specified resistance.','Explain what the comparison can and cannot say about stability or growth direction without a fuller resistance curve.'],
    review:[
        {text:'The compliance slope is 0.002 (mm/kN)/mm, or 2 × 10⁻⁶ per newton. At 8 kN, G = 3200 J/m², matching the starting resistance.'},
        {text:'At fixed force G stays 3200 J/m² because the local slope is unchanged. The initial displacement is 8(0.012) = 0.096 mm. Fixed grips therefore give 0.096/0.014 ≈ 6.857 kN at 11 mm.'},
        {text:'Fixed-grip G falls to 3200(6/7)² ≈ 2351 J/m². At 11 mm the driving forces fall short of the stated resistance by 300 J/m² for constant load and about 1,149 J/m² for fixed grips. One interval gives an average resistance slope of 300 J/m² per mm, which need not equal the local slope at the initial crossing.'},
        {text:'This is a comparison of trial extended states. It does not establish that the crack will propagate through that millimetre. A local stability claim needs the resistance slope and control behavior throughout the relevant interval.'},
      ]},
  readings:[
    {title:'MIT 2.002, linear elastic fracture mechanics',url:'https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/resources/lec18/',lookFor:'Connect energy release rate, constraint and stress intensity.'},
    {title:'MIT 3.35, nonlinear elastic fracture mechanics',url:'https://ocw.mit.edu/courses/3-35-fracture-and-fatigue-fall-2003/resources/nlefm/',lookFor:'Examine when a nonlinear fracture parameter can represent a crack-tip field.'},
    {title:'MIT 3.11, fracture mechanics',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_frac/',lookFor:'Identify how stored energy and external work depend on the chosen control condition.'},
  ],
} satisfies Week
