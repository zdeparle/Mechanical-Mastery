import figures from '../figures/mechatronics/08'
import type {Week} from '../types'

export default {
  figures,
  id:'08', title:'Transmission choice and thermal duty',
  question:'A deeper reduction brings current below the drive limit. What happens to voltage, rotor acceleration and temperature?',
  goals:['Map rotary speed and torque to translation through a reduction.','Reflect a moving mass to the motor without counting its acceleration twice.','Use a complete current cycle to distinguish mean heating and peak temperature.'],
  needs:['Ideal power balance','Kinetic energy of a translating mass','First-order thermal response'],
  workshop:'07-02',
  sections:[
    {title:'Use travel per motor radian',steps:[
        {text:'Define an effective travel radius r as carriage travel in meters divided by motor rotation in radians. A belt pulley of radius R behind a motor-to-pulley reduction G gives R divided by G. A screw of lead p behind the same reduction gives p divided by 2πG.'},
        {text:'At constant transmission ratio, translation and shaft speed satisfy v equal to rω. In positive power delivery, model the output power as fraction η of transmission input. A resisting axial force F then requires a motor-side torque of Fr divided by η.',math:String.raw`r=\frac{p}{2\pi G}\ \text{for a screw},\qquad \omega=\frac{v}{r},\qquad \tau_{\rm in}=\frac{Fr}{\eta}`},
        {text:'Use the actual direction of power flow. When a moving carriage drives the rotary input, the power reaching the shaft is the reverse efficiency times the mechanical power supplied by the carriage. The returned torque magnitude is then ηᵣₑᵥ|F|r. Measure or specify that efficiency separately. Some mechanisms may not backdrive under the proposed load at all. Near rest, separate friction and breakaway data are important.'},
      ]},
    {title:'Choose one acceleration accounting method',steps:[
        {text:'For an ideal transmission the kinetic energy of a translating mass m can be expressed using motor speed. Matching coefficients gives an equivalent motor-side inertia. Deeper reduction decreases the reflected load inertia quadratically.',math:String.raw`\tfrac12 mv^2=\tfrac12(mr^2)\omega^2,\qquad J_{\rm load}=mr^2`},
        {text:'For a positive accelerating move with a resisting force F, another method is to charge both load force and translational acceleration through the transmission. Add rotor inertia Jₘ separately because its acceleration occurs upstream of the transmission.',math:String.raw`\tau_m=\frac{(F+ma)r}{\eta}+J_m\frac{a}{r}`},
        {text:'This second method already includes the moving mass. Do not add reflected mass inertia again. Decreasing r reduces the torque associated with load force but raises shaft speed and the rotor acceleration torque for a fixed trajectory.'},
      ]},
    {title:'Where is the best ratio when shaft speed is limited?',steps:[
      {text:'At 0.60 m/s and +2.0 m/s² a simulated stage needs 30 N total transmitted thrust including acceleration. Positive efficiency is 0.90, rotor inertia is 0.00015 kg·m² and motor speed must stay at or below 150 rad/s. Which positive travel radius minimizes motor torque under just these constraints?'},
      {text:'With travel radius r in meters per motor radian, increasing r raises the thrust term but cuts the rotor term. Set the derivative to zero.',
        math:'\\tau(r)=\\frac{30r}{0.90}+\\frac{0.00030}{r},\\qquad \\tau\'(r)=\\frac{30}{0.90}-\\frac{0.00030}{r^2}'},
      {text:'At the minimum, r = 0.003 m per radian. That requests 200 rad/s. The speed limit rules it out.',
        math:'r\\ge0.60/150=0.004\\ \\mathrm{m/rad}'},
      {text:'Torque increases above 0.003 m per radian. The constrained choice is therefore 0.004 m per radian, requiring about 0.2083 N·m. Check available ratios and voltage at that speed before treating the estimate as feasible.'}
    ]},
    {title:'Average losses before predicting temperature',steps:[
        {text:'With fixed winding resistance, heating depends on mean squared current. Use magnitudes squared across all intervals, including braking, holding and any idle period. At positive speed a negative current can remove kinetic energy from the load while heating the winding.',math:String.raw`I_{\rm rms}=\sqrt{\frac{\sum i_j^2 t_j}{\sum t_j}},\qquad \bar P_{\rm Cu}=R I_{\rm rms}^2`},
        {text:'For a single thermal node define temperature rise θ above ambient. During constant heat input P, its equilibrium rise is P times thermal resistance Rₜ and the time constant is thermal resistance times capacity. Propagate the end of each interval into the next.',math:String.raw`\theta_{\rm out}=P R_t+(\theta_{\rm in}-P R_t)e^{-\Delta t/\tau}`},
        {text:'Over a complete periodic cycle the net change in stored heat is zero. Mean loss θ̄/Rₜ must therefore equal mean input power. Hence θ̄ = P̄Rₜ, even when the instantaneous temperature varies considerably. Long heating intervals can take the peak well above that mean. A short cold-start record rarely reveals the repeated-duty maximum.'},
      ]},
  ],
  worked:[
    {title:'Two ways to count the same moving mass',prompt:'An ideal belt drive has r of 0.010 m per radian. A 4 kg carriage accelerates at 3 m/s² without drag. Motor inertia is 0.0002 kg·m². What torque is needed?',
      steps:[
        {text:'The reflected load inertia is 4 times 0.010 squared, or 0.0004 kg·m². Add rotor inertia for a total of 0.0006 kg·m².'},
        {text:'Motor acceleration is 3 divided by 0.010, or 300 rad/s². Multiplying gives 0.18 N·m.'},
        {text:'Using forces instead gives 12 N times 0.010 m, or 0.12 N·m for the carriage. Rotor acceleration adds 0.06 N·m. The two methods agree.'},
      ],check:'A result of 0.30 N·m would charge the carriage acceleration twice.'},
    {title:'Check the repeated temperature crest',prompt:'A thermal node has time constant 10 s. Under power its equilibrium rise would be 48 K. It runs for 2 s, then generates no internal heat for 3 s. Heat exchange with the surroundings continues throughout each cycle. Estimate the repeated peak and minimum.',
      steps:[
        {text:'Average heating gives a mean rise of 48 times two fifths, or 19.2 K. The actual temperature swings around that mean.'},
        {text:'Predict the limiting hot and cool endpoints by repeating the two exact thermal transitions.',program:{source:String.raw`from math import exp
cool = 0
for _ in range(80):
    hot = 48 + (cool-48)*exp(-2/10)
    cool = hot*exp(-3/10)
print(round(hot,2), round(cool,2))`,output:'22.11 16.38',explain:'The cycle converges because each five-second period reduces the effect of a previous temperature error by a factor of about 0.607.'}},
        {text:'At the repeated peak H, the preceding minimum is H exp(−0.3). Substituting into the heating step gives H = 48[1 − exp(−0.2)]/[1 − exp(−0.5)] ≈ 22.11 K. The minimum is about 16.38 K. A 21 K rise limit would be missed by a mean-only screen.'},
      ],check:'At the end of a cycle the cool endpoint becomes the next starting rise. Resetting it to zero each cycle would erase accumulated heat.'},
    {
      title:"How much descending load power reaches the motor?",
      prompt:"In a simulation an 8.00 kg load descends at 0.400 m/s and accelerates downward at 0.500 m/s². Its cable pays out 0.0100 m per positive motor radian. A massless transmission passes 75% of the incoming cable power to the shaft during descent. The rotor inertia is 0.00200 kg·m². With g = 9.81 m/s² and no other losses, find the signed electromagnetic torque and mechanical power it supplies to the rotor.",
      steps:[
        {text:"Downward motion is positive. Gravity accelerates the load against the upward cable tension. The cable takes less than the full weight.",math:"T=m(g-a)=74.48\\ \\mathrm N,\\qquad P_{\\rm cable}=Tv=29.792\\ \\mathrm W"},
        {text:"Power flows from cable to rotor. Multiply by the reverse efficiency. At 40 rad/s, the transmitted 22.344 W supplies 0.5586 N·m of positive torque."},
        {text:"The rotor accelerates at 50 rad/s², so it retains only 0.100 N·m of net torque. The electromagnetic interaction absorbs the balance.",math:"\\tau_e=J\\alpha-0.5586=-0.4586\\ \\mathrm{N\\,m},\\qquad P_e=\\tau_e\\omega=-18.344\\ \\mathrm W"},
      ],
      check:"Gravity supplies 31.392 W. Kinetic energy increases at 1.600 W in the load and 4.000 W in the rotor. Transmission loss is 7.448 W. That leaves 18.344 W absorbed mechanically. Electrical recovery would require a separate loss model.",
    },
  ],
  practice:[
    {kind:'number',label:'Motor speed',unit:'rad/s',value:120,abs:0.1,slips:[
        {value:30,feedback:'This is the pulley speed before applying the reduction.'},
      ],prompt:'A 20 mm radius pulley advances a carriage at 0.60 m/s without slip. Four motor turns produce one pulley turn. What is the motor angular speed?',hint:'Find the pulley speed and follow the reduction back to the motor.',
      solution:[
        {text:'Pulley speed is 0.60 divided by 0.020, or 30 rad/s.'},
        {text:'The motor turns four times faster, so it runs at 120 rad/s.'},
      ],check:'The effective travel radius is 0.005 m per motor radian, which maps 120 rad/s back to 0.60 m/s.'},
    {kind:'number',label:'Delivered-force torque',unit:'N·m',value:0.4,abs:0.001,slips:[
        {value:0.256,feedback:'Multiplying by efficiency here would make the input power smaller than the output.'},
      ],prompt:'An effective radius of 0.008 m per motor radian drives a constant resisting force of 40 N at steady positive speed. Positive transmission efficiency is 80 percent. Find the required motor torque, neglecting other losses.',hint:'Transmission input must supply more power than reaches the load.',
      solution:[
        {text:'Ideal force torque is 40 times 0.008, or 0.32 N·m.'},
        {text:'Divide by 0.80 to obtain 0.40 N·m.'},
      ],check:'At 50 rad/s the motor supplies 20 W and the load receives 16 W at 0.4 m/s.'},
    {kind:'choice',correct:0,options:[
        {text:'One quarter the inertia and twice the torque.',feedback:'The load term scales with radius squared and the angular acceleration scales inversely with radius.'},
        {text:'Half the inertia and half the torque.',feedback:'The inertia relation is quadratic and a smaller travel radius requires greater shaft acceleration.'},
        {text:'Four times the inertia and unchanged torque.',feedback:'The carriage runs at the same linear acceleration, but the motor does not.'},
      ],prompt:'Two ideal stages move equal loads with the same nonzero linear acceleration and identical rotor inertias. B uses half the travel radius of A. Relative to A, how do reflected load inertia and the torque to accelerate the rotor itself change?',hint:'Use kinetic energy to reflect load inertia and kinematics to find shaft acceleration.',
      solution:[
        {text:'Halving r makes the reflected inertia m times r squared one quarter as large.'},
        {text:'The rotor must generate twice the angular acceleration for the same linear motion. Its own torque doubles because rotor inertia stays fixed.'},
      ],check:'The net acceleration torque can increase or decrease depending on the original balance between rotor and load.'},
    {kind:'number',label:'RMS current',unit:'A',value:2,abs:0.002,slips:[
        {value:0,feedback:'The signed average is zero. Both nonzero currents heat the winding.'},
      ],prompt:'A repeated profile carries positive 4 A for 1 s, negative 2 A for 2 s and zero for 3 s. Find whole-cycle RMS current.',hint:'Square each interval current before weighting by time.',
      solution:[
        {text:'The integrated squared current is 16 times 1 plus 4 times 2, or 24 A²·s.'},
        {text:'Divide by six seconds and take the square root to get 2 A.'},
      ],check:'A constant 2 A would generate the same average copper heat in a fixed resistance.'},
  ],
  assignment:{title:'Choose a reduction for an inspection move',brief:'A horizontal 5 kg carriage accelerates positively at 2 m/s² while moving at 0.40 m/s against 20 N drag. A pulley radius of 20 mm is available with motor-to-pulley ratios of 2, 4 or 8. Use positive efficiency 0.90 and motor inertia 0.000020 kg·m². The motor has matching SI constants of 0.10, R of 2 Ω, a 3 A limit and a 15 V ceiling. Neglect current derivative for this screen. For the feasible candidate a separate simulated duty trace repeats 2 A for 2 s, negative 1 A for 1 s and zero for 3 s. Use thermal resistance 5 K/W and a 16 K mean rise limit.',
    deliverables:['Calculate required angular speed, motor torque, current and voltage for each candidate.','Explain which constraint rules out each rejected ratio.','Check mean winding heat for the supplied duty and request the evidence needed to bound peak rise.'],
    review:[
        {text:'The effective radii are 0.010, 0.005 and 0.0025 m per radian. Shaft speeds are 40, 80 and 160 rad/s. Load-side demand including acceleration is 30 N.'},
        {text:'Adding rotor acceleration gives torques of about 0.3373, 0.1747 and 0.0993 N·m. For ratio 4, the load requires 30(0.005)/0.90 = 0.16667 N·m at the motor and the rotor adds 0.000020(2)/0.005 = 0.008 N·m. Dividing each total torque by 0.10 N·m/A gives current demands of about 3.373, 1.747 and 0.993 A. Required voltages are about 10.75, 11.49 and 17.99 V.'},
        {text:'Ratio 2 exceeds the current screen. Ratio 8 exceeds the voltage screen. Ratio 4 survives this operating point. The thermal record gives mean squared current 1.5 A² and mean winding heat 3 W.'},
        {text:'Mean rise is 15 K, leaving 1 K. Obtain the time constant and transient cooling data to check the peak. The single acceleration point also leaves braking and peak current slew untested.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, actuation, gearing and friction',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/8-9-actuation-gearing-and-friction/',lookFor:'Derive the inertia transformation through a gear train and locate the losses.'},
    {title:'MIT 2.72, screw drives',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec11/',lookFor:'Convert screw lead and motor rotation to linear travel.'},
    {title:'maxon, RMS current and thermal loading',url:'https://www.maxongroup.com/medias/sys_master/8829595582494.pdf#page=23',lookFor:'Examine why a cyclic motor current needs a squared-current heating calculation.'},
  ],
} satisfies Week
