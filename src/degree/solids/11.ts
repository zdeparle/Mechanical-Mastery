import figures from '../figures/solids/11'
import {reported} from '../discrete'
import type {Week} from '../types'

export default {
  figures,
  id:'11', title:'Strain transformation and rosettes',
  question:'Can three gauges on a sheet separate stretching, sliding and a common change of temperature?',
  goals:['Recover in-plane normal strains and engineering shear from a rectangular rosette.','Compute principal strains and convert mechanical strain to stress under a stated constraint.','Separate common offsets from independent reading errors and design a redundant measurement.'],
  needs:['Small displacement gradients','Strain in microstrain','Stress transformation and principal directions'],workshop:'05-02',
  sections:[
    {title:'A gauge measures extension along its own axis',steps:[
      {text:'An ideal short gauge reports the fractional change of length along its grid. Assume each grid samples the same uniform small strain field. If the field varies appreciably across the rosette, different grids can average different states.'},
      {text:'Project the strain tensor onto a unit direction at θ counterclockwise from x. Its off-diagonal entry is half the engineering shear γₓᵧ. The two cross terms in the projection add.',math:String.raw`\varepsilon_\theta=\varepsilon_x\cos^2\theta+\varepsilon_y\sin^2\theta+\gamma_{xy}\sin\theta\cos\theta`},
      {text:'A rectangular rosette gives readings a, b and c at 0°, 45° and 90°. The diagonal grid senses both normal strains and shear. A fourth reading d at −45° would let us check a consistency identity.',math:String.raw`\varepsilon_x=a,\quad\varepsilon_y=c,\quad\gamma_{xy}=2b-a-c,\qquad b+d=a+c`},
      {text:'Three distinct grid orientations within a half turn provide three independent equations for the strain components. Two opposite grids along the same line report the same strain. Repeating a direction can improve precision but provides no independent component.'},
    ]},
    {title:'Find the directions of greatest extension and contraction',steps:[
      {text:'Rewrite the directional strain as a mean plus sine and cosine terms in 2θ. Their resultant amplitude gives the distance from mean to either in-plane principal strain.',math:String.raw`e=\frac{\varepsilon_x+\varepsilon_y}{2},\quad R=\frac12\sqrt{(\varepsilon_x-\varepsilon_y)^2+\gamma_{xy}^2},\quad\varepsilon_{1,2}=e\pm R`},
      {text:'The normal strain is greatest along the direction below when R is nonzero. The peak magnitude of engineering shear within the plane is 2R. Using the engineering shear as a matrix entry instead of half its value would double its contribution before finding the radius.',math:String.raw`\theta_1=\tfrac12\operatorname{atan2}(\gamma_{xy},\varepsilon_x-\varepsilon_y)`},
      {text:'An equal additive shift to all three readings changes e by that amount and leaves R and the directions unchanged. Closure with a fourth equally shifted gauge cannot detect the common shift. An independent reference is needed.'},
    ]},
    {title:'Identify the part that produces stress',steps:[
      {text:'Suppose the data represent actual total strain after instrument effects are corrected. For an isotropic material the strain a free sample would develop is αΔT along each grid. Subtract this value from each total normal strain to recover mechanical strain, even when restraints prevent the free extension. Constrained expansion can give nonzero mechanical strain even with zero total extension.'},
      {text:'On a traction-free surface, take σ_z, τₓz and τᵧz as zero. For a homogeneous isotropic elastic material, invert the two coupled normal strain equations. Enter strains as ratios.',math:String.raw`\sigma_x=\frac{E(\varepsilon_x^m+\nu\varepsilon_y^m)}{1-\nu^2},\quad \sigma_y=\frac{E(\varepsilon_y^m+\nu\varepsilon_x^m)}{1-\nu^2},\quad \tau_{xy}=\frac{E\gamma_{xy}}{2(1+\nu)}`},
      {text:'Under plane stress, thickness strain is usually nonzero. A constrained interior region with zero out-of-plane strain instead requires a plane strain law. A gauge record alone cannot establish which three-dimensional constraint applies.'},
    ]},
    {title:'One temperature error or three gauge errors?',steps:[
      {text:'A rectangular 0°, 45°, 90° rosette lies on a free isotropic plate surface. After correction, the same uncertain thermal subtraction can leave an error of up to 20 microstrain on every grid. Each grid also has its own residual error of up to 5 microstrain. Allow either sign and any combination within these bounds. Take E = 120 GPa and ν = 0.25. Use bounds without a probability model.'},
      {text:'Write the errors as h + u, h + v and h + w in millionths. In the engineering shear, the common term cancels. The extremes of the three remaining terms can align.',
        math:'\\Delta\\gamma_{xy}=2v-u-w,\\qquad \\lvert\\Delta\\gamma_{xy}\\rvert\\le20'},
      {text:'Isotropy gives G = 48 GPa. Multiply the shear bound by 10⁻⁶ and G to obtain 0.96 MPa. Counting the thermal subtraction three times as independent errors would inflate that bound.'},
      {text:'For axial stress the common term survives. Apply the same plane stress law to the errors, with E in MPa.',
        math:'\\Delta\\sigma_x=\\frac{E\\,10^{-6}}{1-\\nu^2}\\big[(1+\\nu)h+u+\\nu w\\big]'},
      {text:'The worst absolute error is 4.0 MPa, including 3.2 MPa from h alone. To maximize positive axial error choose h, u and w positive at their bounds. To maximize positive shear error u and w must both be negative. The two positive extremes describe different records.'}
    ]},
  ],
  worked:[
    {title:'Detect pure shear with the diagonal grid',prompt:'A rectangular rosette at 0°, 45° and 90° reads 0, +350 and 0 microstrain. Ignore thermal and instrument effects. Recover the in-plane principal strains and directions.',steps:[
      {text:'Both coordinate normal strains vanish. The shear is 2(350) − 0 − 0 = +700 microstrain in engineering units.'},
      {text:'The mean is zero and the radius is 350 microstrain. The principal strains are +350 at 45° and −350 at 135°.'},
      {text:'A fourth grid at −45° should read −350 microstrain. The two original axis-aligned grids alone would have missed the deformation.'},
    ],check:'A small square under this strain changes its corner angles. Its diagonals stretch and shorten by opposite fractions.'},
    {title:'Do two tensile grid readings imply equal stresses?',prompt:'On a free isotropic plate surface, the principal mechanical strains are +500 and +100 microstrain. E = 70 GPa and ν = 0.25. Find the in-plane principal stresses.',steps:[
      {text:'In the principal basis shear vanishes. The coupled plane stress law still includes lateral contraction from the perpendicular tensile stress.'},
      {text:'The larger stress is 70000(500 + 25) × 10⁻⁶/0.9375 = 39.2 MPa. The smaller is 70000(100 + 125) × 10⁻⁶/0.9375 = 16.8 MPa.'},
      {text:'The implied mechanical thickness strain is −ν(σ₁ + σ₂)/E = −200 microstrain. No thickness stress is needed.'},
    ],check:'The measured strain ratio is five, but the stress ratio is about 2.33. Poisson coupling matters even on principal axes.'},
    {
      title:"Read a three-direction delta rosette",
      prompt:"A compact rosette has grids at 0°, 60° and 120° counterclockwise from x. The total readings are +500, +200 and −100 microstrain in that order. Independent thermometry gives a uniform free expansion of +200 microstrain along every in-plane direction. Assume a uniform small strain field over the grids and no other offsets. Find the greatest mechanical normal strain and its direction. What would a fourth grid at 90° read before thermal correction?",
      steps:[
        {text:"Use the double angle. Write the total reading as a mean m plus a cosine and sine. The three double angles are spaced evenly around a full circle, so their sine and cosine terms sum to zero.",math:"e(\\theta)=m+D\\cos2\\theta+G\\sin2\\theta,\\qquad m=(500+200-100)/3=200"},
        {text:"The x reading gives D = 300. Subtract the 120° reading from the 60° reading. Their cosine terms cancel. Here G is half the engineering shear strain.",math:"300=\\sqrt3 G,\\quad G=100\\sqrt3,\\quad \\gamma_{xy}=200\\sqrt3\\quad(\\mu\\varepsilon)"},
        {text:"Thermal correction removes the entire mean and leaves D and G unchanged. The largest mechanical extension is about 346.4 microstrain.",math:"e_{\\max,m}=\\sqrt{D^2+G^2}=200\\sqrt3,\\qquad 2\\theta_{\\max}=\\operatorname{atan2}(G,D)=30^\\circ"},
        {text:"The maximum lies at 15° from x. A 90° grid would read m − D = −100 microstrain before correction. Its equality with the 120° reading follows from this particular strain direction."},
      ],
      check:"The mechanical principal strains are equal and opposite. Reconstruct the 0° grid from the principal values. Adding 200 to 200√3 cos 30° gives the original 500 microstrain.",
    },
  ],
  practice:[
    reported({kind:'number',label:'Engineering shear',unit:'με',value:-360,abs:.1,prompt:'A uniform rectangular rosette at 0°, +45° and 90° reports 300, 20 and 100 microstrain. Report signed engineering shear in millionths.',
      hint:'Subtract the contribution of both coordinate directions from twice the diagonal reading.',slips:[{value:-180,feedback:'That value is the tensor shear component. Engineering shear is twice as large.'}],
      solution:[{text:'The mean of the two normal strains is 200 microstrain. The diagonal differs by −180.'},{text:'Doubling that difference gives γₓᵧ = −360 microstrain.'}],check:'A −45° gauge would read 380 microstrain under the same uniform field.'},'length ratio'),
    reported({kind:'number',label:'Greater in-plane strain',unit:'με',value:450,abs:.1,prompt:'A strain field has εₓ = 350, εᵧ = 50 and engineering shear γₓᵧ = 400, all in millionths. Find the greater in-plane principal strain.',
      hint:'Use half the shear and half the normal difference inside the square root.',slips:[{value:250,feedback:'The radius gives the difference from the mean. Add the mean strain to find the upper extreme.'}],
      solution:[{text:'The mean is 200. The radius is the hypotenuse of 150 and 200, or 250.'},{text:'The upper principal strain is 200 + 250 = 450 microstrain.'}],check:'Its partner is −50 microstrain. Together they preserve the trace of 400 microstrain.'},'length ratio'),
    {kind:'choice',prompt:'At a point in a plane, strain grids at 0°, 45° and 90° to the x axis all have the same unknown additive offset. Which quantity can be recovered from their readings alone?',
      options:[{text:'Mean normal strain.',feedback:'The common shift transfers directly to the mean.'},{text:'The larger principal strain.',feedback:'The center of the principal pair shifts, affecting its larger value.'},{text:'Engineering shear strain in xy.',feedback:'The coefficients 2, −1 and −1 sum to zero, canceling the common offset.'}],correct:2,
      hint:'Insert an identical extra term into each reading and simplify.',
      solution:[{text:'The shear expression becomes 2(b + u) − (a + u) − (c + u). The u terms cancel.'},{text:'The mean changes by u. Its recovery requires a separate reference.'}],check:'Independent errors on each grid do not cancel in this way.'},
    reported({kind:'number',label:'Worst-case shear error',unit:'με',value:32,abs:.05,prompt:'Each of three rectangular rosette readings has an independently bounded error of ±8 microstrain. Find the largest possible absolute error in reconstructed engineering shear in millionths.',
      hint:'Consider signs of all three errors that drive the shear estimate in the same direction.',slips:[{value:0,feedback:'Cancellation would follow from an identical common offset. The three errors can differ here.'}],
      solution:[{text:'A +8 error in the diagonal contributes +16. Errors of −8 in both axial grids add another +16.'},{text:'The total reaches 32 microstrain. Reversing all signs gives the opposite bound.'}],check:'This is a worst-case interval. A probabilistic estimate would need a noise model.'},'length ratio'),
  ],
  assignment:{title:'Check a heated instrument panel',brief:'Three grids at 0°, 45° and 90° report total strains of 620, 720 and 20 microstrain. The surface is traction-free. Use isotropic E = 200 GPa, ν = 0.30 and α = 12 microstrain/K. The uniform temperature rose 10 K. Instrument effects have been corrected. Assume small elastic strain.',
    deliverables:['Separate mechanical and thermal strain. Find the in-plane mechanical principal strains and the angle of greatest extension.','Report the three mechanical stress components on the x and y axes and predict total strain at −45°.','If the temperature rise is uncertain by ±2 K but the total strain readings are exact, bound the stress error and explain which outputs are unaffected.'],
    review:[
      {text:'Subtract 120 microstrain from each grid to get 500, 600 and −100. Engineering shear is 2(600) − 500 + 100 = +800 microstrain. The mean normal strain is 200 and the radius is √(300² + 400²) = 500 microstrain. Principal mechanical strains are 700 and −300 microstrain. The first lies at 26.565° from x.'},
      {text:'Plane stress gives σₓ = 103.30 MPa, σᵧ = 10.99 MPa and τₓᵧ = 61.54 MPa. A fourth grid at −45° should report total strain 620 + 20 − 720 = −80 microstrain.'},
      {text:'A common thermal correction error of 24 microstrain changes each normal stress by up to E(24 × 10⁻⁶)/(1 − ν) = 6.86 MPa. The shear, principal direction and spacing between the principal values stay fixed.'},
    ]},
  readings:[
    {title:'UC Davis ENG 104, stress and strain formulas',url:'https://sokocalo.engr.ucdavis.edu/~jeremic/Classes/ENG104/Key_formulas_stress_and_strain.pdf',lookFor:'Recover the three independent entries from gauges at different orientations and identify the tensor shear convention.'},
    {title:'MIT 2.001, stress and strain transformations',url:'https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/resources/lec16/',lookFor:'Compare rotation of a strain tensor with the stress transformation.'},
    {title:'MIT 3.11, constitutive relations',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_const/',lookFor:'Locate the out-of-plane assumptions behind the plane stress constitutive law.'},
  ],
} satisfies Week
