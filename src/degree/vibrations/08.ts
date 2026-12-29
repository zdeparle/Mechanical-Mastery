import figures from '../figures/vibrations/08'
import type {Week} from '../types'

export default {
  figures,
  id:'08', title:'Periodic forcing and measured spectra',
  question:'The largest line in an acceleration spectrum is at three times shaft speed. Is the third harmonic necessarily the largest force?',
  goals:['Represent a periodic load by harmonic coefficients with a stated amplitude convention.','Predict individual displacement and acceleration components through a frequency response.','Recognize aliasing, leakage and limited spectral resolution in a measured record.'],
  needs:['Trigonometric orthogonality and Fourier series','Complex frequency response','Frequency in cycles per second'],
  workshop:'07-01',
  sections:[
    {title:'State the spectrum convention',steps:[
        {text:'Let a load repeat with period T and angular frequency ω₀ = 2π/T. Use a constant mean F̄ and real cosine and sine coefficients for positive integer harmonics. The cosine and sine coefficients are signed components. The peak amplitude of a harmonic combines both.',math:String.raw`F(t)=\bar F+\sum_{n=1}^{\infty}[a_n\cos(n\omega_0t)+b_n\sin(n\omega_0t)]`},
        {text:'Multiply by the basis function of interest and integrate over a full period. Distinct harmonics are orthogonal. For positive n the squared sine and cosine integrate to T/2, which determines the normalization.',math:String.raw`a_n=\frac{2}{T}\int_0^T F(t)\cos(n\omega_0t)\,dt,\qquad b_n=\frac{2}{T}\int_0^T F(t)\sin(n\omega_0t)\,dt`},
        {text:'The corresponding complex peak for a real-part convention is aₙ − ibₙ. Its magnitude is √(aₙ² + bₙ²). For instance, a component 5 cos θ − 12 sin θ has complex peak 5 + 12i and magnitude 13. A time derivative multiplies that peak by i times the angular frequency of this component. The mean is the ordinary time average. A two-sided complex Fourier series assigns half the peak amplitude to each member of a positive and negative frequency pair.'},
      ]},
    {title:'Pass each harmonic through the system',steps:[
        {text:'For a stable linear time-invariant model, each steady response harmonic equals the corresponding complex force coefficient times the frequency response evaluated at that harmonic. The mean force produces a static term where the static compliance exists.',math:String.raw`X_n=H(n\omega_0)(a_n-i b_n),\qquad A_n=-(n\omega_0)^2X_n`},
        {text:'Differentiating twice emphasizes high-frequency components in acceleration even when displacement there is small. A modest excitation near a resonance can dominate the motion. To infer force from a sensor, account for structural gain, location, direction and instrument response.'},
        {text:'Add complex responses at a common frequency before taking magnitudes. At different integer harmonics, mean-square values add over a full common period. Peaks of different harmonics need not occur together.',math:String.raw`x_{\rm rms}^2=\bar x^2+\frac12\sum_{n\ge1}|X_n|^2`},
      ]},
    {title:'Ask what the sampled data can distinguish',steps:[
        {text:'Collect N equally spaced samples at fₛ samples per second. The N-point discrete Fourier transform repeats a record of period N/fₛ and has frequency spacing fₛ/N. The elapsed time between the first and last samples is shorter by one sample interval. An integer number of cycles in the DFT interval aligns a pure sinusoid with a frequency bin. A noninteger count spreads energy into neighboring bins.'},
        {text:'A taper can reduce leakage into distant bins but changes amplitude normalization and broadens the main lobe. Zero padding samples the same finite-record spectrum more densely. Resolving close lines often requires a genuinely longer record.'},
        {text:'Analog content above fₛ/2 can fold into the recorded band. Use an analog low-pass filter before sampling with room for its transition band. A later digital filter cannot separate two components that have already folded onto the same sequence.'},
        {text:'At 100 samples/s, a sine at 85 Hz can cancel a sine at 15 Hz. Suppose both use the same positive peak and zero starting phase. At sample j their phases add to 2πj.',math:String.raw`\sin(2\pi\,85j/100)=-\sin(2\pi\,15j/100)`},
        {text:'The continuous motion between samples can be large even when every recorded value is zero. For cosines with the same initial conditions the samples reinforce instead. Keep track of phase when several components map to a single frequency.'},
        {text:'A shaft-order component follows a multiple of shaft rotation frequency. Varying speed during a single record can smear such a line. A tachometer and angle-based resampling can help distinguish orders from fixed-frequency disturbances.'},
      ]},
  ],
  worked:[
    {title:'Compute a two-level periodic load',prompt:'A force is +8 N over the first half of every period and −8 N over the second half. Find its mean and the first two nonzero harmonic amplitudes under the sine convention.',
      steps:[
        {text:'The equal positive and negative halves cancel in the mean. The periodic extension is odd about the switching point, so cosine terms vanish.'},
        {text:'Integrate each half against sin(nω₀t). The first half gives 8[1 − cos(nπ)]/(nω₀) before normalization. The sign change in the force makes the second half contribute the same amount. Applying 2/T gives 16[1 − (−1)ⁿ]/(nπ) N. Even terms cancel. Odd positive terms give bₙ = 32/(nπ) N.'},
        {text:'The fundamental amplitude is 10.186 N and the third harmonic amplitude is 3.395 N.'},
      ],check:'An individual harmonic can exceed the maximum of the summed waveform. Other components cancel part of it at some phases.'},
    {title:'Find an alias on a short record',prompt:'An instrument samples a 170 Hz cosine at 240 samples/s without an effective analog filter. It records 1200 samples. Find its apparent nonnegative line frequency below Nyquist and the DFT bin spacing.',
      steps:[
        {text:'The Nyquist frequency is 120 Hz. Subtract 170 from the sampling frequency to get 70 Hz.'},
        {text:'A cosine sampled at either 170 or 70 Hz with zero initial phase produces exactly the same sequence. The DFT interval is 1200/240 = 5 s and its spacing 0.20 Hz.'},
        {text:'The apparent peak falls exactly on bin 350. Longer acquisition at this same rate could sharpen the apparent line without resolving its origin.'},
      ],check:'Changing the sampling rate while controlling the analog passband can expose an alias that appears stable in the first record.'},
    {
      title:"Equal spectral magnitudes, different contact risk",
      prompt:"Two candidate probe motions are x = sin θ + 0.5 sin 3θ and x = sin θ − 0.5 sin 3θ, with x in mm and θ advancing uniformly through full cycles. A report retains only harmonic magnitudes and RMS displacement. Can that report distinguish which motion stays within ±1.20 mm? Find both peaks without using a sampled maximum.",
      steps:[
        {text:"The harmonic magnitudes agree. Orthogonality over a whole cycle removes the cross term, so both RMS values are √[(1² + 0.5²)/2] ≈ 0.791 mm."},
        {text:"Use u = sin θ and sin 3θ = 3u − 4u³. For the plus sign, maximize the odd polynomial on −1 ≤ u ≤ 1. Its derivative vanishes at the two interior candidates below.",math:"x_+=2.5u-2u^3,\\qquad u=\\pm\\sqrt{5/12}"},
        {text:"The endpoint magnitude is 0.500 mm. The interior magnitude is larger at about 1.076 mm, still within the travel allowance."},
        {text:"For the minus sign the terms reinforce at θ = π/2, giving 1.50 mm. This attains the sum of their individual peak magnitudes and exceeds the limit."},
      ],
      check:"A direct check at θ = π/2 gives 0.50 mm for the plus sign and 1.50 mm for the minus sign. Time alignment of the harmonics must be preserved to assess contact.",
    },
  ],
  practice:[
    {kind:'number',unitWords:'v1',label:'Third-order frequency',unit:'Hz',value:90,abs:0.01,slips:[
        {value:30,feedback:'This is the once-per-turn component. Three equal events per revolution occur at three times that rate.'},
      ],prompt:'A rotor turns steadily at 1800 rpm. Find the frequency in hertz of a disturbance occurring three times per revolution.',hint:'Convert rpm to revolutions per second before multiplying by the order.',
      solution:[
        {text:'Rotation frequency is 1800/60 = 30 Hz.'},
        {text:'Third order is 3(30) = 90 Hz.'},
      ],check:'A 90 Hz line at this single speed alone cannot prove an order relationship.'},
    {kind:'number',label:'Total RMS displacement',unit:'mm',value:5,abs:0.005,slips:[
        {value:4,feedback:'This is the RMS of the oscillatory components alone. The 3 mm mean also contributes to the requested value.'},
      ],prompt:'Over a full cycle displacement follows x = 3 + 4 cos θ + 4 sin 2θ in millimeters. The phase θ advances uniformly in time. Find the time root-mean-square value including the offset.',hint:'The mean contributes its full square. Each distinct sinusoid contributes half its squared peak.',
      solution:[
        {text:'The mean square is 3² + 4²/2 + 4²/2 = 25 mm².'},
        {text:'Its square root is 5.00 mm.'},
      ],check:'Subtracting the mean before processing would answer a different vibration-only question.'},
    {kind:'choice',correct:2,options:[
        {text:'The two lines are now resolved.',feedback:'The added entries contain no new measured motion. Finite-record broadening remains.'},
        {text:'The analog Nyquist frequency has increased.',feedback:'The physical sampling interval is unchanged.'},
        {text:'The existing spectrum has a finer grid.',feedback:'A denser frequency grid can improve interpolation without adding observation time.'},
      ],prompt:'A 0.50 s sampled record contains two closely spaced speed-related components. Padding it with zeros produces a denser plot of their spectrum. What has changed?',hint:'Consider how many additional independent observations of the actual motion were acquired.',
      solution:[
        {text:'Zero padding changes the length of the transformed array and therefore the displayed frequency grid.'},
        {text:'The measured duration and windowing of the physical motion remain fixed. Acquire a longer suitable record to improve true resolution.'},
      ],check:'Data collected over a longer changing-speed interval may still smear orders. Check repeatability as well as duration.'},
    {kind:'number',label:'Acceleration amplitude',unit:'m/s²',value:0.8,abs:0.002,slips:[
        {value:0.004,feedback:'This is the velocity amplitude in m/s. Differentiate once more for acceleration.'},
      ],prompt:'A displacement component has peak amplitude 20 μm at angular frequency 200 rad/s. Find its peak acceleration magnitude.',hint:'Convert micrometers to meters and multiply by angular frequency squared.',
      solution:[
        {text:'The displacement amplitude is 20 × 10⁻⁶ m.'},
        {text:'Multiplying by 200² gives 0.800 m/s².'},
      ],check:'For a pure sinusoid the acceleration is opposite the displacement at a displacement maximum.'},
  ],
  assignment:{title:'Investigate a third-order vibration complaint',brief:'A zero-mean square force alternates between ±10 N with 20 complete cycles per second, spending half a cycle at each level. For a first prediction retain only its first, third and fifth harmonic components. A direct-force oscillator has m = 2.0 kg, undamped natural frequency 60 Hz and ζ = 0.04. An accelerometer is sampled at 160 samples/s for a 0.50 s DFT interval. No analog filter specification is available.',
    deliverables:['Calculate the three force peaks and corresponding steady displacement and acceleration peaks. Estimate oscillatory displacement RMS for the retained components.','Identify which measured bins can contain folded energy from these three components and explain why a 60 Hz acceleration peak cannot be assigned to a single harmonic.','Propose a second measurement to isolate the three frequencies. Explain why an actual square input requires care above the fifth harmonic.'],
    review:[
        {text:'The three force peaks are 12.732, 4.244 and 2.546 N. With k = 2(2π × 60)² ≈ 284245 N/m, displacement peaks are about 50.37, 186.64 and 5.03 μm. Their combined RMS is 136.74 μm.'},
        {text:'Multiplying by angular frequency squared gives acceleration peaks of about 0.795, 26.526 and 1.984 m/s². The third harmonic dominates the true acceleration in this truncated model even though the force at that harmonic is smaller.'},
        {text:'The DFT spacing is 2 Hz. The 20 Hz line falls at bin 10. The 100 Hz component folds to 60 Hz at bin 30, where the third harmonic already lies. Their sampled combination depends on phase.'},
        {text:'A new record at 500 samples/s with a verified analog passband through 100 Hz and adequate rejection by 250 Hz would separate these three lines. Higher odd components can still excite other modes and must be controlled before sampling. Record a simultaneous force or speed reference to test an order claim.'},
      ]},
  readings:[
    {title:'Duke CEE 541, periodic response and Fourier series',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/Fourier.pdf',lookFor:'Derive a sinusoidal coefficient by integrating against the matching basis function.'},
    {title:'Duke CEE 541, digital signal processing with Fourier transforms',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/ftdsp.pdf',lookFor:'Check the normalization, sample interval and effective duration used to interpret a transformed record.'},
    {title:'Michigan State ME 461, harmonically excited vibration',url:'https://www.egr.msu.edu/classes/me461/feeny/forcedCompWfigs.pdf',lookFor:'Relate force frequency to the response amplitude at each harmonic.'},
  ],
} satisfies Week
