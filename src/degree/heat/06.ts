import figures from '../figures/heat/06'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'06', title:'Transient conduction with spatial gradients',
  question:'A hot plate comes out of a quench with a cold surface. How long can its center remain hot?',
  goals:['Compare transient depth and time scales with thermal diffusivity and Fourier number.','Choose between a half-space approximation and a finite-wall solution.','Check stability and boundary treatment in a transient grid calculation.'],
  needs:['Separation of variables and Fourier series.','Lumped-capacitance screening and local energy storage.'],workshop:'11-04',
  sections:[
    s('Ask how far the temperature change has traveled',
      t('For a homogeneous solid without generation, divide the conduction equation by volumetric heat capacity. Thermal diffusivity α compares conductivity with the ability to store heat. A high conductivity alone does not guarantee a rapid temperature response.',String.raw`\frac{\partial T}{\partial t}=\alpha\frac{\partial^2T}{\partial x^2},\qquad \alpha=\frac{k}{\rho c},\qquad Fo=\frac{\alpha t}{L^2}`),
      t('The scale √(αt) is the distance over which diffusion has a substantial influence. Doubling the depth of interest requires roughly four times as long for a similar response. State which length you use in Fo. A symmetric plane wall usually uses half-thickness.'),
      t('For a semi-infinite body initially at Ti whose surface at x = 0 suddenly stays at Ts, the solution depends on one similarity coordinate. At large x the initial temperature is recovered. Write η = x/(2√(αt)) and let F(η) be the remaining temperature fraction. Substitution into the heat equation gives F″ + 2ηF′ = 0, hence F′ is proportional to exp(−η²). Normalizing its integral from 0 to η to approach 1 at infinity gives the error function.',String.raw`\frac{T(x,t)-T_s}{T_i-T_s}=\operatorname{erf}\left(\frac{x}{2\sqrt{\alpha t}}\right)`)),
    s('Bring the opposite face back into the model',
      t('A plane wall spans −L to L. Both faces suddenly see the same convection coefficient and ambient temperature. Use θ = T − T∞ and X = x/L. Assume a uniform initial temperature. Symmetry eliminates sine modes. For a spatial term cos(λX), the convective condition at X = 1 reads (k/L)λ sin λ = h cos λ. Dividing by the cosine gives the root equation.',String.raw`\lambda_n\tan\lambda_n=Bi_L=\frac{hL}{k},\qquad \frac{\theta}{\theta_i}=\sum_{n=1}^{\infty}C_n\cos(\lambda_n X)e^{-\lambda_n^2 Fo}`),
      t('Project the initial ratio of one onto each cosine over 0 ≤ X ≤ 1. The coefficient is the integral of cos(λX) divided by the integral of cos²(λX). These integrals are sin λ/λ and 1/2 + sin(2λ)/(4λ). At the center every cosine in the sum equals one.',String.raw`C_n=\frac{4\sin\lambda_n}{2\lambda_n+\sin(2\lambda_n)}`),
      t('The high modes decay quickly. Before keeping only the first, estimate the next contribution and compare it with the temperature tolerance. Immediately after a sudden boundary change a one-term truncation can badly miss the surface behavior.')),
    s('Step one node forward',
      t('Use a uniform spatial grid with spacing Δx and explicit Euler time stepping. For a one-dimensional interior node define the mesh ratio r. Compute the next time level entirely from the old one.',String.raw`r=\frac{\alpha\Delta t}{(\Delta x)^2},\qquad T_i^{n+1}=rT_{i-1}^{n}+(1-2r)T_i^n+rT_{i+1}^{n}`),
      t('For constant α the usual interior stability condition is r ≤ 1/2. The update then averages previous values with nonnegative weights. A convective surface node, multiple dimensions or a different method can impose another restriction.'),
      t('If you halve Δx at fixed α, reduce the explicit time step by a factor of four to keep the same r. Compare temperatures at the same physical position and time on both grids. Check energy conservation and agreement with a limiting solution.')),
    {title:'Can an interior time step fail at the surface?',steps:[
      {text:'A one-dimensional grid uses 1 mm spacing in a solid with conductivity 5 W/(m·K) and volumetric heat capacity 5 × 10⁶ J/(m³·K). One end is held fixed and the other convects with h = 2500 W/(m²·K). No heat is generated.'},
      {text:'A square meter of the surface cell contains half a grid interval. Its heat capacity is 2500 J/K. It exchanges heat with the next node through 5000 W/K and with air through 2500 W/K.',
        math:'2500\\frac{T_s^{n+1}-T_s^n}{\\Delta t}=5000(T_1^n-T_s^n)+2500(T_\\infty-T_s^n)'},
      {text:'The old surface value has weight 1 − 3Δt for seconds. Keeping it nonnegative limits the step to one third of a second. Interior nodes alone permit 0.50 s.',
        math:'\\Delta t_{\\rm surface}\\le\\frac{2500}{5000+2500}\\ \\mathrm s'},
      {text:'At 0.40 s a 90 °C surface with both neighbor and air at 20 °C would jump to 6 °C. That impossible undershoot exposes the missing surface check.'}
    ]}
  ],
  worked:[
    ex('Scale a cooling time','A wall of half-thickness 10 mm has α = 1.0 × 10⁻⁵ m²/s. When is Fo = 0.50? How does the answer change for twice the half-thickness?',[
      t('Solve t = Fo L²/α. For L = 0.010 m the time is 5 s.'),
      t('For L = 0.020 m the time is 20 s. At the same h and k the Biot number also changes.')],
      'Equal Fourier number alone cannot guarantee equal temperature ratio under different convective boundary conditions.'),
    ex('Use a tabulated error function','A thick solid initially at 100 °C is suddenly held at 20 °C on one face. At a particular depth and time the similarity coordinate is 0.50. Use erf(0.50) = 0.52050 and find the temperature at this depth under the half-space approximation.',[
      t('The fraction of the initial surface-to-solid temperature difference remaining at depth is 0.52050.'),
      t('The temperature is 20 + 80 × 0.52050 = 61.64 °C.')],
      'The imposed surface and the undisturbed interior bound this result.'),
    ex('Estimate a center temperature','For an initially uniform convecting plane wall with BiL = 1, take λ₁ = 0.8603 and C₁ = 1.1191. At Fo = 1, estimate the center ratio. Use λ₂ = 3.4256 and |C₂| = 0.1517.',[
      t('At X = 0 the first spatial factor is 1. Thus θ/θi ≈ 1.1191 exp(−0.8603²) ≈ 0.534.'),
      t('The next term has magnitude 0.1517 exp(−3.4256²) ≈ 1.22 × 10⁻⁶. That contribution is small compared with a ratio tolerance of 0.001.')],
      'The next-term comparison checks truncation. It gives no bound on uncertainty in the assumed h.')
  ],
  practice:[
    num('A wall uses half-thickness 0.020 m and diffusivity 5.0 × 10⁻⁶ m²/s. Find the Fourier number after 20 s.','Fourier number','',.25,.0001,'Divide αt by the square of the stated half-thickness.',[
      t('The ratio is (5 × 10⁻⁶ × 20)/0.020² = 0.25.')],
      'The diffusion scale is half the chosen length.'),
    num('For α = 1.0 × 10⁻⁵ m²/s, how many seconds give a diffusion length √(αt) of 10 mm?','Time','s',10,.001,'Square the target distance after converting it to metres.',[
      t('Time is 0.010²/(10⁻⁵) = 10 s.')],
      'The length is a scale for the response. Diffusion has no sharp front.'),
    num('An interior grid node is at 20 °C. Its left and right neighbors are at 30 and 50 °C. With r = 0.10, take one explicit one-dimensional diffusion step.','New temperature','°C',24,.001,'Use only old temperatures in the second difference.',[
      t('The increment is 0.10(30 − 40 + 50) = 4 K. The new temperature is 24 °C.')],
      'Both neighbors are warmer, so the node warms.',[[40,'The neighbor average would correspond to r = 0.50.']]),
    decide('A one-dimensional heat equation uses a forward time step and centered spatial differences with r = αΔt/(Δx)² = 0.40. Halve the grid spacing at the same time step and diffusivity. What happens to the interior stability check?',[
      ['r becomes 0.20 and passes.','Spacing is squared in the denominator.'],['r becomes 1.60 and fails.','Divide the old time step by four to recover the original ratio.'],['r stays at 0.40 and passes.','The ratio also depends on space and time increments.']],1,'Compare the new Δx² with the original value.',[
      t('Halving the spacing quarters the denominator of r. The new value is 4 × 0.40 = 1.60, above the one-dimensional interior limit of 0.50. The center weight is now 1 − 2r = −2.20, and high-frequency errors can grow.')],
      'Check the boundary-node scheme before choosing the final time step.')
  ],
  assignment:assignment('Check a quench estimate at depth','A half-space initially at 180 °C is held at 20 °C at x = 0 from t = 0 onward. Use α = 4.0 × 10⁻⁶ m²/s. At 8 mm depth evaluate t = 4 s and t = 16 s using erf(1) = 0.84270 and erf(0.5) = 0.52050. A reviewer suggests applying the same approximation to a 10 mm wall whose far face is also cooled.',
    ['Find both temperatures and the direction of the heat flux.','Compare the diffusion scales with the distance from the observation point to the far face.','Specify an explicit interior time-step ceiling for Δx = 1 mm in a finite-wall model.'],
    [t('The similarity coordinates are 1 and 0.5. The temperatures are 20 + 160 × 0.84270 = 154.83 °C and 20 + 160 × 0.52050 = 103.28 °C. In the half-space heat flows toward the cooled face, along −x.'),
     t('The scales √(αt) are 4 and 8 mm. The second cooled face would be only 2 mm from the point. Ignoring its influence is poorly justified at both times.'),
     t('For the one-dimensional interior stencil, Δt ≤ (0.001)²/(2 × 4 × 10⁻⁶) = 0.125 s. Impose both face conditions and compare with a grid having half the spacing at matched output times.')]),
  readings:[reading("CU Boulder LearnChemE · Semi-infinite solids","https://learncheme.com/quiz-yourself/interactive-self-study-modules/semi-infinite-solid/semi-infinite-solid-intro/",'Choose a depth scale for deciding whether the far boundary matters.'),reading("CU Boulder LearnChemE · Transient conduction in a sphere","https://learncheme.com/quiz-yourself/interactive-self-study-modules/transient-conduction-with-spatial-effects/transient-conduction-with-spatial-effects-intro/",'Compare center and surface temperatures in a finite solid, noting the change of geometry.'),reading("Lienhard and Lienhard · A Heat Transfer Textbook, third edition","https://people.sabanciuniv.edu/syesilyurt/courses/me309/ahttv124.pdf",'Consult the transient conduction chapter for plane-wall eigenfunctions and boundary conditions.')]
} satisfies Week
