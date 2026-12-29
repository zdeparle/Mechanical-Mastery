import figures from '../figures/controls/13'
import type { Week } from '../types'

export default {
  figures,
  id: '13',
  title: 'Disturbances, sensor noise and robustness',

  question:
    'A tighter position loop rejects a slow load disturbance but makes the actuator chatter. Which transfer paths explain both observations, and how much model error can the design tolerate?',
  goals: [
    'Derive the sensitivity paths from physical disturbances and sensor noise to output and command.',
    'Evaluate complex sensitivity magnitudes and perform a same-frequency amplitude check.',
    'Screen a stable nominal design against multiplicative uncertainty while distinguishing sampled evidence from a frequency-wide guarantee.',
  ],
  needs: [
    'Evaluate complex transfer functions and convert peak sinusoidal amplitudes through a linear system.',
    'Interpret the stability of a negative feedback loop and its internal modes.',
  ],
  onPaper: {
    after: 'Describe the uncertainty before claiming robustness',
    title: 'Two plants inside one uncertainty bound',
    ask: 'Does a failed small-gain test mean every allowed plant is unstable? Use unity negative feedback with a unity controller and nominal plant 1/s in normalized time. Multiply the plant by 1 + 2Δ, where Δ is a real constant with |Δ| ≤ 1. Retain the physical state x with ẋ = (1 + 2Δ)u and y = x even at zero gain.',
    steps: [
      {
        text: 'Nominal feedback puts the pole at −1. The weight is 2, so at zero frequency the sufficient bound is already exceeded.',
        math: 'T_0(s)=\\frac{1}{s+1},\\qquad |2T_0(0)|=2',
      },
      {
        text: 'Recover the perturbed closed-loop pole directly. Both endpoints satisfy the uncertainty bound. At one endpoint the state decays and at the other it grows.',
        math: '\\begin{aligned}s+1+2\\Delta&=0\\\\\\Delta=+1&\\ \\Rightarrow\\ s=-3\\\\\\Delta=-1&\\ \\Rightarrow\\ s=+1\\end{aligned}',
      },
    ],
    verify:
      'At Δ = −1/2, the input gain vanishes. An initial state of the integrator then persists. This is the boundary separating the two regimes. The unstable member defeats a family-wide guarantee, while the stable member rules out a universal failure claim.',
  },
  sections: [
    {
      title: 'Place each disturbance in the equations',
      steps: [
        {
          text: 'Assume a stable, linear, single-input single-output loop with unity negative feedback. The controller receives r − y − n, where n adds to the measurement. Let dᵢ enter the plant input after the controller and dₒ add directly to the physical output before sensing.',
          math: String.raw`u=C(r-y-n),\qquad y=P(u+d_i)+d_o`,
        },
        {
          text: 'Set L = PC. Define sensitivity S and complementary sensitivity T by the expressions below. Both are complex functions of frequency. Their sum is one, while their magnitudes need not add to one.',
          math: String.raw`S=\frac1{1+L},\qquad T=\frac{L}{1+L},\qquad S+T=1`,
        },
        {
          text: 'Collect terms in the output equation. With uppercase symbols for transforms, each disturbance receives a different transfer path. A sensor error enters through the same magnitude as a command but with the opposite sign.',
          math: String.raw`Y=TR+PS D_i+S D_o-TN`,
        },
        {
          text: 'For actuator effort substitute the output back into the controller law. The reference term becomes C(1 − T)R = CSR and the input disturbance term becomes −CPS Dᵢ = −T Dᵢ. A high-frequency sensor perturbation can produce a large actuator command even when the physical output barely moves.',
          math: String.raw`U=CS(R-D_o-N)-T D_i`,
        },
      ],
    },
    {
      title: 'Assess frequency-specific tradeoffs',
      steps: [
        {
          text: 'For |L| much larger than one, |S| is usually small and T approaches one. Slow physical output disturbances are attenuated, while slowly varying sensor error can induce almost equal and opposite true motion. At high frequency, small loop magnitude tends to suppress the output response to sensor noise.',
        },
        {
          text: 'An important vulnerability occurs where L approaches −1. The small distance |1 + L| makes |S| large. For example, a real L = −0.9 gives |S| = 10 while L = +0.9 gives about 0.526. The loop magnitudes are identical. The maximum of |S| over all frequencies is the reciprocal of the minimum distance of the loop trajectory to −1 when this distance is positive.',
        },
        {
          text: 'Predict both magnitudes at the complex loop value below. Include the complex phase before taking an absolute value.',
          program: {
            source: `loop = -.8-.4j
S = 1/(1+loop)
T = loop*S
print(round(abs(S), 4), round(abs(T), 4), round(abs(S+T), 4))`,
            output: '2.2361 2.0 1.0',
            explain:
              'The complex responses sum to one, yet both magnitudes exceed one. Replacing the denominator by 1 + |L| would miss the amplification.',
          },
        },
        {
          text: 'For a sinusoidal disturbance at one frequency multiply its peak amplitude by the appropriate transfer magnitude. Contributions at that same frequency add as phasors. If phases are unknown, adding magnitudes gives a conservative bound. The bound is attainable if the two input phases can be chosen independently to cancel their path phase differences. For one shared source, add its complex paths first. With path gains 1 + i and −1 + i the common-source gain is 2i, whose magnitude is 2. Separately alignable unit inputs can produce 2√2. Broadband random noise requires spectral information and a bandwidth model.',
        },
      ],
    },
    {
      title: 'Describe the uncertainty before claiming robustness',
      steps: [
        {
          text: 'Consider a family of plants P = P₀(1 + WΔ) with known nominal P₀, stable proper weighting W and stable proper uncertainty Δ whose maximum frequency-response magnitude is at most one. This form represents a relative complex uncertainty varying with frequency.',
        },
        {
          text: 'Assume nominal internal stability, well-posed interconnections, and no hidden unstable modes. Factor the perturbed denominator with the nominal loop L₀ and complementary sensitivity T₀. The uncertain feedback path then contains W T₀.',
          math: String.raw`1+L_0(1+W\Delta)=(1+L_0)(1+T_0W\Delta)`,
        },
        {
          text: 'A sufficient small-gain condition for robust stability is that the largest magnitude of W T₀ be strictly below one over the complete frequency range. If this screen fails, it does not identify which physical plant will fail. Investigate the uncertainty description and the actual critical case.',
          math: String.raw`\sup_{\omega\in\mathbb R}|W(i\omega)T_0(i\omega)|<1`,
        },
        {
          text: 'Take T₀ = 2/(s + 2) and W = 3s/(s + 4) in an internally stable nominal loop, with time in seconds. The product tends to zero at both low and high frequency. Compare its squared numerator magnitude with the squared denominator magnitude.',
          math: String.raw`|WT_0|^2=\frac{36\omega^2}{(\omega^2+4)(\omega^2+16)},\qquad (\omega^2+4)(\omega^2+16)-36\omega^2=(\omega^2-8)^2`,
        },
        {
          text: 'The square is nonnegative and vanishes at ω = √8 rad/s. The supremum is exactly one. Every sampled value could lie below one if the grid misses this frequency, but the strict sufficient test still fails. No particular failed machine follows from this calculation.',
        },
        {
          text: 'A sparse frequency table can find a violation but can miss a narrow peak. Use an analytical bound or a justified complete frequency check for a guarantee. Robust stability alone cannot certify tracking, overshoot or actuator limits under uncertainty.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Compare two injection points',
      prompt:
        'At a specified low frequency a stage has P = 0.5 mm/N and C = 18 N/mm, both real and positive. Compare the peak position response to a 2 N plant-input force and a 1 mm direct output disturbance, separately.',
      steps: [
        {
          text: 'The loop gain is 9 and S = 0.1. The input force reaches position through PS = 0.05 mm/N. Its response amplitude is 0.10 mm.',
        },
        {
          text: 'The direct output disturbance reaches position through S = 0.1. Its response amplitude is also 0.10 mm.',
        },
      ],
      check:
        'The amplitudes coincide because the chosen force would produce 1 mm through the plant alone. The two transfer gains have different units.',
    },
    {
      title: 'Check actuator noise separately',
      prompt:
        'At a noise frequency a plant and controller have |T| = 0.04, |S| = 1.02 and |C| = 50 N/mm. A sinusoidal position sensor error has amplitude 0.030 mm. Estimate the output and actuator amplitudes.',
      steps: [
        { text: 'The true position amplitude is |T| times the sensor amplitude, or 0.04·0.030 = 0.0012 mm.' },
        {
          text: 'The actuator command amplitude is |CS| times the sensor amplitude, or 50·1.02·0.030 = 1.53 N.',
        },
      ],
      check:
        'A 0.002 mm position limit would pass, while a 1 N command-ripple limit would fail. Both paths must be checked.',
    },
    {
      title: 'Verify a global bound in a simple model',
      prompt:
        'In a nominally internally stable scaled loop, T₀(s) = 5/(s + 5) and W(s) = 0.6. Use the multiplicative small-gain test for stable uncertainty with magnitude at most one.',
      steps: [
        {
          text: 'The magnitude product is 3/√(ω² + 25). The denominator is smallest at zero and grows with |ω|.',
        },
        {
          text: 'The supremum is 3/5 = 0.6, strictly below one. The stated sufficient stability test passes for the modeled family.',
        },
      ],
      check:
        'The argument covers every real frequency, including the high-frequency limit. It provides no numerical bound on a particular step overshoot.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Sensitivity magnitude',
      unit: '',
      value: 2,
      abs: 0.0005,
      slips: [
        {
          value: 2 / 3,
          feedback:
            'Use the signed complex loop value before taking a magnitude. Here the loop lies on the negative real axis.',
        },
      ],
      prompt: 'At one frequency L = −0.5 with zero imaginary part. Find |S| for unity negative feedback.',
      hint: 'Compute the distance from −1 to the loop value.',
      solution: [{ text: 'The distance is |1 − 0.5| = 0.5, so |S| = 1/0.5 = 2.' }],
      check: 'This frequency amplifies a direct output disturbance despite a loop magnitude below one.',
    },
    {
      kind: 'choice',
      prompt:
        'In a scalar unity feedback loop with plant P and controller C, the controller receives r − y − n. What maps additive sensor noise n to true output y?',
      hint: 'Compare the signs of r and n entering the controller.',
      options: [
        {
          text: 'S, the direct output disturbance path.',
          feedback:
            'The sensor error acts after the physical output and enters the controller with a negative sign.',
        },
        {
          text: '−T, the negative complementary sensitivity.',
          feedback: 'Reference and measurement noise enter the same controller input with opposite signs.',
        },
        {
          text: 'P alone, independent of the controller.',
          feedback: 'The sensor disturbance must first pass through the controller and the closed loop.',
        },
      ],
      correct: 1,
      solution: [{ text: 'Set other inputs to zero. Then y = PC(−y − n), so y/n = −PC/(1 + PC) = −T.' }],
      check: 'If the controller were disconnected, the sensor error alone would not move this plant.',
    },
    {
      kind: 'number',
      label: 'Command ripple amplitude',
      unit: 'N',
      value: 0.48,
      abs: 0.0005,
      slips: [
        {
          value: 0.6,
          feedback:
            'That is the open-controller product. Include the sensitivity magnitude in the closed path.',
        },
      ],
      prompt:
        'The controller magnitude is 30 N/mm and |S| = 0.80 at the frequency of a 0.020 mm peak sinusoidal sensor error. Find the peak actuator command ripple from this error alone.',
      hint: 'Use the sensor-to-command magnitude |CS|.',
      solution: [{ text: 'The command amplitude is 30·0.80·0.020 = 0.48 N.' }],
      check: 'Peak units remain peak units. No RMS conversion is required.',
    },
    {
      kind: 'choice',
      prompt:
        'A stable nominal loop gives |WT| below one at each of ten sampled frequencies. Which conclusion is supported by these values alone?',
      hint: 'Distinguish a finite list from a supremum over a continuum.',
      options: [
        {
          text: 'The robust stability test covers the entire frequency range.',
          feedback: 'An unsampled peak could exceed one.',
        },
        {
          text: 'The whole plant family meets the transient specification.',
          feedback: 'A stability screen alone does not impose a transient bound.',
        },
        {
          text: 'Only the ten tested frequencies have been checked.',
          feedback:
            'Interpolation, analytical structure or further validated checks must address the remainder.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The values support only a pointwise statement. The small-gain criterion requires a frequency-wide bound and the specified stability assumptions.',
        },
      ],
      check: 'A narrow resonance can fit entirely between two adjacent samples.',
    },
    {
      kind: 'number',
      label: 'Worst-case combined amplitude',
      unit: 'mm',
      value: 0.07,
      abs: 0.00005,
      slips: [
        {
          value: 0.05,
          feedback:
            'A root-sum-square combination needs additional assumptions. Two same-frequency sinusoids can align.',
        },
      ],
      prompt:
        'Two independent input channels contribute sinusoidal output amplitudes of 0.03 and 0.04 mm at the same frequency. Their relative phase is unspecified and unrestricted. What is the largest possible combined peak amplitude?',
      hint: 'Allow the two output phasors to point in the same direction.',
      solution: [
        {
          text: 'The triangle inequality gives at most 0.03 + 0.04 = 0.07 mm. Equal phases attain that bound.',
        },
      ],
      check: 'Opposite phases would give only 0.01 mm. The actual phase matters.',
    },
  ],
  assignment: {
    title: 'Screen a noisy loop against uncertain dynamics',
    brief:
      'A nominally internally stable position loop has frequency samples listed as (ω in rad/s, L, |C| in N/mm, |W|). They are (0, 9, 12, 0.1), (5, −0.6 − 0.8i, 8, 0.9) and (20, −0.1 − 0.1i, 5, 2). Assume multiplicative uncertainty as in the lesson. Test a 0.020 mm peak sensor tone at 20 rad/s. Output ripple must not exceed 0.004 mm and command ripple must not exceed 0.10 N.',
    deliverables: [
      'Compute |S|, |T| and |WT| at each sample using complex arithmetic.',
      'Check the noise limits and the multiplicative stability screen separately.',
      'Identify the highest-priority design investigations and state what this sparse record cannot establish.',
    ],
    review: [
      {
        text: 'At zero the three magnitudes are 0.1, 0.9 and 0.09. At 5 rad/s they are about 1.1180, 1.1180 and 1.0062. At 20 rad/s they are about 1.1043, 0.1562 and 0.3123.',
      },
      {
        text: 'The 20 rad/s sensor tone produces about 0.00312 mm output motion and 5·1.1043·0.020 ≈ 0.1104 N command ripple. Only the position limit passes. At 5 rad/s, |1 + L| = √(0.4² + 0.8²) = √0.8 and |L| = 1. Thus |WT| = 0.9/√0.8 > 1 even before rounding. This single violation defeats the sufficient stability condition.',
      },
      {
        text: 'Investigate the near-critical loop behavior around 5 rad/s and the high-frequency command path. Compare any filter or gain change against phase and tracking requirements. The data neither locate the full peak nor demonstrate instability of a particular physical plant.',
      },
    ],
  },
  readings: [
    {
      title: 'Åström and Murray · Robust Performance',
      url: 'https://fbswiki.org/wiki/index.php/Robust_Performance',
      lookFor:
        'Check the model class behind a multiplicative uncertainty bound and distinguish stability from robust performance.',
    },
    {
      title: 'Åström and Murray · Fundamental Limits',
      url: 'https://fbswiki.org/wiki/index.php/Fundamental_Limits',
      lookFor: 'Locate the frequency tradeoffs between disturbance rejection, sensor noise and sensitivity.',
    },
    {
      title: 'Åström and Murray · Feedback Principles',
      url: 'https://fbswiki.org/wiki/index.php/Feedback_Principles',
      lookFor: 'Derive how disturbances enter the plant and what changes when their injection point changes.',
    },
  ],
} satisfies Week
