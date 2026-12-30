import figures from '../figures/controls/11'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '11',
  title: 'Observers and output feedback',

  question:
    'A cart encoder reports position only. Can a controller use estimated velocity, and what happens to the estimate when the motor delivers less force than the controller requests?',
  goals: [
    'Test which state directions can be reconstructed from an output history.',
    'Derive and place the poles of a full-order observer with a stated error convention.',
    'Combine state feedback and estimation while accounting for measurement noise and actuator mismatch.',
  ],
  needs: [
    'Form a state model and identify the roles of A, B and C.',
    'Use matrix rank and match a second-order characteristic polynomial to chosen poles.',
  ],
  sections: [
    {
      title: 'Decide what the sensor can reveal',
      steps: [
        {
          text: 'For a continuous linear model ẋ = Ax + Bu, y = Cx, suppose the applied input history is known. Observability asks whether distinct initial states can give exactly the same output history under that input.',
        },
        {
          text: 'Differences between two candidate states with the same input evolve according to A alone. The output and its successive derivatives contain information along the rows C, CA, CA² and higher products. For n states, full column rank of the matrix below establishes observability.',
          math: String.raw`\mathcal O=\begin{bmatrix}C\\CA\\\vdots\\CA^{n-1}\end{bmatrix}`,
        },
        {
          text: 'These derivative relationships are a structural test. Repeatedly differentiating a noisy encoder signal can magnify noise. A dynamic observer instead predicts motion with the model and corrects the prediction using measured output disagreement.',
        },
        {
          text: 'If an unobservable mode already decays, its initial error can vanish without correction. A system whose unobservable modes all decay is detectable. A growing unobservable error cannot be corrected by an observer using only this output.',
        },
      ],
    },
    {
      title: 'Keep the innovation and error signs consistent',
      steps: [
        {
          text: 'Define the estimation error as x minus x̂. A full-order observer has one estimated state per plant state. Propagate the estimate using the known input, then add an output correction multiplied by the gain column H.',
          math: String.raw`\dot{\hat x}=A\hat x+Bu+H(y_m-C\hat x)`,
        },
        {
          text: 'The quantity yₘ − Cx̂ is the innovation. Subtracting the observer equation from the plant equation with exact measurements and the same applied input gives an autonomous error system. For an observable pair, choose H to place its poles.',
          math: String.raw`\tilde x=x-\hat x,\qquad \dot{\tilde x}=(A-HC)\tilde x`,
        },
        {
          text: 'For a scaled spring stage let ẋ₁ = x₂, ẋ₂ = −x₁ − 4x₂ + u and y = 2x₁. Multiplying the observer column by C = [2, 0] changes the first column of the error matrix. The determinant gives',
          math: String.raw`A-HC=\begin{bmatrix}-2h_1&1\\-1-2h_2&-4\end{bmatrix},\quad p(s)=s^2+(4+2h_1)s+8h_1+1+2h_2.`,
        },
        {
          text: 'Placing poles at −6 and −10 requires 4 + 2h₁ = 16 and 8h₁ + 1 + 2h₂ = 60. This yields h₁ = 6 and h₂ = 5.5. Even the gain on the position-rate correction contributes to the constant term because the velocity equation contains damping.',
        },
        {
          text: 'A position innovation in meters contributes to both estimated position rate and estimated acceleration. The two entries of H then have units s⁻¹ and s⁻². Faster observer poles can increase noise transmission and produce large short transients in the estimates.',
        },
        {
          text: 'Predict the position and velocity estimates after one simultaneous Euler update of a double integrator. Position is measured in meters and the known acceleration is zero.',
          program: {
            source: `p, v, h = 0.0, 0.0, .01
innovation = .2-p
dp = v + 10*innovation
dv = 24*innovation
p, v = p+h*dp, v+h*dv
print(round(p, 3), round(v, 3))`,
            output: '0.02 0.048',
            explain:
              'One position discrepancy drives both corrections. The estimated velocity changes even though no velocity measurement or known acceleration was applied.',
          },
        },
      ],
    },
    {
      title: 'Combine estimation and control',
      steps: [
        {
          text: 'With u = −Kx̂ + Nr, write the estimate as the true state minus its error. In coordinates (x, x̃), the nominal dynamics of the combined loop are block triangular.',
          math: String.raw`\begin{bmatrix}\dot x\\\dot{\tilde x}\end{bmatrix}=\begin{bmatrix}A-BK&BK\\0&A-HC\end{bmatrix}\begin{bmatrix}x\\\tilde x\end{bmatrix}+\begin{bmatrix}BN\\0\end{bmatrix}r`,
        },
        {
          text: 'Because the lower-left block is zero, the characteristic determinant factors into the determinants for A − BK and A − HC. The nominal poles are therefore the state-feedback and observer error poles together, including repeated roots. This separation principle permits separate designs under the assumed linear model. It does not say estimation errors are absent from the physical transient.',
        },
        {
          text: 'Suppose the observer receives an input uₘ while the plant receives u, and the sensor contains additive error n. Repeating the subtraction exposes both error paths.',
          math: String.raw`\dot{\tilde x}=(A-HC)\tilde x+B(u-u_m)-Hn`,
        },
        {
          text: 'Feed the observer the delivered actuator effort when available or include an appropriate actuator model. For a constant input mismatch and constant sensor offset, set the error derivative to zero. The equilibrium error then solves (A − HC)x̃ = Hn − B(u − uₘ). Stable error poles remove a transient, while these persistent inputs can leave a nonzero bias. Check residuals during saturation, startup and changes in load. Two input histories can have the same initial mismatch and different long-time effects. A mismatch confined to one interval launches an error that subsequently decays under stable error dynamics. A persistent mismatch acts as a continuous forcing term.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Compare position and velocity sensing',
      prompt:
        'A free translating mass has state [x,v]ᵀ, with ẋ = v and v̇ = u/m. Compare observability from position alone and from velocity alone under known force.',
      steps: [
        {
          text: 'With position sensing, C = [1,0] and CA = [0,1]. The observability matrix is the identity and both states are observable.',
        },
        {
          text: 'With velocity sensing, C = [0,1] and CA = [0,0]. The rank is one. Two initial positions separated by a constant give identical measured velocities.',
        },
      ],
      check:
        'The missing position offset persists forever for a free mass. The unobservable mode is at zero, so it does not decay.',
    },
    {
      title: 'Place an observer for a double integrator',
      prompt:
        'For ẋ = v, v̇ = u and position measurement, design an observer with poles −4 and −7 s⁻¹. Use the innovation measured minus estimated position.',
      steps: [
        {
          text: 'With H = [h₁,h₂]ᵀ the error matrix has rows (−h₁,1) and (−h₂,0). Its polynomial is s² + h₁s + h₂.',
        },
        { text: 'The target is (s + 4)(s + 7) = s² + 11s + 28. Choose h₁ = 11 s⁻¹ and h₂ = 28 s⁻².' },
      ],
      check:
        'The trace is −11 s⁻¹ and determinant is 28 s⁻², matching the sum and product of the two target poles.',
    },
    {
      title: 'Calculate the effect of an unreported force limit',
      prompt:
        'A 2 kg cart receives 3 N while its observer uses an unclipped 7 N request. True and estimated states currently agree and there is no sensor noise. Find the initial rate of true-minus-estimated velocity error.',
      steps: [
        {
          text: 'At this instant the innovation and existing state error are zero. The mismatch term in the acceleration equation is (3 − 7)/2.',
        },
        {
          text: 'The velocity error initially changes at −2 m/s². The model predicts more acceleration than the cart receives.',
        },
      ],
      check:
        'Giving the observer the actual 3 N removes this mismatch term even though the actuator is still saturated.',
    },
  ],
  practice: [
    discrete({
      kind: 'number',
      label: 'Observability rank',
      unit: '',
      value: 2,
      abs: 0.01,
      slips: [
        {
          value: 1,
          feedback: 'One sensor can reveal more than one state through its time history. Include the CA row.',
        },
      ],
      prompt:
        'For a two-state model A has rows (0,1) and (−5,−2). The measured output has C = [1,0]. Find the rank of the observability matrix.',
      hint: 'Multiply the row C by A before stacking it beneath C.',
      solution: [
        {
          text: 'Stack C = [1,0] over CA = [0,1]. This gives the two-by-two identity matrix, so the observability rank is 2.',
        },
      ],
      check:
        'The first state directly measures position in a mechanical realization and its derivative reveals velocity.',
    },{count:['rank']}),
    {
      kind: 'choice',
      prompt:
        'A sensor adds noise n to the measurement. The observer adds H(yₘ − Cx̂) to the estimate rate. Which term from n enters the rate of true-minus-estimated state error?',
      hint: 'Subtract the observer equation from the plant equation.',
      options: [
        {
          text: '−Hn.',
          feedback:
            'The positive correction appears in the estimate and is subtracted when forming the error.',
        },
        { text: '+Hn.', feedback: 'That sign would apply to the opposite error convention.' },
        {
          text: '0.',
          feedback: 'Stability of the free error does not remove sensor forcing.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The observer receives the term +Hn through the measured innovation. Thus ẋ − x̂̇ includes −Hn.',
        },
      ],
      check: 'The noise injection grows with the gain matrix even if nominal error decay is faster.',
    },
    {
      kind: 'number',
      label: 'Acceleration correction gain',
      unit: 's⁻²',
      value: 30,
      abs: 0.005,
      slips: [
        {
          value: 11,
          feedback:
            'The sum of the positive decay rates sets the coefficient of s. The requested gain is the constant coefficient.',
        },
      ],
      prompt:
        'A double integrator with position output has observer error polynomial s² + h₁s + h₂. Place the poles at −5 and −6 s⁻¹. Find h₂ in s⁻².',
      hint: 'Expand the product of the two desired linear factors.',
      solution: [{ text: 'The product (s + 5)(s + 6) is s² + 11s + 30, giving h₂ = 30 s⁻².' }],
      check: 'The determinant of the target error matrix is the product of the poles.',
    },
    {
      kind: 'choice',
      prompt:
        'The actuator clips the controller’s force request, but the observer still receives the original request. What is the most direct correction for the resulting known-input mismatch?',
      hint: 'Compare the B times input term in the true and estimated dynamics.',
      options: [
        {
          text: 'Increase the observer gains without changing the input signal.',
          feedback: 'That may change correction speed but leaves an avoidable forcing term.',
        },
        {
          text: 'Use the actual force applied to the plant.',
          feedback: 'Matching the applied-input channel removes the known discrepancy at its origin.',
        },
        {
          text: 'Set all observer states to zero whenever clipping begins.',
          feedback: 'A change in actuator limit does not imply that physical position and velocity vanish.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Use a consistent input for model propagation and track discrepancies due to actuator dynamics. Disturbance and sensor uncertainty remain separate issues.',
        },
      ],
      check:
        'With identical inputs and perfect measurements, the nominal error dynamics regain their homogeneous form.',
    },
    {
      kind: 'number',
      label: 'Estimated velocity change',
      unit: 'm/s',
      value: 0.004,
      abs: 0.000005,
      slips: [
        {
          value: 0.2,
          feedback:
            'That is the instantaneous acceleration correction in m/s². Multiply by the sample duration.',
        },
      ],
      prompt:
        'An observer receives a +0.010 m position innovation with acceleration gain 20 s⁻². Assume no other acceleration terms. Find the explicit Euler increment of estimated velocity over 0.020 s.',
      hint: 'Compute the correction acceleration and multiply by the step.',
      solution: [
        {
          text: 'The correction is 20·0.010 = 0.20 m/s². Over 0.020 s the estimated velocity gains 0.004 m/s.',
        },
      ],
      check: 'A positive innovation with positive gain increases the estimated velocity in this convention.',
    },
  ],
  assignment: {
    title: 'Combine an encoder observer with a cart controller',
    brief:
      'In SI coordinates the cart state is position followed by velocity. A has rows (0,1) and (−2,−3), B = [0,0.5]ᵀ and C = [1,0]. Use u = −[20,8]x̂ + 24r. Choose observer poles −6 and −8 s⁻¹ with innovation measured minus predicted. Assume a linear plant except when testing a specified saturation event.',
    deliverables: [
      'Verify observability and derive the observer gains by matching the characteristic polynomial.',
      'Find the four nominal combined poles. Calculate the initial error-rate contribution of a +1 mm sensor offset with identical initial states and matched force.',
      'For a separate event the controller requests 4 N and the actuator delivers 1 N. Quantify the new error-rate contribution if the observer uses the request. Recommend which signals to retain in a model test.',
    ],
    review: [
      {
        text: 'The rows C and CA form the identity. The rows of A − HC are (−h₁, 1) and (−2 − h₂, −3). Its characteristic determinant is (s + h₁)(s + 3) + 2 + h₂, giving s² + (3 + h₁)s + 3h₁ + 2 + h₂. Match s² + 14s + 48 to obtain h₁ = 11 s⁻¹ and h₂ = 13 s⁻².',
      },
      {
        text: 'The state-feedback matrix has lower row (−12,−7), giving −3 and −4. The observer adds −6 and −8. Sensor offset contributes −H·0.001 to the error rate, or −0.011 m/s in the position-error derivative and −0.013 m/s² in the velocity-error derivative.',
      },
      {
        text: 'Using the unclipped request contributes 0.5(1 − 4) = −1.5 m/s² to the velocity-error derivative. Retain requested and delivered effort, measured and estimated position, estimated velocity and an independent reference state for checking observer recovery.',
      },
    ],
  },
  readings: [
    {
      title: 'Åström and Murray · Output Feedback',
      url: 'https://fbswiki.org/wiki/index.php/Output_Feedback',
      lookFor:
        'Trace the observer error equation, observability criterion and separation principle in a linear realization.',
    },
    {
      title: 'Iqbal · Controllers for State Variable Models',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/09%3A_Controller_Design_for_State_Variable_Models',
      lookFor: 'Compare desired controller and observer poles with the gains in the chosen coordinates.',
    },
    {
      title: 'Åström and Murray · Robust Performance',
      url: 'https://fbswiki.org/wiki/index.php/Robust_Performance',
      lookFor: 'Check where measurement errors and model uncertainty enter a combined loop.',
    },
  ],
} satisfies Week
