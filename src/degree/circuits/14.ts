import {reported} from '../discrete'
import figures from '../figures/circuits/14'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'14', title:'Condition a load-cell signal',
  question:'A test stand must distinguish a one-newton change without clipping on a return stroke. Which parts of the signal chain determine whether it can?',
  goals:['Translate rated bridge sensitivity into a force-to-voltage model.','Budget span, zero, drift, bandwidth and code width together.','Test a calibration at loads withheld from the fit.'],
  needs:['Bridge output, differential amplification and common-mode range.','Analog filtering, sample rate and bin-width conventions.'],
  sections:[
    s('Keep the units on the signal as it moves',
      t('A rating of 2 mV/V at full load means that each volt of excitation produces a 2 mV differential change between zero and rated load. Use this rated sensitivity for a nominal calculation. Confirm the actual sensitivity during calibration. Applying an extra quarter-bridge factor would count the wiring twice.'),
      t('Use S in volts per volt, E in volts and Fr for the rated force. For a linear sensor with zero-load differential voltage b, an ideal gain G and an output reference V₀, write a model before choosing components.',String.raw`v_d=b+SE\frac{F}{F_r},\qquad v_o=V_0+Gv_d,\qquad K_F=\frac{d v_o}{dF}=\frac{GSE}{F_r}`),
      t('If the converter reference and excitation are proportional, the desired signal divided by converter span can remain nearly constant when excitation drifts. Check separately how the output reference, bridge imbalance and input offset track that excitation.')),
    s('Reserve space for the largest plausible excursion',
      t('Write the lowest and highest expected differential voltages, including reversed loading, initial zero and overloads within the stated model range. At positive gain the output must stay between the stricter amplifier or converter limits at both extremes.',String.raw`V_{\min}\le V_0+Gv_{d,\min},\qquad V_0+Gv_{d,\max}\le V_{\max}`),
      t('One ideal bin spans q/|KF| in force. A zero offset introduced before the gain stage is amplified with the signal. Raising gain improves the force represented by one bin while leaving the input-referred effect of that offset unchanged.'),
      t('A moving load has a bandwidth requirement. Check filter attenuation at the highest wanted frequency and at likely interference frequencies. Also specify allowable delay and the sample rate. Two adjacent ideal codes alone cannot establish the smallest repeatable change.')),
    {title:'Should the zero-load output be at midspan?',steps:[
      {text:'A sensor can present any differential voltage from −3 to +9 mV including drift. Its slope is 8 μV/N. A linear stage adds adjustable reference V₀ after positive gain G. Its usable output is 0.20 to 2.90 V. A 12-bit converter spans 3.072 V in equal bins. Require at most 0.50 N per bin.'},
      {text:'Each bin is 0.750 mV. The minimum gain follows from the required force step. The largest gain must fit a 12 mV input interval inside the available 2.70 V.',
        math:'\\frac{0.000750}{0.50(8\\times10^{-6})}=187.5\\le G\\le\\frac{2.70}{0.012}=225'},
      {text:'Try G = 220. Solve both endpoint inequalities for the reference in volts.',
        math:'0.20+220(0.003)\\le V_0\\le2.90-220(0.009)'},
      {text:'The reference can lie from 0.86 to 0.92 V. Choosing 0.89 V gives outputs 0.23 to 2.87 V and about 0.426 N per bin. A centered reference would clip the larger positive excursion.'}
    ]},
    s('Close the loop with independent force data',
      t('A two-point calibration can absorb a fixed zero and gain error. Under the linear model, interpolate between two distinct reference loads using their measured output voltages.',String.raw`\widehat F=F_a+(F_b-F_a)\frac{v-v_a}{v_b-v_a},\qquad r=\widehat F-F_{\rm ref}`),
      t('Hold back other reference points. Plot residuals against load and repeat on unloading. Curvature, a direction-dependent loop and a shifting no-load zero have different implications. Report the signed residual beside the acceptance limit.'),
      t('A fit can agree exactly at both endpoints even if the middle is wrong. Save the raw readings, reference uncertainty, direction of motion, excitation and temperature. Revisit any claimed resolution with repeated constant-load readings and small independent load steps.'))
  ],
  worked:[
    ex('Allow a reverse stroke','A bidirectional 1 kN load cell delivers 2 mV/V at positive rated load and the negative of that at reverse rated load. E = 5 V. The output reference is 1.65 V with a usable range of 0.15 to 3.15 V. Allow ±0.50 mV input error. Find the largest ideal positive gain.',[
      t('A rated load gives ±10 mV. With the error the input extremes become ±10.5 mV. Each output direction has 1.50 V available.'),
      t('The exact limit is 1.50/0.0105 = 1000/7. The rounded value 142.86 is slightly above it. Use 142 or less if only integer gains are available. Gain 128 leaves 1.50 − 128 × 0.0105 = 0.156 V in either direction.')],
      'A gain of 150 would only meet the limit if the input error vanished.'),
    ex('Count codes in a force step','Use a linear 1 kN cell rated 2 mV/V with 5 V excitation, gain 128, a 3.3 V converter span and 12 bits with equal bins. Consider changes well away from clipping. Find the ideal size of a force bin and the nominal code change for a one-newton step.',[
      t('Sensitivity is 128 × 0.010/1000 = 1.28 mV/N. Bin width is 3300/4096 = 0.80566 mV.'),
      t('One bin represents 0.6294 N and a one-newton change spans about 1.59 bins. Depending on starting voltage the observed code step can be one or two.')],
      'Repeated output noise of several bins could conceal the change.'),
    ex('Find a validation residual','Reference loads of 0 and 800 N produce 0.37 and 2.37 V. A held-out 500 N load gives 1.61 V. Find the force residual.',[
      t('The calibration slope is 800/2 = 400 N/V. The measured departure from zero is 1.24 V.'),
      t('Estimated force is 496 N. Against 500 N the signed residual is −4 N.')],
      'A ±3 N requirement would fail at this point even with a perfect endpoint fit.')
  ],
  practice:[
    num('A sensor is rated 2.5 mV/V at 600 N. With 4.0 V excitation and zero offset, find the differential voltage at 450 N. Assume linear response.','Differential voltage','mV',7.5,.001,'Find rated output, then apply the load fraction.',[
      t('Rated output is 10 mV. Three quarters of rated force gives 7.50 mV.')],
      'The units mV/V cancel one factor of excitation voltage.',[[10,'That is the rated output. Scale it by the applied load fraction.']]),
    {...reported(num('Differential input can range from −10 to +10 mV including all errors. The output reference is 1.50 V. The usable interval is 0.15 to 3.10 V. Find the largest positive gain that stays inside both ends.','Gain','V/V',135,0,'Compute the available swing on each side of the reference.',[
      t('The negative swing permits 1.35 V and the positive swing permits 1.60 V. The stricter quotient is (1.35 V)/(0.010 V) = 135 V/V.')],
      'At gain 135 the output ranges from 0.15 to 2.85 V. The lower endpoint binds. Any larger gain would push it below 0.15 V.',[[160,'The return stroke would fall below the low limit.']]),'specified limit'),
      limitFeedback:{
        below:"Check both ends of the output swing. A positive gain this small leaves room at the limiting rail. Increase the gain until one end reaches its limit.",
        above:"Apply the negative input first. At this gain the output falls below the lower rail. Recalculate the available drop from the reference voltage."
      }},
    num('An increasing-force calibration gives 0.40 V at 100 N and 2.40 V at 900 N. Find the force indicated by 1.20 V under a linear calibration.','Indicated force','N',420,.05,'Measure the fraction of voltage span above the lower reference.',[
      t('The fraction is (1.20 − 0.40)/2.00 = 0.40. Adding 0.40 × 800 N to 100 N gives 420 N.')],
      'The lower reference already carries 100 N.',[[320,'Add the force present at the lower calibration point.']]),
    decide('An instrument must resolve a 1 N change at a specified bandwidth and error rate. Its ideal bin width represents 0.2 N. Which result directly tests that requirement?',[
      ['Blind 1 N steps are reliably distinguished from no change.','The comparison includes drift and noise over the conditions of interest.'],['Both calibration endpoints match the fitted line exactly.','Those two data points already fixed both coefficients.'],['The output reference is one half of the supply voltage.','Symmetric swing alone says little about the variation of readings.']],0,'Separate the converter increment from repeatability of the whole measurement.',[
      t('Compare independent known steps with zero-change trials, including both loading directions. Choose a decision rule before looking at the trials.')],
      'Report the number of missed steps and false detections with the number of trials.')
  ],
  assignment:assignment('Release review for a force channel','A ±500 N cell gives ±2.0 mV/V with 5 V excitation. Combined input zero and drift can reach ±0.40 mV. A differential amplifier offers gains of 100, 125 or 150 with 1.65 V output reference. Its usable range is 0.20 to 3.10 V. Assume valid common-mode levels. A 12-bit converter spans 0 to 3.30 V with equal bins. After choosing the gain, use recorded calibration points of 0 N at 1.655 V and 400 N at 2.655 V. A separate 250 N check gives 2.285 V. The check limit is ±1.5 N.',
    ['Select the largest gain with adequate swing. Calculate output margin and nominal newtons per bin.','Express the worst combined input zero and drift, before correction, in newtons and compare it with the ideal bin size.','Compute the independent residual. Decide whether the channel passes and specify the next test.'],
    [t('The output has ±1.45 V available. The largest input magnitude is 10.40 mV, limiting gain to about 139.4. At 125 the margin is 0.15 V per side. Sensitivity is 2.50 mV/N, so a 3.30 V/4096 bin spans about 0.322 N.'),
     t('The input changes by 20 μV/N. The 400 μV bound on combined zero and drift represents 20 N before correction, about 62 ideal bins. The separate drift contribution is unknown. A fixed offset may be tared. Drift after taring requires further control.'),
     t('The fit gives 400 × (2.285 − 1.655) = 252 N. Residual +2 N exceeds the stated ±1.5 N allowance. Hold the release. Repeat independent checks in both directions and across temperature while retaining zero readings and reference uncertainty.')]),
  readings:[reading("NI · Bridge-based sensors","https://www.ni.com/docs/en-US/bundle/ni-daqmx/page/bridgesensors.html",'Relate bridge excitation and sensitivity to the differential voltage seen by a reader.'),reading("Analog Devices · Data acquisition signal chains","https://www.analog.com/en/resources/analog-dialogue/articles/ac-and-dc-data-acquisition-signal-chains-made-easy.html",'Follow a small differential signal through gain, filtering and digitization.'),reading("Analog Devices · What the Nyquist criterion means","https://www.analog.com/media/en/training-seminars/tutorials/mt-002.pdf",'Define the analog bandwidth and possible aliases before approving the sample rate.')]
} satisfies Week
