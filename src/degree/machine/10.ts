import figures from '../figures/machine/10'
import type {Week} from '../types'

export default {
  figures,
  id:'10', title:'Motor sizing and reflected inertia',
  question:'A larger reduction lowers output load torque referred to the motor. Why can it raise peak motor power or make the move impossible?',
  goals:['Refer rotating and translating inertia to one shaft using kinetic energy.','Select a ratio from simultaneous speed, peak torque and heating limits.','Track energy returned to the drive while decelerating.'],
  needs:['Velocity ratios through ideal reductions','Rotational work and energy','Time averages and square roots'],
  workshop:'07-01',
  sections:[
    {title:'Choose the shaft where the equation will be written',steps:[
        {text:'Define a positive reduction g as motor speed divided by output speed. Choose compatible positive directions so the two coordinates increase together, even if meshing gears physically rotate in opposite directions. A ratio above unity increases motor speed relative to the output.'},
        {text:'An ideal rigid drive preserves kinetic energy when referred to one coordinate. For output inertia Jₒ and motor inertia Jₘ, substitute output speed equal to motor speed divided by g. For a translating mass m at a drum of radius r, add mr² to the output inertia first.',math:String.raw`K=\frac12\left(J_m+\frac{J_o}{g^2}\right)\omega_m^2,\qquad J_{\rm trans,m}=m\left(\frac{r}{g}\right)^2`},
        {text:'Every additional rotating member contributes its own inertia times its squared speed ratio to the chosen shaft. Check whether a supplied gearhead inertia is already stated at the input to avoid counting it twice.'},
      ]},
    {title:'Keep the output trajectory fixed',steps:[
        {text:'During positive output motion let R be a positive constant resisting torque at the output. For a lossless reduction and a prescribed output acceleration αₒ, the motor must accelerate its own rotor and provide the required output torque through the reduction.',math:String.raw`T_m=J_mg\alpha_o+\frac{J_o\alpha_o+R}{g}`},
        {text:'The first term grows with g while the second shrinks for positive acceleration. Without resistance, the continuous ratio minimizing positive acceleration torque satisfies g² = Jₒ/Jₘ. Equality of referred load and rotor inertias is a consequence of this narrow objective. Speed, drag, available gear sizes and thermal limits can move the choice.'},
        {text:'For transmission loss, separate forward and reverse power flow. On a motoring segment the power entering the transmission exceeds its useful output. On a returning segment the magnitude reaching the motor is smaller than the mechanical input from the load. The rotor term stays on the motor side in either case.'},
      ]},
    {title:'Which way does power cross the gearbox during braking?',steps:[
      {text:'An output turning at +30 rad/s has inertia 0.040 kg·m² and drag 0.60 N·m. Its motor rotor has inertia 0.002 kg·m². Use g = 4 and a gearbox of negligible inertia with efficiency 0.80 in either direction. Take positive power from motor toward load.'},
      {text:'First find the torque Q the gearbox applies to the output. At output acceleration −50 rad/s², Q = 0.040(−50) + 0.60 = −1.40 N·m. The load sends 42 W into the gearbox. Only 33.6 W returns to the motor shaft.'},
      {text:'The rotor also releases energy. Its inertia term is already on the motor side. Motor torque is in N·m.',
        math:'T_m=0.002(4)(-50)+\\frac{0.80(-1.40)}4=-0.68'},
      {text:'At 120 rad/s the motor absorbs 81.6 W mechanically. Now ease the deceleration to −10 rad/s². Q becomes +0.20 N·m. Delivering 6 W to the output needs 7.5 W from the rotor, which releases 9.6 W. The motor still absorbs 2.1 W even though gearbox power has reversed. Electrical recovery needs a separate conversion model.'}
    ]},
    {title:'Check a cycle at the actual operating speeds',steps:[
        {text:'Take the peak torque requirement against the permitted torque at the simultaneous speed, including time limits on peak current. At constant torque per ampere and approximately constant winding resistance, copper loss scales with torque squared. A time-weighted root mean square gives an initial thermal comparison.',math:String.raw`T_{\rm rms}=\sqrt{\frac{\sum_i T_i^2\Delta t_i}{\sum_i\Delta t_i}}`},
        {text:'Include holding torque even when the shaft is stationary. Negative braking torque still heats the winding. A simple RMS screen assumes comparable cooling and a representative cycle relative to the thermal dynamics. A drive operating near a voltage limit or losing cooling at low speed may need a more detailed map.'},
        {text:'Signed power equals motor torque times motor angular velocity. Negative values describe energy leaving the rotating system through the motor. Check the capacity of the drive, bus or braking circuit to absorb the returned power and energy.'},
      ]},
  ],
  worked:[
    {title:'Compare two ratios for a translating stage',prompt:'A horizontal 8 kg carriage accelerates at 2 m/s² without slip on a drum of radius 25 mm. The drum has inertia 0.001 kg·m², rotor inertia is 0.0002 kg·m² and guide resistance is 12 N. Compare the motor torques for ideal reductions of 3 and 6 during acceleration. At a carriage speed of 1 m/s, which ratio needs more mechanical power?',
      steps:[
        {text:'The translating load contributes 8(0.025²) = 0.005 kg·m² at the drum. Total output inertia is 0.006 kg·m². Output acceleration is 2/0.025 = 80 rad/s².'},
        {text:'Output torque is 0.006(80) + 12(0.025) = 0.78 N·m. Motor torque is 0.016g + 0.78/g.'},
        {text:'At g = 3 the demand is 0.308 N·m. At g = 6 it is 0.226 N·m. The larger ratio doubles motor speed at the same carriage speed.'},
      ],check:'At a carriage speed of 1 m/s the two motor powers are 36.96 and 54.24 W. The extra power accelerates the faster rotor.'},
    {title:'Include a stationary hold',prompt:'A motor delivers +2 N·m for 0.2 s and −1 N·m for 0.2 s while moving. It then holds position with +0.5 N·m for 0.6 s. Estimate RMS torque over the repeated cycle.',
      steps:[
        {text:'Squared torque contributions integrated over each segment are 0.80, 0.20 and 0.15 in squared torque times seconds.'},
        {text:'The cycle lasts 1.0 s. RMS torque is √1.15 ≈ 1.072 N·m.'},
        {text:'A continuous equivalent limit of 1.05 N·m would be exceeded under the stated approximation.'},
      ],check:'Dropping the hold term while retaining the cycle duration produces 1.00 N·m and reverses the decision. Mechanical output power during hold is zero.'},
    {
      title:"Can a coast test separate drag from inertia?",
      prompt:"A motor drives a table through an ideal reduction of 5 motor turns per table turn. At the same positive speed, +0.75 N·m produces +90 rad/s² at the motor and zero motor torque gives −35 rad/s². Assume constant resisting torque at positive speed, negligible transmission inertia and motor inertia 0.0012 kg·m². Infer the table inertia and the mechanical power the drive must absorb at 80 rad/s for a commanded −60 rad/s².",
      steps:[
        {text:"Write the two shaft balances at matched speed. Subtracting cancels the unknown drag torque. The difference in acceleration identifies the total inertia at the motor.",math:"J_{\\rm eq}=\\frac{0.75}{90-(-35)}=0.0060\\ \\mathrm{kg\\,m^2}"},
        {text:"Remove the rotor before reflecting the remainder back to the table. The coast test gives the resistance magnitude at the motor shaft.",math:"J_t=5^2(0.0060-0.0012)=0.120\\ \\mathrm{kg\\,m^2},\\qquad T_r=35J_{\\rm eq}=0.210\\ \\mathrm{N\\,m}"},
        {text:"Drag already supplies part of the deceleration. The motor must supply the remainder as negative torque, absorbing 12 W mechanically at the specified speed.",math:"T_m=J_{\\rm eq}(-60)+T_r=-0.150\\ \\mathrm{N\\,m},\\qquad P_m=T_m\\omega=-12\\ \\mathrm W"},
      ],
      check:"For a constant deceleration from 80 rad/s to rest, stored energy falls by 19.2 J. Drag removes 11.2 J over the stop and the drive absorbs 8.0 J. The energy returned electrically also depends on conversion losses.",
    },
  ],
  practice:[
    {kind:'number',label:'Referred inertia',unit:'kg·m²',value:0.00016,abs:5e-7,slips:[
        {value:0.0008,feedback:'Inertia follows the square of the velocity ratio. A single ratio would refer a load torque.'},
      ],prompt:'A 10 kg load translates on a 20 mm radius drum through an ideal reduction of 5. Find the contribution of the translating load to inertia referred to the motor.',hint:'For one radian of motor rotation, find how far the load moves.',
      solution:[
        {text:'The translation per motor radian is 0.020/5 = 0.004 m.'},
        {text:'The contribution is 10(0.004²) = 0.000160 kg·m².'},
      ],check:'At 100 rad/s the kinetic energy is 0.8 J using either the referred inertia or the actual speed of 0.4 m/s.'},
    {kind:'number',label:'Signed braking torque',unit:'N·m',value:-0.9,abs:0.002,slips:[
        {value:-0.5,feedback:'This supplies the output demand through the reduction. The motor also decelerates its own rotor.'},
      ],prompt:'An ideal reduction g = 4 connects a 0.001 kg·m² motor and 0.040 kg·m² load. Output speed is positive and acceleration is −100 rad/s². A 2 N·m external resistance opposes motion. Find signed motor torque.',hint:'The resistance helps decelerate the load. Include rotor deceleration separately.',
      solution:[
        {text:'The output drive torque is 0.040(−100) + 2 = −2 N·m. Referred to the motor it is −0.50 N·m.'},
        {text:'Rotor torque is 0.001(4)(−100) = −0.40 N·m. Total is −0.90 N·m.'},
      ],check:'At positive motor speed this torque represents power returning through the motor.'},
    {kind:'choice',correct:1,options:[
        {text:'Adopt the ratio on the basis of matched inertia.',feedback:'The trajectory fixes required motor speed independently of an inertia match.'},
        {text:'Screen ratios against speed first, then compare the feasible torque and duty demands.',feedback:'A torque optimum outside the speed envelope cannot execute the specified trajectory.'},
        {text:'Keep the ratio and reduce torque at the end of acceleration without revisiting motion.',feedback:'A changed acceleration history alters the speed and displacement. Recheck the entire motion if that history changes.'},
      ],prompt:'A designer proposes a gear reduction that minimizes acceleration torque but requires 320 rad/s at the motor. The motor-drive combination has a firm limit of 280 rad/s. What is the correct next step?',hint:'Separate the objective being minimized from the feasible region.',
      solution:[
        {text:'For a prescribed output speed, the maximum allowed g equals the motor speed limit divided by the required output speed.'},
        {text:'Restrict candidate ratios to that bound and recheck peak and RMS torque for those candidates.'},
      ],check:'If no ratio qualifies, the motor or the trajectory may need to change.'},
    {kind:'number',label:'Equivalent continuous torque',unit:'N·m',value:1.5,abs:0.002,slips:[
        {value:0.15,feedback:'The signed average can hide heating during braking.'},
      ],prompt:'A motor alternates between +3 N·m for 0.2 s and −1 N·m for 0.45 s, followed by 0.35 s at zero torque. Find RMS torque for the whole 1 s cycle.',hint:'Square the torques before weighting them by duration.',
      solution:[
        {text:'The weighted square is 9(0.2) + 1(0.45) + 0(0.35) = 2.25.'},
        {text:'The square root gives 1.50 N·m.'},
      ],check:'The result lies below the peak magnitude and above the absolute signed average.'},
  ],
  assignment:{title:'Match a motor to an indexing cycle',brief:'A shaft accelerates from rest at 100 rad/s² for 0.25 s, cruises for 0.25 s, brakes symmetrically and rests unloaded for 0.25 s. Its inertia is 0.040 kg·m² with 0.8 N·m resistance during positive motion. A motor of inertia 0.0008 kg·m² can use ideal ratios 2, 4 or 8. Allow 2.0 N·m magnitude for each moving phase up through 160 rad/s and 1.0 N·m RMS over the cycle. Higher speed is prohibited.',
    deliverables:['Find the four motor torques, peak speed and RMS demand of each option.','For each ratio estimate the largest motoring power, largest magnitude of returning power and returned braking energy.','Select a feasible ratio. Evaluate whether a drive accepting 100 W peak returned power and 16 J per stop is compatible.'],
    review:[
        {text:'For ratios 2, 4 and 8 the accelerating torques are 2.56, 1.52 and 1.24 N·m. Cruise torques are 0.40, 0.20 and 0.10 N·m. Braking torques are −1.76, −1.12 and −1.04 N·m. Rest contributes zero.'},
        {text:'Peak speeds are 50, 100 and 200 rad/s. RMS demands are about 1.566, 0.949 and 0.811 N·m. Ratio 4 alone clears the motor limits.'},
        {text:'Peak motoring powers are 128, 152 and 248 W. Peak returning magnitudes are 88, 112 and 208 W. Braking torque is constant and motor speed falls linearly to zero in 0.25 s. The triangular return pulse at ratio 4 has area 112(0.25)/2 = 14 J. Ratios 2 and 8 return 11 and 26 J respectively.'},
        {text:'At ratio 4 the energy fits the specified drive limit but peak return exceeds it. No listed pairing satisfies the entire brief. A revised brake trajectory or absorption path requires a fresh cycle check.'},
      ]},
  readings:[
    {title:'MIT 2.72, actuator selection',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec14/',lookFor:'Check what sets speed, torque and thermal limits in an actuator selection.'},
    {title:'MIT 2.007, motor and actuator models',url:'https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/resources/mit2_007s09_lec03/',lookFor:'Relate torque, current and back electromotive force for the motor model.'},
    {title:'MIT 16.07, rigid-body work and energy',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec22/',lookFor:'Verify the referred inertia through the kinetic energy of every moving part.'},
  ],
} satisfies Week
