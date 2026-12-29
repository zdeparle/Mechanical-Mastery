import figures from '../figures/fracture/02'
import type {Week} from '../types'

export default {
  figures,
  id:'02', title:'Fracture surfaces and overload reconstruction',
  question:'A broken section contains both progressive markings and a dimpled region. Which part of its history can each observation explain?',
  goals:['Relate fracture surface observations to candidate initiation, growth and final separation stages.','Reconstruct a load range on the remaining ligament.','Use area and stress bounds to test an overload hypothesis without inferring a unique history.'],
  needs:['Nominal axial and shear stress','Yield and plastic deformation','Extremes of a ratio'],
  workshop:'05-01',
  sections:[
    {title:'Read the part at more than one scale',steps:[
        {text:'Map the fracture plane onto the original geometry and external loading directions. Locate changes of section, surface damage, machining features, pits, welds and possible multiple origins. Preserve which side faced the load and how the mating pieces fit in the assembly.'},
        {text:'At larger scale a region with successive curved fronts can suggest progressive growth from a surface feature. Arrest lines or beach marks may reflect changes in growth conditions. They need not correspond one for one to service cycles.'},
        {text:'At higher magnification, microscopic striations can support cyclic advance. Dimpled features often reflect microvoid nucleation, growth and coalescence during ductile tearing. Cleavage facets can accompany brittle separation. Interpret morphology with material, temperature, loading and preparation evidence.'},
        {text:'A feature may be absent because of resolution, rubbing after fracture or a different growth mechanism. A dimpled final ligament can follow a long period of fatigue damage. Calling the entire event a single overload from that region alone ignores the earlier history.'},
      ]},
    {title:'Reconstruct what was still carrying load',steps:[
        {text:'For a first tensile screen, separate gross area A₀ and the projected ligament area Aᵣ carrying the load just before final separation. Use the projected area normal to the load rather than the larger area of a slanted fracture surface.',math:String.raw`\sigma_{\rm gross}=\frac{F}{A_0},\qquad \sigma_{\rm lig}=\frac{F}{A_r},\qquad \frac{\sigma_{\rm lig}}{\sigma_{\rm gross}}=\frac{A_0}{A_r}`},
        {text:'This model assumes the mapped region had already lost tensile transfer and the remaining section carried predominantly axial load. A one-sided crack shifts the centroid, which can introduce bending. Crack closure, multiple contacts and uncertainty in final front location may change the inferred demand.'},
        {text:'If independent force and area intervals are positive, the lowest average stress uses the smallest force and largest area. Compare the resulting range with a stated material model. Passing a nominal yield screen cannot exclude a crack-driven instability.'},
      ]},
    {title:'Where does the force act after one edge loses section?',steps:[
      {text:'A rectangular teaching specimen, 18 mm wide and 5 mm thick, has lost a 6 mm strip along one side. Suppose the remaining rectangle alone transmits 4.8 kN in tension. The load line still passes through the center of the original width.'},
      {text:'The new centroid is 3 mm farther from the lost edge. Move the force to that centroid and retain a moment of 4800(3) = 14,400 N·mm. For bending across the width, the remaining area is 60 mm² and the section modulus is 5(12²)/6 = 120 mm³.'},
      {text:'Use a nominal elastic section model for these resultants. Tension is positive.',
        math:'\\sigma_{\\pm}=\\frac{4800}{60}\\pm\\frac{14400}{120}=80\\pm120\\ \\mathrm{MPa}'},
      {text:'The side nearer the lost strip reaches +200 MPa and the opposite side −40 MPa. A centered force on the surviving ligament would instead give 80 MPa across it. Grip position and rotation therefore matter. Neither idealization resolves a crack-tip field.'}
    ]},
    {title:'Match the criterion to the failure mode',steps:[
        {text:'For nominally uniform uniaxial stress, compare absolute stress with an applicable uniaxial yield strength to screen plastic flow. For a ductile isotropic metal under pure shear, the von Mises equivalent stress is √3 times the shear magnitude.',math:String.raw`\sigma_{\rm eq}=\sqrt{\sigma^2+3\tau^2}`},
        {text:'The displayed form applies to combined one-direction normal stress and shear. Multiaxial confinement can substantially influence fracture after yielding. A yield criterion describes onset of plastic flow and does not supply a unique rupture load.'},
        {text:'In a simple double-shear pin, equal shear on two planes requires a compatible symmetric load path. A displaced lug, slack fit or one fractured plane can redistribute forces. Inspect the damage pattern and actual geometry before dividing the force by two.'},
      ]},
  ],
  worked:[
    {title:'Distinguish nominal overload from reduced-section overload',prompt:'A tie originally has 100 mm² net area. The estimated intact ligament just before final separation lies between 28 and 36 mm². Force lies between 9 and 11 kN. Compare average stresses with a 300 MPa tensile yield strength.',
      steps:[
        {text:'Original-section stress ranges from 90 to 110 MPa. Even the high estimate remains below nominal yield in the uniform full-section model.'},
        {text:'The ligament stress ranges from 9000/36 = 250 MPa to 11000/28 ≈ 393 MPa.'},
        {text:'This interval spans yield. The data allow final ligament yielding but do not establish it from the average stress alone.'},
      ],check:'At a force of 10 kN, solve F/Aᵣ = 300 N/mm². The nominal yield boundary is Aᵣ = 10,000/300 ≈ 33.33 mm², within the measured range. A better estimate of the last intact front would be informative.'},
    {title:'Test an equal-sharing assumption',prompt:'A pin has two potential shear planes each of 50 mm². Model each loaded plane in uniform pure shear. The transmitted load was 14 kN and the material’s uniaxial yield strength is 360 MPa. Compare ideal equal sharing with all of the force on one plane.',
      steps:[
        {text:'Equal sharing gives 7000/50 = 140 MPa shear. The equivalent stress is about 242 MPa.'},
        {text:'A single loaded plane gives 280 MPa shear and about 485 MPa equivalent stress.'},
        {text:'The idealized loading cases fall on opposite sides of the yield screen. Examine hole wear and pin bending for evidence about the actual force path.'},
      ],check:'Under uniform pure shear, one plane reaches the nominal yield screen at 50 × 360/√3 ≈ 10.39 kN, or about 74.2% of the load. Both of the trial distributions preserve the 14 kN resultant. Global force balance alone cannot select between the load distributions.'},
    {
      title:"Which area belongs under the axial force?",
      prompt:"A reconstruction gives a planar intact ligament of actual area 80 mm² just before separation. Its normal makes 30° with a centered 18 kN tensile force. Assume uniform uniaxial stress along the force with no bending. A report compares 18,000/80 = 225 MPa with a uniaxial yield scale of 250 MPa. Does that comparison use the right stress?",
      steps:[
        {text:"The measured patch is inclined. The axial force divided by its actual area gives the traction magnitude on that patch. The normal cross section is smaller.",math:"A_\\perp=80\\cos30^\\circ\\approx69.28\\ \\mathrm{mm^2}"},
        {text:"Divide by projected area to recover axial stress. The result exceeds the stated yield scale, so continued elastic behavior deserves scrutiny.",math:"\\sigma=\\frac{18000}{A_\\perp}\\approx259.81\\ \\mathrm{MPa}"},
        {text:"Resolve the traction into components normal and tangent to the inclined plane. Neither single component describes the full uniaxial stress state.",math:"\\sigma_n=225\\cos30^\\circ\\approx194.86\\ \\mathrm{MPa},\\qquad |\\tau|=225\\sin30^\\circ=112.50\\ \\mathrm{MPa}"},
      ],
      check:"The vector magnitude from these components is 225 MPa. Multiplying it by the actual patch area recovers 18 kN. This nominal screen cannot establish when the crack initiated.",
    },
  ],
  practice:[
    {kind:'number',label:'Remaining area',unit:'mm²',value:42,abs:0.02,slips:[
        {value:78,feedback:'This is the region no longer carrying tension in the stated model.'},
      ],prompt:'A tensile section originally has 120 mm² area. The projected region estimated to have lost tensile transfer before final separation covers 65% of it. Find the remaining ligament area.',hint:'Identify whether the given fraction describes the intact or advanced region.',
      solution:[
        {text:'The remaining fraction is 1 − 0.65 = 0.35.'},
        {text:'The intact area is 120(0.35) = 42 mm².'},
      ],check:'Adding 42 and 78 mm² recovers the mapped original area.'},
    {kind:'choice',correct:0,options:[
        {text:'Cyclic growth may have preceded final ductile tearing.',feedback:'Different regions can record different stages of the same event.'},
        {text:'Each line records a complete machine start.',feedback:'Cycle-to-mark correspondence requires independent evidence about scale and loading.'},
        {text:'Dimples establish that the entire break occurred at once.',feedback:'Ductile surface features can form during final separation after substantial prior damage.'},
      ],prompt:'A field of microscopic striations leads into a small dimpled area. What sequence best accounts for both observations?',hint:'Compare an earlier growth mechanism with the final loading of the remaining section.',
      solution:[
        {text:'Connect the progressive region to its likely origin and examine whether the observed front geometry is consistent with the load direction.'},
        {text:'Test the remaining-section demand and compare with the duty history and material state.'},
      ],check:'A mechanism inferred from the surface still leaves open why the crack initiated or the load changed.'},
    {kind:'number',label:'Greatest average stress',unit:'MPa',value:400,abs:0.1,slips:[
        {value:320,feedback:'This uses the maximum remaining area and loses the tightest upper bound.'},
      ],prompt:'A tensile force during the final event lies between 7.0 and 8.0 kN. A mapped ligament has 20 to 25 mm² projected area. If any combination is possible, find the upper nominal tensile stress.',hint:'A short remaining ligament increases stress at a fixed force.',
      solution:[
        {text:'Use 8000 N with 20 mm².'},
        {text:'The maximum nominal stress is 400 N/mm², or 400 MPa.'},
      ],check:'The other extreme is 7000/25 = 280 MPa. A single midpoint estimate would hide that interval.'},
    {kind:'number',label:'Equivalent stress',unit:'MPa',value:200,abs:0.1,slips:[
        {value:141.421,feedback:'The shear component has a factor of three in this ductile yielding criterion.'},
      ],prompt:'A screening calculation gives one normal stress component 100 MPa and operating shear stress 100 MPa in the same plane. All other independent stress components vanish. Find the von Mises equivalent stress.',hint:'Square the normal stress and add three times the squared shear stress.',
      solution:[
        {text:'The squared measure is 100² + 3(100²) = 40000 MPa².'},
        {text:'Taking its positive square root gives 200 MPa.'},
      ],check:'Changing the sign of the shear component alone leaves the equivalent stress unchanged.'},
  ],
  assignment:{title:'Evaluate a fracture report for a tie plate',brief:'A 5 mm thick tie has a net width of 30 mm before cracking. Observers map a progressive region across 18 to 21 mm of width and a dimpled remainder. Assume each mapped front spans the thickness and the progressive region transfers no tension at peak load. Recorded force is 16 to 19 kN. Use a nominal uniaxial yield strength of 350 MPa. Treat the loads and area bounds as independent and initially ignore bending.',
    deliverables:['Compare original and remaining nominal stress ranges. Find the ligament width at nominal yield for 18 kN.','Assess the statement that the final ductile region proves an unexpected force spike beyond 25 kN.','Identify at least two follow-up observations that could separate an unrecorded spike from progressive loss of section.'],
    review:[
        {text:'The original area is 150 mm² and original nominal stress is about 106.7 to 126.7 MPa. Remaining width lies between 9 and 12 mm, so area lies between 45 and 60 mm².'},
        {text:'The ligament stress spans 16000/60 ≈ 267 to 19000/45 ≈ 422 MPa. At 18 kN the nominal yield boundary occurs at 18000/(350 × 5) ≈ 10.29 mm width.'},
        {text:'For example, a 10 mm ligament at 18 kN gives 18,000/(5 × 10) = 360 MPa, above the nominal yield screen without exceeding the recorded force range. The assumed model cannot prove the presence or absence of a spike, and local yielding does not establish a rupture load.'},
        {text:'Seek synchronized force data with known bandwidth and map the growth front independently. Check for eccentric bending, rubbing, material variation and evidence of progressive damage in comparable parts.'},
      ]},
  readings:[
    {title:'NTSB Materials Laboratory factual report 25-001',url:'https://data.ntsb.gov/Docket/Document/docBLOB?FileExtension=pdf&FileName=Materials+Laboratory+Factual+Report+25-001+%28ERA24LA333%29-Rel.pdf&ID=18333347',lookFor:'Locate how laboratory observations of rubbing, striations and dimples were reported separately.'},
    {title:'NASA White Sands, microstructural analysis',url:'https://www.nasa.gov/centers-and-facilities/white-sands/microstructural-analysis/',lookFor:'Relate microscope observations to the material and the possible failure mechanism.'},
    {title:'MIT 3.11, yield and plastic flow',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_yield/',lookFor:'Distinguish a yielding calculation from a fracture criterion.'},
  ],
} satisfies Week
