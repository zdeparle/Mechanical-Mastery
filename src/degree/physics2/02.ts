import {cylinder} from '../entry/bridges/physics2'
import figures,{model} from '../figures/physics2/02'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[cylinder],
  id: '02',
  title: 'Electric flux, Gauss’s law and shielding',

  question:
    'A charge moves inside a closed metal enclosure without touching it. Can an external probe detect a change, and what changes if the enclosure is grounded?',
  goals: [
    'Compute signed electric flux using an oriented area and apply Gauss’s law to a closed surface.',
    'Use symmetry to justify extracting a field magnitude from a flux integral.',
    'Track charge on inner and outer conductor surfaces under isolated and grounded conditions.',
  ],
  needs: [
    'Take dot products with a unit normal and integrate over a surface.',
    'Compute areas of spheres and cylinders.',
    'Distinguish a conductor in electrostatic equilibrium from an insulator carrying fixed charge.',
  ],
  onPaper: {
    after:"Choose a surface the charge distribution justifies",
    title:"Does the greatest field occur at the surface?",
    ask:"Model a charged insulating sleeve as infinitely long. Its total volume charge density is ρ₀(a/r)² between radii a and 4a, with a = 10.0 mm and ρ₀ = 8.85 μC/m³. There is no other charge or imposed field. Take ε₀ = 8.85 × 10⁻¹² C²/(N·m²). Would checking only the outer surface miss any location above 3500 N/C? Locate the maximum.",
    steps:[
      {text:"A coaxial cylinder inside the wall encloses charge from a out to r. Each thin shell has volume 2πs ds per unit length. The missing inner material fixes the lower limit.",
        math:"\\lambda(r)=2\\pi\\rho_0a^2\\int_a^r\\frac{ds}{s}=2\\pi\\rho_0a^2\\ln(r/a)"},
      {text:"The radial field points outward. Divide the enclosed charge per length by the Gaussian circumference and ε₀, then write x = r/a.",
        math:"E(r)=\\frac{\\rho_0a}{\\epsilon_0}\\frac{\\ln x}{x}=(10^4\\ \\mathrm{N/C})\\frac{\\ln x}{x}"},
      {text:"The field increases only until the derivative changes sign at x = e. The peak is about 3679 N/C at 27.2 mm, above the limit.",
        math:"\\frac{d}{dx}\\frac{\\ln x}{x}=\\frac{1-\\ln x}{x^2}"},
    ],
    verify:"At the outer surface the field is only about 3466 N/C. A surface-only comparison would miss the internal peak. In the empty bore the enclosed charge vanishes and symmetry gives zero field.",
  },
  sections: [
    {
      title: 'Flux counts the normal component',
      steps: [
        {
          text: 'Each patch has scalar area dA and a unit normal n. Its oriented area vector is the product n dA. Choose a side for an open surface. For a closed surface use the outward normal. Field entering the enclosed volume makes a negative contribution.',
        },
        {
          text: 'Flux adds the normal component over the surface. For an open flat patch in a uniform field the integral becomes EA cos θ with θ measured from its chosen normal.',
          math: String.raw`\Phi_E=\int_S\mathbf E\cdot\mathbf n\,dA`,
        },
        {
          text: 'For any closed surface, the flux of the total field equals enclosed net charge divided by vacuum permittivity. Include all charge inside, including bound charge if material is present. Use ε₀ ≈ 8.85 × 10⁻¹² C²/(N·m²).',
          math: String.raw`\oint_S\mathbf E\cdot\mathbf n\,dA=\frac{Q_{\rm enc}}{\epsilon_0}`,
        },
        {
          text: 'An external source can change the local field strongly while contributing zero net closed flux. A surface with zero net flux need not have zero field at any point. Avoid putting an ideal point charge directly on the integration surface.',
        },
      ],
    },
    {
      title: 'Choose a surface the charge distribution justifies',
      steps: [
        {
          text: 'Gauss’s law is always a constraint on the integral. To compute E from it, identify symmetries of the complete source arrangement. Choosing a spherical surface by itself cannot make an asymmetric field radial.',
        },
        {
          text: 'For a spherically symmetric distribution the field is radial with a constant signed radial component on a sphere. For a uniformly charged infinite straight line, use a coaxial cylinder. The radial field is tangent to the end caps, so they contribute zero. Its signed normal component is constant over the curved side of area 2πrℓ.',
          math: String.raw`4\pi r^2 E_r=Q_{\rm enc}/\epsilon_0,\qquad 2\pi r\ell E_r=\lambda\ell/\epsilon_0`,
        },
        {
          text: 'For a nonuniform, spherically symmetric charge distribution, build the enclosed charge shell by shell. Use s for a shell radius and reserve r for the observation radius. If the volume density inside a ball of radius R is ρₛ(s/R)², each shell supplies its density times 4πs² ds.',
          math: String.raw`Q_{\rm enc}(r)=\frac{4\pi\rho_s}{R^2}\int_0^r s^4\,ds=\frac{4\pi\rho_s r^5}{5R^2},\qquad E_r(r)=\frac{\rho_s r^3}{5\epsilon_0R^2}\quad (0<r\le R)`,
        },
        {
          text: 'Check the radial power. Halving r reduces enclosed charge by a factor of 32 and Gaussian area by a factor of four, leaving one eighth of the field. A long cylinder with density depending only on radius uses a different shell volume, 2πsℓ ds for length ℓ.',
        },
        {
          text: 'An infinite uniform nonconducting sheet in vacuum has mirror symmetry. A pillbox crossing it receives equal flux through both caps and zero through the side. The magnitude on either side is |σ|/(2ε₀).',
        },
        {
          text: 'For a finite plate or cable these formulas are approximations near a central region when all relevant distances are small compared with the distances to the edges or ends.',
        },
      ],
    },
    {
      title: 'A conductor reorganizes its surface charge',
      steps: [
        {
          text: 'Inside the material of an ideal conductor in electrostatic equilibrium E = 0. Any sustained tangential surface field would drive mobile charge, so the field immediately outside is normal to the surface.',
        },
        {
          text: 'A thin Gaussian pillbox straddling a smooth conductor surface has only one contributing cap in vacuum. With the normal pointing out of the metal, the exterior field component is σ/ε₀. This differs from the two-sided field of a free sheet.',
        },
        {
          text: 'A closed charge-free cavity in a conductor has a constant-potential boundary. With no charge inside, the unique electrostatic solution there has zero field. A cavity containing a charge has a field, even while the surrounding metal has none.',
        },
        {
          text: 'Ground holds a conductor at a specified electric potential, usually zero, by allowing charge to enter or leave. Potential difference is work per unit positive charge done against the field. In a charge-free exterior, with both the metal and infinity at zero potential and no other imposed field, the unique exterior potential is zero everywhere. The exterior field and outer surface charge then vanish. An external charge would change this boundary problem even with the metal grounded.',
        },
        {
          text: 'A Gaussian surface entirely within the metal and enclosing a cavity has zero flux. The total induced charge on that cavity wall must cancel the enclosed charge. Determine the remaining outer charge using conservation for an isolated conductor or the potential condition for a grounded one.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A tilted aperture',
      prompt:
        'A uniform field of 800 N/C crosses a flat 30 cm² aperture. It makes an angle of 120° with the selected area normal. Find the signed electric flux.',
      steps: [
        {
          text: 'Convert area to 0.003 m². The field component along the normal is 800 cos 120° = −400 N/C.',
        },
        {
          text: 'Multiplying by area gives −1.2 N·m²/C. The negative sign records the orientation of crossing.',
        },
      ],
      check: 'Selecting the opposite normal would give +1.2 N·m²/C without changing the physical field.',
    },
    {
      title: 'Inside a uniformly charged sphere',
      prompt:
        'A nonconducting sphere of radius R carries a fixed uniform positive volume charge density and total charge Q. Find the field at r = R/2 relative to its surface value in vacuum.',
      steps: [
        {
          text: 'At radius r ≤ R, enclosed charge scales as volume. It equals Q(r/R)³. Spherical symmetry then gives the radial field.',
          math: String.raw`E_r=\frac{Q}{4\pi\epsilon_0}\frac{r}{R^3}\quad(r\le R)`,
        },
        {
          text: 'The field grows linearly from the center. Its value at R/2 is half the surface value. Outside the sphere the whole charge is enclosed and the field decays as 1/r².',
        },
      ],
      check:
        'At R both expressions coincide. A conducting sphere in equilibrium would instead have zero field everywhere inside its metal.',
    },
    {
      title: 'An off-center cavity charge',
      prompt:
        'A hollow isolated conductor has initial net charge −2 nC. A separate +7 nC charge is introduced into its closed internal cavity without contact. Find the totals on the two conductor surfaces.',
      steps: [
        {
          text: 'Compare two electrostatic equilibria, with the conductor closed in each. A closed surface entirely in the metal around the occupied cavity has zero electric flux. Gauss’s law gives 7 nC plus the wall charge equal to zero, so the wall carries −7 nC.',
        },
        {
          text: 'The metal still has net charge −2 nC. Its outside surface must carry +5 nC. Compare electrostatic equilibria before and after moving the enclosed charge without contact. The inner distribution changes while both totals stay fixed.',
        },
        {
          text: 'If the outer shape is fixed and there are no external sources, the exterior electrostatic solution depends on that outer charge and the equipotential shape. In this ideal setting an exterior measurement cannot track the internal charge’s position.',
        },
      ],
      check: 'A distant surface encloses +7 − 2 = +5 nC. Its flux agrees with the outside charge.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Outward flux',
      unit: 'N·m²/C',
      value: -100,
      abs: 0.005,
      slips: [
        {
          value: 100,
          feedback:
            'A net negative enclosed charge gives an inward field contribution and negative outward flux.',
        },
      ],
      prompt:
        'A closed surface encloses +1.77 nC and −2.655 nC. Other charges lie outside it. Find the signed outward flux with ε₀ = 8.85 × 10⁻¹² C²/(N·m²).',
      hint: 'Sum enclosed charges algebraically before dividing by ε₀.',
      solution: [{ text: 'The total is −0.885 nC = −8.85 × 10⁻¹⁰ C. Division by ε₀ gives −100 N·m²/C.' }],
      check:
        'Moving an external charge while keeping it outside changes local fields but leaves this result unchanged.',
    },
    {
      kind: 'choice',
      prompt:
        'A closed cube lies in a nonzero uniform electric field and encloses no charge. What does zero net flux mean here?',
      hint: 'Pair each face with its opposite face.',
      options: [
        {
          text: 'The field vanishes inside the cube.',
          feedback: 'A nonzero uniform field is already specified.',
        },
        {
          text: 'Opposite faces have canceling signed fluxes.',
          feedback: 'Equal areas have opposite normals and the same field vector.',
        },
        {
          text: 'The flux on each face is zero.',
          feedback: 'Any face with a nonzero field component normal to it contributes nonzero flux.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'The field is identical at opposite faces, so outward flux through one equals minus the outward flux through the other.',
        },
      ],
      check: 'Rotating the cube changes individual contributions while preserving the cancellation.',
    },
    {
      kind: 'number',
      label: 'Outer-surface charge',
      unit: 'nC',
      value: -4,
      abs: 0.0005,
      slips: [
        {
          value: 4,
          feedback:
            'That is the compensating charge on the inner wall. Account for the neutral metal’s total.',
        },
      ],
      prompt:
        'An initially neutral isolated conductor surrounds a single closed cavity containing −4 nC with no contact. Find the net charge on its outer surface after equilibration.',
      hint: 'Zero field in the metal fixes the inner-wall charge first.',
      solution: [
        {
          text: 'The inner wall carries +4 nC. The conductor as a whole remains neutral, so the outer wall carries −4 nC.',
        },
      ],
      check: 'The total enclosed by a remote Gaussian surface is still −4 nC.',
    },
    {
      kind: 'number',
      label: 'Field magnitude',
      unit: 'N/C',
      value: 500,
      abs: 0.005,
      slips: [
        {
          value: 1000,
          feedback: 'For a symmetric nonconducting sheet both pillbox caps contribute equal flux.',
        },
      ],
      prompt:
        'An infinite nonconducting sheet in vacuum has uniform surface charge +8.85 nC/m². Find the field magnitude on either side with ε₀ = 8.85 × 10⁻¹² C²/(N·m²). Assume no other sources.',
      hint: 'The two caps have equal outward flux. The curved side is parallel to the field.',
      solution: [
        { text: 'From 2EA = σA/ε₀, the field magnitude is 8.85 × 10⁻⁹/(2·8.85 × 10⁻¹²) = 500 N/C.' },
      ],
      check: 'The field reverses direction across the sheet. Its normal jump is σ/ε₀.',
    },
    {
      kind: 'choice',
      prompt:
        'A closed conductor with an internal point charge is held at ground potential. There are no exterior charges or imposed exterior fields, and potential tends to zero at infinity. What is the exterior field after electrostatic equilibrium?',
      hint: 'Look at the boundary value problem in the exterior region only.',
      options: [
        {
          text: 'A Coulomb field equal to that of the internal charge alone.',
          feedback: 'Grounding allows compensating charge to enter or leave the conductor.',
        },
        {
          text: 'A field that reveals the charge’s off-center position.',
          feedback: 'The entire outer boundary is fixed at one potential.',
        },
        {
          text: 'Zero throughout the exterior.',
          feedback:
            'The unique charge-free solution with zero boundary values and zero potential at infinity is zero.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The cavity wall must carry charge equal and opposite to the internal charge. Ground permits the conductor’s net charge to adjust. Outside, the metal and the far boundary are both at zero potential. The constant zero solution meets both conditions and uniqueness excludes any other field.',
        },
      ],
      check:
        'An isolated conductor of prescribed net charge has a different boundary condition and may carry charge on its exterior.',
    },
  ],
  assignment: {
    title: 'Predict the field around a coaxial pickup',
    brief:
      'An ideal long coaxial structure has a conducting core of radius 1 mm and a conducting sleeve spanning radii 4 to 5 mm. Between and outside them is vacuum. At electrostatic equilibrium the core carries +3 nC/m and the isolated sleeve carries −2 nC/m. Neglect end effects. Use ε₀ = 8.85 × 10⁻¹² C²/(N·m²).',
    deliverables: [
      'Find the linear charge on each sleeve surface.',
      'Report the radial field at 0.5, 2, 4.5 and 10 mm. State positive direction.',
      'Calculate the sleeve net charge per length needed to remove the exterior field while keeping the core charge fixed. Explain what that change does to the gap field.',
    ],
    review: [
      {
        text: 'Take positive radial direction outward. Zero field in the sleeve metal requires −3 nC/m on its inner face. The remaining charge on the exterior face is +1 nC/m.',
      },
      {
        text: 'At 0.5 and 4.5 mm the field vanishes within metal. In the gap at 2 mm, E = 3 × 10⁻⁹/(2πε₀·0.002) ≈ 26.98 kV/m outward. At 10 mm use the net +1 nC/m, giving about 1.798 kV/m outward.',
      },
      {
        text: 'A sleeve total of −3 nC/m leaves zero outer charge and zero exterior field under the ideal symmetry. A Gaussian cylinder in the gap still encloses the same core charge, so the gap field is unchanged.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax University Physics 2 · 6.1 Electric Flux',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/electric-flux/',
      lookFor: 'Relate the area normal to the sign of the flux through an open patch.',
    },
    {
      title: 'OpenStax University Physics 2 · 6.3 Applying Gauss’s Law',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/applying-gausss-law/',
      lookFor:
        'Check which charge distributions permit a constant normal component on each part of a Gaussian surface.',
    },
    {
      title: 'OpenStax University Physics 2 · 6.4 Conductors in Electrostatic Equilibrium',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/conductors-in-electrostatic-equilibrium/',
      lookFor: 'Separate zero field inside the conductor material from the field in a hollow cavity.',
    },
  ],
} satisfies Week
