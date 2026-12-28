import {decide as d,type Guides} from '../teaching'
export default [
{
 id:'01-01',objective:'Check a distance reading against a rough estimate and separate a scale error from a sensor fault.',
 encounter:'A tray crosses a short bench. The display says it has traveled 1,800 m. The drive is still ticking over at walking pace.',
 prediction:d('The counter advances by one for every millimeter. Could the count be right?','Yes. A correct count can carry the wrong unit.','No. Four digits have to mean a bad sensor.','A short move contains thousands of millimeters. First ask what one count represents.','A meter rule has a thousand millimeter divisions. Think about how many the tray just passed.'),
 investigate:'Use 0.6 m/s for 3 s. Stop the belt. Switch the encoder display from raw counts as meters to raw counts as millimeters, then convert to meters. Keep an eye on the tape measure.',
 explain:['The roller encoder turns rotation into a count. Calibration tells you what each count means. The number and its unit have to travel together.','With a constant speed, every second adds the same length. Multiply speed by run time to get a distance you can compare with the counter.','If the tape and the converted count disagree by a factor that changes with speed, a fixed unit conversion cannot explain the pattern. Look for slip or missed pulses.'],
 reason:d('After conversion the tape and encoder agree at three different speeds. What have you checked?','The distance scale over those runs','The absence of slip at every possible speed','Agreement supports the calibration under those conditions. It says little about a heavier tray or a faster start.','Which conditions did you actually change?'),
 example:{
  brief:'A belt runs at 0.75 m/s for 4 s without slip. The shaft encoder records 3,000 counts at one count per millimeter. Can the two readings both be right?',
  estimate:'One second moves the tray less than a meter. Four seconds should take it a few meters. Three kilometers would be wildly out of scale.',
  model:'Speed is constant. The encoder was zeroed at the same instant as the timer.',
  steps:['Multiply the speed by the interval. (0.75 m/s)(4 s) = 3 m. The seconds cancel.','Convert counts to length. 3,000 counts × 1 mm/count = 3,000 mm.','Multiply by 1 m / 1,000 mm. That ratio equals one, so the physical distance stays the same.'],
  result:'Both instruments report 3.00 m. A display reading “3,000 m” has assigned the wrong unit to the raw channel.',
  check:'Halve the time to 2 s. The tape should advance 1.5 m and the counter should stop at 1,500. An unchanged offset would suggest a different fault.'
 },
 finish:{prompt:'A second line reports 2,240 counts at 1 mm per count. Give its travel in meters.',unit:'m',answer:2.24,tolerance:.001,hint:'Write 1,000 mm in the denominator of the conversion.',solution:'2,240 mm × (1 m / 1,000 mm) = 2.240 m.'},
 setup:d('The replacement encoder gives four counts per millimeter. How do you convert n counts to meters?','Divide by 4 counts/mm, then by 1,000 mm/m.','Multiply by 4, then divide by 1,000.','Four counts now cover one millimeter. More counts are required for the very same travel.','Test the rule with four counts. It should give one millimeter.'),
 reflect:'What one measurement would distinguish a wrong scale factor from an encoder that failed to zero?',
 takeaway:'Estimate the size first. Then cancel units until the display and the physical measurement refer to the same quantity.',
 glossary:[['Calibration','The relationship between an instrument indication and a reference quantity.'],['Order of magnitude','A rough scale expressed in powers of ten.'],['Encoder','A sensor that reports position or motion as pulses or coded readings.']]
},
{
 id:'01-02',objective:'Resolve a belt velocity into signed components and predict where a tray will finish.',
 encounter:'A carton moves northeast. The packing station cares about how quickly it approaches the east wall. The speed printed on the motor drive is only part of the answer.',
 prediction:d('Turn a belt from northeast toward north at the same speed. What happens to the eastward rate?','It falls toward zero.','It grows as the belt points north.','At due north every bit of the velocity is northward. None carries the carton east.','Picture the carton’s shadow on an east–west ruler.'),
 investigate:'Set the speed to 1.2 m/s. Move the heading from 30° to 90° and on to 120°. Read the east component at each stop. The motor has not changed speed.',
 explain:['Choose east as positive x and north as positive y. Measure the heading θ counterclockwise from east. Project the velocity arrow onto each axis. Its signed components are v cos θ to the east and v sin θ to the north.','At 120°, the east component is negative. The arrow points partly west, even though its north component is positive. The speed is still the length of the velocity arrow.','The endpoint after a fixed interval follows by multiplying each component by time. If the belt turns while running, a single heading cannot describe the entire trip.'],
 reason:d('A sensor reports vₓ = 0 while the tray keeps moving. Is that possible?','Yes. Travel due north or south has zero east component.','No. Zero on any axis means the tray stopped.','A single axis sees only the projection onto that direction.','Move the sensor to a north–south ruler. Would it see a change?'),
 example:{
  brief:'A straight belt runs at 1.6 m/s for 2 s at a heading of 120° from east. Find the displacement from the loading mark.',
  estimate:'Total travel is a bit over 3 m. The heading is northwest, closer to north. Expect a negative x and a larger positive y.',
  model:'Resolve the constant velocity in a fixed top view. The tray sticks to the belt.',
  steps:['cos 120° = −0.5 and sin 120° ≈ 0.8660. The velocity components are −0.80 and +1.386 m/s.','Multiply by 2 s to find the change in position. The x coordinate falls 1.60 m and the y coordinate rises about 2.771 m.'],
  result:'Place the receiving mark 1.60 m west and 2.77 m north of the start.',
  check:'The diagonal length √(1.60² + 2.771²) is about 3.20 m. That agrees with the straight-line travel 1.6 × 2 m.'
 },
 finish:{prompt:'An angled diverter gives a northward velocity component of 0.45 m/s. It runs for 3.2 s. How far north does the package move?',unit:'m',answer:1.44,tolerance:.001,hint:'The component already points along the requested axis.',solution:'Multiply the given north component by time. (0.45 m/s)(3.2 s) = 1.44 m.'},
 setup:d('A drawing now quotes the angle α west of north. Choose the east component for speed v.','−v sin α','v cos α','North is the new reference. Westward travel supplies a negative east component opposite α.','At α = 0° the east component must vanish.'),
 reflect:'Which axis would you draw first if the receiving fence were diagonal?',
 takeaway:'A velocity component is the rate of progress along one named axis.',
 glossary:[['Vector','A quantity with a magnitude and direction.'],['Component','The signed amount of a vector along a specified unit direction.'],['Heading','The direction of travel measured from a stated reference.']]
},
{
 id:'01-03',objective:'Use a reversal to distinguish travel, displacement, instantaneous velocity and two kinds of average.',
 encounter:'A tray leaves the loading mark and returns. The wheel counter keeps climbing even as the tray moves back toward you. The next parcel lands at a fixed coordinate.',
 prediction:d('Which channel should tell the gate that the tray is back at its start?','The signed position channel','The accumulated distance counter','The return subtracts from position. It adds to the distance already traveled.','Walk two steps out and two steps back. How many steps did you take? Where are you now?'),
 investigate:'Use 1 m/s out and 0.5 m/s back. Reverse at 2 s and end the recording at 6 s. Pause just before and just after the turn. Compare velocity, then compare the two whole-cycle averages at the end.',
 explain:['Position tells you where the tray is on the ruler. Displacement is the final coordinate minus the initial one. Choose the outgoing direction as positive.','A short stretch of backward travel has negative displacement but positive length. Add signed stretches for net displacement. Add their lengths for total distance.','Average velocity divides displacement by the entire elapsed time. Average speed divides distance by the same interval. Neither has to equal the reading when the recording ends.'],
 reason:d('Can the average velocity be positive while the final velocity is negative?','Yes, if the return has not yet erased the outbound displacement.','No, both must point along the last leg.','The endpoint can remain to the right of the origin while the tray travels left.','Mark where the run started and where it ended. Ignore the direction arrow for a moment.'),
 example:{
  brief:'The tray moves east at 1.2 m/s for 2 s, then west at 0.8 m/s for 3 s. Find its average velocity and speed.',
  estimate:'The slower leg lasts longer. The distances look close, so expect little net progress despite several meters of travel.',
  model:'Treat each leg as uniform and take east as positive. Ignore the short turnaround time.',
  steps:['Outbound displacement is +1.2 × 2 = +2.4 m. Return displacement is −0.8 × 3 = −2.4 m.','The signed sum is 0 m. Adding lengths gives 2.4 + 2.4 = 4.8 m.','Divide each by 5 s. The averages are 0 m/s and 0.96 m/s respectively.'],
  result:'The loading mark is back under the tray. A bearing-life counter would still need the full 4.8 m.',
  check:'The average speed lies between 0.8 and 1.2 m/s. A simple average of those speeds would give 1 m/s and would give the briefer outbound leg too much time.'
 },
 finish:{prompt:'A tray finishes 1.2 m west of its starting mark after 6 s. East is positive. Give the signed average velocity.',unit:'m/s',answer:-.2,tolerance:.001,hint:'Place the final coordinate on the west side of zero.',solution:'The displacement is −1.2 m. Divide by the full 6 s to get −0.20 m/s.'},
 setup:d('The tray waits 2 s at the turn. How does that change the average speed for the same two legs?','Use the same distance and add 2 s to elapsed time.','Exclude the pause because the wheel count did not change.','The waiting interval is part of the cycle. No extra distance is covered during it.','Would a waiting customer receive the next tray at the same time?'),
 reflect:'Which signal would you log to trigger a fixed gate and which would you use to schedule a belt replacement?',
 takeaway:'Position keeps the sign of a reversal. A distance counter keeps both lengths.',
 glossary:[['Displacement','Final position minus initial position.'],['Average velocity','Displacement divided by the elapsed time.'],['Average speed','Total path length divided by the elapsed time.']]
},
{
 id:'01-04',objective:'Time the release of a falling parcel to intercept a tray on the correct leg of its motion.',
 encounter:'The chute stands at the 2.75 m mark. A parcel takes time to fall. The tray passes below twice, once heading out and once on its return. The second pass is the one you need.',
 prediction:d('Raise the chute without changing the tray motion. To catch the same pass, what must the gate do?','Release earlier.','Wait longer before opening.','The tray reaches the chute at the same instant. More air time means less waiting time.','Work backward from the instant of contact.'),
 investigate:'Keep the reversal at 3 s, the outgoing speed at 1 m/s and the return at 0.5 m/s. At 1.22625 m of drop, try releases at 2.25 and 3 s. Compare the two arrivals and switch the sensor to the signed encoder.',
 explain:['The vertical fall and the horizontal tray motion share a clock. The parcel begins with zero vertical speed and picks up 9.81 m/s of downward speed each second. The average speed during the fall is half its final speed.','That gives a drop of ½gt². Solve for the positive fall time. Find when the tray reaches the fixed horizontal coordinate and subtract the fall time.','Both passes can put the tray under the chute. Check whether arrival occurs before or after reversal. A distance counter cannot tell you the direction of the next crossing.'],
 reason:d('Why does doubling the drop height increase fall time by less than a factor of two?','The parcel covers later distances at a higher speed.','Gravity becomes stronger during the drop.','Constant acceleration makes distance grow with the square of time. A twice-as-high drop takes √2 times as long.','Compare the first and second tenths of a second after release.'),
 example:{
  brief:'The tray moves out at 1 m/s for 3 s, then returns at 0.5 m/s. The chute is at 2.75 m. A parcel starts at rest 0.7848 m above the tray. Find the release time for the return pass.',
  estimate:'The tray turns just 0.25 m beyond the chute. Its return takes half a second. A drop shorter than a meter should take less than half a second.',
  model:'Use uniform horizontal legs and free fall from rest under g = 9.81 m/s². Ignore drag and bounce. Count time from the start of tray travel.',
  steps:['The tray reaches 3 m at 3 s. It returns to 2.75 m at 3 + 0.25/0.5 = 3.5 s.','Fall time is √(2 × 0.7848 / 9.81) = 0.4 s. The unit under the root is seconds squared.','Open at 3.5 − 0.4 = 3.1 s. The tray is already on its way back.'],
  result:'A 3.1 s release puts the parcel on the tray at 3.5 s. At that instant the signed position is 2.75 m and the distance counter reads 3.25 m.',
  check:'Substitute 0.4 s in ½gt² to recover 0.7848 m. In the limit of zero drop height, release and arrival coincide.'
 },
 finish:{prompt:'A taller chute gives 0.60 s of free fall. The required return crossing is still at 3.50 s. When should the gate open?',unit:'s',answer:2.9,tolerance:.001,hint:'The tray may still be going out when the gate opens.',solution:'Release at 3.50 − 0.60 = 2.90 s. The parcel is in the air as the motor reverses.'},
 setup:d('A spring gives the parcel an initial downward speed u. Which equation now determines the time to fall through h?','h = ut + ½gt²','h = ½gt² for every launch speed','The initial velocity contributes ut before the acceleration term is added.','If gravity were zero, the spring would still carry the parcel down.'),
 reflect:'How would you confirm a return catch from the sign of the tray velocity at arrival?',
 takeaway:'Find the meeting time first. Then subtract the duration of the independent motion.',
 glossary:[['Acceleration','Rate of change of velocity, including its direction.'],['Free fall','Motion under gravity alone.'],['Interception','Two moving objects reaching a shared position at the same time.']]
}
] satisfies Guides
