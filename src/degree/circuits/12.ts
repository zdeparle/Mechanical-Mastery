import figures from '../figures/circuits/12'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'12', title:'Bridge circuits and measurement errors',
  question:'How can the electronics distinguish a few tenths of an ohm of strain response from an ordinary change in wire resistance?',
  goals:['Compute the signed differential voltage of a bridge.','Convert small resistance changes to strain and estimate linearization error.','Identify lead, thermal and loading effects using controlled comparisons.'],
  needs:['Loaded voltage dividers and differential gain.','Normal strain as elongation divided by the original gauge length.'],
  onPaper: {
    after:"Design a check that isolates the error",
    title:"Can a balanced bridge still lose span?",
    ask:"Two voltage dividers share an ideal 4.00 V supply and ground. All four arms start at 100 Ω. The upper left sensing arm then rises to 102 Ω. A reader connects a pure 1.00 kΩ resistance between the midpoints and reports right minus left. Find its reading and decide whether loading reduces this signal by at most 5% of its open-circuit value. What minimum input resistance would meet that condition?",
    steps:[
      {text:"With the reader removed, only the left midpoint shifts. Its lower resistance stays at 100 Ω. The output becomes positive.",
        math:"V_{\\rm oc}=4\\left(\\frac12-\\frac{100}{202}\\right)\\mathrm V\\approx19.802\\ \\mathrm{mV}"},
      {text:"Short the ideal supply to find the output resistance. Each pair of arms becomes parallel. The path between midpoints runs through those two equivalents in series.",
        math:"R_s=\\frac{100^2}{200}+\\frac{102(100)}{202}\\approx100.495\\ \\Omega"},
      {text:"The reader forms a divider with this resistance. Its reading is about 18.0 mV, a 9.13% shortfall using unrounded values. Require the reader to retain at least 95% of the open signal.",
        math:"\\frac{R_{\\rm in}}{R_s+R_{\\rm in}}\\ge0.95\\ \\Longrightarrow\\ R_{\\rm in}\\ge19R_s"},
      {text:"The threshold is about 1.91 kΩ. A reader with 2.00 kΩ input resistance would pass."},
    ],
    verify:"When all arms equal 100 Ω both midpoints sit at 2.00 V and no current flows through the reader. A zero test alone cannot reveal the lost span.",
  },
  sections:[
    s('Draw two dividers with the same endpoints',
      t('Apply a positive excitation E from the top rail to the bottom rail. R₁ sits over R₂ on the left and R₃ over R₄ on the right. Label the output right midpoint minus left midpoint. For a high-impedance reader, each side is an independent divider.',String.raw`\frac{v_d}{E}=\frac{R_4}{R_3+R_4}-\frac{R_2}{R_1+R_2}`),
      t('Balance requires R₁R₄ = R₂R₃. Equal arms are one way to achieve it. A balanced bridge has zero differential output even though both midpoints may sit several volts above ground.'),
      t('When R₁ alone increases, the left midpoint falls. Our differential signal is then positive. A connector that swaps the sense wires flips the sign of every reported strain without changing the common-mode level.')),
    s('Map a strain gauge to a bridge voltage',
      t('For a bonded gauge in its calibrated range, the gauge factor G relates fractional resistance change x to axial strain ε. In a quarter bridge set R₁ = R(1 + x) and the other three arms to R. Direct subtraction gives the exact result for that model.',String.raw`x=\frac{\Delta R}{R}=G\varepsilon,\qquad \frac{v_d}{E}=\frac{x}{2(2+x)}\approx\frac{x}{4}`),
      t('The approximation replaces 2 + x by 2. For x positive the approximate signal is higher than the exact one by a fraction x/2 of the exact result. The effect may matter in a precision calibration even when the strain is small.'),
      t('For a bending beam put a gauge in tension at R₁ and one with equal compression at R₂. Their sum stays 2R and the left midpoint becomes E(1 − x)/2. With equal fixed resistors on the right, the right midpoint stays at E/2. Subtract E(1 − x)/2 on the left to obtain the differential ratio x/2. Check gauge location, wiring and sign before claiming doubled sensitivity.')),
    s('Design a check that isolates the error',
      t('Two wires in series with a remote quarter-bridge arm add their resistance to that arm. A tare removes a constant shift. Lead resistance can still drift with temperature. A properly wired three-wire arrangement can cancel matched lead changes to first order.'),
      t('For a balanced bridge of four equal arms R, suppressing the ideal excitation makes each midpoint see R/2 to the common rail. A load between the midpoints therefore sees source resistance R. The differential input resistance of the reader attenuates a small signal.',String.raw`v_{\rm read}=v_{\rm open}\frac{R_{\rm in}}{R_{\rm in}+R_{\rm th}}`),
      t('Record a no-load zero after thermal equilibrium, a known load and a return to zero. A shunt resistor across one arm supplies a repeatable electrical change. That comparison tests the electrical chain. A mechanical reference also checks how the fixture and bond transmit strain.')),
    {title:'Which shunt mimics a tensile signal?',steps:[
      {text:'A simulated four-arm 350 Ω bridge has 4.50 V excitation and a high-impedance reader measuring right midpoint minus left. The upper-left gauge has factor 2.00. Reproduce the electrical signal of +1000 με while the gauge is actually unloaded.'},
      {text:'The real strain would increase the upper-left resistance by a fraction x = 0.002, lowering the left midpoint. A parallel resistor can only reduce resistance, so place it across the lower-left arm instead.',
        math:'\\frac{V_{\\rm left}}{E}=\\frac{1}{2+x}=\\frac{R_b}{350+R_b},\\qquad R_b=\\frac{350}{1+x}\\ \\Omega'},
      {text:'Match the required conductance by adding the shunt conductance to that of the original resistor.',
        math:'\\frac{1}{R_s}=\\frac{1+x}{350}-\\frac1{350}\\ \\Rightarrow\\ R_s=175\\ \\mathrm{k\\Omega}'},
      {text:'Either model predicts +2.248 mV. Shunting the upper-left arm instead produces −2.248 mV. The electrical comparison cannot establish whether the bond transmits strain correctly.'}
    ]}
  ],
  worked:[
    ex('Recover a small tensile signal','A nominal 350 Ω gauge in R₁ has G = 2.0 and experiences 500 με in tension. Use an ideal high-impedance reader with right-minus-left polarity. The other three resistors are 350 Ω. Use 5 V excitation. Find the signed differential output.',[
      t('The strain is 0.0005 so x = 0.001 and R₁ = 350.35 Ω.'),
      t('The exact quarter-bridge output is 5 × 0.001/4.002 = 1.2494 mV. The first-order estimate is 1.2500 mV.')],
      'The left midpoint is slightly lower than the right.'),
    ex('Infer strain from a half bridge','A bridge starts with four equal resistances. The top rail is 4 V above the bottom rail. The upper and lower left gauges R₁ and R₂ have G = 2.1 and experience equal, opposite strains, with R₁ in tension. The right resistors stay fixed. An ideal meter reads 3.36 mV at the right midpoint relative to the left. What is the tensile strain?',[
      t('A matched active pair gives vd/E = Gε/2. Solve for the tensile strain.'),
      t('The result is 2 × 0.00336/(4 × 2.1) = 0.0008, or 800 με.')],
      'Using the quarter-bridge coefficient would double the inferred strain.'),
    ex('Quantify a changing lead','A 120 Ω quarter-bridge gauge has G = 2. The two leads together increase their resistance by 0.024 Ω after taring. Estimate the apparent strain if the gauge itself stays unchanged.',[
      t('Attribute the resistance increase to the nominal gauge. The apparent fractional change is 0.024/120 = 0.0002.'),
      t('Dividing by 2 gives an apparent 100 με of tension for a positive-gain gauge.')],
      'A repeatable thermal shift in a no-load test could be large enough to explain such a reading.')
  ],
  practice:[
    num('A 350 Ω gauge has factor 2.0 and tensile strain 600 με. Find the resistance increase.','Resistance increase','Ω',.42,.0005,'Multiply the fractional change by nominal resistance.',[
      t('The fractional change is 2 × 600 × 10⁻⁶. Multiplication by 350 Ω gives 0.420 Ω.')],
      'The fractional increase is 0.12%.'),
    num('Use the first-order quarter-bridge model with the active gauge in the upper left arm. G = 2, E = 5 V and ε = 1000 με. Find right midpoint minus left midpoint.','Bridge voltage','mV',2.5,.001,'For one active arm the sensitivity factor is one quarter.',[
      t('The estimate is 5 × 2 × 0.001/4 V = 2.50 mV.')],
      'A tensile increase in the upper resistance lowers the left midpoint.',[[5,'That would fit a matched adjacent pair with opposite strains.'],[-2.5,'Check the requested order of subtraction.']]),
    num('A balanced bridge has four equal 220 Ω arms. Deactivate its ideal voltage excitation. Find the Thévenin resistance seen across the sense terminals.','Output resistance','Ω',220,.01,'Each midpoint reaches the shorted supply rails through two parallel resistors.',[
      t('Each pair gives 110 Ω. Current from one midpoint to the other traverses both pairs, giving 220 Ω.')],
      'The source resistance controls loading error.',[[110,'Include the resistance from the common rail back to the other terminal.']]),
    decide('A shunt calibration still agrees with its electrical baseline. Applying a reference load now produces only half the original response. What test best distinguishes trouble in the mechanical load path?',[
      ['Raise excitation until the old reading returns.','Gain changes can mask the discrepancy.'],['Repeat the same shunt more often.','That again substitutes an electrical change for the applied strain.'],['Measure strain separately under the same load.','The comparison checks both load transfer and strain transfer.']],2,'Identify which part of the measurement is bypassed by a shunt.',[
      t('The shunt proves that a known resistance change still passes through the reader. It cannot establish that the original strain reaches the foil.')],
      'Document fixture position, load direction and temperature during the comparison.')
  ],
  assignment:assignment('Separate force from temperature drift','A 350 Ω upper-left quarter-bridge gauge has G = 2.10 and 4 V excitation. With a high-impedance reader the right-minus-left signal rises by 0.84 mV during a load cycle. A matched unloaded control shows that its two series leads added 0.035 Ω during that interval. Neglect the initial lead resistance relative to 350 Ω and all other sources of drift. Assume the active gauge experienced the same lead change. Use first-order sensitivity.',
    ['Infer the uncorrected and lead-corrected strains.','Predict the signal for a matched adjacent half bridge with opposite mechanical strains and negligible lead error.','Describe a comparison that tests whether the temperature correction transfers to the active fixture.'],
    [t('Uncorrected strain is 4 × 0.00084/(4 × 2.10) = 400 με. The leads mimic 0.035/(350 × 2.10) = 47.62 με. Subtraction gives about 352.38 με.'),
     t('With opposite active strains the expected differential output is 4 × 2.10 × 352.38 × 10⁻⁶/2 ≈ 1.48 mV.'),
     t('Repeat a zero-load temperature cycle on the installed bridge using the same cable routing. Compare the active and control traces at matching temperatures, then add known loads at two temperatures to check gain as well as zero.')]),
  readings:[reading("NI · Measuring strain with strain gauges","https://www.ni.com/en/shop/data-acquisition/sensor-fundamentals/measuring-strain-with-strain-gages.html",'Identify which elements are active in the illustrated bridge configurations.'),reading("NI · Bridge-based sensors","https://www.ni.com/docs/en-US/bundle/ni-daqmx/page/bridgesensors.html",'Trace excitation, sensing and bridge completion through a measurement system.'),reading("Analog Devices · Data acquisition signal chains","https://www.analog.com/en/resources/analog-dialogue/articles/ac-and-dc-data-acquisition-signal-chains-made-easy.html",'Check how source impedance and the input circuit affect the sampled voltage.')]
} satisfies Week
