import figures from '../figures/mechatronics/07'
import type {Week} from '../types'

export default {
  figures,
  id:'07', title:'PWM drives, current ripple and braking',
  question:'Two drives report fifty percent duty. Why does one motor turn while the other holds nearly zero average voltage?',
  goals:['Distinguish two switched terminal-voltage conventions at equal duty.','Predict mean current and peak ripple from a periodic electrical model.','Track braking energy to the DC link and identify missing sink information.'],
  needs:['First-order electrical dynamics','Cycle averages','Energy stored in a capacitor'],
  workshop:'03-04',
  sections:[
    {title:'Specify both bridge states',steps:[
        {text:'A pulse-width modulated drive alternates electrical states. In an ideal unipolar example the motor sees positive bus voltage V for a fraction D of each period and zero terminal voltage for the rest. Zero voltage here means an established recirculating path for current.'},
        {text:'In an ideal bipolar example the second state instead applies negative bus voltage. Averaging both intervals produces different duty maps. At half duty, one gives half the bus voltage while the other gives zero mean.',math:String.raw`\bar v_{\rm uni}=DV,\qquad \bar v_{\rm bi}=(2D-1)V`},
        {text:'A real bridge has switching delays, device drops, selectable decay paths and current limits. The disabled or coasting state can differ from a commanded zero-voltage state. Consult the actual state table before interpreting a logged duty value.'},
      ]},
    {title:'Recover the peak from the period',steps:[
        {text:'At periodic steady operation, a winding returns to the same current each period. Its mean inductive voltage is zero. With constant speed-induced voltage E, constant R and an imposed switching waveform, the average current follows directly.',math:String.raw`\bar i=(\bar v-E)/R`},
        {text:'For a unipolar cycle with nearly constant current, estimate each segment’s slope using the mean current in the resistive drop. Multiply the positive slope by on-time to get approximate peak-to-peak ripple.',math:String.raw`\Delta i_{\rm pp}\approx \frac{(V-E-R\bar i)D}{fL}=\frac{VD(1-D)}{fL}`},
        {text:'When ripple is large, propagate each constant-voltage interval exactly. Its equilibrium is the current approached if that state persisted. Let a and b be the decay factors during the on and off intervals. With constant-state equilibrium currents A and B, a cycle starting at i₀ reaches i₁ = ai₀ + (1 − a)A and then i₂ = bi₁ + (1 − b)B. Requiring i₂ = i₀ gives i₀ = [b(1 − a)A + (1 − b)B]/(1 − ab).',math:String.raw`i_{\rm end}=i_\infty+(i_{\rm start}-i_\infty)e^{-R\Delta t/L},\qquad i_\infty=(v-E)/R`},
      ]},
    {title:'What happens if the return path blocks reverse current?',steps:[
      {text:'A drive simulation alternates +12 V and zero for equal intervals of (ln 2) ms. Back EMF is +5 V, winding resistance 2 Ω and inductance 2 mH. Each interval halves the distance to its equilibrium current. Compare reversible current with a return path that opens at the first zero during the off interval.'},
      {text:'With both signs allowed, the equilibria are +3.5 and −2.5 A. The periodic endpoint equations give a negative starting current.',
        math:'i_1=0.5i_0+1.75,\\quad i_0=0.5i_1-1.25\\ \\Rightarrow\\ (i_0,i_1)=(-0.50,1.50)\\ \\mathrm A'},
      {text:'With reverse current blocked, try starting from zero. The positive interval now ends at 1.75 A. During recirculation find when current first vanishes.',
        math:'0=-2.5+4.25e^{-t/(1\\ \\mathrm{ms})}\\ \\Rightarrow\\ t\\approx0.531\\ \\mathrm{ms}'},
      {text:'The remaining 0.163 ms has zero current, confirming the assumed start. With the path open the motor terminals see the back EMF. Treating the entire off interval as zero voltage would mispredict the peak.'}
    ]},
    {title:'Ask where braking energy goes',steps:[
        {text:'When motor terminal power is negative, the drive can absorb energy, return it to a source or charge a DC-link capacitor. A source that supplies current need not accept reverse power. An assumed negative motor power alone cannot establish a safe bus voltage.'},
        {text:'As an idealized test, suppose a known returned energy W reaches only a capacitor C initially at V₀. The energy increase predicts its final voltage. Compare this with a stated exercise limit and identify the unmodeled destinations of energy.',math:String.raw`V_f=\sqrt{V_0^2+2W/C}`},
        {text:'During local recirculation the motor terminals can carry substantial current at nearly zero voltage. Current decay, bus charging and shaft braking are related through the switching path. The instantaneous bus current need not equal the winding current.'},
      ]},
  ],
  worked:[
    {title:'One duty command, two average currents',prompt:'A 24 V ideal bridge has duty 0.60. The motor has induced voltage 8 V and R of 2 Ω. Assume periodic current of either sign is permitted and ignore current limiting. Compare the two voltage conventions.',
      steps:[
        {text:'The unipolar average is 14.4 V, giving 3.2 A. The bipolar average is only 4.8 V, giving negative 1.6 A.'},
        {text:'For positive speed the two mean electromagnetic torques point in opposite directions. A controller built for the wrong duty map can issue a braking command when it intends to accelerate.'},
        {text:'The bipolar duty for zero average current is about 0.667 because the average voltage must balance 8 V.'},
      ],check:'For the same induced voltage a unipolar duty of one third would give zero average current. Zero mean current and zero mean voltage are different conditions at this nonzero speed. Even zero mean current can leave ripple and copper loss.'},
    {title:'Check a ripple estimate against the exact cycle',prompt:'A unipolar bridge uses 24 V at 20 kHz with half duty. The winding has 1 mH and 2 Ω. Induced voltage is 8 V. Find the periodic current extrema under the ideal switched model.',
      steps:[
        {text:'Average current is 2 A. The small-ripple expression predicts 0.30 A peak to peak, giving endpoints near 1.85 and 2.15 A.'},
        {text:'The on and off equilibrium currents are 8 A and negative 4 A. Each interval lasts 25 μs. Predict the limiting endpoints from repeated exact interval updates.',program:{source:String.raw`from math import exp
a = exp(-2*25e-6/0.001)
low = 0
for _ in range(300):
    high = 8 + (low-8)*a
    low = -4 + (high+4)*a
print(round(low,4), round(high,4))`,output:'1.85 2.15',explain:'Each half-cycle shrinks the distance to its own equilibrium by the same factor. Initial current differences decay over repeated cycles.'}},
        {text:'The cycle converges to about 1.850 and 2.150 A. The approximation is close because each interval is short compared with the 500 μs electrical time constant.'},
      ],check:'The peak exceeds the average by about 0.15 A. A ceiling expressed as peak current must be checked against that upper endpoint.'},
    {
      title:"A stationary winding that heats at zero mean current",
      prompt:"A locked motor has zero induced voltage, 2.00 Ω winding resistance and 2.00 mH inductance. An ideal bridge alternates +10.0 and −10.0 V for equal intervals, each lasting τ ln 2 with τ = L/R. Current can flow in either direction. In the periodic state, find the peak current and mean copper loss. Would the mean current reveal the heating?",
      steps:[
        {text:"Half a cycle later both voltage and current reverse sign by symmetry. During the positive interval current starts at −A and moves halfway to the 5 A equilibrium.",math:"A=5+\\tfrac12(-A-5)\\quad\\Rightarrow\\quad A=5/3\\ \\mathrm A"},
        {text:"The signed average over a full period is zero. For power, voltage and current change sign together, so the two half cycles contribute equally. Integrate current over the positive-voltage interval.",math:"\\bar i_+=\\frac{\\int_0^{\\tau\\ln 2}(5-\\tfrac{20}{3}e^{-t/\\tau})\\,dt}{\\tau\\ln 2}=5-\\frac{10}{3\\ln 2}\\approx0.1910\\ \\mathrm A"},
        {text:"Mean input power is 10 V times this half-cycle average. Stored magnetic energy repeats and the shaft is stationary, so all 1.910 W becomes copper loss."},
      ],
      check:"The implied RMS current is √(1.910/2) ≈ 0.977 A, between zero and the 1.667 A peak. Squaring the signed mean would miss the loss entirely.",
    },
  ],
  practice:[
    {kind:'number',label:'Average terminal voltage',unit:'V',value:-4.8,abs:0.01,slips:[
        {value:9.6,feedback:'This assumes zero volts during the second interval.'},
      ],prompt:'An ideal bipolar bridge applies positive 24 V for 40 percent of each period and negative 24 V for the remainder. What is its mean voltage?',hint:'The second interval has opposite polarity.',
      solution:[
        {text:'The positive interval contributes 9.6 V to the mean and the negative interval contributes negative 14.4 V.'},
        {text:'The two signed contributions add to 9.6 − 14.4 = −4.8 V.'},
      ],check:'Duty below one half gives a negative mean for this bipolar waveform.'},
    {kind:'number',label:'Peak-to-peak ripple',unit:'A',value:0.3,abs:0.002,slips:[
        {value:0.15,feedback:'This is half the peak-to-peak excursion, an estimate of the change from mean to peak.'},
      ],prompt:'An ideal unipolar drive uses a 16 V bus, 0.25 duty, 10 kHz switching and 1 mH winding inductance. Under the small-ripple periodic approximation, estimate peak-to-peak current change.',hint:'Use the product of duty and its complement in the unipolar ripple relation.',
      solution:[
        {text:'The product 16 times 0.25 times 0.75 is 3 V.'},
        {text:'The product of 10,000 per second and 0.001 H is 10 Ω. The estimated ripple is 0.30 A.'},
      ],check:'A duty of 0.75 gives the same ripple magnitude in this model while changing mean voltage.'},
    {kind:'choice',correct:1,options:[
        {text:'Forward motoring power and peak speed.',feedback:'A forward power rating cannot quantify how much reverse power the source accepts.'},
        {text:'Reverse power limits and storage on the bus.',feedback:'These determine how much of the returned energy can accumulate on the bus.'},
        {text:'The motor speed without mechanical load.',feedback:'The motor speed alone cannot describe the electrical destination of the returned energy.'},
      ],prompt:'A motor brakes and returns a measured amount of electrical energy to its drive. The DC supply specifies only how much power it can deliver. What is still missing for a bus-voltage check?',hint:'Follow the power in the actual direction during braking.',
      solution:[
        {text:'An energy balance must separate losses, energy taken by another load and energy retained in storage.'},
        {text:'Determine whether the source can absorb reverse energy and how much capacitance actually participates. Include the event duration for any power-limited sink.'},
      ],check:'If all returned energy stays in a capacitor, its squared voltage must increase.'},
    {kind:'number',label:'Final capacitor voltage',unit:'V',value:28,abs:0.005,slips:[
        {value:19.596,feedback:'This assigns the returned energy to an initially empty capacitor.'},
      ],prompt:'A simulated DC link has 5 mF initially at 20 V. During a braking event it alone absorbs 0.96 J. Neglect losses and other loads. Find final voltage.',hint:'Add energy to the initial capacitor storage before taking a square root.',
      solution:[
        {text:'Initial storage is half of 0.005 times 20 squared, or 1.00 J.'},
        {text:'Final storage is 1.96 J. The positive square root of twice that energy divided by 0.005 F gives 28 V.'},
      ],check:'The squared-voltage ratio is 1.96, equal to the energy ratio.'},
  ],
  assignment:{title:'Compare two current-ripple budgets',brief:'Use a unipolar 20 V model with duty 0.40, R of 1 Ω, L of 0.50 mH and induced voltage of 6 V. Compare switching rates of 10 and 20 kHz under periodic steady conditions. The specified peak-current screen is 2.35 A. Model both voltage states as exact and permit recirculation. A separate recorded brake event deposits 0.80 J in a 4 mF bus initially at 24 V with no sink. Its exercise ceiling is 30 V.',
    deliverables:['Calculate mean and approximate ripple at both rates.','Propagate the two exact states until the endpoints repeat and compare the peaks with the screen.','Check the bus energy balance independently and list at least two missing real-drive effects.'],
    review:[
        {text:'Both mean voltages are 8 V and both average currents are 2 A. The approximate peak-to-peak changes are 0.96 and 0.48 A.'},
        {text:'Use state equilibria of 14 and negative 6 A. With on and off intervals of 40 and 60 μs at 10 kHz, steady endpoints are about 1.524 and 2.483 A. Halving both intervals gives about 1.761 and 2.241 A.'},
        {text:'Only the higher rate passes the ideal peak screen. Its switching losses and dead-time effects need a separate check. The brake event is a separate energy record. The specified 0.80 J still reaches the capacitor even at the higher switching rate in this exercise.'},
        {text:'The returned energy raises the modeled bus to about 31.24 V. The ceiling permits only 0.648 J of additional capacitor storage. The model would need at least 0.80 − 0.648 = 0.152 J to go elsewhere during this event to hold the stated ceiling. The energy total alone gives no peak power requirement for another path.'},
      ]},
  readings:[
    {title:'Texas Instruments, DRV8840 current paths and decay modes',url:'https://www.ti.com/lit/ds/symlink/drv8840.pdf',lookFor:'Compare explicit drive states and the current paths used during decay.'},
    {title:'Northwestern ME 333, motor control lab',url:'https://hades.mech.northwestern.edu/index.php/ME_333_Lab_4',lookFor:'Trace how a motor control command becomes an electrical PWM signal.'},
    {title:'Northwestern, brushed DC motor theory',url:'https://hades.mech.northwestern.edu/index.php/Brushed_DC_Motor_Theory',lookFor:'Locate the winding resistance, inductance and induced voltage in each switching interval.'},
  ],
} satisfies Week
