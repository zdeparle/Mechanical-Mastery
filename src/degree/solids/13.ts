import figures from '../figures/solids/13'
import type {Week} from '../types'

export default {
  figures,
  id:'13', title:'Yielding, fracture and repeated loads',
  question:'A part stays below its tensile yield strength on every cycle. What other evidence would you need before predicting its life?',
  goals:['Compare two yield criteria for combined stresses in a ductile material.','Estimate a critical crack dimension within a stated linear elastic fracture model.','Distinguish a peak stress check from a mean and alternating stress screen at a specified life.'],
  needs:['Principal stresses including the third direction','Square roots and unit conversions','Maximum and minimum of a load history'],workshop:'08-04',
  sections:[
    {title:'Identify the event a material limit describes',steps:[
      {text:'First yield is the onset of irreversible material strain under a specified loading convention. A simple tension test supplies one reference value Sᵧ. A criterion is needed to relate a multiaxial state to that test. Consider initially isotropic ductile metals under a pressure-insensitive yield model.'},
      {text:'The Tresca criterion compares maximum shear to its value at uniaxial yield. Sort all three principal stresses from greatest to least, including zero for the out-of-plane direction in plane stress. The von Mises criterion uses distortion energy.',math:String.raw`\sigma_{\rm T}=\sigma_1-\sigma_3,\qquad \sigma_{\rm v}=\sqrt{\frac{(\sigma_1-\sigma_2)^2+(\sigma_2-\sigma_3)^2+(\sigma_3-\sigma_1)^2}{2}}`},
      {text:'Both recover uniaxial yield and ignore an equal shift of all three principal stresses. In pure shear, the principal values are +τ, 0 and −τ for τ positive. The predicted yield shear is Sᵧ/2 by Tresca and Sᵧ/√3 by von Mises. Document the chosen criterion.'},
      {text:'For a proportional load increase from zero, the ratio Sᵧ/σᵥ is a predicted multiplier to first yield under that criterion. If a preload stays fixed while another load grows, recompute the combined stress as a function of the changing load.'},
    ]},
    {title:'Account for a sharp flaw',steps:[
      {text:'A smooth elastic notch can have a finite concentration factor defined against a specified nominal stress. The ideal sharp crack model instead characterizes the leading tensile opening field by a stress intensity K. Use the crack dimension and remote stress appropriate to the geometry factor Y.',math:String.raw`K_I=Y\sigma\sqrt{\pi a},\qquad a_c=\frac{1}{\pi}\left(\frac{K_c}{Y\sigma}\right)^2`},
      {text:'In the second expression Y is treated as constant. A center crack of total length 2a and an edge crack of depth a have different conventions. If K is in MPa√m and stress in MPa, use meters for a.'},
      {text:'Compare against a toughness appropriate to thickness, loading mode, rate and environment. Linear elastic fracture mechanics assumes small-scale yielding relative to key dimensions. A toughness comparison at the current flaw size does not tell us how many cycles it takes to reach the critical size.'},
    ]},
    {title:'Separate the cycle from its peak',steps:[
      {text:'At one point on one material axis, recover the mean and half range of a repeated uniaxial stress. A constant positive stress has zero alternating part. A fully reversed history has zero mean.',math:String.raw`\sigma_m=\frac{\sigma_{\max}+\sigma_{\min}}2,\qquad \sigma_a=\frac{\sigma_{\max}-\sigma_{\min}}2`},
      {text:'Suppose a matching fully reversed fatigue test gives alternating strength Sₙ for a target cycle count. For tensile mean stress, an illustrative linear Goodman screen connects Sₙ at zero mean to ultimate tensile strength Sᵤ at zero amplitude.',math:String.raw`u=\frac{\sigma_a}{S_N}+\frac{\sigma_m}{S_u}\le1`},
      {text:'A pass is conditional on the chosen fit and data. Surface, size, stress raisers, scatter, environment and load sequence can shift life. A stress–life curve for an initially uncracked specimen cannot establish the remaining life of a known cracked part. That requires crack-growth information.'},
    ]},
    {title:'What stays fixed when the cyclic load grows?',steps:[
      {text:'A smooth elastic tie carries a steady tensile preload of 90 MPa. The service part of its stress cycles from −20 to +60 MPa at the current duty. Multiply only that service part by a nonnegative factor λ. At what factor does the first of two screening limits intervene?'},
      {text:'For this exercise use tensile yield strength 190 MPa, ultimate strength 500 MPa and fully reversed strength 100 MPa at the target life. The two endpoints are 90 − 20λ and 90 + 60λ, in MPa. Hence the alternating part scales directly, while the mean includes the fixed preload.',
        math:'\\sigma_a=40\\lambda,\\qquad \\sigma_m=90+20\\lambda'},
      {text:'The illustrative Goodman utilization reaches one at λ ≈ 1.86. Taking the reciprocal of the current utilization would scale the preload as well.',
        math:'u=\\frac{40\\lambda}{100}+\\frac{90+20\\lambda}{500}=0.18+0.44\\lambda'},
      {text:'Check the peak independently. It reaches 190 MPa at λ = 100/60 ≈ 1.67, where the minimum remains tensile and u is about 0.913. First yield limits this elastic comparison before the extrapolated fatigue boundary.'},
      {text:'Neither threshold establishes a service rating. The target-life line assumes matching uncracked material data, and the elastic stress history itself needs review once local yielding starts.'}
    ]},
  ],
  worked:[
    {title:'Compare first yield in torsion',prompt:'A smooth shaft has nominal pure shear of 130 MPa. The measured tensile yield strength for this exercise is 240 MPa. Compare the two yield predictions.',steps:[
      {text:'The principal values are 130, 0 and −130 MPa. Tresca gives 260 MPa equivalent, above the reference strength.'},
      {text:'Von Mises gives √3(130) = 225.2 MPa, below the same reference. The proportional multiplier to yield in that model is about 1.066.'},
      {text:'The disagreement is between assumed yield surfaces. Selecting whichever one passes after seeing the result would obscure that uncertainty.'},
    ],check:'Both criteria give 240 MPa equivalent for a uniaxial state of 240 MPa. That test alone cannot discriminate between them.'},
    {title:'Screen a through crack',prompt:'A wide ideal plate has a central through crack of total length 8 mm. A uniform remote tension of 150 MPa acts perpendicular to the crack plane. Use Y = 1 and illustrative toughness 25 MPa√m. Assume small-scale yielding. Find the current intensity and the predicted critical total length.',steps:[
      {text:'The half-length is a = 0.004 m. The opening intensity is 150√(π × 0.004) = 16.81 MPa√m.'},
      {text:'Solving the equality gives a critical half-length of 0.00884 m, or about 17.68 mm total length.'},
      {text:'Doubling the applied stress would reduce the predicted critical length to one quarter if the geometry and elastic assumptions remained valid.'},
    ],check:'The current crack length is smaller than the calculated critical length. No growth rate or inspection interval follows from that comparison.'},
    {
      title:"Can a smaller return load be worse for a tie?",
      prompt:"A smooth uncracked tie cycles in tension to a fixed peak of 210 MPa. Its adjustable lower stress is nominally b, with possible values from b − 15 to b + 15 MPa. Keep all actual lower stresses between zero and the peak. Use a nominal yield limit of 260 MPa and an illustrative Goodman screen with fully reversed strength 90 MPa at the target life and ultimate strength 450 MPa. Find the lowest b that passes both screens for every permitted error. Would 100 MPa suffice?",
      steps:[
        {text:"Call the actual lower stress s. Holding the peak fixed makes a smaller s reduce the mean while increasing the amplitude by exactly the same amount.",math:"\\sigma_m=(210+s)/2,\\qquad \\sigma_a=(210-s)/2"},
        {text:"Insert both terms in the target-life relation. The smaller strength in the amplitude denominator gives that increase more weight than the fall in mean.",math:"U=\\frac{210-s}{180}+\\frac{210+s}{900}=1.4-\\frac{s}{225}\\le1"},
        {text:"The lower stress must be at least 90 MPa. Its smallest possible value is b − 15, so the least permissible nominal setting is 105 MPa. Its actual range is 90 to 120 MPa. The fixed peak stays below the yield limit."},
        {text:"At b = 100 MPa, a lower stress of 85 MPa is possible. It gives U ≈ 1.022. This nominal setting fails the model even though the peak stress never changes."},
      ],
      check:"At the limiting cycle of 90 to 210 MPa the amplitude is 60 MPa and the mean is 150 MPa. The fractions 60/90 and 150/450 add to one. This target-life screen supplies no crack-growth prediction.",
    },
  ],
  practice:[
    {kind:'number',label:'Von Mises stress',unit:'MPa',value:Math.sqrt(13500),abs:.02,prompt:'A plane stress state has σₓ = 120 MPa, σᵧ = 60 MPa and τₓᵧ = 30 MPa. Compute the von Mises equivalent stress.',
      hint:'In plane stress expand the squared equivalent stress as σₓ² − σₓσᵧ + σᵧ² + 3τ².',slips:[{value:Math.sqrt(10800),feedback:'This accounts for the normal components alone. Include the applied shear in the squared measure.'}],
      solution:[{text:'For plane stress the principal pair is C ± R and the third value is zero. Substituting into the squared von Mises expression gives C² + 3R² = σₓ² − σₓσᵧ + σᵧ² + 3τ². The normal terms give 14400 − 7200 + 3600 = 10800 MPa².'},{text:'The shear term adds 3(30²) = 2700 MPa². The square root of 13,500 MPa² gives about 116.19 MPa.'}],check:'The in-plane principal stresses are 90 ± 30√2 MPa. Including the third stress of zero gives the same result from the three principal differences.'},
    {kind:'number',label:'Critical edge depth',unit:'mm',value:7.77124,abs:.01,prompt:'Use a constant edge geometry factor 1.12, a remote tension of 200 MPa and toughness 35 MPa√m under linear elastic opening. Find the predicted critical edge crack depth.',
      hint:'Solve for the crack depth in meters before converting to millimeters.',slips:[{value:.007771,feedback:'That is the numerical value in meters. The requested depth is in millimeters.'}],
      solution:[{text:'Solve K = Yσ√(πa) at the toughness boundary. Dividing 35 by 1.12(200) gives 0.15625 √m. Square that value and divide by π to obtain a in meters.'},{text:'The critical depth is about 0.007771 m, or 7.771 mm. This estimates the onset of fracture in the ideal model. It supplies no allowable operating depth.'}],check:'Using the full depth as a for this edge crack follows the specified geometry convention.'},
    {kind:'choice',prompt:'An unloaded and reloaded tensile specimen cycles from zero to +160 MPa. Which fully reversed test matches its alternating stress amplitude?',
      options:[{text:'−80 to +80 MPa.',feedback:'The ranges are both 160 MPa. The tensile cycle also has an 80 MPa mean.'},{text:'−160 to +160 MPa.',feedback:'The alternating stress in that test is 160 MPa, twice the original half range.'},{text:'0 to +80 MPa.',feedback:'That history has a nonzero mean and a 40 MPa half range.'}],correct:0,hint:'Match half the stress range while requiring a zero mean for the reference test.',
      solution:[{text:'The original mean and amplitude are each 80 MPa.'},{text:'A fully reversed cycle with that amplitude must run from −80 to +80 MPa.'}],check:'Equal amplitude alone need not give equal fatigue life when the mean changes.'},
    {kind:'number',label:'Goodman utilization',unit:'',value:.7,abs:.001,prompt:'An uncracked coupon cycles between 40 and 200 MPa. For this exercise use a fully reversed target-life strength of 160 MPa and ultimate strength 600 MPa. Compute the linear Goodman utilization.',
      hint:'Divide the alternating part by target-life strength and the mean by ultimate strength.',slips:[{value:.5,feedback:'This is the alternating term alone. The tensile mean adds a second contribution.'}],
      solution:[{text:'The mean is 120 MPa and alternating stress is 80 MPa.'},{text:'Add 80/160 and 120/600 to obtain 0.700.'}],check:'The value is below unity under this assumed line. It is not a probability of failure.'},
  ],
  assignment:{title:'Separate three claims about a tie',brief:'An ideal axial tie cycles between 80 and 200 MPa nominal tension. Use hypothetical Sᵧ = 300 MPa, Sᵤ = 500 MPa and Sₙ = 90 MPa for the target life in uncracked coupons. A separate indication may be an edge crack 2.0 mm deep. For this scenario take Y = 1.12 and Kc = 20 MPa√m with small-scale yielding. A revised duty raises both stresses by 10%.',
    deliverables:['Check uniaxial first yield and the Goodman line for both histories, assuming a smooth tie.','Separately check opening intensity at maximum tension if the indication is a crack. Repeat using an upper depth estimate of 2.3 mm.','Explain which conclusions apply to a cracked tie and what evidence would be needed to estimate remaining cycles.'],
    review:[
      {text:'Peak stresses of 200 and 220 MPa remain below 300 MPa nominal yield. The first cycle has amplitude 60 and mean 140 MPa. Goodman utilization is 0.9467 initially and 1.0413 after the increase.'},
      {text:'For a 2.0 mm flaw the intensities are about 17.76 and 19.53 MPa√m. At 2.3 mm the corresponding values are 19.04 and 20.945 MPa√m. At 220 MPa, solving for the edge depth at Kc gives (20/(1.12 × 220))²/π m, about 2.10 mm. The two estimates fall on opposite sides of this value. At 200 MPa the corresponding depth is about 2.54 mm and both estimates lie below it.'},
      {text:'The coupon screen cannot predict propagation of the indicated crack. A remaining-life analysis needs flaw confirmation and sizing, geometry evolution, crack-growth data for the environment and stress ratio, and the actual cycle history.'},
    ]},
  readings:[
    {title:'MIT 3.11, yield and plastic flow',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_yield/',lookFor:'Compare the stress combinations used to predict the onset of plastic flow.'},
    {title:'MIT 3.11, fracture mechanics',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_frac/',lookFor:'Track the crack dimension and the conditions for a toughness comparison.'},
    {title:'MIT 3.11, fatigue',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_fatigue-1/',lookFor:'Distinguish the stress range, the mean stress correction and the scatter of measured lives.'},
  ],
} satisfies Week
