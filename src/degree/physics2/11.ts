import {average} from '../entry/bridges/physics2'
import figures,{model} from '../figures/physics2/11'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[average],
  id: '11',
  title: 'Maxwell’s equations and electromagnetic waves',

  question:
    'Current travels down a wire into a charging capacitor. How can two different surfaces spanning the same loop give the same magnetic circulation when one cuts the wire and the other passes entirely through vacuum?',
  goals: [
    'Apply the four Maxwell equations in integral form with consistent contour and surface orientations.',
    'Compute displacement current and use the vacuum wave equations to relate electric and magnetic amplitudes.',
    'Find intensity, intercepted power and force from an ideal electromagnetic wave.',
  ],
  needs: [
    'Compute flux, circulation and a time derivative of a surface integral.',
    'Use the vector identity for the curl of a curl or follow its supplied component consequence.',
    'Average the square of a sinusoid and distinguish peak from RMS amplitude.',
  ],
  sections: [
    {
      title: 'Resolve the apparent gap in current',
      steps: [
        {
          text: 'Take a stationary loop around a wire feeding a parallel-plate capacitor. A flat spanning surface cuts the wire. Another surface with the same boundary can extend into the vacuum gap without intersecting conducting material. Magnetic circulation around the original loop must be independent of this choice.',
        },
        {
          text: 'In the ideal gap, electric flux through the plate area is Q/ε₀. As the plates charge, ε₀ times the time derivative of that flux equals dQ/dt. This displacement current has the same units as conduction current.',
        },
        {
          text: 'For fixed oriented contours and surfaces in vacuum, the Ampère–Maxwell relation includes both contributions. Their individual values depend on the chosen surface.',
          math: String.raw`\oint_C\mathbf B\cdot d\boldsymbol\ell=\mu_0 I_{\rm cond}+\mu_0\epsilon_0\frac{d}{dt}\int_S\mathbf E\cdot d\mathbf A`,
        },
        {
          text: 'A contour enclosing part of the gap need not enclose that same fraction of the total displacement current. For a fixed circular disk of radius b and an axisymmetric rate of change, integrate the rate over rings. A uniform rate justifies scaling by disk area alone.',
          math: String.raw`I_d(b)=\epsilon_0\int_0^b \frac{\partial E_n(s,t)}{\partial t}\,2\pi s\,ds`,
        },
        {
          text: 'The displacement term does not require charge carriers crossing the vacuum. Use the sum on one chosen surface. Adding a wire current from one surface to a full gap displacement current from another would count the same process twice.',
        },
      ],
    },
    {
      title: 'Connect the field laws to a traveling wave',
      steps: [
        {
          text: 'The two closed-surface laws relate electric flux to enclosed charge and give zero net magnetic flux. The latter expresses the absence of isolated magnetic poles in classical electromagnetism.',
          math: String.raw`\oint\mathbf E\cdot d\mathbf A=\frac{Q_{\rm enc}}{\epsilon_0},\qquad \oint\mathbf B\cdot d\mathbf A=0`,
        },
        {
          text: 'Faraday’s relation for a fixed contour gives electric circulation from changing magnetic flux. Pair it with the changing-electric-flux term in the magnetic circulation law.',
          math: String.raw`\oint_C\mathbf E\cdot d\boldsymbol\ell=-\frac{d}{dt}\int_S\mathbf B\cdot d\mathbf A`,
        },
        {
          text: 'In source-free vacuum choose E along y and B along z, varying only with x and time. The two circulation laws have these component forms.',
          math: String.raw`\frac{\partial E_y}{\partial x}=-\frac{\partial B_z}{\partial t},\qquad-\frac{\partial B_z}{\partial x}=\mu_0\epsilon_0\frac{\partial E_y}{\partial t}`,
        },
        {
          text: 'Differentiate the first relation in x and use the time derivative of the second to eliminate B. Compare with the standard wave equation to identify the propagation speed.',
          math: String.raw`\frac{\partial^2 E_y}{\partial x^2}=\mu_0\epsilon_0\frac{\partial^2 E_y}{\partial t^2},\qquad c=\frac1{\sqrt{\mu_0\epsilon_0}}`,
        },
        {
          text: 'For a wave along +x take an electric field E₀ cos(kx − ωt) along y and a magnetic field B₀ cos(kx − ωt) along z. The first component equation gives −kE₀ sin(kx − ωt) = −ωB₀ sin(kx − ωt), so E₀/B₀ = ω/k = c. The common phase makes both fields reverse together. Both are perpendicular to propagation, with E × B pointing in the travel direction. In vacuum use c ≈ 3.00 × 10⁸ m/s and c = fλ.',
        },
      ],
    },
    {
      title: 'Follow energy and momentum to a receiver',
      steps: [
        {
          text: 'In vacuum the Poynting vector S is the instantaneous energy flow per unit area. For a sinusoidal plane wave the average intensity I uses the mean of cosine squared.',
          math: String.raw`\mathbf S=\frac{\mathbf E\times\mathbf B}{\mu_0},\qquad I=\frac12\epsilon_0 c E_0^2=\epsilon_0 c E_{\rm rms}^2`,
        },
        {
          text: 'Define the vacuum wave impedance Z₀ by the ratio of electric to magnetic field strengths E/H for a single traveling plane wave. In vacuum H = B/μ₀. Using E = cB for the magnitudes gives a second way to express intensity. Use consistent peak or RMS amplitudes.',
          math: String.raw`Z_0=\mu_0c=\frac{1}{\epsilon_0 c}\approx377\ \Omega,\qquad I=\frac{E_{\rm rms}^2}{Z_0}=\frac{E_0^2}{2 Z_0}`,
        },
        {
          text: 'A 37.7 V/m RMS plane wave has intensity about 3.77 W/m². A standing wave can have strong local electric fields and zero average energy transport. The traveling-wave conversion would fail there.',
        },
        {
          text: 'For a flat detector of area A, let θ be the angle between its outward facing normal and the direction back toward the source. A uniform beam covering the front delivers power IA cos θ. The projected area is largest for a beam arriving perpendicular to the face. Multiply by the absorbed fraction for absorbed power.',
        },
        {
          text: 'At normal incidence the average pressure is I/c for complete absorption and 2I/c for perfect reflection straight back. Reflection reverses the momentum of the outgoing wave. A surface that both reflects and absorbs needs the separate energy fractions.',
        },
        {
          text: 'Keep the incident power, power collected through a finite aperture and useful sensor output distinct. Optical losses and conversion efficiency influence what a meter reports.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'The magnetic field inside a charging gap',
      prompt:
        'A circular vacuum capacitor has radius 30 mm. It charges at 0.12 A, producing approximately uniform changing electric field within the plate radius. For a concentric circular contour in the gap with radius 10 mm, find the enclosed displacement current and B. Take μ₀ = 4π × 10⁻⁷ T·m/A and neglect edge effects.',
      steps: [
        {
          text: 'The smaller disk covers one ninth of the full plate area. The displacement current through it is 0.12/9 ≈ 0.01333 A.',
        },
        {
          text: 'By cylindrical symmetry B is tangential and constant on the contour. From 2πrB = μ₀I_d obtain B ≈ 2.667 × 10⁻⁷ T, or 0.267 μT.',
        },
      ],
      check:
        'Inside this disk of uniform displacement current density the magnitude grows linearly with radius. It tends to zero on the axis.',
    },
    {
      title: 'A wave at a receiver',
      prompt:
        'A plane wave in vacuum has electric amplitude 60 V/m and frequency 600 THz. Use c = 3.00 × 10⁸ m/s and ε₀ = 8.85 × 10⁻¹² F/m. Find its wavelength, peak B and average intensity.',
      steps: [
        { text: 'Take the wave to be sinusoidal and 60 V/m to be its peak field. With 600 THz = 6.00 × 10¹⁴ Hz, λ = c/f = 5.00 × 10⁻⁷ m = 500 nm.' },
        {
          text: 'Magnetic amplitude is 60/c = 2.00 × 10⁻⁷ T. The average intensity is 0.5 ε₀c·60² = 4.779 W/m².',
        },
      ],
      check: 'Using 60/√2 V/m for RMS in the RMS intensity expression gives the same 4.779 W/m².',
    },
    {
      title: 'A detector at an angle',
      prompt:
        'A 4 mm² flat detector faces a uniform beam of intensity 100 W/m² at 60° to its normal. It absorbs 75% of incident power. Find incident and absorbed powers.',
      steps: [
        { text: 'The projected area is 4 × 10⁻⁶ cos 60° = 2 × 10⁻⁶ m². Incident power is 200 μW.' },
        {
          text: 'The absorbed power is 0.75·200 = 150 μW. The other 50 μW is reflected, transmitted or otherwise unabsorbed in this model.',
        },
      ],
      check: 'At normal incidence, with the absorption fraction unchanged, the collected power would double.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'In a vacuum capacitor gap the electric flux through a chosen spanning surface increases even though no charged particles cross it. What enters the Ampère–Maxwell relation for this surface?',
      hint: 'Use the two current terms on that particular surface.',
      options: [
        {
          text: 'A nonzero displacement current with zero conduction current.',
          feedback: 'A changing electric flux supplies the magnetic circulation contribution.',
        },
        {
          text: 'Only the wire conduction current, even though the surface misses the wire.',
          feedback: 'Current crossing the chosen surface is the quantity in the integral law.',
        },
        {
          text: 'Twice the lead current for a full-gap surface.',
          feedback: 'That would count equivalent descriptions on two different surfaces together.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Through vacuum, conduction current vanishes in this model. The term ε₀ dΦ_E/dt remains. For the full ideal plate field it equals the charging current.',
        },
      ],
      check: 'Once the capacitor voltage stops changing, the gap term vanishes.',
    },
    {
      kind: 'number',
      label: 'Wavelength',
      unit: 'nm',
      value: 600,
      abs: 0.005,
      slips: [{ value: 0.6, feedback: 'That number is in micrometers. One micrometer contains 1000 nm.' }],
      prompt: 'In vacuum take c = 3.00 × 10⁸ m/s. What wavelength in nm corresponds to 500 THz?',
      hint: 'Convert terahertz to cycles per second and use wavelength times frequency.',
      solution: [{ text: 'The frequency is 5 × 10¹⁴ Hz. Dividing c by it gives 6 × 10⁻⁷ m = 600 nm.' }],
      check: 'The product 600 × 10⁻⁹ m times 500 × 10¹² Hz returns 3.00 × 10⁸ m/s.',
    },
    {
      kind: 'number',
      label: 'Peak magnetic field',
      unit: 'nT',
      value: 100,
      abs: 0.005,
      slips: [
        {
          value: 100 / Math.SQRT2,
          feedback:
            'The given electric field and the requested magnetic field are both peaks. No RMS factor is needed.',
        },
      ],
      prompt:
        'A traveling vacuum plane wave has peak electric field 30 V/m. Find its peak magnetic field in nT using c = 3.00 × 10⁸ m/s.',
      hint: 'The electric amplitude divided by the magnetic amplitude equals c.',
      solution: [{ text: 'B₀ = 30/(3 × 10⁸) T = 10⁻⁷ T = 100 nT.' }],
      check: 'Multiplying by c recovers the electric amplitude.',
    },
    {
      kind: 'choice',
      prompt:
        'At one instant the electric field of a nonzero vacuum traveling plane wave points along +z and the magnetic field along +x. Which way does energy flow?',
      hint: 'Take the cross product in electric-then-magnetic order.',
      options: [
        { text: 'Along −y.', feedback: 'That is the direction obtained when the product order is reversed.' },
        { text: 'Along +y.', feedback: 'The right-handed cyclic rule gives z × x = y.' },
        { text: 'Along +z.', feedback: 'The propagation direction is perpendicular to both fields.' },
      ],
      correct: 1,
      solution: [
        { text: 'The Poynting vector is E × B divided by the positive constant μ₀. Its direction is +y.' },
      ],
      check: 'Half a cycle later both fields reverse and the energy flow direction stays the same.',
    },
    {
      kind: 'number',
      label: 'Average radiation force',
      unit: 'nN',
      value: 4,
      abs: 0.0005,
      slips: [
        {
          value: 2,
          feedback:
            'Absorption transfers one incident momentum. Reflection back along the incoming line doubles it.',
        },
      ],
      prompt:
        'A model mirror intercepts 0.60 W at normal incidence and reflects all of it directly back. Use c = 3.00 × 10⁸ m/s. Find average force magnitude in nN.',
      hint: 'Use momentum reversal and total intercepted power.',
      solution: [{ text: 'The force is 2P/c = 1.20/(3 × 10⁸) N = 4 nN.' }],
      check: 'The unit W divided by m/s is N.',
    },
  ],
  assignment: {
    title: 'Audit the energy and force on an optical target',
    brief:
      'A uniform traveling plane wave in vacuum has RMS electric field 200 V/m. It strikes a 10 cm² target normally. The target reflects 30% of incident power directly backward, absorbs 70% and transmits none. Assume re-emission contributes no net momentum. Use ε₀ = 8.85 × 10⁻¹² F/m and c = 3.00 × 10⁸ m/s.',
    deliverables: [
      'Calculate the average intensity and intercepted power.',
      'Compute absorbed heat input over 30 s at constant intensity, ignoring other energy transfers for that accounting interval.',
      'Determine the average incident-direction force from the two momentum contributions. Compare with pure absorption and full reflection.',
    ],
    review: [
      {
        text: 'The specified field is RMS. Intensity is ε₀c·200² = 106.2 W/m². Area is 0.001 m², giving incident power 0.1062 W.',
      },
      {
        text: 'Absorbed power is 0.07434 W. The absorbed energy over 30 s is 2.2302 J. This does not specify the temperature change without a thermal model.',
      },
      {
        text: 'The incoming wave transfers momentum at rate P/c. The reflected part leaves at rate −0.30P/c along the same signed axis. Subtracting outgoing from incoming gives [0.70 + 2(0.30)]P/c = 1.30P/c ≈ 0.4602 nN. The full absorption and full reflection cases give 0.354 and 0.708 nN. The mixed target lies between them.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax University Physics 2 · 16.1 Maxwell’s Equations and Electromagnetic Waves',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/maxwells-equations-and-electromagnetic-waves/',
      lookFor: 'Compare two spanning surfaces and identify the role of the displacement current.',
    },
    {
      title: 'OpenStax University Physics 2 · 16.2 Plane Electromagnetic Waves',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/plane-electromagnetic-waves/',
      lookFor: 'Relate the direction and amplitude of the two transverse fields to the wave speed.',
    },
    {
      title: 'OpenStax University Physics 2 · 16.3 Energy Carried by Electromagnetic Waves',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/energy-carried-by-electromagnetic-waves/',
      lookFor: 'Distinguish peak and RMS electric fields when calculating intensity.',
    },
    {
      title: 'OpenStax University Physics 2 · Momentum and radiation pressure',
      url: 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29/16%3A_Electromagnetic_Waves/16.05%3A_Momentum_and_Radiation_Pressure',
      lookFor: 'Compare the momentum transfers for absorption and reflection.',
    },
  ],
} satisfies Week
