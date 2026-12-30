import figures from '../figures/materials/05'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'05', title:'Diffusion and case depth',
  question:'A drawing now calls for a hardened layer twice as deep. Does the original time at temperature need to double?',
  goals:['Give diffusion flux its correct sign and dimensions.','Use conservation to obtain a transient diffusion model.','Estimate time to reach a specified concentration at depth and test the half-space assumption.'],
  needs:['Concentration and temperature dependence of rate coefficients.','Partial derivatives and a one-dimensional balance.'],workshop:'11-01',
  sections:[
    s('Keep concentration distinct from flux',
      t('Imagine a slice of a uniform solid with its normal along x. Solute atoms move in both directions. If one side contains more mobile solute, more atoms may cross from that side in a given time. In the dilute, single-phase, constant-temperature model, the net molar flux follows Fick’s first law.',String.raw`J=-D\frac{\partial c}{\partial x}`),
      t('With c in mol/m³ and diffusivity D in m²/s, flux has units mol/(m²·s). A concentration falling toward positive x gives a positive flux. In a uniform slab with constant D, no sources and steady conditions, the flux is constant and the concentration is linear.'),
      t('Steady concentration at a location can coexist with a nonzero flux. Equal inflow and outflow make its time derivative zero. At a boundary impermeable to the solute, the normal component of its flux vanishes. Thermal insulation alone says nothing about passage of solute.')),
    s('Close the balance on a thin slice',
      t('Take a slice of cross section A and thickness Δx. Solute accumulation is the net inflow through its two faces. With no creation or destruction, divide the difference in fluxes by Δx and let the thickness shrink.',String.raw`\frac{\partial c}{\partial t}=-\frac{\partial J}{\partial x}=\frac{\partial}{\partial x}\left(D\frac{\partial c}{\partial x}\right)`),
      t('Constant D gives the diffusion equation with D multiplying the second spatial derivative. At an interior peak with strictly negative second derivative the concentration falls. A smooth flat-topped peak can have zero second derivative, giving zero instantaneous rate there even though nearby concentrations change. A linear profile has zero curvature.'),
      t('For temperature-dependent transport, a common fit is D = D₀ exp(−Q/RT). Use activation energy per mole and kelvin. Check the phase and diffusion path. A single bulk fit may miss transport along a boundary or a change in crystal structure.')),
    {title:'Can concentration jump while flux stays continuous?',steps:[
      {text:'Two flat layers of equal area and thickness 0.60 mm carry a steady one-dimensional solute flux. Outer concentrations are 12 mol/m³ on the left and 4 mol/m³ on the right. Diffusivities from left to right are 6 × 10⁻¹¹ and 1.2 × 10⁻¹⁰ m²/s. Each is constant in its layer. Assume no bulk sources or side losses.'},
      {text:'The interface has no storage or reaction. Its supplied partition rule gives concentration 2c just to the right when the value just to the left is c. Within each layer the profile is linear. Equate the two rightward fluxes with concentrations entered in mol/m³.',
        math:'\\underbrace{10^{-7}(12-c)}_{J_{\\rm left}}=\\underbrace{2\\times10^{-7}(2c-4)}_{J_{\\rm right}}'},
      {text:'The interface values are 4 and 8 mol/m³. The flux through both layers is +8 × 10⁻⁷ mol/(m²·s). Each profile slopes down toward the right even though the concentration jumps up at the interface.'},
      {text:'Conservation alone gives one equation for two interface values. The partition rule closes the problem. A single straight gradient through both solids would discard that rule.'}
    ]},
    s('Define the depth by a threshold',
      t('Start a semi-infinite body at uniform c₀ and hold its surface at a larger constant cₛ. For constant D the normalized increase at depth x depends on the combination x divided by twice the square root of Dt.',String.raw`\frac{c(x,t)-c_0}{c_s-c_0}=\operatorname{erfc}\left(\frac{x}{2\sqrt{Dt}}\right)`),
      t('The complementary error function equals one at zero and decays toward zero at large positive argument. For a fixed normalized threshold strictly between zero and one, let η be the positive argument of erfc that gives this fraction. The corresponding depth is 2η√(Dt). Doubling depth at constant D and η takes four times as long.'),
      t('Confirm the back surface is far from the region of appreciable concentration change. Hardness can also depend on subsequent cooling and microstructure. A concentration depth becomes a hardness depth only after an independent calibration.'))
  ],
  worked:[
    ex('Compute a steady inventory transfer','A 2.0 mm wall separates fixed concentrations 80 and 20 mol/m³, with the higher concentration at x = 0. Let D = 2.0 × 10⁻¹⁰ m²/s. Find flux and amount crossing 0.10 m² in one hour at steady state.',[
      t('The gradient is (20 − 80)/0.002 = −30,000 mol/m⁴. The flux is +6.00 × 10⁻⁶ mol/(m²·s).'),
      t('Multiply by 0.10 m² and 3600 s to obtain 0.00216 mol.')],
      'The net transport is toward decreasing concentration.'),
    ex('Locate a threshold','A solid initially at uniform concentration occupies a half-space. Its surface concentration is raised and held fixed. With constant D = 2.50 × 10⁻¹¹ m²/s, find the depth after 3600 s where the concentration rise reaches 47.95% of the surface rise. Use erfc(0.50) ≈ 0.4795.',[
      t('The product Dt is 9.00 × 10⁻⁸ m². Its square root is 0.000300 m.'),
      t('Twice η is one, so the depth is 0.300 mm. At that depth the increase above c₀ is about 48% of the increase at the surface.')],
      'At four hours the same threshold would be at 0.600 mm if the boundary assumptions held.'),
    ex('Estimate a thermal sensitivity','A single-phase model has Q/R = 12,000 K. Compare its fitted D at 1000 and 900 K without using a prefactor.',[
      t('The logarithm of the hot-to-cold ratio is 12,000(1/900 − 1/1000) = 1.333.'),
      t('The ratio is about 3.79. At fixed time the predicted depth ratio for the same normalized threshold is √3.79 ≈ 1.95.')],
      'An increase in D by a given factor causes a smaller fractional increase in depth.')
  ],
  practice:[
    num('At fixed temperature a constant-D half-space reaches a specified normalized threshold at depth 0.40 mm after 2.00 h. How long to reach 0.60 mm from the same initial state and surface condition?','Total time','h',4.5,.005,'Time scales with the square of depth.',[
      t('The depth ratio is 1.5. The total time is 2.00 × 1.5² = 4.50 h.')],
      'This is total time from the initial uniform state.',[[3,'Linear time scaling misses the square-root dependence.']]),
    num('A surface treatment holds the face of a uniform half-space at constant concentration. The target concentration corresponds to η = 0.75. For D = 4.00 × 10⁻¹² m²/s, find its depth after 6400 s.','Depth','mm',.24,.0005,'Which distance in the diffusion solution sets the scale for η?',[
      t('The product Dt is 2.56 × 10⁻⁸ m². Its square root is 0.000160 m, or 0.160 mm.'),
      t('Solve η = x/(2√(Dt)) for the depth from the treated face. This threshold lies at 2(0.75)(0.160) = 0.240 mm.')],
      'At a quarter of the time the same threshold would be half as deep, at 0.120 mm.',[[.16,'This is the length √(Dt). The threshold is at 2η times this distance.']]),
    decide('A slab has concentration decreasing linearly with x at steady state. Diffusivity is uniform and positive. What is the flux along x?',[
      ['Zero at each position.','A nonzero slope produces flux.'],['Positive and growing with x.','This would deplete a source-free slice.'],['Positive and uniform.','The negative constant slope gives a positive constant flux.']],2,'Compare the first and second derivatives of a line.',[
      t('The slope gives nonzero flux. Zero curvature makes its divergence vanish, so no solute accumulates.')],
      'Steady state permits transport.'),
    num('A steady wall transmits 2.00 × 10⁻⁵ mol/(m²·s) across 0.40 m² for 500 s. Find the total transferred amount.','Amount','mmol',4,.005,'Flux counts amount per area per time.',[
      t('Multiply the flux by area and time for 0.00400 mol. This equals 4.00 mmol.')],
      'Doubling either area or time doubles the amount under fixed flux.')
  ],
  assignment:assignment('Test a depth claim','A modeled diffusion profile has 0.20% initial solute and a constant surface level of 1.00% by mass. Assume constant density and D = 1.00 × 10⁻¹¹ m²/s. The target level is 0.60% at 0.500 mm. Use erfc(0.47694) = 0.500. A proposed part is 0.700 mm thick with an impermeable back face. Treat all records as classroom data.',
    ['Estimate the time using a semi-infinite solid.','Compute the similarity coordinate at the actual back face and use erfc(0.668) ≈ 0.345 to test that approximation.','State a more appropriate model and the further evidence needed for a hardness requirement.'],
    [t('The target normalized increase is (0.60 − 0.20)/(1.00 − 0.20) = 0.500. Solving t = (0.000500/(2 × 0.47694))²/D gives about 27,480 s or 7.63 h.'),
     t('The back coordinate at that time would be 0.47694 × 0.700/0.500 ≈ 0.668. The half-space model gives a back-face solute content of 0.20% + 0.345 × (1.00% − 0.20%) ≈ 0.476% by mass. The predicted slope there is still negative. Fick’s law therefore predicts outward transfer through a face where the part requires zero flux.'),
     t('Use the finite slab equation with prescribed front concentration and zero back gradient. Validate D, surface behavior and the relation between local solute, processing history and hardness against independent profiles.')]),
  readings:[reading("DoITPoMS · Diffusion","https://www.doitpoms.ac.uk/tlplib/diffusion/index.php",'Reconstruct the sign of Fick’s law and the slice balance.'),reading("MIT OpenCourseWare · 24. Diffusion","https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/pages/reactions-and-kinetics/24-diffusion/",'Relate thermal activation to diffusion mechanisms and length scales.')]
} satisfies Week
