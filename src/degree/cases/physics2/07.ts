import drawings from '../../figures/cases/physics2/07'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title:'Did the powder change sign?',
  weeks:['01','03','04','06'],
  setup:'Two powder packets deposit opposite charges. When would the voltage sign tell you the sign of their total dose?',
  main:{
    brief:'A simulated powder sampler collects all the charge arriving in a metal cup. Its capacitance to a grounded shield is 120 pF including the original lead. A 160 MΩ resistor connects cup to shield. Initially the cup is uncharged. A packet deposits −360 pC at t = 0. A second deposits +144 pC at t = 9.60 ms. Charge transfer is much faster than any electrical decay, so neglect leakage during deposition. Treat the cup as equipotential with fixed capacitance, and ignore external fields, dielectric absorption and all other paths. A monitor with negligible loading samples once at t = 14.40 ms. Report cup potential relative to the shield and retain charge signs.',
    tasks:[
      num('How much free charge remains on the cup immediately before the second packet arrives?','Residual charge','pC',-218.35103749654803,.08,
        'Express current from the cup to ground as V/R. Use Q = CV to write a balance on free charge between arrivals.',
        [t('Conventional current leaving the cup reduces its charge. Here that current is negative. The stored charge approaches zero from below on the time scale RC = 19.20 ms.',String.raw`\dot Q=-\frac{Q}{RC},\qquad Q(9.60^-)=-360e^{-9.60/19.20}=-218.351\ \mathrm{pC}`)],
        'The wait is half a time constant. Slightly more than half of the negative charge should remain.',
        [[-360,'Even an ideal monitor leaves the deliberate discharge resistor in place.'],[218.3510375,'A resistor alone cannot reverse the sign of a discharging capacitor.']]),
      num('What signed voltage should be recorded at the sampling instant?','Sample voltage','V',-.48253871853735825,.0006,
        'Each packet contributes to the final voltage for a different elapsed time. Start a separate clock for the second one.',
        [t('The second arrival increases charge by 144 pC. The combined charge then decays for another 4.80 ms. Dividing pC by pF gives volts.',String.raw`V=\frac{(-360e^{-0.5}+144)e^{-0.25}}{120}=-0.48254\ \mathrm{V}`)],
        'Superposing a negative pulse aged 14.40 ms and a positive pulse aged 4.80 ms gives the same voltage.',
        [[-.85025979493,'Combining the doses at t = 0 gives the positive charge too much time to leak away.'],[-1.8,'This voltage accounts for the algebraic dose but leaves out both leakage intervals.']]),
      decide('If neither packet magnitude were known, which additional observation would make both recoverable with these known arrival times?',[
        ['A later voltage reading with the cup left connected','After the second arrival both readings depend on the same combined charge. The later one only repeats its decay.'],
        ['One voltage reading strictly between the two arrivals','It isolates the first contribution. Its known decay to the last reading can then be removed.'],
        ['The resistor current at the original sampling instant','At that instant the resistor current equals the measured voltage divided by the known resistance.']
      ],1,'Count the independent combinations of packet charges in the proposed data. A second number can duplicate the first.',
        [t('A reading before packet two fixes packet one by exponential back-calculation. Subtract its final contribution and reverse only the second waiting interval to obtain packet two.')],
        'If the second packet carries no charge, propagating the intermediate sample to the last sample should leave zero residual.')
    ],
    defend:'The nominal dose and the sample have the same sign. Does that agreement establish that CV measures the delivered dose? Account for the charge crossing the resistor.',
    review:[
      t('Draw the cup boundary through the arrival path and the resistor. The two packets supply a net −216 pC. Only zero leakage would keep that entire total on the cup.'),
      t('The sample stores about −57.90 pC. Cup charge equals deposits minus integrated outward current, so approximately −158.10 pC of conventional charge crossed outward. The negative sign agrees with the negative potential throughout this run.'),
      t('The recorded voltage therefore contains timing information as well as dose information. Reversing the packet order changes the present charge even though the total supplied charge stays fixed.')
    ]
  },
  transfer:{
    brief:'Repeat the same sequence from an uncharged cup. Before either packet arrives, attach a recorder with 80 MΩ input resistance and 30 pF input capacitance, each in parallel with the existing cup network. Leave it attached for the entire run. It samples at the same instant.',
    tasks:[
      num('Predict the voltage seen by the added recorder.','Loaded sample','V',.1301418389184576,.0004,
        'Parallel conductances add. Parallel capacitances also add. Find the new time constant before propagating either packet.',
        [t('The effective resistance is 53.333 MΩ and total capacitance is 150 pF. Their product is 8.00 ms. The first contribution is now much older in time constants.',String.raw`V=\frac{-360e^{-14.4/8}+144e^{-4.8/8}}{150}=+0.13014\ \mathrm{V}`)],
        'Just before the positive dose only 108.43 pC of negative charge remains. The second packet can reverse the voltage.'),
      decide('Which change alone could account for a reversal from the original sign?',[
        ['Increasing the capacitance to 150 pF with the original resistor','The longer time constant preserves more of the first packet. Dividing by a larger positive capacitance cannot by itself reverse the sign.'],
        ['Delaying the sample with no additional packet or circuit change','After the second deposition exponential decay multiplies the entire voltage by a positive number.'],
        ['Adding the parallel resistance at the original capacitance','The resulting time constant is even shorter than with the complete recorder, so still less negative charge survives to the second arrival.']
      ],2,'The decisive event is the sign of the sum just after the second packet. Compare surviving negative charge with 144 pC.',
        [t('With only the extra resistor the time constant is 6.4 ms. The first packet retains a magnitude of 360 exp(−1.5) ≈ 80.3 pC at the second arrival, less than 144 pC.')],
        'If both resistive leakage paths were opened, the voltage sign would follow the total dose.')
    ],
    defend:'What two features of the voltage trace would distinguish recorder loading from a change in the powder, given a repeatable injection of known charge?',
    review:[
      t('Measure an isolated jump and the slope of log voltage magnitude against time. The jump gives charge divided by capacitance. The slope gives the negative reciprocal of the time constant.'),
      t('For a −360 pC injection the initial jump changes from −3.00 to −2.40 V. The time constant falls from 19.2 to 8.0 ms. A change in injected charge alone could alter the jump while leaving that time constant unchanged.')
    ]
  },
  rubric:[
    'Did I distinguish free charge still on the cup from the algebraic charge delivered by both packets?',
    'Did I identify two independent observations and explain why a late repeat adds no new charge information?',
    'Did I separate changes in the immediate voltage jump from changes in the exponential time scale?'
  ]
} satisfies StudyCase
