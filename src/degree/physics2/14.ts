import {pitch} from '../entry/bridges/physics2'
import figures,{model} from '../figures/physics2/14'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[pitch],
  id: '14',
  title: 'Diffraction and optical encoder resolution',

  question:
    'An encoder reports four counts per scale period. Does that prove the optical system can resolve a line one quarter-period wide, or that every count represents an accurate position?',
  goals: [
    'Predict single-slit minima, grating orders and the diffraction scale of a circular aperture.',
    'Distinguish a point-source resolution criterion from the contrast and sampling of a periodic scale.',
    'Convert a scale pitch into quadrature counts, direction and rate limits while separating resolution from accuracy.',
  ],
  needs: [
    'Use path differences to predict interference.',
    'Apply a thin-lens magnification and image-side distance.',
    'Convert between spatial period, traversal speed and temporal frequency.',
  ],
  sections: [
    {
      title: 'Integrate contributions across an opening',
      steps: [
        {
          text: 'Consider a uniformly illuminated slit of width a with coherent monochromatic light at normal incidence. In the far field, the phase at angle θ varies linearly across the slit. A strip at transverse coordinate x contributes a factor exp(i2πx sin θ/λ).',
        },
        {
          text: 'Integrate that complex amplitude from −a/2 to +a/2 and divide by its on-axis value. Opposite strips cancel the imaginary parts. Write q = 2π sin θ/λ. The real part is (1/a) times the integral of cos(qx), which gives 2 sin(qa/2)/(qa). With β = qa/2 this becomes sin β divided by β. Intensity is proportional to its squared magnitude.',
          math: String.raw`\beta=\frac{\pi a\sin\theta}{\lambda},\qquad \frac{I(\theta)}{I(0)}=\left(\frac{\sin\beta}{\beta}\right)^2`,
        },
        {
          text: 'At the center use the limit one. Minima occur at a sin θ = mλ for nonzero integer m with an allowed sine. When a ≥ λ, the first minima satisfy sin θ = ±λ/a and bound the central bright region. A smaller opening produces a wider angular spread. For a < λ the scalar formula has no first zero at a propagating angle.',
        },
        {
          text: 'For many equally spaced slits at pitch d, contributions from neighboring centers reinforce where d sin θ = mλ. This grating relation identifies principal directions. The single-slit envelope can suppress a nominal order if its direction coincides with a slit minimum.',
        },
      ],
    },
    {
      title: 'Separate optical blur from detector spacing',
      steps: [
        {
          text: 'A uniformly filled circular aperture produces a central Airy disk for an ideal point source. In the small-angle diffraction limit its first minimum has angular radius about 1.22λ/D, with aperture diameter D.',
        },
        {
          text: 'For two equally bright incoherent point sources, Rayleigh’s criterion places the maximum of one near the first minimum of the other. For a paraxial image with an unobstructed exit pupil a distance z from the image plane, the corresponding radius is approximately',
          math: String.raw`r_A\approx1.22\,\lambda z/D`,
        },
        {
          text: 'An extended periodic target requires enough contrast at its image frequency. A point-source criterion supplies a useful scale, while lens aberration, defocus, illumination coherence and pixel integration all affect measured contrast.',
        },
        {
          text: 'A scale period p images to |m|p for lateral magnification m. With detector pitch s the number of sample intervals per image period is |m|p/s. A pure sinusoidal pattern requires more than two samples per period to avoid the ambiguous limiting case. Sharp edges contain still higher frequencies. For a sinusoidal pattern at exactly two samples per period, adjacent samples differ in phase by π. For a signal with mean M and modulation A, the samples alternate between M + A cos φ and M − A cos φ. At a start phase of π/2 a strongly modulated image can look flat.',
        },
      ],
    },
    {
      title: 'Follow one period through an incremental readout',
      steps: [
        {
          text: 'In a simple incremental model a pattern of physical pitch p gives one electrical cycle per period of travel. Two channels A and B offset by a quarter cycle are in quadrature. Their transition order distinguishes motion direction after calibration.',
        },
        {
          text: 'Counting both rising and falling transitions on both ideal square-wave channels gives four counts per period. If motion is monotonic, speed magnitude v produces the following nominal rates.',
          math: String.raw`\Delta x_{\rm count}=\frac p4,\qquad f_{\rm cycle}=\frac{|v|}{p},\qquad f_{\rm edge}=\frac{4|v|}{p}`,
        },
        {
          text: 'Incremental counts require a reference for absolute position. Missing an edge changes the inferred displacement. Signal interpolation can refine the indicated increment, but cyclic errors, pitch variation, alignment and thermal expansion can still bias the position.',
        },
        {
          text: 'A manufacturer may use counts per revolution to mean cycles or decoded edges. Define which you are using before multiplying by four. Confirm the input rate limit refers to the same event definition.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Predict the central diffraction width',
      prompt:
        'Coherent 500 nm light illuminates a 0.10 mm slit. Under a far-field approximation, estimate the width between the first minima on a screen 2 m away.',
      steps: [
        {
          text: 'The first minimum has sin θ = λ/a = 0.005. The small-angle approximation gives a half-width Lλ/a = 0.010 m.',
        },
        { text: 'There are symmetric minima on both sides. The central width is approximately 20 mm.' },
      ],
      check: 'Using tan(arcsin 0.005) in place of 0.005 changes this width by much less than 0.01 mm.',
    },
    {
      title: 'The second order of a transmission mask',
      prompt:
        'A many-slit transmission mask has pitch 4 μm and slit width 2 μm. A 500 nm wave arrives normally. Is the second principal order visible in the ideal far field?',
      steps: [
        {
          text: 'For m = 2 the grating condition gives sin θ = 2·0.5/4 = 0.25, a geometrically allowed direction.',
        },
        {
          text: 'The single-slit condition at that angle is a sin θ = 2·0.25 = 0.5 μm = λ. The first envelope minimum suppresses the second order.',
        },
      ],
      check:
        'The first grating order has sin θ = 0.125 and a sin θ = λ/2. It does not coincide with a slit minimum.',
    },
    {
      title: 'Decode a reversing stage',
      prompt:
        'A scale generates one A-channel cycle per 20 μm. A calibrated four-edge decoder observes 125 forward edges followed by 17 backward edges with no missed counts. Find signed displacement and total travel in the ideal count model.',
      steps: [
        {
          text: 'Each edge represents 5 μm. The signed count is 125 − 17 = 108, giving a displacement of +540 μm.',
        },
        {
          text: 'Total counted travel uses 125 + 17 = 142 edges and equals 710 μm. The difference is twice the reverse distance.',
        },
      ],
      check:
        'The counts represent edge crossings. A stage can reverse between edges, adding travel that no counter records. The two answers here describe the ideal count model. An origin is still needed for an absolute coordinate.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'First-minimum angle',
      unit: '°',
      value: (Math.asin(0.01) * 180) / Math.PI,
      abs: 0.00055,
      slips: [
        {
          value: 0.01,
          feedback: 'That is the sine and a small-angle estimate in radians. The requested unit is degrees.',
        },
      ],
      prompt:
        'A 60 μm slit receives normally incident 600 nm light in the far-field model. Find the positive angle to the first intensity minimum in degrees to three decimals.',
      hint: 'Use a sin θ = λ and place both lengths in the same units.',
      solution: [{ text: 'The sine is 0.6/60 = 0.01. The inverse sine gives about 0.573°.' }],
      check: 'The first minimum on the other side has the same magnitude and opposite sign.',
    },
    {
      kind: 'choice',
      prompt:
        'In a paraxial diffraction model an ideal circular exit pupil is reduced to half its diameter. Wavelength and image distance stay fixed. How does the first-minimum radius change?',
      hint: 'Use the inverse dependence of angular diffraction scale on aperture diameter.',
      options: [
        { text: 'It halves.', feedback: 'A smaller aperture spreads a point image farther.' },
        {
          text: 'It doubles.',
          feedback: 'The radius is proportional to λz/D under the stated approximation.',
        },
        {
          text: 'It stays fixed.',
          feedback: 'A geometric focus alone does not determine the diffraction pattern.',
        },
      ],
      correct: 1,
      solution: [{ text: 'Replacing D by D/2 gives 1.22λz/(D/2), twice the original first-minimum radius.' }],
      check:
        'This conclusion assumes diffraction-limited optics. Stopping down a strongly aberrated lens also changes its aberration contribution.',
    },
    {
      kind: 'number',
      label: 'Linear travel per count',
      unit: 'μm',
      value: 6,
      abs: 0.0005,
      slips: [
        {
          value: 24,
          feedback: 'That is the travel per electrical cycle. Four transitions are counted per cycle.',
        },
      ],
      prompt:
        'A linear scale gives one electrical cycle every 24 μm of travel. Counting every edge of both ideal quadrature channels, what physical travel corresponds to one count?',
      hint: 'Locate four equally spaced transitions within one pitch.',
      solution: [
        { text: 'One cycle contains four counted transitions. The nominal increment is 24/4 = 6 μm.' },
      ],
      check: 'Four positive counts recover one physical scale period.',
    },
    {
      kind: 'choice',
      prompt:
        'A periodic scale images onto a detector with exactly two sample intervals per sinusoidal period. Why can a contrast reading still fail?',
      hint: 'Place every sample at a zero crossing of the sinusoidal variation.',
      options: [
        {
          text: 'No optical wave can have that period.',
          feedback: 'The concern is the detector sampling relative to the image phase.',
        },
        {
          text: 'The reading doubles the true modulation.',
          feedback: 'The sampled modulation depends on relative phase.',
        },
        {
          text: 'A phase choice places all samples at the mean.',
          feedback: 'At the two-sample limit successive samples can alternate between two zero crossings.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Sampling sin(2πx/p) at x = np/2 gives sin(nπ) = 0 for every integer n. A higher sampling rate and adequate contrast reduce this ambiguity.',
        },
      ],
      check:
        'A different phase could produce alternating high and low values at the same spacing, demonstrating phase sensitivity.',
    },
    {
      kind: 'number',unitWords:'edges-v1',
      label: 'Edge rate',
      unit: 'Hz',
      value: 40000,
      abs: 0.05,
      slips: [
        {
          value: 10000,
          feedback: 'This is the channel cycle frequency. Multiply by four for the aggregate edge rate.',
        },
      ],
      prompt:
        'A stage travels monotonically at 0.20 m/s. The scale provides one cycle per 20 μm and the decoder counts four edges per cycle. Compute the total edge rate in events per second, entered as Hz.',
      hint: 'Divide the speed by physical pitch, then apply the decoding factor.',
      solution: [{ text: 'One scale period takes (20 × 10⁻⁶)/0.20 = 0.0001 s. Four counted edges per period give an event rate of 4/0.0001 = 40000 Hz.' }],
      check: 'One count every 25 μs at 0.20 m/s corresponds to 5 μm, a quarter period.',
    },
  ],
  assignment: {
    title: 'Screen an optical encoder proposal',
    brief:
      'A transmissive scale of 40 μm period produces one electrical cycle per period. It is imaged at magnification magnitude 0.50 onto a detector with 4 μm pitch. Model a circular exit pupil of diameter 3 mm at 30 mm from the image, using wavelength 550 nm. A preliminary screen requires at least four detector intervals per period and an Airy first-minimum diameter below one projected period. A separate four-edge decoder accepts up to 25000 total edges/s. Required speed is 0.30 m/s.',
    deliverables: [
      'Apply both geometric and diffraction screens. Explain why these screens alone cannot guarantee signal contrast.',
      'Find nominal travel per count and aggregate edge rate. Identify the limiting condition.',
      'With the existing decoder, give the largest monotonic speed under the ideal rate criterion. Propose a separate position-accuracy check.',
    ],
    review: [
      {
        text: 'Projected pitch is 20 μm, giving five detector intervals. The Airy radius is approximately 1.22·0.55·30/3 = 6.71 μm. Its diameter 13.42 μm passes the stated comparison. Periodic contrast still depends on the complete optics and receiver response.',
      },
      {
        text: 'Four-edge counting gives 10 μm per count. At 0.30 m/s, channel frequency is 7500 Hz and the total rate is 30000 edges/s, exceeding 25000.',
      },
      {
        text: 'The ideal rate limit is 25000·10 μm/s = 0.25 m/s without margin. Traverse the same reference positions in both directions at several speeds within the rate limit. At each point record count-based displacement minus an independent reference reading. A repeatable error accumulating with distance suggests a scale factor. A complete count step appearing after faster motion warrants a check for dropped edges. Include reference uncertainty and repeated-run scatter.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax University Physics 3 · Single-Slit Diffraction',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics3/chapter/single-slit-diffraction/',
      lookFor: 'Locate the single-slit minima and check which ones bound the central maximum.',
    },
    {
      title: 'OpenStax University Physics 3 · Circular Apertures and Resolution',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics3/chapter/circular-apertures-and-resolution/',
      lookFor: 'Distinguish an Airy first-minimum radius from a diameter and from an image sampling pitch.',
    },
    {
      title: 'Renishaw · Optical and inductive encoder glossary',
      url: 'https://www.renishaw.com/en/optical-and-inductive-encoders-glossary--27382',
      lookFor:
        'Check how a real encoder specification distinguishes signal period, interpolation and resolution.',
    },
    {
      title: 'NI · Quadrature encoders and edge counting',
      url: 'https://www.ni.com/docs/en-US/csh?context=nidaqmx_measfunds_quadencoders',
      lookFor: 'Compare one-, two- and four-edge quadrature decoding before interpreting a count.',
    },
  ],
} satisfies Week
