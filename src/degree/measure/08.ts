import figures from '../figures/measure/08'
import {reported} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '08',
  title: 'Strain, force and torque transducers',

  question:
    'Two gauges on a rotating shaft both shift upward when it warms. Can their difference still establish torque, or has a change in channel sensitivity biased the result?',
  goals: [
    'Derive the signed quarter-bridge response for a stated arm and wiring convention.',
    'Recover a force from a calibration and test sensitivity to off-center loading.',
    'Transform paired normal strains into shear strain, torque and mechanical power.',
  ],
  needs: [
    'Use a resistive divider and distinguish strain from stress.',
    'Recall the shear modulus and polar moment for a solid circular shaft.',
  ],
  sections: [
    {
      title: 'Relate a resistance change to a signed voltage',
      steps: [
        {
          text: 'A bonded foil gauge responds mainly to average normal strain along its grid. For small strains the gauge factor G_F relates fractional resistance change to strain. Use tensile strain as positive and convert microstrain to a dimensionless ratio before multiplying.',
          math: String.raw`g=\frac{\Delta R}{R}=G_F\varepsilon,\qquad 1\,\mu\varepsilon=10^{-6}`,
        },
        {
          text: 'Consider two vertical dividers between a positive excitation Vₛ at the top and zero at the bottom. Three arms have resistance R and the lower left arm is R(1 + g). A high-impedance readout measures the left midpoint minus the right midpoint.',
        },
        {
          text: 'Divide both midpoint voltages by excitation. The left fraction increases with lower-arm resistance. Subtracting one half gives the exact normalized output v and its small-signal approximation.',
          math: String.raw`v=\frac{V_o}{V_s}=\frac{1+g}{2+g}-\frac12=\frac{g}{4+2g}\approx \frac{g}{4}`,
        },
        {
          text: 'Exchanging the two output leads changes the sign. A temperature-driven resistance change in only the active arm mimics mechanical strain. For example, identical fractional changes of both arms in the left divider leave its midpoint at one half of excitation. Verify matching of temperatures, lead effects and mechanical loading before assuming this cancellation.',
        },
      ],
    },
    {
      title: 'Determine whether a force calibration transfers',
      steps: [
        {
          text: 'An elastic element converts load into local deformation. A bridge converts strain to voltage. Calibrate the complete path against a known force with the intended support, orientation, contact and preload. Express sensitivity in output per unit force.',
        },
        {
          text: 'A sensor with normalized indication v = b + SF gives F = (v − b)/S. A reported sensitivity in mV/V per kN uses the ratio of millivolts output to volts excitation. Divide by excitation once. An output already in mV/V is normalized.',
        },
        {
          text: 'The same axial force applied off center adds a bending moment. Strains measured on opposite sides of a symmetric member have a shared axial part and opposite bending parts. Their average extracts the axial term only under the symmetry and matched-response assumptions.',
        },
        {
          text: 'Predict what averaging two opposed channels removes in these synthetic microstrain records.',
          program: {
            source: `pairs = [(160, 160), (200, 120), (245, 95)]
axial = [(a+b)/2 for a, b in pairs]
bending = [(a-b)/2 for a, b in pairs]
print(axial, bending)`,
            output: '[160.0, 160.0, 170.0] [0.0, 40.0, 75.0]',
            explain:
              'The second pair adds pure antisymmetric bending. The third also changes the mean, so bending alone cannot explain it. A common temperature or load change deserves investigation.',
          },
        },
      ],
    },
    {
      title: 'Resolve torsion with two diagonal grids',
      steps: [
        {
          text: 'Use the shaft axis x and a positive circumferential direction y at the same surface point. Define positive shear γₓᵧ to extend the +45° grid. For small strain the directional normal strain follows by projecting the strain tensor onto the grid direction.',
          math: String.raw`\varepsilon_\theta=\varepsilon_x\cos^2\theta+\varepsilon_y\sin^2\theta+\gamma_{xy}\sin\theta\cos\theta`,
        },
        {
          text: 'At +45° and −45° the two normal-strain terms agree. The engineering shear contributions are +γₓᵧ/2 and −γₓᵧ/2. Subtraction gives γₓᵧ. Matched common apparent strain cancels in this difference. Unequal gains, misalignment or different local gradients can break the cancellation.',
        },
        {
          text: 'For a linearly elastic isotropic solid round shaft under Saint-Venant torsion, surface shear stress is Gγₓᵧ = Tr/J. Use radius d/2 and polar moment πd⁴/32 to recover signed torque.',
          math: String.raw`T=G(\varepsilon_{+45}-\varepsilon_{-45})\frac{\pi d^3}{16},\qquad P=T\omega`,
        },
        {
          text: 'This torque estimate scales with the cube of diameter at fixed measured strain. A 1% diameter bias creates approximately 3% torque bias. At a shoulder or keyway the surface strain may differ from the uniform-shaft prediction. Use local dimensions and stiffness at the test temperature. The formula also assumes no other significant source of surface shear at the grids.',
        },
      ],
    },
    {title:'Can perpendicular grids still mix bending into torsion?',steps:[
      {text:'A shaft carries two matched grids at +50° and −40° from its axis. Independent evidence gives axial strain +350 με and circumferential strain −50 με at the same point. The first grid minus the second reads +78.262 με. Take small strain and positive shear extending a +45° grid.'},
      {text:'Write the strain law at θ and θ − 90°. Subtract. The squared cosine and sine exchange roles, leaving a contribution from the difference in normal strains.',
        math:'\\Delta\\varepsilon=(\\varepsilon_x-\\varepsilon_y)\\cos 2\\theta+\\gamma_{xy}\\sin 2\\theta'},
      {text:'At θ = 50° the 400 με normal difference contributes about −69.46 με. Recover shear by removing that term before dividing.',
        math:'\\gamma_{xy}=\\frac{78.262-400\\cos100^\\circ}{\\sin100^\\circ}\\approx150\\ \\mathrm{\\mu\\varepsilon}'},
      {text:'Using the raw difference as shear would understate torque by about 47.8% at fixed diameter and modulus. Without information about the normal difference, this pair alone cannot separate both effects.'}
    ]},
  ],
  worked: [
    {
      title: 'Check when the bridge approximation matters',
      prompt:
        'A quarter bridge has a lower left active gauge, left-minus-right output and 5 V excitation. The gauge factor is 2.0 and strain is +1000 με. Compare the exact output with the linear prediction.',
      steps: [
        {
          text: 'The fractional resistance change is 2·0.001 = 0.002. The divider gives 5·0.002/(4 + 0.004) V ≈ 2.4975 mV.',
        },
        {
          text: 'The first-order prediction is 5·0.002/4 V = 2.5000 mV. It exceeds the exact value by about 2.5 μV.',
        },
      ],
      check:
        'For this tensile strain, the exact denominator exceeds four. The observed difference has the expected sign.',
    },
    {
      title: 'Diagnose a misplaced load',
      prompt:
        'A symmetric support was calibrated at 100 με per kN of centered force on each side. With a shifted contact, opposed grids read 250 and 150 με after zero correction. Infer the force and the error from using only the first grid.',
      steps: [
        {
          text: 'Assume equal sensitivity and antisymmetric bending. The mean axial strain is 200 με, which indicates 2.0 kN. The bending component is half the difference, or 50 με.',
        },
        {
          text: 'Using 250 με alone would give 2.5 kN. The overestimate is 0.5 kN, or 25% of the inferred force.',
        },
      ],
      check:
        'The other grid alone would underestimate by the same amount. A common zero shift would move both estimates together.',
    },
    {
      title: 'Recover a signed torque',
      prompt:
        'Diagonal grids on a 20 mm solid shaft read −120 με at +45° and +180 με at −45°. Use G = 80 GPa. Determine the torque with positive shear defined to extend the +45° grid.',
      steps: [
        {
          text: 'Subtract in the specified order. Engineering shear strain is −300 με and surface shear stress is −24 MPa.',
        },
        { text: 'Multiply by π·0.020³/16 in cubic meters. The torque is about −37.70 N·m.' },
      ],
      check:
        'The average grid reading is +30 με. This common contribution does not determine the direction of the measured shear.',
    },
  ],
  practice: [
    reported({
      kind: 'number',
      label: 'Axial strain',
      unit: 'με',
      value: 500,
      abs: 0.005,
      slips: [
        {
          value: 1000,
          feedback: 'The fractional resistance change is twice the strain for this gauge factor.',
        },
      ],
      prompt:
        'A 350 Ω gauge gains 0.35 Ω under tension with temperature held fixed. Its gauge factor is 2. Find the measured strain in microstrain.',
      hint: 'Normalize the resistance change before dividing by gauge factor.',
      solution: [
        { text: 'The relative change is 0.35/350 = 0.001. Dividing by two gives 0.0005, or 500 με.' },
      ],
      check: 'A positive resistance change corresponds to tension with the stated positive gauge factor.',
    },'length ratio'),
    {
      kind: 'choice',
      prompt:
        'Both dividers of a quarter bridge have nominally equal arms. The only active gauge is now the upper left arm. With fixed positive supply and left-minus-right output, how does a positive gauge resistance change affect output?',
      hint: 'Write the voltage at the left midpoint as the supply times the lower resistance divided by the total.',
      options: [
        {
          text: 'The output stays at zero.',
          feedback: 'The left divider fraction changes even with constant excitation.',
        },
        {
          text: 'The output rises above zero.',
          feedback: 'Increasing the lower left arm would raise the midpoint.',
        },
        {
          text: 'The output falls below zero.',
          feedback:
            'The upper resistance increases while the lower stays fixed, reducing the midpoint fraction.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Write g for the fractional resistance increase. The left midpoint as a fraction of supply becomes 1/(2 + g). With g positive this is below the right midpoint of one half, so left minus right is negative.',
        },
      ],
      check: 'Swapping the meter leads would reverse the result.',
    },
    {
      kind: 'number',
      label: 'Measured force',
      unit: 'kN',
      value: 3,
      abs: 0.0005,
      slips: [{ value: 3.5, feedback: 'Subtract the zero indication before dividing by the sensitivity.' }],
      prompt:
        'A linear force sensor reads 14 mV with 5 V excitation. Its zero is 0.4 mV/V and its sensitivity is 0.8 mV/V per kN. Find the applied force.',
      hint: 'Convert the measured voltage to mV/V first.',
      solution: [
        {
          text: 'The ratio is 14/5 = 2.8 mV/V. Remove 0.4 mV/V, leaving 2.4 mV/V. Dividing by 0.8 gives 3 kN.',
        },
      ],
      check: 'The predicted loaded output is (0.4 + 0.8·3)·5 = 14 mV.',
    },
    {
      kind: 'choice',
      prompt:
        'A pair of strain gauges on one shaft reads +220 με on its +45° grid and −180 με on its −45° grid. Both channels then acquire the same +50 με apparent strain. Assume matched gains. How does the shear estimate change?',
      hint: 'Subtract the two channels in the same order before and after the change.',
      options: [
        { text: 'It is unchanged.', feedback: 'The equal additive terms cancel in the difference.' },
        {
          text: 'It increases by 100 με.',
          feedback: 'The sum increases by 100 με, while shear uses the difference.',
        },
        { text: 'It decreases by 50 με.', feedback: 'That would require an unequal channel shift.' },
      ],
      correct: 0,
      solution: [
        {
          text: 'The original difference is 400 με. The new readings are 270 and −130 με, again giving 400 με.',
        },
      ],
      check: 'The average changes by 50 με. Preserve individual readings so that change remains visible.',
    },
    {
      kind: 'number',
      label: 'Mechanical power',
      unit: 'W',
      value: 240 * Math.PI,
      abs: 0.0055,
      slips: [
        {
          value: 7200,
          feedback: 'The speed is in revolutions per minute. Convert it to radians per second.',
        },
      ],
      prompt:
        'A shaft transmits a steady +12 N·m torque at +600 rpm. Determine the signed transmitted power in watts to two decimals.',
      hint: 'Each revolution spans 2π radians and each minute contains 60 seconds.',
      solution: [{ text: 'The angular speed is 600·2π/60 = 20π rad/s. Power is 12·20π ≈ 753.98 W.' }],
      check: 'Each revolution transfers 24π J at ten revolutions per second.',
    },
  ],
  assignment: {
    title: 'Evaluate a warm-shaft torque record',
    brief:
      'A simulated uniform solid shaft has diameter 25.00 mm, G = 80.0 GPa and constant speed +1200 rpm. At a single surface location its calibrated +45° and −45° grids report +240 and −160 με. After warming they report +270 and −130 με. Use small-strain elastic torsion and assume the stated dimensions and modulus are unchanged. Positive shear extends the +45° grid.',
    deliverables: [
      'Calculate both common and shear strains, torque and power for each record. State which apparent change would be hidden by saving only torque.',
      'Evaluate the warm record again if the +45° channel was reading 2% high on every warm value and the other was accurate.',
      'Compare with the effect of using diameter 25.10 mm instead of 25.00 mm at unchanged strain. Explain which reference checks distinguish the errors.',
    ],
    review: [
      {
        text: 'The means are 40 and 70 με. Both differences are 400 με. The inferred shear stress is 32 MPa, torque about 98.175 N·m and power about 12.337 kW. Saving only torque hides the 30 με common change.',
      },
      {
        text: 'Undo the warm gain by dividing 270 by 1.02. Subtracting −130 then gives about 394.706 με. Torque is about 96.875 N·m and power about 12.174 kW. The apparent invariance depended on channel matching. The corrected warm mean is (270/1.02 − 130)/2 ≈ 67.35 με. A sensitivity error on one grid changes both the common reading and the inferred shear.',
      },
      {
        text: 'The diameter ratio cubed is about 1.01205. The larger number raises the torque estimate by about 1.205%. An independent dimensional record tests geometry. Separate reference-strain checks at both temperatures test channel response. A known applied torque then checks the complete measurement path.',
      },
    ],
  },
  readings: [
    {
      title: 'NI · Measuring strain with strain gauges',
      url: 'https://www.ni.com/en/shop/data-acquisition/sensor-fundamentals/measuring-strain-with-strain-gages.html',
      lookFor:
        'Compare the role of active and compensating gauges in quarter, half and full bridge circuits.',
    },
    {
      title: 'Roylance · Experimental stress analysis',
      url: 'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Mechanics_of_Materials_%28Roylance%29/05%3A_General_Stress_Analysis/5.02%3A_Experimental_Solutions',
      lookFor:
        'Trace the gauge factor and Wheatstone bridge equations back to the resistance and geometry of a strained grid.',
    },
    {
      title: 'Engineering LibreTexts · Torsion',
      url: 'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Strength_of_Materials/06%3A_Torsion',
      lookFor: 'Check how the polar moment and radial stress distribution give torque in a circular shaft.',
    },
  ],
} satisfies Week
