import drawings from '../../figures/cases/mechatronics/07'
import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  drawings,
  title:'Which record belongs to the moving axis?',
  weeks:['02','03','06','07'],
  setup:'Sketch the chain from shaft angle to counts and to terminal voltage. Name two observations you could compare without relying on a programmed velocity.',
  main:{
    brief:'A direct-drive screw advances 8.00 mm per motor revolution without slip. A quadrature encoder supplies 250 complete electrical cycles per shaft revolution. A counter registers all four transitions of each cycle. The forward count advances by exactly 100 intervals between two captured events. A 16-bit unsigned timer at 1.000 MHz reads 61,200 then 8,164. The independently known elapsed time is positive and below 40 ms. Take counts, timer frequency and capture edges as exact. During the interval speed and armature current are constant. The ideal permanent-magnet motor has resistance 2.00 Ω and back-emf constant 0.125 V per rad/s. Current is +1.50 A into the positive terminal. Use SI motor conventions, positive forward rotation and no brush drop.',
    tasks:[
      num('Recover the elapsed time between events.','Elapsed time','ms',12.5,.0001,'Determine the timer period and the permitted number of wraps.',[
        t('A timer cycle is 65,536 µs. The first event leaves 4,336 ticks to zero. Another 8,164 ticks give 12,500 µs.')],
        'One additional period would violate the independent time bound.',[[12.499,'The counter includes zero and has 65,536 distinct states.']]),
      num('Find the axial velocity of the traveling nut.','Forward velocity','mm/s',64,.001,'Count decoded intervals per mechanical turn. The shaft and screw rotate together.',[
        t('One turn gives 1,000 intervals. The two events span 0.10 turn or 0.80 mm. Dividing by 0.0125 s gives +64 mm/s.')],
        'The implied screw rate is 8 turns per second.',[[256,'The encoder rating is cycles per turn. Each cycle produces four counted transitions.']]),
      num('Predict the mean motor terminal voltage for this run.','Terminal voltage','V',9.283185307,.0001,'Use angular speed in radians per second before evaluating back emf.',[
        t('The shaft turns at 16π rad/s, so induced voltage is 2π V. The resistive drop is +3 V.'),
        t('No current derivative remains. The predicted voltage is 2π + 3 ≈ 9.2832 V.')],
        'At positive speed and positive steady current the terminal voltage exceeds the back emf.',[[4,'Eight is the angular rate in revolutions per second. Convert to radians per second.']]),
      decide('Run P logs 9.30 ± 0.04 V and run Q logs 6.29 ± 0.04 V. The bounds apply to mean terminal voltage. Under the stated model which record is compatible?',[
        ['P only.','The prediction lies inside the first interval and outside the second.'],['Q only.','The second reading resembles the induced voltage with the armature drop omitted.'],['Both runs.','The measured current fixes a specific additional drop.']],0,'Construct both measurement intervals and compare the complete voltage model.',[
          t('P permits 9.26 to 9.34 V, while Q permits 6.25 to 6.33 V. Only the first contains the prediction.')],
        'Compatibility alone does not prove which device produced the file.')
    ],
    defend:'State the independent evidence that fixes the timer reconstruction. Explain why a close electrical match cannot verify the axial lead by itself.',
    review:[
      t('The positive interval below 40 ms selects exactly one timer reconstruction. Without that independent limit, adding complete 65.536 ms periods would leave both readings unchanged.'),
      t('The count fraction and interval imply motor speed. The electrical check uses that speed and current with a steady armature model.',String.raw`V=K_e\frac{2\pi\,\Delta n}{4N\Delta t}+IR`),
      t('Neither motor voltage nor the shaft counter measures screw lead or nut motion. A failed coupling could preserve agreement on shaft speed while the carriage remained still. Measure actual travel separately.')
    ]},
  transfer:{
    brief:'During another interval an external drive holds the same forward shaft speed while the signed steady armature current changes to −1.50 A. Keep the ideal motor parameters. Ignore inductive ripple, friction and any downstream conversion losses. The terminal circuit can receive power.',
    tasks:[
      num('Find the signed motor terminal voltage under the original polarity.','Terminal voltage','V',3.283185307,.0001,'Back emf follows speed. The sign of the resistance drop follows current.',[
        t('Back emf remains 2π V. The drop is now −3 V, giving 3.2832 V.')],
        'The terminal voltage remains positive.'),
      num('How much positive electrical power does the motor deliver through its terminals?','Exported power','W',4.92477796,.0001,'Convert passive-sign input power into exported power.',[
        t('The passive input is VI = −4.9248 W. The export magnitude is 4.9248 W.')],
        'Mechanical conversion supplies about 9.425 W, of which copper loss consumes 4.5 W.',[[9.42477796,'Subtract winding loss before reporting terminal export.']]),
      decide('The terminal measurement is correct. Can it alone establish that a remote supply receives the same power?',[
        ['Yes, since armature current is negative.','Terminal power can be routed to another element.'],['No, because the drive can absorb that energy internally.','An ideal drive can store energy temporarily in a capacitor. Zero conversion loss still allows less power to reach the remote supply during this interval.'],['No, a motor cannot export energy.','The signed terminal product already shows export from this motor.']],1,'Move the energy balance from the motor terminals to the full drive.',[
          t('An ideal conductor to a receiving bus would allow equality. Local storage could instead absorb energy during this interval.')],
        'A supply claim needs a defined electrical boundary.')
    ],
    defend:'Account for the external mechanical input, winding loss and exported power using consistent signs. Explain what changes if the load stops driving the shaft.',
    review:[
      t('With the steady speed held, the external source supplies mechanical power equal to −EI ≈ 9.425 W. Winding heat is I²R = 4.5 W. The remaining 4.925 W crosses the motor terminals.'),
      t('If mechanical input disappears, a sustained negative motor torque would change speed unless another source intervened. The fixed-speed emf used above would have to be updated.')
    ]},
  rubric:['Did I justify the timer wrap with a bound independent of the counter?','Did I separate a shaft-speed check from an axial-displacement measurement?','Can I close the reversed-current energy balance at a named boundary?']
} satisfies StudyCase
