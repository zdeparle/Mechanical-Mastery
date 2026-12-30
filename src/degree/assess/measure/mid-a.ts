import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Measurements and experimentation · Midterm A', minutes:100,
  description:'Define what the instrument should measure. Use signed corrections, covariance, dynamic response and sampling to reconstruct readings and qualify claims.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A specification limits the highest shaft torque sustained over any continuous 0.50 s interval of a 10 s run. The agreed definition of sustained torque is the arithmetic time average over that interval. Which quantity should a high-bandwidth acquisition system report?',
      correct:2,
      options:[
        {text:'The peak of the individual offset-corrected torque samples.',feedback:'An isolated peak can be much shorter than half a second.'},
        {text:'The mean torque over the complete 10 s recording.',feedback:'That includes time outside the most demanding half-second interval.'},
        {text:'The largest mean over the complete sliding 0.50 s windows.',feedback:'Every admissible start time is tested using the specified averaging interval.'},
        {text:'The largest of twenty means over successive fixed 0.50 s blocks.',feedback:'A high-load interval crossing a fixed boundary can be split between adjacent windows.'},
      ],
      hint:'Imagine a half-second plateau beginning 0.25 s after recording starts.',
      solution:[
        {text:'Form one average for a candidate start time a. Use a window entirely inside the record.',math:String.raw`\overline T(a)=\frac1{0.50}\int_a^{a+0.50}T(t)\,dt`},
        {text:'Compare the window means over the full range of admissible starting times.',math:String.raw`T_{\rm report}=\max_{0\le a\le9.50}\overline T(a)`},
      ],
      check:'For sampled data the time grid and treatment of partial endpoint intervals must be fine enough to represent the requested window.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A displacement sensor was calibrated on increasing travel. At known positions 8.0 and 14.0 mm, indications were 2.20 and 3.82 V respectively. During a matching increasing sweep an indication of 3.28 V is recorded. Assume a linear response between these calibration points. Find the position.',
      label:'Position', unit:'mm', value:12, abs:0.002,
      slips:[
        {value:3.28*6/1.62,feedback:'That applies the slope through zero. Use a known point to anchor the offset.'},
        {value:4,feedback:'That is travel beyond the first calibration point. Report position from the original zero.'},
      ],
      hint:'Locate the reading as a fraction of the voltage interval.',
      solution:[
        {text:'The indication rises by 1.08 V within a 1.62 V bracket.',math:String.raw`f=\frac{3.28-2.20}{3.82-2.20}=\frac23`},
        {text:'Apply that fraction to the known travel interval.',math:String.raw`x=8+(14-8)f=12.0\ \mathrm{mm}`},
      ],
      check:'This result is bracketed by both calibration positions and uses their measured sweep direction.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A round pin sits next to a flat stop. The perpendicular distance x from the pin center to the stop and the pin diameter d are measured in the same section. Their standard uncertainties are 4 μm and 3 μm respectively, with correlation +0.50. Use linear uncertainty propagation about a positive clearance. Ignoring form and alignment errors, find the standard uncertainty of the shortest gap between pin and stop.',
      label:'Gap standard uncertainty', unit:'μm', value:Math.sqrt(4**2+(3/2)**2-2*.50*4*3/2), abs:0.004,
      slips:[
        {value:Math.sqrt(13),feedback:'That uncertainty applies to the difference between the full readings. Only one radius separates the center from the nearest surface.'},
        {value:Math.hypot(4,1.5),feedback:'This would apply to uncorrelated errors. A common increase in distance and diameter moves the two gap contributions in opposite directions.'},
      ],
      hint:'Write the signed change in the gap for a small change in each reading. Retain those signed sensitivities in the covariance term.',
      solution:[
        {text:'Only half a diameter lies on the measured side of the pin. Increasing the diameter reduces the gap.',math:String.raw`g=x-\tfrac12d,\qquad (c_x,c_d)=(1,-\tfrac12)`},
        {text:'The positive correlation gives positive covariance, but its contribution to the gap variance is negative.',math:String.raw`\operatorname{cov}(x,d)=0.50(4)(3)=6\ \mu\mathrm{m}^2`},
        {text:'Apply both sensitivities before taking the square root.',math:String.raw`u_g=\sqrt{4^2+(3/2)^2+2(1)(-1/2)(6)}\ \mu\mathrm{m}=3.50\ \mu\mathrm{m}`},
      ],
      check:'With perfect positive correlation the gap uncertainty would be 2.50 μm. With no correlation it would be 4.27 μm. The result falls between them.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'Two unity-static-gain first-order sensors with time constants 20 and 80 ms track a steady sine displacement of positive amplitude and frequency. Only timing is adjusted to align peaks. What follows?',
      correct:1,
      options:[
        {text:'Aligning the peaks restores the input amplitude on both channels.',feedback:'A time shift at a single frequency changes phase only.'},
        {text:'The 80 ms channel retains less amplitude than the 20 ms channel.',feedback:'The larger time constant gives the lower steady harmonic gain.'},
        {text:'The matching static gains give equal measured amplitudes.',feedback:'Static gain is evaluated at zero frequency. The applied signal has nonzero frequency.'},
        {text:'The 20 ms channel retains less amplitude than the 80 ms channel.',feedback:'A faster first-order response has less attenuation at a fixed nonzero frequency.'},
      ],
      hint:'Separate the modulus and argument of the sensor transfer function.',
      solution:[
        {text:'For a first-order instrument the steady harmonic gain decreases with time constant.',math:String.raw`|H(i\omega)|=1/\sqrt{1+(\omega\tau)^2}`},
        {text:'A time shift multiplies the response by a factor of unit magnitude.',math:String.raw`|\exp(i\omega\Delta t)|=1`},
      ],
      check:'At very low frequency both amplitude ratios approach one, consistent with the static calibration.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A sensor with open-circuit output 3.0 V and Thevenin resistance 2.5 kΩ drives a purely resistive voltmeter. Choose the minimum meter input resistance that keeps the DC loading error at or below 0.50% of the open-circuit reading. Ignore meter gain error.',
      label:'Minimum input resistance', unit:'kΩ', value:497.5, abs:0, context:'specified limit',
      limitFeedback:{
        below:"The meter draws enough current to exceed the allowed voltage drop. Express the sensor’s internal drop as a fraction of the open-circuit voltage.",
        above:"The voltage error is smaller than allowed. Reduce the input resistance until the voltage divider uses the full error allowance."
      },
      slips:[
        {value:500,feedback:'That uses the large-resistance approximation. Solve the exact divider at the limiting ratio.'},
        {value:2.5,feedback:'Equal resistances would halve the open-circuit indication.'},
      ],
      hint:'Write the lost fraction as the voltage across the source resistance divided by the open-circuit voltage.',
      solution:[
        {text:'The error fraction equals the fraction of total resistance inside the source.',math:String.raw`\frac{V_0-V}{V_0}=\frac{2.5}{2.5+R_{\rm in}}\le0.005`},
        {text:'At equality the total resistance must be 500 kΩ.',math:String.raw`R_{\rm in,min}=2.5(1/0.005-1)=497.5\ \mathrm{k\Omega}`},
      ],
      check:'The loaded reading at equality is 2.985 V, exactly 15 mV below open circuit.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A vibration channel sampled at 1000 Hz contains one real sinusoid with unknown frequency strictly between 1000 and 2000 Hz. It appears at 180 Hz in the one-sided sampled spectrum. Repeating the same steady experiment at 1600 Hz gives a peak at 220 Hz. Assume exact clocks, no other tones and no rejection by filtering. Find the physical frequency.',
      label:'Original frequency', unit:'Hz', value:1820, abs:0.1,
      slips:[
        {value:1180,feedback:'At the second clock that candidate would appear at 420 Hz.'},
        {value:1380,feedback:'That meets the second sampling observation but would fold to 380 Hz at the first clock.'},
      ],
      hint:'At each sample rate list possible true tones by adding and subtracting the observed frequency from clock multiples.',
      solution:[
        {text:'At each sample the phase repeats after an integer number of extra turns. A real tone also has mirror frequencies of equal magnitude. A one-sided peak therefore tells you the distance to a multiple of the sampling rate.',math:String.raw`f_{\rm alias}=\min_{k\in\mathbb Z}|f-kf_s|`},
        {text:'The first clock allows 1180 or 1820 Hz in the given interval.',math:String.raw`f=1000+180\quad\text{or}\quad 2000-180`},
        {text:'Compare both candidates to the nearest 1600 Hz multiple. Only 1820 Hz matches 220 Hz at the repeat clock.',math:String.raw`|1180-1600|=420,\qquad |1820-1600|=220\ \mathrm{Hz}`},
      ],
      check:'The reconstructed frequency is above both Nyquist frequencies. A single one of these spectra could not resolve the ambiguity.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A record contains two closely spaced steady tones. The analyst appends zeros so the displayed frequency grid is ten times finer, leaving the original data and window unchanged. What does this operation establish?',
      correct:3,
      options:[
        {text:'The effective observation interval grows by a factor of ten.',feedback:'The appended values contain no additional observations of vibration.'},
        {text:'The tones separate when they occupy distinct new grid points.',feedback:'A tone spreads according to the original window response, even on a dense grid.'},
        {text:'The main lobe shrinks to a tenth of its former width in hertz.',feedback:'The duration of nonzero windowed observations still controls main-lobe width.'},
        {text:'The finer grid samples the same main lobe at more frequencies.',feedback:'Padding can aid peak interpolation without changing the data that determine separation.'},
      ],
      hint:'Ask which terms change in the Fourier sum and which values are set to zero.',
      solution:[
        {text:'The zero terms add nothing to the transform as a function of physical frequency.',math:String.raw`X(f)=\sum_{n=0}^{N-1}w_n x_n e^{-i2\pi fn/f_s}`},
        {text:'Only the grid changes when the transform is sampled with length 10N.',math:String.raw`\Delta f_{\rm grid}=f_s/(10N)`},
      ],
      check:'A longer measurement of the actual signal could narrow the lobe if the tones remain steady.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A comparator displays unknown mass minus reference mass plus a stable additive offset. With the pan positions reversed it displays reference minus unknown plus the same offset. The readings in that order are +16 and −8 mg. The reference is 250.003 g. Find the unknown mass.',
      label:'Unknown mass', unit:'g', value:250.015, abs:0.0002,
      slips:[
        {value:250.019,feedback:'The first reading still carries the zero offset. Use the reversed measurement to remove it.'},
        {value:250.007,feedback:'Half the sum isolates the offset. The unknown mass difference reverses sign.'},
      ],
      hint:'Subtract the two equations to eliminate the shared offset.',
      solution:[
        {text:'Reversing the pans reverses the true mass difference and leaves the instrument offset unchanged. Take the difference of the two indications to cancel the offset. Their average instead estimates that offset.',math:String.raw`r_1-r_2=2d,\qquad (r_1+r_2)/2=b`},
        {text:'Let d be the true excess of unknown over reference in milligrams.',math:String.raw`d+b=16,\quad -d+b=-8\quad\Rightarrow\quad d=12\ \mathrm{mg}`},
        {text:'Add the signed excess in grams to the corrected reference value.',math:String.raw`m=250.003+0.012=250.015\ \mathrm g`},
      ],
      check:'An offset of +4 mg reconstructs both indications with the same mass pair.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'At a fixed known force, repeated loading and unloading sweeps give tightly grouped indications but two distinct mean readings. Independent reference checks are stable and each sweep approaches the force monotonically. Which use of these observations is best supported?',
      correct:0,
      options:[
        {text:'Use the matching branch or account for direction in uncertainty.',feedback:'A repeatable separation at identical input is evidence of path dependence under this protocol.'},
        {text:'Pool the branches and divide their separation by the repeat count.',feedback:'More repeats estimate branch means more precisely without removing their separation.'},
        {text:'Assign the separation to the digital readout’s limited resolution.',feedback:'A stable directional separation needs a direction-dependent explanation or investigation.'},
        {text:'Use the separation to diagnose a slope error across the full range.',feedback:'One comparison level cannot identify a span error over the full range.'},
      ],
      hint:'Separate within-sweep scatter from the difference between approach directions.',
      solution:[
        {text:'Compare means at the same input to estimate directional separation.',math:String.raw`h(F)=\bar y_{\uparrow}(F)-\bar y_{\downarrow}(F)`},
        {text:'If the midpoint predicts both branches, the branch offsets are equal and opposite.',math:String.raw`e_{\uparrow,\downarrow}=\pm h/2`},
      ],
      check:'Another full loading cycle at controlled rate can show whether the directional separation persists.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A force result averages 16 independent readings with repeat standard deviation 0.80 N. A shared calibration correction has independent standard uncertainty 0.30 N. A separate additive reference term common to the run is uniformly distributed within ±0.60 N, independent of the other terms. Report expanded uncertainty using k = 2.',
      label:'Expanded uncertainty', unit:'N', value:1, abs:0.002,
      slips:[
        {value:0.5,feedback:'That is the combined standard uncertainty. Apply the specified expansion factor.'},
        {value:2*Math.sqrt(.8**2+.3**2+.6**2/3)/4,feedback:'Only the independent repeat component reduces with this number of readings.'},
      ],
      hint:'Convert each term to a standard uncertainty for the reported mean before combining.',
      solution:[
        {text:'The repeat contribution is 0.80/4 N and the rectangular reference term contributes 0.60/√3 N.',math:String.raw`u_c^2=(0.80/4)^2+0.30^2+0.60^2/3=0.25\ \mathrm{N^2}`},
        {text:'Expand after combining the independent variance components.',math:String.raw`U=2\sqrt{0.25}=1.00\ \mathrm N`},
      ],
      check:'Even infinitely many repeats would leave the common calibration and reference terms.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A first-order pressure channel has unit static gain. In a steady sinusoidal sweep its amplitude ratio is 0.80 at 15 Hz. Ignore all other dynamics. What is the highest positive frequency at which its amplitude ratio is at least 0.95?',
      label:'Upper frequency', unit:'Hz', value:15*Math.sqrt(1/.95**2-1)/.75, abs:0.005,
      slips:[
        {value:20,feedback:'That is the inferred corner frequency, where gain falls to about 0.707.'},
        {value:15*.80/.95,feedback:'The amplitude ratio does not vary inversely with frequency through the passband.'},
      ],
      hint:'Eliminate the time constant by comparing the gain relation at the two frequencies.',
      solution:[
        {text:'The measured gain fixes the ratio of frequency to pole frequency.',math:String.raw`15/f_c=\sqrt{0.80^{-2}-1}=0.75,\qquad f_c=20\ \mathrm{Hz}`},
        {text:'A first-order low-pass response decreases monotonically with frequency.',math:String.raw`f_{\max}=20\sqrt{0.95^{-2}-1}\ \mathrm{Hz}\approx6.57368\ \mathrm{Hz}`},
      ],
      check:'The stricter gain target lowers the upper frequency below 15 Hz. At 6.574 Hz the gain is already below 0.95. In millihertz steps the highest passing frequency is 6.573 Hz.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'An acceleration spectrum is reported as a one-sided power spectral density. Four interior bins in a band have densities 0.20, 0.35, 0.15 and 0.10 in (m/s²)²/Hz. Each bin represents exactly 1.8 Hz of bandwidth. The PSD normalization already includes the window power correction. Find band RMS acceleration.',
      label:'Band RMS', unit:'m/s²', value:1.2, abs:0.002,
      slips:[
        {value:1.44,feedback:'The integral is mean square. Take its square root before reporting RMS.'},
        {value:Math.sqrt(.8),feedback:'The PSD values are per hertz. Include the width represented by each bin.'},
      ],
      hint:'Accumulate power across frequency before converting to amplitude.',
      solution:[
        {text:'The one-sided density includes the mirrored negative-frequency contribution.',math:String.raw`\overline{a^2}=1.8(0.20+0.35+0.15+0.10)=1.44\ \mathrm{(m/s^2)^2}`},
        {text:'Convert the mean square to RMS in physical acceleration units.',math:String.raw`a_{\rm rms}=\sqrt{1.44}=1.20\ \mathrm{m/s^2}`},
      ],
      check:'Changing the grid while preserving integrated power should leave band RMS unchanged.',
    }},
  ],
} satisfies Assessment
