import figures from '../figures/materials/04'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'04', title:'Slip, dislocations and strengthening',
  question:'Two grains carry the same axial stress. Why does one start to slip while its neighbor still responds elastically?',
  goals:['Resolve a uniaxial stress onto a candidate slip system.','Explain how obstacles affect the motion of dislocations.','Fit and test a grain-size strengthening law in consistent units.'],
  needs:['Unit vectors and dot products.','Normal and shear traction on a cut.'],workshop:'05-04',
  onPaper: {
    after: 'Use a grain-size correlation as a fit',
    title: 'Inferring grain size from two coupons',
    ask: 'Can both readings be explained by a positive, finite grain size? A teaching fit gives yield stress σ = 120 + 300/√d with σ entered in MPa and grain size d in μm. Two coupons read 150 and 90 MPa. Treat the readings as exact for this algebraic check.',
    steps: [
      {
        text: 'Isolate the inverse square root and keep its sign restriction. At every finite positive size the model predicts a stress above its intercept.',
        math: '\\frac1{\\sqrt d}=\\frac{\\sigma-120}{300}>0',
      },
      {
        text: 'At 150 MPa the right side is 0.10. Inverting gives √d = 10 and d = 100 μm. At 90 MPa the right side is −0.10, which admits no physical size under this model.',
      },
    ],
    verify:
      'Squaring too early produces 100 μm for both coupons. Substitution gives 150 MPa in both cases. The lower reading calls for a check of the fit and test conditions before inferring grain size.',
  },
  sections:[
    s('Cut the crystal on a slip plane',
      t('Slip changes the relative position of neighboring parts of a crystal along a direction in a plane. Let the load direction be e, the plane normal n and the slip direction s, each a unit vector. A valid slip direction lies in the plane, so n and s are perpendicular.'),
      t('For uniaxial stress σ the traction on that plane is σ(e·n)e. One projection accounts for the inclined area carrying the force. A second projection onto s picks out the shear component that drives this slip system.',String.raw`\tau_R=\sigma(\mathbf e\cdot\mathbf n)(\mathbf e\cdot\mathbf s)=\sigma\cos\phi\cos\lambda`),
      t('Here φ is the angle between load and normal. λ is the angle between load and slip direction. Check which angle a drawing labels. An angle to the plane itself is the complement of φ.')),
    s('Compare driving stress with resistance',
      t('An ideal slip criterion compares the magnitude of resolved shear to a critical value τc for that system and condition. The magnitude of the product of direction cosines is the Schmid factor m. For each system with m > 0, the required axial stress magnitude is τc/m. Compare those stresses. A system with m = 0 sees no resolved shear under this loading direction, regardless of the applied magnitude.'),
      t('Because n and s are perpendicular, the squares of the two projections sum to at most one. Twice their absolute product cannot exceed that sum. The maximum m is therefore one half, reached for equal projections with no third component.',String.raw`2|(\mathbf e\cdot\mathbf n)(\mathbf e\cdot\mathbf s)|\leq(\mathbf e\cdot\mathbf n)^2+(\mathbf e\cdot\mathbf s)^2\leq1`),
      t('Plastic strain proceeds as dislocations move. A dislocation has its own elastic strain field. Moving through a solute strain field changes the interaction energy, so additional shear can be required to move past the solute. Particles and intersecting dislocations can also obstruct motion. Cold work often increases subsequent flow stress because it creates and entangles dislocations. The elastic modulus can change much less.')),
    s('Use a grain-size correlation as a fit',
      t('For many polycrystalline metals over an appropriate grain-size range, a Hall–Petch fit relates measured yield stress to the inverse square root of a grain dimension d. Boundaries can hinder slip transmission between grains.',String.raw`\sigma_y=\sigma_0+k_y d^{-1/2}`),
      t('If d is in micrometres and stress in MPa, the slope has units MPa times the square root of a micrometre. Check this before applying coefficients from a table with d in metres. A factor of a million in length becomes a thousand under a square root.'),
      t('Compare samples at similar composition, texture, prior deformation, temperature and strain rate. Two points determine a fit and leave no independent test of the functional form. A single-crystal resolved shear threshold and a polycrystal grain-size fit describe different levels of the material.'))
  ],
  worked:[
    ex('Use a crystallographic direction','A cubic crystal is loaded along [100]. Test the plane (110) and slip direction [1, −1, 0] at 120 MPa tension. Treat this as a candidate geometry.',[
      t('Normalize the normal (1,1,0) and the direction (1,−1,0) by √2. Their dot product is zero. Each projects onto the load axis with magnitude 1/√2.'),
      t('The factor is 0.5 and resolved shear is 60 MPa. Reversing the slip direction changes its sign while preserving the magnitude.')],
      'Whether this candidate belongs to the available slip systems depends on the crystal.'),
    ex('Find the first system','A hypothetical grain has candidates A with m = 0.40 and τc = 32 MPa, and B with m = 0.30 and τc = 21 MPa. Which activates first in proportional loading?',[
      t('A requires 32/0.40 = 80 MPa of axial stress. B requires 21/0.30 = 70 MPa.'),
      t('B activates first despite its smaller factor. At 70 MPa, A reaches only 28 MPa of resolved shear.')],
      'Ranking by factor alone requires equal thresholds.'),
    ex('Fit two grain sizes','One condition yields at 200 MPa with d = 100 μm and at 260 MPa with d = 25 μm. Fit σ₀ and k using d in μm.',[
      t('The inverse roots are 0.10 and 0.20 per square root micrometre. The stress difference of 60 MPa divided by 0.10 gives k = 600 MPa·√μm.'),
      t('The intercept is 200 − 600 × 0.10 = 140 MPa. At d = 25 the fit returns 140 + 120 = 260 MPa.')],
      'The same slope with d in metres would be 0.600 MPa·√m.')
  ],
  practice:[
    num('An axial stress of 160 MPa acts on a valid system with φ = 60° and λ = 45°. Find the resolved shear magnitude.','Resolved shear','MPa',160*Math.cos(Math.PI/3)/Math.SQRT2,.05,'Project on the normal and then along slip.',[
      t('Multiply 160 by 0.500 and 0.7071 for 56.57 MPa.')],
      'The upper bound for any such system is 80 MPa.'),
    num('A grain has one active candidate with Schmid factor 0.36 and critical resolved shear 27 MPa. Find the axial tensile stress for first slip.','Applied stress','MPa',75,.05,'Solve mσ = τc.',[
      t('The applied stress is 27/0.36 = 75 MPa.')],
      'Multiplying by 0.36 returns the threshold.'),
    decide('A table lists a Schmid factor of 0.74 for uniaxial loading of one slip system. What should you do first?',[
      ['Use it as a valid fraction below one.','The perpendicularity of the plane normal and slip direction gives a tighter bound.'],['Recompute the two direction cosines.','The absolute factor cannot exceed 0.5 for this stress state.'],['Reverse the sign of the slip direction.','That changes the sign without correcting the magnitude.']],1,'Find the maximum product of two perpendicular projections of one unit vector.',[
      t('The maximum occurs when each projection has magnitude 1/√2. Their product has magnitude 1/2.')],
      'Check the geometry before assigning a material anomaly.'),
    num('A Hall–Petch fit has σ₀ = 90 MPa and k = 480 MPa·√μm. Estimate the yield stress for a grain size of 25 μm within the fitted range.','Yield stress','MPa',186,.1,'Find the grain-size contribution before adding the intercept.',[
      t('The slope uses √μm. Taking the square root of the grain size gives 5 √μm, so the increment k/√d is 480/5 = 96 MPa.'),
      t('Add the intercept. The fitted yield stress is 90 + 96 = 186 MPa.')],
      'Quadrupling grain size in this model halves the 96 MPa increment and leaves the intercept unchanged.',[[96,'This is just the grain-size increment. The intercept still contributes to the fitted stress.']])
  ],
  assignment:assignment('Test one strengthening explanation','Matched laboratory coupons yield at 180 MPa for d = 100 μm and 250 MPa for d = 25 μm. A third coupon with d = 49 μm yields at 240 MPa. Use the first two to fit a Hall–Petch law and reserve the third to test it. Treat the data as a teaching set.',
    ['Report both fitted parameters and a prediction for the third coupon.','Compute the signed residual as measured minus predicted and the grain size the fit would infer from 240 MPa.','Suggest a check that distinguishes grain-size measurement error from prior work hardening.'],
    [t('The inverse-root gap is 0.10 per square root micrometre, so k = 700 MPa·√μm and σ₀ = 110 MPa. At 49 μm the prediction is 110 + 700/7 = 210 MPa.'),
     t('The residual is +30 MPa. Solving 240 = 110 + 700/√d gives d = (700/130)² ≈ 29.0 μm.'),
     t('Repeat the grain-size measurement on independent fields with the same definition of d as in the fit. For a measurement error alone to explain this residual, a reported 49 μm would have to represent roughly 29 μm. Compare that discrepancy with the spread of repeated measurements and check the prior reductions. A matched series with controlled reductions at verified similar grain size could test a work-hardening explanation. One residual cannot identify its cause.')]),
  readings:[reading("DoITPoMS · Slip in Single Crystals","https://www.doitpoms.ac.uk/tlplib/slip/index.php",'Trace the two projections used to resolve shear.'),reading("DoITPoMS · Introduction To Dislocations","https://www.doitpoms.ac.uk/tlplib/dislocations/index.php",'Compare the motion of edge and screw dislocations.'),reading("DoITPoMS · Work hardening","https://www.doitpoms.ac.uk/tlplib/work_harden/summary.php",'Connect strain hardening to the interactions of moving dislocations.')]
} satisfies Week
