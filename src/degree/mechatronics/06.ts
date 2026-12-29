import figures from '../figures/mechatronics/06'
import type {Week} from '../types'

export default {
  figures,
  id:'06', title:'Motor current, speed and mechanical power',
  question:'Why can a drive produce the requested force near rest but miss it at speed?',
  goals:['Couple the electrical and mechanical balances of a permanent-magnet DC motor.','Intersect voltage and current limits to find a feasible torque bound.','Audit the direction of power flow including magnetic and mechanical storage.'],
  needs:['Kirchhoff’s voltage law','Torque and angular acceleration','Power and work with signed variables'],
  workshop:'02-04',
  sections:[
    {title:'Assign one positive direction',steps:[
        {text:'Define positive angular velocity ω and positive electromagnetic torque in the same direction. Choose positive current i so that it generates positive torque. Let v be terminal voltage with current entering its positive terminal. A positive product vi means the motor receives electrical power.'},
        {text:'For a permanent-magnet brushed motor, current produces torque and rotation induces a voltage often called back EMF. Use a linear model with constant resistance R, inductance L and motor constants Kₜ and Kₑ.',math:String.raw`v=Ri+L\frac{di}{dt}+K_e\omega,\qquad \tau_e=K_t i`},
        {text:'Ideal conversion equates induced electrical power (Kₑω)i and mechanical power (Kₜi)ω. Canceling the common product for nonzero current and speed gives equal numerical constants in consistent SI units with speed in radians per second. A speed rating expressed in rpm per volt requires conversion and inversion. A loaded speed includes resistance drop and cannot directly identify Kₑ.'},
      ]},
    {title:'Place the requested torque inside the envelope',steps:[
        {text:'Collect inertia J about the motor shaft. For positive operation let a positive external load torque oppose motion and let b be viscous drag. The difference between produced and resisting torque accelerates the inertia.',math:String.raw`J\dot\omega=K_t i-b\omega-\tau_{\rm load}`},
        {text:'For steady current the inductive term vanishes. At a positive speed with induced voltage below the available positive terminal voltage, a positive current ceiling comes from the smaller of the drive current limit and the remaining voltage divided by R.'},
        {text:'Above the zero-current speed of this simplified supply model, positive steady motor torque is unavailable. Negative current may occur depending on the drive path. During a fast current rise also reserve voltage for the inductance.',math:String.raw`i_{\max,+}=\min\left(I_{\rm limit},\frac{V_{\max}-K_e\omega}{R}\right)`},
      ]},
    {title:'Close the energy balance',steps:[
        {text:'Multiply the voltage equation by current. The resistor always dissipates power. The inductor can absorb or release magnetic energy. The remaining term is electromagnetic conversion, positive when the motor delivers mechanical power.',math:String.raw`vi=i^2R+\frac{d}{dt}\!\left(\frac{Li^2}{2}\right)+\tau_e\omega`},
        {text:'On the mechanical side converted power can accelerate the rotor, overcome drag and do work against the external load. At zero speed the motor can exert torque while delivering no mechanical power. Current still heats the winding.'},
        {text:'During braking at positive speed, negative torque removes mechanical energy. Some may become copper loss. Only a negative terminal power product establishes net electrical export at the motor boundary, and the drive determines where that energy can go.'},
      ]},
    {title:'Can braking draw electrical power?',steps:[
      {text:'At one simulated instant a motor turns at +60 rad/s with current −1.50 A falling at 2400 A/s, so di/dt is negative. Use passive terminal references, R = 2.0 Ω, L = 3.0 mH and equal motor constants of 0.15 in coherent SI units. Assume a drive that can impose either voltage sign.'},
      {text:'The torque opposes the motion. Terminal voltage also turns negative because the current is becoming more negative.',
        math:'v=2(-1.50)+0.003(-2400)+0.15(60)=-1.20\\ \\mathrm V'},
      {text:'The motor receives 1.80 W electrically and 13.50 W by mechanical conversion. The winding heats and its field energy grows.',
        math:'vi=Ri^2+Li\\dot i+K_ti\\omega=4.50+10.80-13.50=1.80\\ \\mathrm W'},
      {text:'At this speed and current, terminal voltage is zero for di/dt = −2000 A/s. A less negative slope would give positive voltage and electrical export. Torque alone cannot identify which way terminal power flows.'}
    ]},
  ],
  worked:[
    {title:'The current limit gives way to a voltage limit',prompt:'An ideal drive provides up to 24 V and 5 A positive current. A motor has R of 2 Ω and matching SI constants of 0.10. Compare steady positive torque ceilings at 100 and 180 rad/s.',
      steps:[
        {text:'At 100 rad/s the induced voltage is 10 V. Available resistive headroom would permit 7 A, so the 5 A current limit gives 0.50 N·m.'},
        {text:'At 180 rad/s the induced voltage is 18 V. Only 6 V remains across 2 Ω, limiting current to 3 A and torque to 0.30 N·m.'},
        {text:'The change of active limit occurs where the voltage needed for 5 A equals 24 V. This happens at 140 rad/s.'},
      ],check:'At 180 rad/s, requesting 0.50 N·m would require 28 V even before any positive current-rate demand.'},
    {title:'A motor that exports part of the braking power',prompt:'At one steady-current instant, ω is positive 100 rad/s, i is negative 2 A, R is 1 Ω and both SI constants equal 0.08. Find the electrical and mechanical powers at the motor.',
      steps:[
        {text:'The induced voltage is positive 8 V and the resistance term is negative 2 V. Terminal voltage is positive 6 V.'},
        {text:'Electrical input is therefore negative 12 W. Torque is negative 0.16 N·m and converted mechanical power is negative 16 W.'},
        {text:'The shaft supplies 16 W to electromagnetic conversion. Copper heat consumes 4 W and 12 W leaves electrically. Storage and mechanical drag are excluded in this comparison.'},
      ],check:'The signed balance closes because positive 4 W plus negative 16 W equals negative 12 W.'},
    {
      title:"Two motor speeds for the same shaft power",
      prompt:"A simulated motor runs at a fixed positive 24 V with 2.00 Ω resistance and matching SI torque and voltage constants of 0.100. An ideal load absorbs exactly 64.0 W at any positive steady speed. Neglect friction and iron loss. Reject operating points above 5.00 A without modeling current regulation. Find all positive steady speeds and decide which meet the current condition.",
      steps:[
        {text:"Let E be the induced voltage. At constant current the remaining voltage falls across the resistance. With matched constants, the shaft power is E times current.",math:"I=\\frac{24-E}{2},\\qquad P_{\\rm shaft}=EI=64\\ \\mathrm W"},
        {text:"The power first rises with induced voltage and then falls as the available current shrinks. The specified demand cuts this curve twice.",math:"E^2-24E+128=(E-8)(E-16)=0"},
        {text:"At 80 rad/s the motor draws 8 A. At 160 rad/s it draws 4 A. Only the faster point meets the current condition. This equilibrium calculation does not establish startup or stability."},
      ],
      check:"At the faster point, 96 W enters the motor and 32 W heats the winding. At the slower one, 192 W enters and 128 W heats the winding. Both leave 64 W for the load.",
    },
  ],
  practice:[
    {kind:'number',label:'Steady armature current',unit:'A',value:3,abs:0.005,slips:[
        {value:7.5,feedback:'This would require zero back EMF at the same voltage.'},
      ],prompt:'An ideal motor has terminal voltage 15 V, R of 2 Ω, Kₑ of 0.060 V per radian per second and speed 150 rad/s. Find steady current.',hint:'Subtract speed-induced voltage before applying Ohm’s law.',
      solution:[
        {text:'The rotation produces 9 V of induced voltage. Six volts remain for the winding resistance.'},
        {text:'Dividing by 2 Ω gives 3 A.'},
      ],check:'At the same terminal voltage, increasing speed by 50 rad/s would lower steady current by another 1.5 A.'},
    {kind:'number',label:'Required terminal voltage',unit:'V',value:16,abs:0.01,slips:[
        {value:14,feedback:'That ignores the inductive voltage needed to change current.'},
      ],prompt:'At an instant a winding has R of 1.5 Ω, current 4 A and inductance 2 mH. Current rises at 1,000 A per second and induced voltage is 8 V. What positive terminal voltage is required?',hint:'The rising current adds a voltage term even at fixed speed.',
      solution:[
        {text:'The resistive drop is 6 V. The inductive drop is 0.002 H times 1,000 A per second, or 2 V.'},
        {text:'Add the 8 V induced term to obtain 16 V.'},
      ],check:'Holding the same current steady would free the 2 V devoted to changing magnetic energy.'},
    {kind:'choice',correct:1,options:[
        {text:'It becomes mechanical output at the load.',feedback:'Power requires angular motion as well as torque.'},
        {text:'It becomes heat in the winding.',feedback:'With fixed current and zero speed, resistance is the only active power term.'},
        {text:'It continually increases magnetic energy.',feedback:'Constant current fixes the stored energy of the ideal inductor.'},
      ],prompt:'A stationary motor balances a static load at constant positive current. Winding resistance is positive. Ignore other losses and use the linear motor model. Where does electrical input power go?',hint:'Check both the angular speed and the current derivative.',
      solution:[
        {text:'The product of torque and angular speed is zero and the stored magnetic energy is constant.'},
        {text:'At steady current and rest, terminal voltage equals current times resistance. Their product is copper loss.'},
      ],check:'A drive with a high holding duty can therefore face a severe thermal load despite negligible motion.'},
    {kind:'number',label:'Angular acceleration',unit:'rad/s²',value:40,abs:0.1,slips:[
        {value:68,feedback:'This assumes the full motor torque accelerates inertia.'},
      ],prompt:'A motor produces 0.34 N·m. Viscous drag is 0.04 N·m and the external load opposes motion with 0.10 N·m. Total inertia is 0.005 kg·m². Find the positive angular acceleration.',hint:'Subtract both opposing torques before dividing by inertia.',
      solution:[
        {text:'Net torque is 0.34 minus 0.04 minus 0.10, or 0.20 N·m.'},
        {text:'Dividing by 0.005 kg·m² gives 40 rad/s².'},
      ],check:'If the drag and load rose together to 0.34 N·m, acceleration would fall to zero.'},
  ],
  assignment:{title:'Check a controller’s requested operating points',brief:'A model drive offers up to 20 V and 4 A positive current. The motor has R of 1.2 Ω, L of 3 mH and equal SI constants of 0.08. Three records list speed in rad/s, requested torque in N·m and current derivative in A per second. A is (80, 0.32, 0), B is (200, 0.32, 0) and C is (150, 0.24, 2,000). Ignore drive losses. Treat C as an instant during a current ramp.',
    deliverables:['Determine voltage and current margins for all three records.','Find the steady torque ceiling at B and the maximum positive current derivative at C.','Close the electrical power balance for A and specify a trace that could distinguish current limiting from voltage limiting.'],
    review:[
        {text:'A and B request 4 A, leaving zero current margin. Voltages are 11.2 and 20.8 V, leaving positive 8.8 and negative 0.8 V. Of the two steady-current requests, A reaches the current ceiling while B would also exceed the voltage ceiling.'},
        {text:'At B the voltage ceiling permits 3.333 A, or about 0.267 N·m. C needs 3 A and 21.6 V. Current headroom remains 1 A but voltage falls short by 1.6 V.'},
        {text:'At C the resistive and induced terms consume 15.6 V. The remaining 4.4 V across 3 mH permits 4.4/0.003 ≈ 1466.67 A/s at this instant. As current rises at the same speed, the resistive drop grows and the available slope falls.'},
        {text:'At A electrical input is 44.8 W, copper loss 19.2 W and conversion 25.6 W. Log requested and measured current, speed, terminal voltage and drive flags on a common clock. At fixed speed, a current plateau at 4 A with spare voltage points to the current limit. A voltage plateau at 20 V with current below its request instead supports voltage limitation.'},
      ]},
  readings:[
    {title:'Northwestern, brushed DC motor theory',url:'https://hades.mech.northwestern.edu/index.php/Brushed_DC_Motor_Theory',lookFor:'Trace how winding resistance, induced voltage and load appear in the motor equations.'},
    {title:'MIT 2.007, motor and actuator models',url:'https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/resources/mit2_007s09_lec03/',lookFor:'Compare an ideal torque-speed line with the motor’s electrical limits.'},
    {title:'Michigan Control Tutorials, time response of a DC motor',url:'https://ctms.engin.umich.edu/CTMS/index.php?aux=Activities_DCmotorA',lookFor:'Identify where measured transient response departs from a steady-state motor model.'},
  ],
} satisfies Week
