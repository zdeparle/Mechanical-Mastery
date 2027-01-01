import {reciprocal} from '../entry/bridges/physics2'
import figures,{model} from '../figures/physics2/12'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[reciprocal],
  id: '12',
  title: 'Refraction, lenses and imaging',

  question:
    'A machine-vision camera must see the whole moving part and distinguish a small lateral shift. Can moving the lens alone satisfy both requirements?',
  goals: [
    'Predict reflection, refraction and the onset of total internal reflection with a declared angle convention.',
    'Locate real and virtual images using a consistent paraxial sign convention.',
    'Translate magnification into field width and geometric sampling at the object plane.',
  ],
  needs: [
    'Resolve a direction into components using sines and cosines.',
    'Manipulate signed reciprocal equations.',
    'Relate frequency, wave speed and wavelength.',
  ],
  onPaper: {
    after:"Track a ray through an interface",
    title:"How far does a window move a spot on the detector?",
    ask:"A ray travels in air of index 1.00. A parallel-faced glass window of index 1.50 and normal thickness 6.00 mm replaces part of its path. The detector plane is parallel to the window, downstream in air. The incidence angle θ from the normal satisfies sin θ = 0.600. Ignore internal reflections. Does the hit point move by at most 1.70 mm on the detector? Compare that shift with the shortest distance between the two outgoing ray paths.",
    steps:[
      {text:"Apply refraction at the first face. The angle in glass is smaller. At the second face the indices swap, so the emerging ray recovers its original direction.",
        math:"\\sin\\theta_g=\\frac{0.600}{1.50}=0.400,\\quad \\tan\\theta_g=\\frac{0.400}{\\sqrt{1-0.400^2}}"},
      {text:"Across thickness t the original ray advanced laterally by t tan θ. The window reduces that advance. The rays remain parallel beyond it, so the detector sees the full difference.",
        math:"\\Delta x=t(\\tan\\theta-\\tan\\theta_g)\\approx6.00(0.750-0.43644)\\ \\mathrm{mm}"},
      {text:"The hit moves about 1.88 mm toward the incident normal, exceeding the limit. Projecting the separation onto a line perpendicular to the ray gives a different result.",
        math:"d_\\perp=\\Delta x\\cos\\theta\\approx1.51\\ \\mathrm{mm}"},
    ],
    verify:"At normal incidence or with equal indices, both shifts vanish. A larger downstream air gap adds the same lateral travel to each path, so it cannot repair the registration error.",
  },
  sections: [
    {
      title: 'Track a ray through an interface',
      steps: [
        {
          text: 'A ray follows the local direction of wave travel in a uniform isotropic transparent medium. The refractive index n is vacuum light speed divided by phase speed in the medium. A stationary boundary preserves frequency. The wavelength in the medium is λ₀/n, where λ₀ is the vacuum wavelength.',
        },
        {
          text: 'Measure incident, reflected and transmitted angles from the surface normal. Reflection preserves the magnitude of the incidence angle. Matching phase along a flat interface requires the same tangential wavenumber on either side. Its magnitude is (2πn/λ₀) sin θ. The common vacuum wavelength cancels from the equality, leaving Snell’s law.',
          math: String.raw`\theta_r=\theta_1,\qquad n_1\sin\theta_1=n_2\sin\theta_2`,
        },
        {
          text: 'Entering a higher-index medium bends an oblique transmitted ray toward the normal. From higher to lower index, a limiting incident angle gives a grazing transmitted ray. Above that angle no propagating refracted ray enters the second ideal lossless medium.',
          math: String.raw`\theta_c=\arcsin(n_2/n_1)\quad(n_1>n_2)`,
        },
        {
          text: 'Total internal reflection does not imply that every field vanishes on the far side. A decaying near-interface field persists. A nearby third medium or a change in the outside index can alter the reflection.',
        },
      ],
    },
    {
      title: 'Give each focal distance a sign',
      steps: [
        {
          text: 'Use the real-is-positive paraxial convention. A real object for an optical element has positive object distance dₒ. An image has positive distance dᵢ when rays actually converge there. A virtual image has negative distance and is located by extending outgoing rays backward.',
        },
        {
          text: 'For a thin lens in air the transmitted real-image side is opposite the incident side. For a mirror a real image forms back on the incident side. A converging element has positive focal length f. A diverging element has negative f.',
        },
        {
          text: 'For a real object in front of a thin converging lens, trace a ray from its top through the lens center. In the ideal thin-lens model the ray continues straight. At a real image plane a distance dᵢ beyond the lens its signed height is −hₒdᵢ/dₒ. Now launch a parallel ray from the same point. It leaves the lens at height hₒ and crosses the axis at the far focus, so its height at the image plane is hₒ(1 − dᵢ/f). The two heights must agree for a focused image.',
          math: String.raw`-\frac{d_i}{d_o}=1-\frac{d_i}{f}`,
        },
        {
          text: 'If the outgoing rays diverge, extend their lines backward to the same signed intersection. At dₒ = f they are parallel and no finite image plane exists.',
        },
        {
          text: 'Similar triangles for the principal rays give the imaging relation and signed lateral magnification. A negative magnification means the image is inverted along the measured transverse axis.',
          math: String.raw`\frac1f=\frac1{d_o}+\frac1{d_i},\qquad m=\frac{h_i}{h_o}=-\frac{d_i}{d_o}`,
        },
        {
          text: 'A concave spherical mirror has f ≈ R/2 for small ray angles, with R its positive radius magnitude in this converging case. Wide apertures and large field angles can produce aberrations beyond the model.',
        },
      ],
    },
    {
      title: 'Turn image geometry into a measurement scale',
      steps: [
        {
          text: 'For a sensor of active width W and pixel pitch p, the geometric field width in the object plane is W/|m| and one pixel pitch corresponds to p/|m| there. These expressions assume a flat, parallel object plane and negligible distortion.',
        },
        {
          text: 'Greater magnification places more samples across a given object feature while shrinking the visible field. At a fixed focal length, changing object distance also changes the image distance. Refocus before comparing scales.',
        },
        {
          text: 'The pixel mapping gives a sampling scale. Optical blur, diffraction, exposure, contrast and processing determine whether a real displacement is recoverable. A subpixel fit is possible with a justified signal model. A pixel count alone cannot guarantee uncertainty.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A prism changes when wetted',
      prompt:
        'Inside a prism of index 1.50 a ray hits a face at 45° to the normal. Compare an air interface of index 1.00 with an external liquid of index 1.33. Treat both media as lossless and thick compared with the wavelength.',
      steps: [
        {
          text: 'The critical angle into air is arcsin(1/1.50) ≈ 41.81°. The incidence is above this, so total internal reflection occurs.',
        },
        {
          text: 'Into the liquid the critical angle is arcsin(1.33/1.50) ≈ 62.46°. The same incidence now permits a propagating transmitted ray.',
        },
        {
          text: 'The field can still be partially reflected under the liquid condition. The critical-angle test alone does not predict the collected detector power.',
        },
      ],
      check:
        'The tangential index factor 1.50 sin 45° ≈ 1.061 lies between the two external indices, confirming the change.',
    },
    {
      title: 'An object inside the focal distance',
      prompt:
        'Place an object 60 mm in front of a thin converging lens with f = +100 mm. Find the image distance, orientation and magnification.',
      steps: [
        {
          text: 'The reciprocal image distance is 1/100 − 1/60 = −1/150 per millimeter. Hence dᵢ = −150 mm.',
        },
        {
          text: 'The magnification is −(−150)/60 = +2.5. The virtual image is upright and larger. A bare detector placed behind this lens cannot receive a focused image of that virtual point.',
        },
      ],
      check:
        'A real object placed between a converging lens and its focal point sends out diverging rays after the lens, consistent with negative dᵢ.',
    },
    {
      title: 'A concave inspection mirror',
      prompt:
        'A concave spherical mirror of radius 300 mm sees an object 450 mm from its vertex in the paraxial region. Locate the image of a 12 mm upright mark.',
      steps: [
        {
          text: 'Focal length is +150 mm. The imaging equation gives 1/dᵢ = 1/150 − 1/450 = 1/225 per millimeter.',
        },
        {
          text: 'The real image lies 225 mm in front of the mirror. Its magnification is −0.5. The signed height is −6 mm.',
        },
      ],
      check:
        'The object lies beyond the center of curvature. The image lies between that center and the focus.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Refracted angle',
      unit: '°',
      value: (Math.asin(1 / 3) * 180) / Math.PI,
      abs: 0.0055,
      slips: [
        {
          value: (Math.asin(0.75) * 180) / Math.PI,
          feedback: 'The light enters a larger index, so its angle from the normal must decrease.',
        },
      ],
      prompt:
        'A ray enters glass of index 1.50 from air of index 1.00 at 30° to the normal. Find its transmitted angle to two decimals.',
      hint: 'Preserve n sin θ across the interface.',
      solution: [{ text: 'The transmitted sine is 1.00·0.5/1.50 = 1/3. The angle is approximately 19.47°.' }],
      check: 'The ray bends toward the normal on entering glass.',
    },
    {
      kind: 'choice',
      prompt:
        'A stationary transparent boundary separates media of refractive index 1.00 and 1.40. Which quantity remains the same for the incident wave and the transmitted wave?',
      hint: 'At a fixed boundary point their phases must advance at the same temporal rate.',
      options: [
        {
          text: 'Wavelength.',
          feedback: 'Wavelength decreases as phase speed decreases at fixed frequency.',
        },
        {
          text: 'Frequency.',
          feedback: 'The oscillation rate is set by the source and continuity at the stationary interface.',
        },
        { text: 'Phase speed.', feedback: 'The two indices correspond to different phase speeds c/n.' },
      ],
      correct: 1,
      solution: [
        {
          text: 'A time-independent interface preserves temporal frequency. Going from index 1.00 to 1.40 lowers the phase speed and shortens the wavelength. Reversing the path raises both for a transmitted ray. The frequency stays fixed in either direction.',
        },
      ],
      check:
        'At normal incidence the propagation direction can also stay unchanged, but frequency is preserved at any allowed incidence.',
    },
    {
      kind: 'number',
      label: 'Image distance',
      unit: 'mm',
      value: 75,
      abs: 0.005,
      slips: [{ value: 37.5, feedback: 'Subtract 1/dₒ from 1/f when isolating 1/dᵢ.' }],
      prompt:
        'A real object lies 150 mm from a thin lens of focal length +50 mm in air. Use positive distance for a real image. Find the signed image distance.',
      hint: 'Use reciprocal lengths in the same units.',
      solution: [
        { text: 'The inverse distance is 1/50 − 1/150 = 1/75 per millimeter. The image is real at +75 mm.' },
      ],
      check: 'The magnification is −0.5, consistent with an object farther than twice the focal length.',
    },
    {
      kind: 'choice',
      prompt:
        'For a ray from glass of index 1.50 toward air of index 1.00, which incidence angle measured from the normal gives total internal reflection in ideal media?',
      hint: 'Compare n₁ sin θ₁ with the largest possible n₂ sin θ₂.',
      options: [
        { text: '0°.', feedback: 'At normal incidence there is a transmitted wave.' },
        {
          text: '30°.',
          feedback: 'The incident tangential factor is 0.75, within the allowed range in air.',
        },
        {
          text: '50°.',
          feedback:
            'The tangential factor exceeds one. The angle is above the critical angle of about 41.81°.',
        },
      ],
      correct: 2,
      solution: [
        { text: 'The critical condition is sin θ_c = 1/1.5. Of these choices only 50° exceeds it.' },
      ],
      check: 'Reversing the propagation direction from air to glass removes the critical-angle condition.',
    },
    {
      kind: 'number',
      label: 'Object-plane pitch',
      unit: 'μm',
      value: 20,
      abs: 0.005,
      slips: [
        {
          value: 1.25,
          feedback: 'Map image length back to the object by dividing by magnification magnitude.',
        },
      ],
      prompt:
        'An imaging system has lateral magnification −0.25 and detector pitch 5 μm. What positive object-plane distance corresponds to one pixel pitch?',
      hint: 'An object length is reduced by a factor of four on this detector.',
      solution: [
        {
          text: 'The object distance per pitch is 5/0.25 = 20 μm. The negative sign describes the reversal of the position axis.',
        },
      ],
      check: 'A 100 μm feature spans a 25 μm image, or five pixel pitches.',
    },
  ],
  assignment: {
    title: 'Specify a camera position from two geometric requirements',
    brief:
      'An ideal thin lens of focal length 25 mm images a flat target perpendicular to its optical axis. The detector is 12 mm wide with 2000 equal pixel pitches. The camera must fit at least 45 mm of object width and map a 100 μm lateral displacement onto at least four pixel pitches. Start with the target 125 mm from the lens. Ignore blur and distortion for this geometric test.',
    deliverables: [
      'Compute image distance, magnification, field width and image displacement at the starting position.',
      'Find the full range of magnification magnitudes that can meet both requirements. Convert the range to allowed real-object distances with refocusing.',
      'Explain how the sign of magnification affects displacement reporting and what additional test would be needed to claim actual resolution.',
    ],
    review: [
      {
        text: 'Image distance is 31.25 mm and magnification −0.25. The field spans 48 mm. A positive 100 μm target motion gives −25 μm at the detector, about −4.17 pitches of 6 μm. Both geometric limits pass.',
      },
      {
        text: 'Coverage requires |m| ≤ 12/45. Sampling requires |m| ≥ 24/100 = 0.24. A focused real image has dᵢ = |m|dₒ. Substituting in the lens equation gives dₒ = f(1 + 1/|m|). The largest magnification sets the nearest position at 118.75 mm. The smallest magnification sets the farthest at 129.166… mm. A setting of 129.17 mm would fall just short of four pitches if treated as exact.',
      },
      {
        text: 'The readout must account for image inversion. Test a known displacement and a representative contrast target at the center and edges before claiming usable resolution. Sample count alone misses defocus, diffraction and distortion.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax University Physics 3 · 1.3 Refraction',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics3/chapter/refraction/',
      lookFor: 'Connect angular refraction to the change in wavelength at a stationary boundary.',
    },
    {
      title: 'OpenStax University Physics 3 · Total internal reflection',
      url: 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_III_-_Optics_and_Modern_Physics_%28OpenStax%29/01%3A_The_Nature_of_Light/1.05%3A_Total_Internal_Reflection',
      lookFor: 'Use a critical angle only when propagating from larger to smaller refractive index.',
    },
    {
      title: 'OpenStax University Physics 3 · Thin lenses',
      url: 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/University_Physics_III_-_Optics_and_Modern_Physics_%28OpenStax%29/02%253A_Geometric_Optics_and_Image_Formation/2.05%253A_Thin_Lenses',
      lookFor: 'Check image location and orientation for converging and diverging lenses.',
    },
    {
      title: 'OpenStax University Physics 3 · The Camera',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics3/chapter/the-camera/',
      lookFor: 'Relate lens position, sensor size and scene coverage in a focused camera.',
    },
  ],
} satisfies Week
