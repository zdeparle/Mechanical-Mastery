import figures from '../figures/circuits/13'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'13', title:'Sampling, logic and conversion',
  question:'How can a vibrating machine produce a clean 40 Hz peak in the recorded data while the actual motion is at 960 Hz?',
  goals:['Check voltage margins at a digital interface.','Relate a voltage interval to an integer code under an explicit conversion rule.','Predict an alias and place an analog filter before the information is lost.'],
  needs:['Sinusoidal frequency, phase and period.','First-order filter response and the meaning of a voltage reference.'],
  sections:[
    s('Specify a voltage contract between devices',
      t('A logic output guarantees a minimum high voltage VOH and a maximum low voltage VOL at a stated current. A receiver accepts a high from VIH upward and a low through VIL. Between those thresholds its decision can be unspecified.'),
      t('Subtract the relevant bounds in the direction that leaves positive clearance. A disturbance can eat into that clearance through ground shift, noise or an additional voltage drop.',String.raw`NM_H=V_{OH,\min}-V_{IH,\min},\qquad NM_L=V_{IL,\max}-V_{OL,\max}`),
      t('Check both states, absolute input limits, timing and load. Valid steady levels do little good when data change during the receiving clock’s setup or hold interval. A slow analog threshold crossing may also need hysteresis to prevent repeated transitions.')),
    s('Define a converter by its bins',
      t('An N-bit converter provides 2ᴺ distinct codes. Use an ideal unipolar converter here with equal bins covering [0,Vref). It reports the lower-edge bin index and saturates to either endpoint code outside the range.',String.raw`q=\frac{V_{\rm ref}}{2^N},\qquad k=\min\left(2^N-1,\max\left(0,\left\lfloor\frac{v}{q}\right\rfloor\right)\right)`),
      t('For an in-range voltage, code k identifies an interval from kq inclusive to (k + 1)q exclusive. Reporting its midpoint limits the magnitude of quantization error to q/2. This bound fails when the analog signal clips.'),
      t('Resolution counts bins. Accuracy additionally depends on reference drift, noise, offset, nonlinearity and whether the acquisition circuit settled. Use the actual transition convention when working from a converter data sheet.')),
    s('Ask what can produce the same sequence',
      t('Sampling a cosine at t = n/fs gives the same values when the frequency changes by any integer multiple of fs. A cosine at fs − f also produces the same zero-phase samples as one at f. For a real tone, fold its frequency into the interval from zero to fs/2.',String.raw`f_{\rm alias}=\min_{k\in\mathbb{Z}}|f-k f_s|`),
      t('For a strictly band-limited low-pass waveform choose fs greater than twice the highest retained frequency. For example, a sine at fs/2 sampled from its rising zero crossing gives sin(πn) = 0 at every integer n. Starting a quarter period later would instead produce alternating extreme values. A physical filter needs space to transition from the useful band to the frequencies that must be suppressed.'),
      t('An analog antialias filter acts before sampling. Once interference folds onto a real vibration in the same band, an ordinary digital filter cannot separate the two from those samples alone. Repeat the measurement with a different sampling rate and a controlled analog bandwidth to test an alias hypothesis.')),
    {title:'Do two clocks identify one interference tone?',steps:[
      {text:'A steady single tone lies between 1300 and 2600 Hz. The same source appears at 110 Hz with 800 samples/s and at 390 Hz with 1050 samples/s. Assume exact clocks and frequencies, with the tone present in both records.'},
      {text:'For a reported positive line a, list every candidate kfₛ + a and kfₛ − a in the possible source band. At the first clock both the second and third multiples matter.',
        math:'f=1600\\pm110\\quad\\text{or}\\quad2400\\pm110\\quad(\\mathrm{Hz})'},
      {text:'The first list is 1490, 1710, 2290 and 2510 Hz. The second contains 1440, 1710 and 2490 Hz. Only 1710 Hz appears twice.'},
      {text:'Check by predicting an independent recording at 900 samples/s. The nearest multiple is now the second.',
        math:'|1710-2(900)|=90\\ \\mathrm{Hz}'},
      {text:'A different line would challenge the single stationary tone assumption. Extending the allowed source band could introduce additional solutions.'}
    ]}
  ],
  worked:[
    ex('Test a logic pair','A driver guarantees VOH ≥ 2.9 V and VOL ≤ 0.35 V. A receiver needs 2.3 V for high and accepts 0.8 V or below for low. Find both margins.',[
      t('High margin is 2.9 − 2.3 = 0.60 V. Low margin is 0.80 − 0.35 = 0.45 V.'),
      t('A 0.50 V disturbance of the unfavorable sign can defeat the low guarantee even if the high guarantee survives.')],
      'A lost guarantee means the result is uncertain. A wrong bit is possible.'),
    ex('Report an interval','A 10-bit converter with a 4.096 V reference uses the lower-edge convention. Its input is 1.235 V. Find the code and the midpoint estimate.',[
      t('Bin width is 4.096/1024 = 4 mV. The ratio 1.235/0.004 is 308.75, so the code is 308.'),
      t('The interval runs from 1.232 V inclusive to 1.236 V exclusive. The midpoint for code 308 is 1.234 V. At exactly 1.236 V the converter moves to code 309.')],
      'The actual input differs from the estimate by 1 mV, within half a bin.'),
    ex('Move the sampling clock','A sensor signal contains a 960 Hz sinusoid. Compare sample rates of 1000 and 1200 samples per second without input filtering.',[
      t('With the first clock, 960 Hz lies 40 Hz below 1000 Hz. Its in-band alias is 40 Hz.'),
      t('With the second, the distance to 1200 Hz is 240 Hz. The apparent peak shifts to 240 Hz.')],
      'A genuine 40 Hz component remains at 40 Hz under both clocks. Several original frequencies can explain a shifting peak.')
  ],
  practice:[
    num('A driver guarantees at least 2.7 V in its high state. The receiver recognizes a high from 2.3 V. Find the guaranteed high-state noise margin.','High margin','V',.4,.001,'Subtract the required level from the worst allowed high output.',[
      t('The high output can lose 2.7 − 2.3 = 0.40 V and still meet the input threshold.')],
      'Check the low-state margin separately.'),
    num('A tone at 750 Hz reaches an ideal sampler operating at 400 samples/s. Find the nonnegative alias frequency no higher than half the sample rate.','Alias','Hz',50,.01,'Locate the nearest integer multiple of 400 Hz.',[
      t('The nearest multiple is 800 Hz. The apparent frequency is |750 − 800| = 50 Hz.')],
      'An answer above 200 Hz needs another fold.',[[350,'Subtracting one sample rate still leaves a value above the first Nyquist interval.']]),
    decide('A 920 Hz interference tone and a wanted 80 Hz component reach a 1000 samples/s converter. Which change can attenuate the interference while retaining the wanted band?',[
      ['Use a digital low-pass at 100 Hz after sampling.','The interference has already folded to 80 Hz.'],['Increase converter resolution at 1000 samples/s.','More bins give finer amplitude resolution. The sampled times are unchanged.'],['Use an analog filter to suppress 920 Hz before sampling.','The higher-frequency input can be rejected before it folds onto the wanted tone.']],2,'Determine where each frequency appears in the sampled record.',[
      t('The alias is |920 − 1000| = 80 Hz. At the analog input the two frequencies are still distinct.')],
      'Verify the filter’s gain and phase over the intended mechanical band.'),
    num('An ideal 12-bit converter has 4096 equal bins from 0 to 3.072 V. Find one bin width.','Bin width','mV',.75,.00005,'Divide span by bin count.',[
      t('3072 mV divided by 4096 gives 0.750 mV.')],
      'The highest index is 4095, one less than the bin count.',[[3072/4095,'Using the highest index as the divisor describes a different conversion convention.']])
  ],
  assignment:assignment('Investigate a false shaft order','A stationary test fixture reports a 120 Hz line when sampled at 1000 samples/s and a 320 Hz line at 1200 samples/s. Suspect one unchanged interference tone between 600 and 1000 Hz. The intended vibration band extends to 150 Hz. A proposed first-order analog low-pass filter has a 200 Hz corner. The requirement is amplitude ratio ≥ 0.95 at 150 Hz and ≤ 0.05 at the suspected interference frequency.',
    ['Find a tone consistent with both records and the stated frequency interval.','Evaluate both filter limits with the single-pole magnitude law.','Explain what extra data would support a different filter choice.'],
    [t('In the suspected range the first record gives 1000 − 120 = 880 Hz. The other gives 1200 − 320 = 880 Hz. A real steady 120 Hz input alone cannot account for both peaks.'),
     t('The gain is 1/√(1 + (f/200)²). It is 0.80 at 150 Hz and approximately 0.222 at 880 Hz. Both specifications fail. Even changing the corner cannot repair this one-pole design. The 150 Hz passband needs fc ≥ 150/√(1/0.95² − 1) ≈ 456.4 Hz. Rejection at 880 Hz needs fc ≤ 880/√(1/0.05² − 1) ≈ 44.1 Hz.'),
     t('Specify attenuation across every band that can alias into the measurement, together with phase tolerance, source impedance and signal amplitude. A higher-order filter or a faster acquisition stage with filtered decimation may work. Verify with known tones before interpreting the recorded peaks.')]),
  readings:[reading("MIT 6.002 · The digital abstraction","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/6002_l4/",'Separate the voltages a driver guarantees from those a receiver interprets.'),reading("Analog Devices · Analog-to-digital conversion","https://wiki.analog.com/university/courses/electronics/text/chapter-20",'Identify the transition rule and code range before converting readings.'),reading("Analog Devices · What the Nyquist criterion means","https://www.analog.com/media/en/training-seminars/tutorials/mt-002.pdf",'Compare spectra before and after sampling.'),reading("Analog Devices · Antialiasing filters","https://www.analog.com/en/resources/faqs/FAQ_antialiasing_filter.html",'Place interference rejection upstream of the first sampler.')]
} satisfies Week
