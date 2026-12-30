import figures from '../figures/vibrations/12'
import type {Week} from '../types'

export default {
  figures,
  id:'12', title:'Distributed systems and Rayleigh estimates',
  question:'A motion sensor changes the frequency it was meant to measure. Can its influence be estimated before installing it?',
  goals:['Derive the string and beam frequency scalings from distributed inertia and stiffness.','Use the boundary conditions to choose an admissible trial shape.','Apply the Rayleigh quotient to a beam carrying a point mass and interpret the bound correctly.'],
  needs:['Partial derivatives and separation of variables','Elastic energy of a linear spring','Kinetic energy of a nonuniform velocity field'],
  workshop:'07-02',
  sections:[
    {title:'Replace a list of coordinates with a displacement field',steps:[
        {text:'A taut string of uniform mass per length μ carries a constant tension T. At small transverse slopes the difference between the transverse components of tension on a short segment is approximately T times the change in slope. Newton’s law gives the wave equation.',math:String.raw`\mu w_{tt}=T w_{xx}`},
        {text:'With fixed ends at 0 and L, separated sinusoidal motions have shapes sin(nπx/L). The end conditions select integer half wavelengths. The natural angular frequencies grow in direct proportion to the mode number n.',math:String.raw`\omega_n=\frac{n\pi}{L}\sqrt{\frac{T}{\mu}},\qquad n=1,2,\ldots`},
        {text:'A slender Euler–Bernoulli beam obtains restoring action from bending. Curvature gives a bending moment and two spatial derivatives of that moment give a transverse restoring force per length. For uniform rigidity EI and negligible shear deformation and rotary inertia,',math:String.raw`\mu w_{tt}+EI w_{xxxx}=0`},
        {text:'A beam therefore needs four spatial boundary conditions. A clamp prescribes zero displacement and slope. A simple support sets zero displacement and bending moment. An unloaded free tip has zero bending moment and shear. A tip mass changes the shear boundary condition by adding inertia.'},
      ]},
    {title:'Compare exact uniform beam modes',steps:[
        {text:'For a simply supported uniform beam, the sine function satisfies both zero displacement and zero curvature at both ends. Substitution gives a quadratic progression in n.',math:String.raw`\omega_n=\left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}`},
        {text:'A uniform cantilever has different boundary conditions. Its spatial solution combines ordinary and hyperbolic sine and cosine terms. For the unloaded tip, the first positive root of cos β cosh β = −1 is about 1.8751. The first angular frequency is β²√(EI/μ)/L².'},
        {text:'The simply supported beam and cantilever have different frequency coefficients but the same inverse-square length dependence. Compare either beam with the tensioned string. At constant properties, doubling length halves a string frequency and quarters a bending frequency. At high modes a real beam can depart from Euler–Bernoulli behavior as shear and rotation effects become important.'},
      ]},
    {title:'Estimate the lowest mode from an assumed shape',steps:[
        {text:'In the small-slope beam model each cross section stays plane and normal to the deflected axis. A fiber a distance y from the neutral axis has strain approximately −y times the curvature, with the chosen sign. For a homogeneous linearly elastic section, integrate the strain energy density over its area A. Here E is Young’s modulus and I is the area moment about the neutral axis.',math:String.raw`\int_A\tfrac12 E(-y w_{xx})^2\,dA=\tfrac12 EI(w_{xx})^2,\qquad I=\int_A y^2\,dA`},
        {text:'This gives energy per unit length. Integrate along the span to find the total bending energy. For a shape written in terms of u = x/L, each derivative with respect to x supplies a factor 1/L.'},
        {text:'Choose w(x,t) = φ(x)q(t) satisfying the geometric boundary conditions and having finite strain energy. A point mass mₚ at xₚ moves by φ(xₚ)q. Equate maximum bending and kinetic energies for this assumed harmonic motion.',math:String.raw`\omega_R^2=\frac{\int_0^L EI[\phi''(x)]^2 dx}{\int_0^L\mu[\phi(x)]^2dx+m_p[\phi(x_p)]^2}`},
        {text:'A cantilever trial function must satisfy the clamped displacement and slope. An admissible trial can have nonzero curvature at a free end. The zero moment belongs to the exact unloaded free boundary, while the variational calculation enforces the prescribed displacements and rotations directly. For a simple support prescribe only the displacement.'},
        {text:'For a taut string, a short element of horizontal length dx lengthens by about half its squared slope times dx. Multiplying by tension gives strain energy to second order. With w = φq, the generalized stiffness therefore uses one spatial derivative.',math:String.raw`K_{\rm string}=T\int_0^L(\phi')^2\,dx,\qquad K_{\rm beam}=\int_0^L EI(\phi'')^2\,dx`},
        {text:'A continuous piecewise linear shape with an interior corner can have finite string energy. The same corner would impose a jump in beam rotation. Smoothing a fixed slope jump over a vanishing interval drives the beam bending energy to infinity.'},
        {text:'A global scale on φ cancels. Normalizing the largest displacement to one makes the denominator a convenient generalized mass. A point near a node contributes little to that mode’s effective inertia even if its physical mass is substantial.'},
        {text:'For a conservative stable system with positive mass, an admissible Rayleigh quotient is an upper bound on the lowest squared frequency in the allowed space. To see the direction of the bound, expand the trial shape in exact mass-normalized modes. The quotient is a weighted mean of their squared frequencies, with weights proportional to squared expansion coefficients. No such mean can fall below the smallest contributing value. An estimate below a required minimum can rule out a candidate. An estimate above that minimum alone does not prove compliance.'},
      ]},
  ],
  worked:[
    {title:'Compare two simply supported shapes',prompt:'Use u = x/L and try φ = u(1 − u) for a simply supported uniform beam with no point mass. Compare the Rayleigh frequency with the exact first bending frequency.',
      steps:[
        {text:'The trial shape vanishes at both ends. Its second derivative with respect to x is −2/L². Thus generalized stiffness is 4EI/L³.'},
        {text:'The integral of u²(1 − u)² from 0 to 1 is 1/30. Effective mass in this normalization is μL/30.'},
        {text:'The estimated angular frequency is √120 times √(EI/μ)/L². The exact coefficient is π². Their ratio is 1.110, about 11% high.'},
      ],check:'The geometric end constraints are satisfied. The assumed shape does not also enforce zero end curvature, which helps explain the imperfect estimate.'},
    {title:'Place a sensor on a string mode',prompt:'A uniform fixed-end string before instrumentation has total mass 0.80 kg. For the second mode use φ = sin(2πx/L). Estimate the added modal mass from a 20 g point sensor at midspan and at one quarter span.',
      steps:[
        {text:'The unloaded generalized mass in this normalization is half the total, or 0.40 kg.'},
        {text:'At midspan φ = 0. The point sensor makes no contribution to this assumed mode. At a quarter span φ = 1, adding 0.020 kg.'},
        {text:'With the shape held fixed, the quarter-span frequency ratio is √(0.40/0.42) = 0.9759.'},
      ],check:'A midpoint displacement sensor would also be blind to this mode. A good measurement location must balance motion sensitivity against loading.'},
    {
      title:"Where does a weak beam segment matter most?",
      prompt:"A 1.00 m simply supported Euler–Bernoulli beam has uniform mass per length 1.00 kg/m and nominal EI = 100 N·m². A different material halves EI over half the length while preserving mass. Compare placing it in the middle half with splitting it over the two end quarters. Use the original first bending shape in a Rayleigh estimate. Can either layout be ruled out for a required first frequency of at least 13 Hz?",
      steps:[
        {text:"Use u = x/L and φ = sin(πu). The squared curvature has the same spatial weighting as sin²(πu). Only the stiffness integral changes. For the uniform beam the angular frequency is π²√(EI/(ρAL⁴)), giving f₀ = 5π Hz."},
        {text:"The middle half contains more than half the bending energy of this trial motion. Integrate with sin² z = (1 − cos 2z)/2.",math:"p=\\frac{\\int_{1/4}^{3/4}\\sin^2(\\pi u)\\,du}{\\int_0^1\\sin^2(\\pi u)\\,du}=\\frac12+\\frac1\\pi"},
        {text:"Halving stiffness where the energy fraction is p removes p/2 of the numerator. The two end quarters have the complementary weighting.",math:"f_{\\rm mid}=f_0\\sqrt{1-p/2}\\approx12.07\\ \\mathrm{Hz},\\quad f_{\\rm ends}=f_0\\sqrt{1-(1-p)/2}\\approx14.98\\ \\mathrm{Hz}"},
        {text:"An admissible Rayleigh trial gives an upper bound on the first frequency. The middle layout fails even by this upper bound. The end layout needs a stronger calculation before claiming it passes."},
      ],
      check:"The two squared frequency ratios add to 1.5 because the weakened regions partition the span. Uniformly halving EI everywhere would instead multiply the frequency by 1/√2.",
    },
  ],
  practice:[
    {kind:'number',unitWords:'v1',label:'Fundamental frequency',unit:'Hz',value:25,abs:0.01,slips:[
        {value:50,feedback:'This uses a single span for the wavelength. The fixed-end fundamental fits half a wave.'},
      ],prompt:'A 2.0 m taut string has tension 100 N and line density 0.010 kg/m. Both ends are fixed. Find the fundamental frequency in hertz.',hint:'The first wavelength is twice the length. Divide wave speed by that wavelength.',
      solution:[
        {text:'Wave speed is √(100/0.010) = 100 m/s.'},
        {text:'The first wavelength is 4.0 m, so the frequency is 25 Hz.'},
      ],check:'Doubling tension would increase the frequency by √2.'},
    {kind:'number',label:'Second bending frequency',unit:'Hz',value:72,abs:0.02,slips:[
        {value:36,feedback:'This linear spacing describes a tensioned string. A uniform simply supported beam has quadratic mode spacing.'},
      ],prompt:'An ideal uniform simply supported Euler–Bernoulli beam has first bending frequency 18 Hz. Find its second bending frequency with no added mass.',hint:'The spatial wavenumber doubles between these modes. Bending frequency depends on its square.',
      solution:[
        {text:'For these supports the frequency ratio f₂/f₁ is 2².'},
        {text:'The second frequency is 4(18) = 72 Hz.'},
      ],check:'This exact ratio does not automatically apply to a cantilever or an instrumented beam.'},
    {kind:'choice',correct:1,options:[
        {text:'An upper bound cannot rule out a pass.',feedback:'An upper bound below the minimum excludes all feasible exact values.'},
        {text:'The system fails the required minimum.',feedback:'The exact lowest frequency can be no larger than the 44 Hz admissible estimate.'},
        {text:'The exact first frequency equals 44 Hz.',feedback:'Equality requires a trial shape in the first eigenspace. An arbitrary admissible shape need not achieve it.'},
      ],prompt:'A lossless model has symmetric positive definite mass and stiffness matrices. An admissible trial shape gives a first-frequency Rayleigh estimate of 44 Hz. The required minimum is 45 Hz. What follows for this model?',hint:'Decide on which side of the exact fundamental the Rayleigh estimate lies.',
      solution:[
        {text:'An admissible quotient bounds the lowest frequency from above.'},
        {text:'The actual modeled frequency is at most 44 Hz and therefore below the required minimum.'},
      ],check:'An estimate of 46 Hz would be inconclusive for this minimum requirement.'},
    {kind:'number',label:'Added generalized mass',unit:'kg',value:0.018,abs:0.0001,slips:[
        {value:-0.03,feedback:'A negative shape reverses motion relative to the generalized coordinate, but its kinetic energy is positive.'},
      ],prompt:'An accelerometer has mass 0.050 kg. At its attachment point the assumed dimensionless mode shape equals −0.60. How much generalized mass does the sensor add in that normalization?',hint:'Kinetic energy uses the square of the local velocity ratio.',
      solution:[
        {text:'The velocity at the attachment is −0.60 times the generalized speed.'},
        {text:'The mass contribution is 0.050(0.60²) = 0.0180 kg.'},
      ],check:'Flipping the sign of the entire mode shape leaves the result unchanged.'},
  ],
  assignment:{title:'Budget accelerometer mass on a cantilever',brief:'A uniform cantilever has L = 0.80 m, EI = 50 N·m² and μ = 0.60 kg/m. Approximate its first mode with φ = (3u² − u³)/2 where u = x/L. A 0.120 kg sensor can be mounted at the free tip or at half span. Neglect sensor rotational inertia, cable loads and mount stiffness. The instrumented model should retain a first frequency of at least 7 Hz.',
    deliverables:['Verify geometric admissibility and derive the trial stiffness and distributed generalized mass. Compare the bare trial frequency with the exact uniform cantilever prediction.','Estimate the two instrumented frequencies and compare displacement sensitivity at the sensor locations.','Use the bound to decide what can be ruled out and what further calculation or measurement is needed.'],
    review:[
        {text:'The shape and slope vanish at the clamp and φ(1) = 1. Its second spatial derivative is 3(1 − u)/L². Integrating the squared curvature gives 3EI/L³ = 292.97 N/m. For the generalized mass, integrate φ² = (9u⁴ − 6u⁵ + u⁶)/4 from 0 to 1. This gives (9/5 − 1 + 1/7)/4 = 33/140. Multiplication by μL gives 0.11314 kg.'},
        {text:'The bare trial frequency is 8.099 Hz. The exact first-mode estimate using β = 1.8751 is 7.982 Hz. The trial value lies on the expected high side.'},
        {text:'At the tip add the full 0.120 kg, giving 5.642 Hz. At half span φ = 0.3125, adding 0.01172 kg and giving 7.709 Hz. The half-span signal is only 31.25% of tip displacement in the assumed shape.'},
        {text:'The tip installation fails the 7 Hz minimum even by the upper bound. The half-span estimate alone cannot establish a pass. Refine the mode calculation or compare with a low-mass independent measurement.'},
      ]},
  readings:[
    {title:'Texas A&M ME 617, bars and beams',url:'https://rotorlab.tamu.edu/me617/HD14%20Vibrations%20of%20bars%20and%20beams.pdf',lookFor:'Distinguish the displacement, slope, moment and shear conditions at beam boundaries.'},
    {title:'Stanford AA 242B, displacement approximations for continuous systems',url:'https://web.stanford.edu/group/frg/course_work/AA242B/CA-AA242B-Ch5.pdf',lookFor:'Derive a displacement-based approximation and interpret its variational bound.'},
    {title:'Duke CEE 541, real vibration modes',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/RealModes.pdf',lookFor:'Connect the continuous mass weighting to a discrete modal projection.'},
  ],
} satisfies Week
