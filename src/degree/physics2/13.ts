import {pathLength} from '../entry/bridges/physics2'
import figures,{model} from '../figures/physics2/13'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[pathLength],
  id: '13',
  title: 'Polarization, interference and displacement',

  question:
    'An interferometer returns to the same bright signal after a mirror moves. How far did the stage travel, and what additional information distinguishes forward motion from a reversal?',
  goals: [
    'Project polarized electric fields through ideal analyzers and calculate transmitted intensity.',
    'Use optical path, reflection phase and coherence to predict fringes.',
    'Convert a counted phase change into displacement and identify the ambiguity in a single intensity reading.',
  ],
  needs: [
    'Relate a traveling field amplitude to its cycle-average intensity.',
    'Compute phase differences using angles in radians.',
    'Use refractive index and distinguish a path length from a round trip.',
  ],
  sections: [
    {
      title: 'Resolve the electric field before squaring it',
      steps: [
        {
          text: 'A linearly polarized wave oscillates along a fixed transverse direction. An ideal linear analyzer transmits the electric field component parallel to its axis. For incident polarization at angle θ to that axis, the transmitted amplitude is E₀ cos θ.',
        },
        {
          text: 'Intensity scales with the square of amplitude. For linearly polarized input this gives Malus’s law. For unpolarized input, averaging over equally represented orientations gives half the incident intensity through one ideal polarizer.',
          math: String.raw`I_{\rm out}=I_{\rm in}\cos^2\theta,\qquad \langle\cos^2\theta\rangle=\tfrac12`,
        },
        {
          text: 'After a polarizer, the transmitted field is aligned with its own axis. Use that direction as the input to the next analyzer. Real extinction ratios, absorption and detector background set a floor on a measured dark level.',
        },
      ],
    },
    {
      title: 'Track phase along both paths',
      steps: [
        {
          text: 'For a wave of vacuum wavelength λ₀, one complete cycle of phase corresponds to one vacuum wavelength of optical path. A path through material has optical length equal to the integral of refractive index along the route.',
        },
        {
          text: 'For two beams at the same frequency include both the path difference and any fixed phase shifts due to reflections or source phases.',
          math: String.raw`\Delta\phi=\frac{2\pi}{\lambda_0}\left(\int_2 n\,ds-\int_1 n\,ds\right)+\phi_{\rm extra}`,
        },
        {
          text: 'When two mutually coherent waves of the same polarization overlap at a detector, average the square of their summed fields. For fields proportional to cos ωt and cos(ωt + Δφ), the time average of their product is ½ cos(Δφ). Each field amplitude scales as the square root of its individual intensity. These facts give the cross term.',
          math: String.raw`I=I_1+I_2+2\sqrt{I_1I_2}\cos\Delta\phi`,
        },
        {
          text: 'Equal beam intensities permit full cancellation. Unequal intensities leave a minimum (√I₁ − √I₂)². Orthogonal polarizations do not provide this cross term at a polarization-insensitive detector. Random relative phase can also wash out the fringes.',
        },
        {
          text: 'For a transparent film at normal incidence, the extra round-trip optical path is 2nd. At ideal ordinary dielectric interfaces reflection from a lower to a higher refractive index reverses the electric field phase by π. Count the phase change on each reflected beam before deciding whether they add.',
        },
      ],
    },
    {
      title: 'Measure movement without losing the cycle count',
      steps: [
        {
          text: 'A Michelson interferometer divides a beam between two arms and recombines their returns. If one mirror translates along its arm by Δx in a fixed medium, both the outward and return paths change. For an arm whose length increases in the positive direction,',
          math: String.raw`\Delta\phi=\frac{4\pi n\Delta x}{\lambda_0},\qquad N=\frac{2n\Delta x}{\lambda_0}`,
        },
        {
          text: 'Here N is signed phase change in cycles, including any fractional cycle. Counting successive maxima records whole periods only when the traversal is tracked. One endpoint intensity generally determines neither the number of unobserved periods nor the motion direction.',
        },
        {
          text: 'Two calibrated channels proportional to cosine and sine of the same phase give phase modulo a full turn through atan2. With noiseless samples and a known phase change strictly less than π in magnitude per interval, choose the nearest phase difference in each step and accumulate it. For this mirror, the corresponding displacement bound per interval is λ₀/(4n). Noise calls for additional margin. Establish the direction convention from a known motion. Missing samples can still lose cycles.',
        },
        {
          text: 'For example, two calibrated phase readings might be +170° and −165° on a scale that wraps at ±180°. Their raw difference is −335°. Adding 360° gives a forward step of 25°. That choice is justified only if an independent motion bound rules out advances of half a turn or more in either direction. Across a missing interval the same readings could instead describe a large reverse step.',
        },
        {
          text: 'A change in refractive index can shift optical path without mirror motion. Keep the medium and reference arm in the model when interpreting small changes.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Three polarizers with crossed outer axes',
      prompt:
        'Unpolarized light of intensity 80 W/m² passes ideal polarizers with axes 0°, 45° and 90° in order. Find each transmitted intensity.',
      steps: [
        {
          text: 'The first polarizer transmits the unpolarized average, 40 W/m². The second admits a fraction cos²45° = 1/2, leaving 20 W/m².',
        },
        {
          text: 'The last axis differs by 45° from the second, so the final intensity is 10 W/m². The intermediate transmitted field is already at 45°.',
        },
      ],
      check:
        'Removing the middle polarizer places the final axis perpendicular to the field emerging from the first. Ideal transmission then falls to zero.',
    },
    {
      title: 'Two narrow coherent slits',
      prompt:
        'Two equal, narrow, in-phase slits in air are separated by 0.20 mm and illuminated at wavelength 600 nm. A screen is 1.5 m away. Estimate the first fringe spacing near the axis.',
      steps: [
        {
          text: 'For direction θ from the axis, the path difference is approximately d sin θ. Bright directions have d sin θ = mλ. Near the axis tan θ and sin θ both approximate θ.',
        },
        { text: 'From y = L tan θ we get yₘ ≈ mLλ/d. Consecutive maxima are therefore separated by Lλ/d = 1.5·600 × 10⁻⁹/(0.20 × 10⁻³) m = 4.5 mm.' },
      ],
      check:
        'The first-order sine is only 0.003, supporting the small-angle approximation. A finite slit width would also modulate the fringe brightness.',
    },
    {
      title: 'Choose a reflection minimum',
      prompt:
        'A transparent film of index 1.40 lies between air and a substrate of index 1.70. At normal incidence, what smallest positive thickness puts the first two reflected rays in opposite phase for vacuum wavelength 560 nm?',
      steps: [
        {
          text: 'Both reflections occur on entering a higher-index medium, so both acquire π. Their relative reflection phase is zero.',
        },
        {
          text: 'A half-wavelength of extra optical path supplies the relative π. Set 2nd = λ₀/2, giving d = 560/(4·1.40) = 100 nm.',
        },
      ],
      check:
        'Opposite phase gives a minimum. Exact cancellation would additionally require matching amplitudes and accounting for any further reflections.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Transmitted intensity',
      unit: 'W/m²',
      value: 15,
      abs: 0.005,
      slips: [{ value: 30, feedback: 'The field amplitude is halved. Intensity scales with its square.' }],
      prompt:
        'Light is already linearly polarized with intensity 60 W/m². It meets an ideal analyzer whose axis is 60° from that polarization. Find the transmitted intensity.',
      hint: 'Use Malus’s law directly for polarized input.',
      solution: [{ text: 'The transmission fraction is cos²60° = 1/4. Thus 15 W/m² emerges.' }],
      check: 'The first-polarizer factor of one half applies to unpolarized input and is unnecessary here.',
    },
    {
      kind: 'choice',
      prompt:
        'Two coherent beams of the same frequency and fixed positive intensities travel along one axis to a polarization-insensitive detector. Their linear polarizations are perpendicular. What happens as relative phase varies?',
      hint: 'The intensity cross term contains the dot product of the two polarization vectors.',
      options: [
        {
          text: 'The signal stays at the sum of the intensities.',
          feedback: 'The orthogonal electric field vectors have zero cross term.',
        },
        {
          text: 'They cancel fully at phase difference π.',
          feedback: 'Equal and opposite electric vectors would require a common polarization direction.',
        },
        {
          text: 'The signal stays at twice the intensity sum.',
          feedback: 'A constant constructive cross term would require parallel fields and matching phase.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'For crossed polarizations the squared length of the field sum equals the sum of the squared lengths at every instant. An analyzer selecting a common projection could restore phase sensitivity.',
        },
      ],
      check: 'Rotating one polarization toward the other can increase fringe visibility.',
    },
    {
      kind: 'number',
      label: 'Minimum intensity',
      unit: 'W/m²',
      value: 1,
      abs: 0.005,
      slips: [
        {
          value: 5,
          feedback:
            'The interfering quantities are field amplitudes. Subtract the square roots before squaring.',
        },
      ],
      prompt:
        'Two coherent, identically polarized beams have individual intensities 9 and 4 W/m² at the measurement point. Find the minimum possible combined intensity as phase varies.',
      hint: 'Set the cosine of the phase difference to −1.',
      solution: [{ text: 'For the same polarization and detection geometry the field amplitudes scale as square roots of intensity. A half-cycle relative shift makes the amplitudes oppose one another. The minimum intensity is (√9 − √4)² = 1 W/m².' }],
      check:
        'At constructive phase the value is 25 W/m². The mean of the two extremes is 13 W/m², the sum of the original intensities.',
    },
    {
      kind: 'number',
      label: 'Mirror travel',
      unit: 'μm',
      value: 6,
      abs: 0.0005,
      slips: [{ value: 12, feedback: 'The optical path changes on both passes through the moving arm.' }],
      prompt:
        'A Michelson mirror moves away from the splitter in vacuum. The continuously tracked phase advances by 20 full cycles at vacuum wavelength 600 nm. Find the mirror travel in μm.',
      hint: 'Each full cycle requires one wavelength of extra round-trip distance.',
      solution: [{ text: 'Take mirror motion along the incident beam at normal incidence. Each 600 nm of added round-trip distance advances the tracked phase by one cycle. The mirror moves half of 20 × 600 nm, or 6 μm.' }],
      check: 'Twice the travel gives a path difference of 12 μm, exactly 20 wavelengths.',
    },
    {
      kind: 'choice',
      prompt:
        'A displacement interferometer measures one moving mirror through a single sinusoidal intensity channel. It gives identical initial and final readings with no intervening record. What follows about net displacement?',
      hint: 'Ask how often a cosine takes the same value.',
      options: [
        {
          text: 'The mirror returned to its starting coordinate.',
          feedback: 'Any integer cycle change can also reproduce the same intensity.',
        },
        {
          text: 'The mirror moved exactly one half-wavelength.',
          feedback:
            'This is one possible nonzero displacement in vacuum. The endpoint readings do not select it uniquely.',
        },
        {
          text: 'Several net displacements fit the readings.',
          feedback:
            'Equal cosine values can arise after many turns and for opposite angles within a single turn.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The intensity reports a periodic cosine of optical phase. An endpoint pair alone cannot determine an unwrapped change.',
        },
      ],
      check: 'Reversing the phase sign about a maximum leaves the same instantaneous cosine.',
    },
  ],
  assignment: {
    title: 'Recover a stage displacement from signed fringes',
    brief:
      'A Michelson readout uses vacuum wavelength 632.8 nm. The measurement arm lengthens in a uniform medium of constant index 1.00027. Its calibrated phase increases by 320 full cycles and a further π/2 rad. The reference arm stays fixed. Assume the beam and translation are collinear and the phase record is continuous.',
    deliverables: [
      'Compute physical displacement in μm with the stated medium.',
      'Find the signed bias from treating the medium as vacuum and the displacement error from losing one cycle.',
      'Explain why a single brightness trace at two endpoint times is insufficient, and identify a way to detect the direction of traversal.',
    ],
    review: [
      {
        text: 'A phase change of π/2 adds (π/2)/(2π) = 0.25 cycle. The total increase is 320.25 cycles. Divide 320.25·632.8 nm by 2·1.00027 to obtain about +101.29975 μm.',
      },
      {
        text: 'Using vacuum gives +101.32710 μm, about +27.35 nm high. A missed positive cycle biases displacement by −632.8/(2·1.00027) ≈ −316.31 nm.',
      },
      {
        text: 'A single intensity is periodic and insensitive to the sign of phase around an extremum. Use calibrated sine and cosine channels, check their ordering with a known displacement and maintain enough temporal samples to track individual cycles.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax University Physics 3 · Polarization',
      url: 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_III_-_Optics_and_Modern_Physics_%28OpenStax%29/01%3A_The_Nature_of_Light/1.08%3A_Polarization',
      lookFor:
        'Compare the result of polarizing unpolarized input with projecting an already polarized field.',
    },
    {
      title: 'OpenStax University Physics 3 · Mathematics of Interference',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics3/chapter/mathematics-of-interference/',
      lookFor: 'Recover the phase-dependent interference term by adding waves before calculating intensity.',
    },
    {
      title: 'OpenStax University Physics 3 · Interference in Thin Films',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics3/chapter/interference-in-thin-films/',
      lookFor: 'Check the relative reflection phase at each interface of a film.',
    },
    {
      title: 'OpenStax University Physics 3 · The Michelson Interferometer',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics3/chapter/the-michelson-interferometer/',
      lookFor: 'Explain why one mirror displacement changes two parts of the optical route.',
    },
  ],
} satisfies Week
