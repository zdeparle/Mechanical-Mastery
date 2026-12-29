import {calc,fmt,one} from '../author'
import type {Checks} from './attach'

export default {
  '01-01-concept':({b})=>one(
    b?'The roller display accepts a length per unit time. Which entry is a suitable feed speed?':'A camera records four quantities during a belt test. Which one belongs in the belt speed column?',
    b?'36 cm/min':'24 mm/s',
    [[b?'36 cm':'24 mm','The tape length gives only how far. A speed also needs a time interval.','dimension'],
     [b?'36 min':'24 s','A clock reading can supply the denominator. It carries no length.','dimension'],
     [b?'36 cm/min²':'24 mm/s²','A second division by time describes a change of speed per unit time.','dimension']],
    'Say the unit aloud, including each division.',
    'Look for exactly one length unit divided by exactly one time unit.',
    b?'A feed of 36 cm/min advances 36 cm in one minute at steady speed. Dividing by minutes twice would give acceleration.':'At a steady 24 mm/s the belt advances 24 mm each second. Length, time and acceleration each need a separate channel.'),
  '01-01-exit':({b})=>{
    const end=b?14.9:13.4,start=b?5:6,t=b?1.8:2
    const speed=(end-start)/t
    return calc(
      'A shuttle travels steadily from the '+start+' m mark to the '+end+' m mark in '+t+' s. What speed should a display calibrated in kilometers per hour show?',
      'km/h',speed*3.6,[
        [speed/3.6,'A meter each second covers 3.6 km in an hour. Check the direction of the conversion.','inversion'],
        [speed,'The number gives meters per second. Apply both the time and distance changes for the display.','time-base'],
        [end/t*3.6,'The shuttle begins beyond the zero mark. Subtract the starting reading to get its travel.','calibration']],
      'Compute the distance covered in the timed interval.',
      'Find the meters traveled in 3600 seconds before changing meters to kilometers.',
      'The shuttle travels '+fmt(end-start)+' m at '+fmt(speed)+' m/s. Over an hour that rate covers '+fmt(speed*3600)+' m, so the display reads '+fmt(speed*3.6)+' km/h.',
      {label:'Display speed',min:0,assumptions:'The shuttle follows a straight scale in one direction. Treat the given readings as exact.'})
  },
  '01-02-debug':({b})=>{
    const F=b?41:25,V=b?9:24,s=b?-1:1
    const H=s*Math.sqrt(F*F-V*V)
    return calc(
      'A load cell senses a cable pull of '+F+' N. Its upward component is '+V+' N and the cable pulls '+(b?'left.':'right.')+' Find the signed horizontal component, right positive.',
      'N',H,[
        [s*(F-V),'The two perpendicular components form a right triangle. Their magnitudes do not add directly to the total pull.','axis'],
        [-H,'The magnitude fits the triangle. Check which way the cable pulls along the horizontal axis.','sign']],
      'Treat the total force as the hypotenuse of a right triangle.',
      'Subtract the squared upward component from the squared total. Take the root before applying the direction sign.',
      'The horizontal magnitude is √('+F+'² − '+V+'²) = '+Math.abs(H)+' N. Its direction gives a signed result of '+fmt(H)+' N.',
      {label:'Horizontal component',assumptions:'The cable lies in the vertical plane of the load cell. Its only components are the horizontal and upward projections.'})
  },
  '01-04-concept':({b})=>one(
    'A bead is launched upward on a vertical guide. At its highest position the camera freezes one frame. The camera counts '+(b?'down':'up')+' as positive. With g = 9.8 m/s², which pair gives velocity and acceleration at that instant?',
    b?'0 m/s and +9.8 m/s²':'0 m/s and −9.8 m/s²',
    [['Both velocity and acceleration are zero.','The bead stops only for an instant. Its weight is still acting.','velocity-acceleration'],
     [b?'0 m/s and −9.8 m/s²':'0 m/s and +9.8 m/s²','Gravity points down. Check the camera’s positive direction first.','sign'],
     [b?'+9.8 m/s and 0 m/s²':'−9.8 m/s and 0 m/s²','The quoted 9.8 is an acceleration magnitude. The bead has no vertical speed at the turn.','velocity-acceleration']],
    'Ask which motion quantity must pass through zero to reverse direction.',
    'Choose the sign of gravity on the camera axis separately.',
    'Velocity passes through zero while acceleration continues downward. The camera therefore records zero velocity and '+(b?'+9.8':'−9.8')+' m/s².',
    {assumptions:'A stationary camera observes a frictionless vertical guide. After launch only gravity acts along the guide. Ignore air drag.'}),
  '01-04-debug':({b})=>{
    const initial=b?-2.5:7,t=b?.4:.35,result=initial-9.8*t
    return calc(
      'An unrestrained package leaves a hook traveling '+(b?'down at 2.5':'up at 7')+' m/s. The package shares that velocity at release. A camera samples it '+t+' s later. Find the signed vertical velocity then.',
      'm/s',result,[
        [-9.8*t,'This accounts for the change since release. The hook had already given the package a vertical velocity.','initial-condition'],
        [initial+9.8*t,'Gravity reduces the signed upward velocity even when the package is already moving down.','sign']],
      'Choose the sign of the release velocity before adding gravity’s contribution.',
      'Use v = v₀ − gt with the camera’s upward-positive axis.',
      'Gravity changes the vertical velocity by '+fmt(-9.8*t)+' m/s. Adding that increment to '+initial+' m/s gives '+fmt(result)+' m/s.',
      {label:'Vertical velocity',assumptions:'Take upward as positive and g = 9.8 m/s². Neglect air drag. The package is still in free flight at the sample time.'})
  },
  '01-04-mixed':({b})=>one(
    'A padded carriage falls through air. A calibrated camera gives downward speeds of '+(b?'3, 6, 7 and 7.2':'2, 5, 10 and 17')+' m/s in four equally spaced frames. The model predicts a constant acceleration. Which finding would guide the next investigation?',
    b?'The speed gains shrink. Check for an upward resistance that grows with speed.':'The speed gains grow. Check for a changing drive force or another change in net force.',
    [['Move the zero of the time scale to the release frame.','Shifting every time by the same amount leaves each interval and each speed change untouched.','origin'],
     ['Reverse the positive direction on the speed plot.','Reversing the sign changes the direction of the increments without making them equal in magnitude.','sign'],
     ['Fit one new constant acceleration through the first and last points.','One fitted constant fixes the average but cannot reproduce unequal gains in equal times.','acceleration']],
    'Subtract successive speeds in time order.',
    'With equal frame spacing, equal changes in velocity would give equal interval accelerations.',
    b?'The gains are 3, 1 and 0.2 m/s. A growing resistance could explain the falling net acceleration. Check the force model before adjusting the clock origin.':'The gains are 3, 5 and 7 m/s. The downward acceleration grows. A shifted clock or a different constant acceleration cannot fit all four observations.',
    {assumptions:'Constant mass. All motion is downward during this record. The apparatus can apply forces in addition to weight. Treat the readings and frame intervals as exact.'}),
} satisfies Checks
