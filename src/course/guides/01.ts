import {decide as d,type Guides} from '../teaching'
export default [
{
 id:'01-01',objective:'Check a distance reading against a rough estimate and separate a scale error from a sensor fault.',
 encounter:'A tray crosses a short bench. The display says it has traveled 1,800 m. The drive is still ticking over at walking pace.',
 prediction:d('One encoder pulse should correspond to 1 mm. The tray moved just under two meters and the logger counted 1,800 pulses. What would you check first?','Which unit the display assigns to each pulse.','Whether the encoder is generating duplicate pulses.','A 1.8 m trip should produce 1,800 pulses at 1 mm per pulse. The count fits. Reading that number as meters magnifies the travel a thousandfold.','Use the tape as an independent check. How many 1 mm divisions would the tray cross in just under two meters?'),
 investigate:'Set the run time to 3 s and speed to 0.6 m/s. With the run at 100%, switch from Raw count as m to Raw count as mm, then Convert to m. Compare the panel with the tape. Repeat at 0.3 and 0.9 m/s.',
 explain:['The roller encoder turns rotation into a count. Calibration tells you what each count means. The number and its unit have to travel together.','With a constant speed, every second adds the same length. Multiply speed by run time to get a distance you can compare with the counter.','For three runs of 3 s each, speeds of 0.3, 0.6 and 0.9 m/s give travel of 0.9, 1.8 and 2.7 m. If a real encoder still disagrees after conversion, compare its reading with the tape at zero. A constant gap suggests a zeroing error. A gap that doubles with travel suggests a scale error.'],
 reason:d('After conversion the tape and encoder agree at three speeds. What does that support?','The distance scale over those runs','The ability to start a heavier tray without slip','Agreement supports the calibration under those conditions. It says little about a heavier tray or a faster start.','Which conditions did you actually change?'),
 example:{
  brief:'A belt runs at 0.75 m/s for 4 s without slip. The shaft encoder records 3,000 counts at one count per millimeter. Can the two readings both be right?',
  estimate:'One second moves the tray less than a meter. Four seconds should take it a few meters. Three kilometers would be wildly out of scale.',
  model:'Compare two routes to distance. Multiply constant speed by time, then multiply pulse count by length per pulse. Start the timer and zero the counter together.',
  steps:['Multiply the speed by the interval. (0.75 m/s)(4 s) = 3 m. The seconds cancel.','Convert counts to length. 3,000 counts × 1 mm/count = 3,000 mm.','Now cancel millimeters. 3,000 mm × (1 m / 1,000 mm) = 3 m. The conversion factor equals one.'],
  result:'Both instruments report 3.00 m. A display reading “3,000 m” has assigned the wrong unit to the raw channel.',
  check:'At 2 s the tape should show 1.50 m and the encoder 1,500 counts. Check the starting instant too. A scale error alone cannot put counts on a stationary, zeroed encoder.'
 },
 finish:{prompt:'A zeroed encoder reports 2,240 counts at 1 mm per count during a straight run. Give the travel in meters.',unit:'m',answer:2.24,tolerance:.001,hint:'Write 1,000 mm in the denominator of the conversion.',solution:'At one millimeter per count the counter measures 2,240 mm. Cancel millimeters in 2,240 mm × (1 m / 1,000 mm) = 2.240 m.'},
 setup:d('The replacement encoder gives four counts per millimeter. How do you convert n counts to meters?','Divide by 4 counts/mm, then by 1,000 mm/m.','Multiply by 4, then divide by 1,000.','Four counts now cover one millimeter. More counts are required for the very same travel.','Test the rule with four counts. It should give one millimeter.'),
 reflect:'A replacement panel reads 0.20 m too far after a one-meter run. What should it read after two meters if the fault is a fixed offset? What if the scale is wrong?',
 takeaway:'Estimate the size first. Then cancel units until the display and the physical measurement refer to the same quantity.',
 glossary:[['Calibration','The relationship between an instrument indication and a reference quantity.'],['Order of magnitude','A rough scale expressed in powers of ten.'],['Encoder','A sensor that reports position or motion as pulses or coded readings.']]
},
{
 id:'01-02',objective:'Resolve a belt velocity into signed components and predict where a tray will finish.',
 encounter:'A carton moves northeast. The packing station cares about how quickly it approaches the east wall. The speed printed on the motor drive is only part of the answer.',
 prediction:d('Turn a belt from northeast toward north at the same speed. What happens to the eastward rate?','It falls toward zero.','It grows as the belt points north.','At due north every bit of the velocity is northward. None carries the carton east.','Mark the starting point on an east–west ruler. How far along that ruler does the carton move in one second when the belt points due north?'),
 investigate:'Set the speed to 1.2 m/s. Move the heading from 30° to 90° and on to 120°. Read the east component at each stop. The motor has not changed speed.',
 explain:['Choose east as positive x and north as positive y. Measure the heading θ counterclockwise from east. Project the velocity arrow onto each axis. Its signed components are v cos θ to the east and v sin θ to the north.','At 1.2 m/s the east reading drops from about +1.04 m/s at 30° to zero at 90°. At 120° it reads −0.60 m/s. The tray is moving west as well as north, even though the length of the velocity arrow stays fixed.','Multiply each velocity component by the elapsed time to find that part of the displacement. Add the two signed changes to their respective starting coordinates to locate the tray. If the belt turns while running, a single heading cannot describe the entire trip.'],
 reason:d('A sensor reports vₓ = 0 while the tray keeps moving. Is that possible?','Yes. Travel due north or south has zero east component.','No. Zero on any axis means the tray stopped.','A tray moving north at 1.2 m/s can cross every mark on the north ruler while its east coordinate never changes.','Move the sensor to a north–south ruler. Would it see a change?'),
 example:{
  brief:'A straight belt runs at 1.6 m/s for 2 s at a heading of 120° counterclockwise from east. Find the displacement from the loading mark.',
  estimate:'Total travel is a bit over 3 m. The heading is northwest, closer to north. Expect a negative x and a larger positive y.',
  model:'Resolve the constant velocity in a fixed top view. The tray sticks to the belt.',
  steps:['cos 120° = −0.5 and sin 120° ≈ 0.8660. The east and north velocities are −0.80 and about +1.386 m/s.','Use the unrounded components. East displacement is 3.2 cos 120° = −1.60 m. North displacement is 3.2 sin 120° ≈ +2.771 m.'],
  result:'Place the receiving mark 1.60 m west and 2.77 m north of the start.',
  check:'The diagonal √(1.60² + 2.771²) ≈ 3.20 m agrees with (1.6 m/s)(2 s). At 90° the entire 3.20 m would go north, with no change on the east ruler.'
 },
 finish:{prompt:'An angled diverter holds a constant northward velocity component of 0.45 m/s for 3.2 s. How far north does the package move?',unit:'m',answer:1.44,tolerance:.001,hint:'The component already points along the requested axis. Which factor cancels the seconds in m/s?',solution:'Multiply the given north component by time. (0.45 m/s)(3.2 s) = 1.44 m.'},
 setup:d('A drawing now quotes the angle α west of north. At speed v, find the eastward component, taking east as positive.','−v sin α','v cos α','Draw α from north toward west. The leg opposite α has length v sin α. East is positive, so the westward leg contributes −v sin α.','At α = 0° the east component must vanish.'),
 reflect:'A diagonal fence stops the package. Which component of velocity shrinks the gap to the fence, the one along it or the one perpendicular to it?',
 takeaway:'A velocity component is the rate of progress along one named axis.',
 glossary:[['Vector','A quantity with a magnitude and direction.'],['Component','The signed amount of a vector along a specified unit direction.'],['Heading','The direction of travel measured from a stated reference.']]
},
{
 id:'01-03',objective:'Use a reversal to distinguish travel, displacement, instantaneous velocity and two kinds of average.',
 encounter:'A gate arms after the tray reverses. The operator can move the turnaround point between batches. The gate must open at the loading mark every time, using one sensor channel and one fixed threshold.',
 prediction:d('Which channel should tell the gate that the tray is back at its start?','The signed position channel','The accumulated distance counter','The loading mark always has the same coordinate. Move the turnaround point farther away and the wheels roll farther on both legs. A distance trigger would need a new setting.','Walk two steps out and two steps back. How many steps did you take? Where are you now?'),
 investigate:'Use 1 m/s out and 0.5 m/s back. Reverse at 2 s and end the recording at 6 s. Scrub to either side of the turn and compare the two velocity readings. Then look at the two cycle averages. Why do they stay fixed as you scrub?',
 explain:['Position tells you where the tray is on the ruler. Displacement is the final coordinate minus the initial one. Choose the outgoing direction as positive.','A short stretch of backward travel has negative displacement but positive length. Add signed stretches for net displacement. Add their lengths for total distance.','The live velocity switches from +1 m/s to −0.5 m/s. Our ideal switch shows the return velocity at the turn. A real motor needs time to reverse.','Average velocity divides displacement by the entire elapsed time. Average speed divides distance by that same time. Both cycle readings summarize all 6 s, even when you pause midway.'],
 reason:d('Can the average velocity be positive while the final velocity is negative?','Yes, if the return has not yet erased the outbound displacement.','No, the sign of the last leg sets the sign of the average.','Take a 3 m trip out followed by a 1 m return. The tray is moving left but still ends 2 m right of the origin. Its average velocity is positive.','Mark where the run started and where it ended. Ignore the direction arrow for a moment.'),
 example:{
  brief:'The tray moves east at 1.2 m/s for 2 s, then west at 0.8 m/s for 3 s. Find its average velocity and speed.',
  estimate:'The slower leg lasts longer. The distances look close, so expect little net progress despite several meters of travel.',
  model:'Treat each leg as uniform and take east as positive. Ignore the short turnaround time.',
  steps:['Each rectangle on the velocity plot has units of (m/s) × s. The first contributes (+1.2 m/s)(2 s) = +2.4 m. The second contributes (−0.8 m/s)(3 s) = −2.4 m.','The signed sum is 0 m. Adding lengths gives 2.4 + 2.4 = 4.8 m.','Divide by 2 s + 3 s = 5 s. Mean velocity is 0 m / 5 s = 0 m/s. Mean speed is 4.8 m / 5 s = 0.96 m/s.'],
  result:'The tray is back at the loading mark. A belt maintenance counter should still log the full 4.8 m.',
  check:'The 0.96 m/s average speed lies between 0.8 and 1.2 m/s. A simple average of 1 m/s gives too much weight to the shorter, faster leg. As the time on that leg shrinks to zero, the mean speed approaches 0.8 m/s.'
 },
 finish:{prompt:'A tray finishes 1.2 m west of its starting mark after 6 s. East is positive. Give the signed average velocity.',unit:'m/s',answer:-.2,tolerance:.001,hint:'Place the final coordinate on the west side of zero.',solution:'The displacement is −1.2 m. Divide by the full 6 s to get −0.20 m/s.'},
 setup:d('A tray now waits 2 s between the outward and return legs. What changes in the calculation of average speed over one complete cycle?','Use the same distance and add 2 s to elapsed time.','Exclude the pause because the wheel count did not change.','The waiting interval is part of the cycle. No extra distance is covered during it.','Would a waiting customer receive the next tray at the same time?'),
 reflect:'Which signal would you log to trigger a fixed gate and which would you use to schedule a belt replacement?',
 takeaway:'At the turn, velocity changes sign. Position starts to fall while the distance counter keeps climbing.',
 glossary:[['Displacement','Final position minus initial position.'],['Average velocity','Displacement divided by the elapsed time.'],['Average speed','Total path length divided by the elapsed time.']]
},
{
 id:'01-04',objective:'Time the release of a falling parcel to intercept a tray on the correct leg of its motion.',
 encounter:'A chute stands over the 2.75 m mark. The tray passes below twice. Aim to land a parcel on the center of the tray as it returns. The gate releases the parcel from rest. Ignore air resistance.',
 prediction:d('Raise the chute without changing the tray motion. To catch the same pass, what must the gate do?','Release earlier.','Wait longer before opening.','The tray reaches the chute at the same instant. More air time means less waiting time.','Mark the fixed arrival time on a clock. Which way must the start of a longer fall move?'),
 investigate:'Keep the reversal at 3 s, the outgoing speed at 1 m/s and the return at 0.5 m/s. At 1.22625 m of drop, try releases at 2.25 and 3 s. At each arrival, compare Path counter with Signed encoder. Which channel shows 2.75 m on both passes?',
 explain:['The vertical fall and the horizontal tray motion share a clock. The parcel begins with zero vertical speed and picks up 9.81 m/s of downward speed each second. The average speed during the fall is half its final speed.','Over a fall lasting t seconds, the final speed is gt. Multiply the mean speed ½gt by t to get the drop ½gt². Take the positive root for the fall time, then subtract it from the intended arrival time.','Take the run at 1 m/s out for 3 s and 0.5 m/s back. The tray passes the chute at 2.75 s and again at 3.50 s. The path counter reads 2.75 m on the way out and 3.25 m on the way back. Check the direction at arrival. Depending on the drop height, the gate may have to open before the tray reverses.'],
 reason:d('Why does doubling the drop height increase fall time by less than a factor of two?','The parcel covers later distances at a higher speed.','The parcel starts the taller fall with more speed.','Both drops start from rest. On the taller drop the parcel reaches the halfway mark already moving. Since distance grows as time squared, twice the height takes √2 times as long.','Compare the first and second tenths of a second after release.'),
 example:{
  brief:'From the zero mark the tray moves out at 1 m/s for 3 s, then returns at 0.5 m/s. The chute is at 2.75 m. A parcel starts at rest 0.7848 m above the tray. Find the release time for the return pass.',
  estimate:'The tray turns just 0.25 m beyond the chute. Its return takes half a second. A drop shorter than a meter should take less than half a second.',
  model:'Use uniform horizontal legs and free fall from rest under g = 9.81 m/s². Ignore drag and bounce. Count time from the start of tray travel.',
  steps:['The tray reaches 3 m at 3 s. It returns to 2.75 m at 3 + 0.25/0.5 = 3.5 s.','Measure from the parcel bottom to the tray surface. Fall time is √(2 × 0.7848 m / 9.81 m/s²) = 0.4 s. The units under the root reduce to s².','Open at 3.5 − 0.4 = 3.1 s. The tray is already on its way back.'],
  result:'A 3.1 s release puts the parcel on the tray at 3.5 s. At that instant the signed position is 2.75 m and the distance counter reads 3.25 m.',
  check:'Substitute 0.4 s in ½gt² to recover 0.7848 m. In the limit of zero drop height, release and arrival coincide.'
 },
 finish:{prompt:'The tray reverses at 3 s and reaches the chute again at 3.50 s. A parcel takes 0.60 s to drop. How long after the tray starts should the gate open?',unit:'s',answer:2.9,tolerance:.001,hint:'The tray may still be going out when the gate opens.',solution:'Release at 3.50 s − 0.60 s = 2.90 s. By the 3 s turn the parcel has fallen for 0.10 s and still has 0.50 s to go.'},
 setup:d('Take downward as positive. A spring gives the parcel initial speed u downward. Under gravity alone, which equation gives the time to fall through h?','h = ut + ½gt²','h = ½(u + gt)t','The mean speed is halfway between u and u + gt. Halving only the final speed would omit half the contribution from the spring.','If gravity were zero, the spring would still carry the parcel down.'),
 reflect:'How would you confirm a return catch from the sign of the tray velocity at arrival?',
 takeaway:'Find the meeting time first. Then subtract the duration of the independent motion.',
 glossary:[['Acceleration','Rate of change of velocity, including its direction.'],['Free fall','Motion under gravity alone.'],['Interception','Two moving objects reaching a shared position at the same time.']]
}
] satisfies Guides
