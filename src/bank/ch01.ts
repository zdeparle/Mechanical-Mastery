import {withChecks} from './checks/attach'
import variations from './checks/variations01'
import reviews from './checks/reviews01'
import checks,{followups} from './checks/ch01'
import { projectileY, radians } from '../rigs/physics'
import { book, twoApplications, examRetake, diagnosticPair, laterRecord, practiceRetake, apparatus, calc, fmt, many, match, one, order, plot, sketch, table, vector } from './author'
import type { Chapter } from './author'

const physics='https://openstax.org/books/university-physics-volume-1/pages/'
const units=book(physics+'1-3-unit-conversion','Use the stated nominal values and SI prefix definitions. Ignore measurement uncertainty unless specified.',{
  diagnostic: ({b})=>one(
    b?'Which reading could describe how fast a belt moves past a scanner?':'Which measurement describes the rate a parcel crosses the floor?',
    b?'35 cm/s':'1.2 m/s',
    [[b?'35 cm':'1.2 m','A ruler gives a distance. Speed also needs the time taken to cover it.','dimension'],
     [b?'35 s':'1.2 s','A timer alone cannot distinguish two parcels covering different distances in the same interval.','dimension'],
     [b?'35 cm/s²':'1.2 m/s²','This describes how speed or direction changes. Count the time factors.','dimension']],
    'Decide which quantity belongs in the numerator.',
    'Speed is distance traveled divided by elapsed time.',
    'Dividing a length by a time gives speed. A second time factor in the denominator instead describes acceleration.'),
  concept:twoApplications(({b})=>one(
    b?'A sensor display changes from seconds to milliseconds. The delay stays fixed. What happens to the displayed number?':'A caliper changes from meters to millimeters while still gripping the same block. What happens to the number?',
    'It grows by a factor of 1000.',
    [['It falls by a factor of 1000.','A shorter unit fits more times into the same measured quantity.','inversion'],
     ['It stays the same.','The physical quantity stays fixed. The display now counts smaller units.','quantity-unit'],
     ['It grows by a factor of 100.','A factor of 100 belongs to centi. Check the scale for milli.','prefix']],
    'The numerical reading times the unit must stay constant.',
    'The prefix milli means one thousandth.',
    'The new unit is one thousandth as large. It takes 1000 times as many of them to represent the same physical quantity.'), ()=>one(
    'A controller changes a time display from milliseconds to seconds. The recorded event is unchanged. What happens to the displayed value?',
    'It becomes one thousandth as large.',
    [['It stays fixed.','The same duration spans fewer of the larger time units.','quantity-unit'],
     ['It grows a thousand times.','That would describe changing seconds into milliseconds. Check which unit now fills the display.','inversion'],
     ['It becomes one sixtieth as large.','Sixty relates minutes and seconds. Here both entries use seconds with different prefixes.','time-base']],
    'Ask how many milliseconds fit in one second.',
    'A delay of 1000 milliseconds should read 1 second.',
    'Divide the old count by 1000. Each new display unit represents a thousand old units, so the actual duration stays fixed.')),
  apply: ({pick})=>{
    const mm=pick(600,450,720,540,360), ms=pick(250,300,400,600,120)
    return calc(
      `A camera records a parcel crossing ${mm} mm in ${ms} ms. Find its mean speed in meters per second.`,'m/s',mm/ms,
      [[mm/ms/1000,'Converting only the length leaves milliseconds in the denominator. Express the duration in seconds as well.','prefix'],
       [mm/ms*1000,'This result fits millimeters per second. Express the camera distance in meters too.','prefix']],
      'Convert both sensor readings before dividing.',
      'Divide each reading by 1000. Notice how the two scale factors cancel in the quotient.',
      `${mm/1000} m / ${ms/1000} s = ${fmt(mm/ms)} m/s. A millimeter per millisecond has the same size as a meter per second.`,
      {min:0,label:'Mean speed'})
  },
  debug:twoApplications(({pick})=>{
    const n=pick(50,80,20,35)
    return one(
      `A square label measures ${n} mm on each side. A report converts ${n*n} mm² to ${fmt(n*n/1000)} m². What went wrong?`,
      'Both side lengths need conversion, so divide the area by a million.',
      [['The number is already right.','A square meter contains 1000 rows of millimeter squares, each with 1000 columns.','area-scale'],
       ['Multiply the area by 1000 instead.','A square meter covers many square millimeters. The same label needs a smaller number in square meters.','inversion'],
       ['Divide by a billion because the label is a physical object.','A third factor of length would convert volume. Here only width and height enter the area.','dimension']],
      'Convert each side to meters and multiply.',
      'Squaring a length also squares the conversion factor.',
      `The label covers (${n/1000} m)² = ${fmt((n/1000)**2)} m². Each factor of length contributes a factor of 1/1000.`,{purpose:'interpretation'})
  }, ({pick})=>{
    const side=pick(20,30,40), answer=side**3/1000
    return calc(
      `A dispenser fills a cube with internal edge ${side} mm. A worksheet reports ${side**3} mL by cubing the edge reading. What volume should it report?`,
      'mL',answer,[
        [side**3,'Cubing the millimeter reading gives cubic millimeters. Each milliliter contains a thousand of them.','volume-scale'],
        [side**3/10,'Changing just one edge leaves the other two lengths in millimeters. Convert all three.','dimension']],
      'First express one edge in centimeters.',
      'One cubic centimeter holds one milliliter. Cube the converted edge.',
      `The edge is ${side/10} cm. Multiplying three such edges gives ${answer} cm³, or ${answer} mL.`,
      {purpose:'interpretation',label:'Corrected volume',min:0})
  }),
  exit: ({pick})=>{
    const t=pick(120,90,150,180), v=pick(18,12,24,30)
    return calc(
      `A brake closes ${t} ms after the photoeye trips. A package keeps moving at ${v} m/min until then. How many millimeters does it travel before braking begins?`,
      'mm',v*t/60,[
        [v*t,'This treats the speed reading as meters per second. The belt specification is per minute.','time-base'],
        [v*t/60000,'That distance is in meters. Check the requested display unit.','scale'],
      ],
      'First find meters traveled in one second.',
      'Multiply v/60 by t/1000. The product is in meters.',
      `${v} m/min = ${fmt(v/60)} m/s. In ${t/1000} s the parcel travels ${fmt(v*t/60000)} m or ${fmt(v*t/60)} mm. This is travel before the brake engages.`,
      {min:0,label:'Travel'})
  },
  transfer:twoApplications(({pick})=>{
    const pixels=pick(120,200,80,250), dist=pick(48,150,20,75), count=pick(36,40,72,60)
    return calc(
      `A robot camera sees a reference strip ${dist} mm long spanning ${pixels} pixels. A loose connector in the same plane lies ${count} pixels to the right of its target. How far apart are their centers in mm?`,
      'mm',dist*count/pixels,[
        [pixels*count/dist,'Track which ratio converts a pixel count into a physical distance.','inversion'],
        [count,'The strip spans different counts of pixels and millimeters. Use its measured scale before reporting distance.','calibration'],
      ],
      'Find the span represented by one pixel at the object plane.',
      'Use the known length over the calibration pixel count so that pixels cancel.',
      `The scale is ${fmt(dist/pixels)} mm/pixel. Multiply by ${count} pixels to obtain ${fmt(dist*count/pixels)} mm. A change of depth could invalidate this calibration.`,
      {min:0,label:'Separation',assumptions:'Uniform image scale. The camera looks squarely at the plane. Ignore lens distortion.'})
  }, ({pick})=>{
    const rate=pick(4.8,6,7.2,9), area=pick(.5,.8,.6,.5), v=rate*1000/(60*area)
    return calc(
      `A sealant nozzle delivers ${rate} mL/min. The finished bead needs a cross section of ${area} mm². What speed in mm/s should the moving sheet maintain?`,
      'mm/s',v,[
        [v*60,'That length passes the nozzle in a minute. The drive displays travel in one second.','time-base'],
        [v/1000,'The area is in square millimeters. One milliliter fills a cube with sides of 10 mm.','volume-scale'],
        [v*area**2,'A wider bead uses more material per millimeter. At a fixed delivery rate the sheet must move slower.','inversion']],
      'Imagine laying down one second of sealant. How long a bead can that volume fill?',
      'Multiply area in mm² by travel in mm. Compare that volume with the pump delivery in mm³.',
      `Each second supplies ${fmt(rate*1000/60)} mm³. Each millimeter of bead consumes ${area} mm³. The sheet should move at ${fmt(v)} mm/s. Doubling the bead area would halve that speed.`,
      {label:'Sheet speed',min:0,assumptions:'Uniform bead, steady pump and sheet, negligible shrinkage. All sealant stays on the sheet. One milliliter equals one cubic centimeter.'})
  }),
  test1: ({b,pick})=>{
    const L=pick(1.5,1.35,2.4,1.8), s=b?450:300
    return calc(
      b?'Use the belt log to express the marker speed in kilometers per hour.':
        `A marker advances ${L} m every ${s} ms. The service menu expects km/h. What value belongs there?`,
      'km/h',L*3600/s,[
        [L*1000/s,'That gives meters per second. The menu has a different length and time scale.','time-base'],
        [L*1000/s/3.6,'Try converting a one-meter-per-second speed to meters covered in one hour.','inversion']],
      'Convert the elapsed time to seconds first.',
      'Each meter per second represents 3600 meters or 3.6 km in an hour.',
      `The measured speed is ${L}/${s/1000} ≈ ${fmt(L*1000/s)} m/s. Multiply by 3.6 for ${fmt(L*3600/s)} km/h.`,
      {label:'Marker speed',min:0,...(b?{figure:table(['Elapsed time (ms)','Travel (m)'],[[0,0],[s,L]],'Two observations from the belt encoder.')}:{})})
  },
  test2: ({b,pick})=>{
    const loads=pick(48,36,72,60), mass=b?180:250
    return one(
      b?'The feeder runs continuously. Which estimate of total mass over an hour fits this sample?':
        `A feeder passes ${loads} parts every minute. Each part is about ${mass} g. Which estimate of total mass in one hour fits a continuous shift?`,
      `About ${Math.round(loads*mass*.06)} kg`,
      [[`About ${fmt(loads*mass/1000)} kg`,'This is the mass in one minute. Extend the estimate through the full hour.','time-base'],
       [`About ${Math.round(loads*mass*60)} kg`,'This total counts grams. The scale reports kilograms, each containing 1000 g.','prefix'],
       [`About ${Math.round(loads*mass*.006)} kg`,`Round to ${10*Math.round(loads/10)} parts per minute at about ${b?'a fifth':'a quarter'} of a kilogram each. Estimate the hourly mass from that.`,'scale']],
      'Estimate kilograms per minute before scaling to the shift.',
      'Multiply the part count by 60 for the hour, then by kilograms per part.',
      `${loads} × 60 parts × ${mass/1000} kg/part gives about ${Math.round(loads*mass*.06)} kg. The supplied mass is approximate, so a long decimal would imply false precision.`,
      {purpose:'model',source:physics+'1-5-estimates-and-fermi-calculations',...(b?{figure:table(['Sample duration','Count','Nominal mass'],[['1 min',loads,'180 g/part']],'One-minute production sample.')}:{})})
  },
  mixed: ({b})=>match(
    `The ${b?'sorter’s':'test track’s'} recorder lost its field labels. Pair the unit with the physical quantity it can report.`,
    [[b?'mm/s':'m/min','Speed'],[b?'μs':'ms','Delay'],[b?'cm²':'mm²','Area'],[b?'m/s²':'mm/s²','Acceleration']],
    'Speed needs a length as well as a duration.',
    'Inspect powers and denominators before looking at the prefixes.',
    'Two lengths give area. Dividing a speed by another time gives acceleration.',
    'Speed has units of length per time, delay has units of time, area is squared length and acceleration is length per time squared. Prefixes change the scale.'),
  exam: ({pick})=>{
    const density=pick(800,950,1200,750), V=pick(240,360,125,640)
    return calc(
      `A metering cell dispenses ${V} cm³ of oil with a density of ${density} kg/m³. What mass should the scale register in grams?`,'g',density*V/1000,
      [[density*V,'One cubic centimeter is a millionth of a cubic meter. Convert the volume before converting the final mass to grams.','volume-scale'],
       [density*V/1e6,'Your result may still be in kilograms. Check the scale display.','prefix']],
      'Density times volume gives mass if the volume units cancel.',
      'There are 100³ cubic centimeters in one cubic meter.',
      `Convert the dose to ${fmt(V/1e6)} m³ and multiply by ${density} kg/m³. That is ${fmt(density*V/1e6)} kg or ${fmt(density*V/1000)} g.`,
      {min:0,label:'Dose mass'})
  },
})

const plane='Use a fixed floor frame, positive x to the right and positive y up the page. Angles increase counterclockwise from +x unless stated.'
const vectors=book(physics+'2-2-coordinate-systems-and-components-of-a-vector',plane,{
  diagnostic:diagnosticPair(({b})=>one(
    `A parcel moves ${b?'down and right':'up and left'} across the camera view. What are the signs of its (x, y) displacement?`,
    b?'(+, −)':'(−, +)',
    [[b?'(−, +)':'(+, −)','These signs point along the return path. Read from the original tail to the head.','reverse'],
     ['(+, +)','A magnitude is nonnegative, but each projection has its own sign.','sign'],
     ['(−, −)','One coordinate increases. Trace the arrowhead relative to the tail.','sign']],
    'Compare the arrow’s tail and head on each axis separately.',
    'Right is positive x. Up is positive y.',
    b?'The rightward component increases x while the downward component decreases y, giving (+, −).':'Travel to the left decreases x while upward travel increases y, giving (−, +).'),({b})=>one(
    `A tracker places the center of a parcel ${b?'below and left of':'above and right of'} its starting mark. What are the signs of its (x, y) displacement?`,
    b?'(−, −)':'(+, +)',
    [[b?'(+, +)':'(−, −)','These signs would bring the parcel back to its starting mark. Which point is the destination?','reverse'],
     ['(+, −)',b?'The center moves left. Check the sign of the first component.':'The center moves up. Check the sign of the second component.','sign'],
     ['(−, +)',b?'The center moves down. Check the sign of the second component.':'The center moves right. Check the sign of the first component.','sign']],
    'Use the starting mark as an origin and compare the final center with that mark.',
    'Report the horizontal change first and the vertical change second.',
    b?'Left is negative x and down is negative y. Both changes are negative, giving (−, −).':'Right is positive x and up is positive y. Both changes are positive, giving (+, +).')),
  concept:twoApplications(({b})=>one(
    `A nonzero vector rotates ${b?'90°':'180°'} in the plane while its tail remains fixed. What must stay the same?`,
    'The magnitude of the vector',
    [['Both signed components','Try rotating an arrow that starts along +x and compare its horizontal projection before and after.','axis'],
     ['The angle to the original x axis','Measure the direction twice using the same axis.','angle'],
     ['The sum of the signed components','Test the component sum for an arrow initially pointing upward. A turn can change that sum.','sum']],
    'Think of a rigid ruler pivoting about one end.',
    'The squared projections add to the squared length.',
    'The tip sweeps a circle at constant radius. Its coordinates change, but the square root of x² + y² remains fixed.'), ()=>one(
    'A compass display keeps the same physical arrow but turns both coordinate axes through 180°. Which component rule describes the new reading?',
    'Reverse both signs.',
    [['Keep both components unchanged.','The arrow is fixed in the room. Both positive measuring directions have turned around.','frame'],
     ['Exchange x and y.','A half-turn keeps each axis parallel to its former direction.','axis'],
     ['Reverse only x.','Check where the positive y direction points after the same half-turn.','sign']],
    'Mark one point on each positive axis before turning the display.',
    'Project the same arrow onto the reversed x and reversed y directions.',
    'The new basis vectors point opposite their originals. Both signed projections change sign. A zero component remains zero and the physical arrow stays fixed.')),
  apply: ({pick})=>{
    const m=pick(8,12,10,20,15), a=pick(30,120,240,330)
    const x=m*Math.cos(radians(a)), y=m*Math.sin(radians(a))
    return vector(
      `A diverter nudges a package ${m} cm at ${a}°. Resolve the motion into signed x and y displacements.`,
      [['x','cm',x],['y','cm',y]],[
        [[y,x],'The horizontal projection lies beside the angle measured from +x. The vertical projection lies opposite it.','angle'],
        [[x,-y],'Check whether the arrow ends above or below its tail.','sign'],
        [[-x,y],'Check whether the arrow ends to the left or right of its tail.','sign']],
      'Mark the quadrant before touching the calculator.',
      'Use x = r cos θ and y = r sin θ in degree mode.',
      `The components are ${m} cos(${a}°) ≈ ${fmt(x)} cm and ${m} sin(${a}°) ≈ ${fmt(y)} cm. Squaring and adding recovers ${m*m} cm².`)
  },
  debug: ({pick})=>{
    const x=pick(3,5,6,8), y=pick(4,12,8,15), d=Math.hypot(x,y)
    return one(
      `A robot travels ${x} m left then ${y} m up. Its dashboard reports a straight-line offset of ${x+y} m from the start. Which reading should replace that offset?`,
      `${d} m`,
      [[`${x+y} m`,'This totals both legs. The straight line between their endpoints takes a shorter diagonal route.','path'],
       [`${y-x} m`,'The moves lie along perpendicular axes. A move upward cannot cancel travel to the left.','axis'],
       [`${d*d} m`,'The sum of squares has units of area. A final square root restores units of length.','dimension']],
      'Draw a direct arrow from the start to the finish.',
      'The two legs form perpendicular sides of a right triangle.',
      `The offset magnitude is √((−${x})² + ${y}²) = ${d} m. The longer value ${x+y} m is the distance along the route.`,
      {purpose:'interpretation'})
  },
  exit: ({pick})=>{
    const x=pick(12,18,9,15), y=pick(7,5,4,11), u=pick(-3,-4,-6,-2), v=pick(4,2,7,3)
    return vector(
      `A pick head starts at (${x}, −${y}) mm. Its intended drop point is (${u}, ${v}) mm. What signed displacement should the controller command?`,
      [['Δx','mm',u-x],['Δy','mm',v+y]],[
        [[x-u,-y-v],'This would command a return trip. Subtract start from target on each axis.','reverse'],
        [[u,v],'These are the target coordinates. The head already has a nonzero position before moving.','origin'],
        [[u-x,v-y],'The starting y coordinate is negative. Subtracting its signed value adds its magnitude.','sign']],
      'Draw the arrow tail at the current position.',
      'Subtract the starting coordinate separately on each axis.',
      `Δx = ${u} − ${x} = ${u-x} mm and Δy = ${v} − (−${y}) = ${v+y} mm. Add both changes to the start to check the destination.`)
  },
  transfer:twoApplications(({pick})=>{
    const drift=pick(.3,.4,.6,.5), speed=pick(.5,.6,.8,1.2)
    return vector(
      `A camera dolly runs on a platform sliding right at ${drift} m/s. The director wants the camera to move straight up the picture at ${speed} m/s relative to the floor. What (x, y) velocity should the dolly have relative to the platform?`,
      [['Dolly x','m/s',-drift],['Dolly y','m/s',speed]],[
        [[0,speed],'That command neglects the motion of the platform under the dolly.','reference'],
        [[drift,speed],'An additional rightward speed reinforces the platform motion. The dolly’s horizontal component must instead cancel it.','sign']],
      'Start by making the net horizontal speed zero.',
      'Add dolly-relative and platform velocities to get floor velocity.',
      `The platform contributes (${drift}, 0) m/s. The dolly must supply (−${drift}, ${speed}) m/s so the floor sees exactly (0, ${speed}) m/s.`,
      {assumptions:plane+' The platform translates without rotating.'})
  }, ({pick})=>{
    const x=pick(70,55,80,90), y=pick(30,42,45,15), dx=pick(18,27,30,44), dy=pick(8,13,9,11)
    return vector(
      'A shipyard scanner locates the crane hook and lifting eye in one overhead view. What signed x and y command brings the hook directly over the eye?',
      [['Command x','mm',-dx-x],['Command y','mm',dy-y]],[
        [[dx+x,y-dy],'Those components point from the eye to the hook. Check which object moves.','reverse'],
        [[-dx,dy],'The hook starts away from the scanner origin. Subtract its starting coordinates.','origin'],
        [[dx-x,dy-y],'The eye lies left of the datum while the hook lies right. The horizontal travel crosses zero.','sign']],
      'Draw the displacement with its tail at the hook.',
      'Subtract the starting coordinate from the target on each axis. Crossing the datum can make the trip longer than either coordinate.',
      `The command is (${-dx} − ${x}, ${dy} − ${y}) mm, or (${-dx-x}, ${dy-y}) mm. Adding it to the starting point reproduces the eye position.`,
      {figure:table(['Point','x (mm)','y (mm)'],[['Hook',x,y],['Eye',-dx,dy]],'Overhead coordinates on a fixed grid.'),assumptions:plane+' Both positions use one fixed datum. Ignore swing.'})
  }),
  test1: ({b,pick})=>{
    const dx=pick(4,6,8,12), m=dx*1.25, dy=(b?-1:1)*dx*.75
    return calc(
      b?'The tracker lost its y channel. Recover the signed y velocity from the remaining readings and direction.':
        `A marker moves upward and to the right at ${m} m/s. Its rightward component is ${dx} m/s. Recover the signed upward component.`,
      'm/s',dy,[
        [-dy,'Squaring loses the sign. Check the logged direction before choosing a root.','sign'],
        [(b?-1:1)*(m-dx),'Subtract squared components before taking the root. A diagonal is shorter than two perpendicular legs added together.','axis']],
      'The full speed sets the hypotenuse of a velocity triangle.',
      'Solve vᵧ² = v² − vₓ² and choose the sign from the direction.',
      `The missing magnitude is √(${m}² − ${dx}²) = ${Math.abs(dy)} m/s. The marker moves ${b?'downward':'upward'}, giving vᵧ = ${dy} m/s.`,
      {label:'Velocity y',...(b?{figure:table(['Speed','x component','Direction'],[[m+' m/s',dx+' m/s','Down and right']],'Recovered tracker channels.')}:{})})
  },
  test2: ({b,pick})=>{
    const n=pick(40,60,30,80), a=b?60:30
    const F=n/Math.cos(radians(a))
    return calc(
      b?'A guide rail needs the specified rightward force. Find the required total cable tension from its direction and the guide requirement.':
        `A rope runs 30° above a horizontal track. Its rightward pull must be ${n} N. What tension must the rope carry?`,
      'N',F,[
        [n*Math.cos(radians(a)),'The horizontal pull is only a component of the cable tension. The full tension must be at least that large.','inversion'],
        [n/Math.sin(radians(a)),'The angle runs from the horizontal to the cable. The adjacent leg is the horizontal projection.','angle']],
      'Sketch the full tension along the cable.',
      'The horizontal projection is T cos θ. Isolate T.',
      `T = ${n} N / cos(${a}°) ≈ ${fmt(F)} N. The full tension exceeds the required horizontal component.`,
      {label:'Tension',min:0,...(b?{figure:table(['Angle above +x','Required x force'],[['60°',n+' N']],'Cable and guide requirement.')}:{})})
  },
  mixed:twoApplications(({b})=>many(
    `A return stroke must exactly reverse the nonzero vector ${b?'(−5, 2)':'(2, −3)'} cm. Which operations work? Select all that apply.`,
    ['Negate both components.','Rotate the original direction 180° at fixed length.'],
    [['Swap the components.','Swap the entries and add them to the original vector. A true reversal leaves zero on each axis.','axis'],
     ['Negate the longer component only.','Even the shorter component must return to its starting coordinate.','sign']],
    'The outward and return vectors must add to the zero vector.',
    'An opposite arrow has equal length and the opposite sign on every nonzero axis.',
    'Changing both signs gives the additive inverse. A half turn does the same thing geometrically. Swapping coordinates or reflecting just one component leaves residual travel.'), ()=>many(
    'A diagonal move starts at the origin. Its endpoint is reflected across the horizontal axis. Both components were nonzero. Which quantities keep their original values?',
    ['Signed horizontal component','Length of the move'],
    [['Signed vertical component','The endpoint crosses to the opposite side of the horizontal axis.','sign'],
     ['Direction angle measured counterclockwise from +x','The reflected arrow lies in a different quadrant. Its directed angle changes.','angle']],
    'Drop a vertical line between the original and reflected endpoints.',
    'The new endpoint is (x, −y). Compare the squared lengths.',
    'Reflection leaves the horizontal coordinate in place. Reversing the sign of y leaves x² + y² unchanged, so length stays fixed too.')),
  exam: examRetake(({b,pick})=>{
    const i=laterRecord(pick,'paired')
    if(i>=3){
      const rows:[string,number,number][]=i===3
        ? b?[['A',-6,-4],['B',4,5],['C',7,0]]:[['A',-5,-5],['B',4,4],['C',6,0]]
        : b?[['A',8,1],['B',-4,-8],['C',6,6]]:[['A',9,1],['B',-7,-7],['C',5,8]]
      const [winner,horizontal,positive]=i===3?['A','C','B']:['B','A','C']
      const squares=rows.map(([,x,y])=>x*x+y*y)
      return one(
        'An overhead tracker reports offsets from the same starting mark. Which frame shows the greatest straight-line separation from that mark?',
        'Frame '+winner,
        [['Frame '+horizontal,'This is the largest horizontal shift. Include the vertical shift before comparing distances.','axis'],
         ['Frame '+positive,'The two positive components add to the largest signed sum. A negative component also contributes to the length.','sign'],
         ['All three are equally far.','Check whether the squared lengths agree, including the frame with two negative readings.','magnitude']],
        'Put the starting mark at the origin. A tracker can move away from it along either negative axis.',
        'Compare x² + y² for each pair. A larger sum means a longer diagonal.',
        `The squared distances at A, B and C are ${squares.join(', ')} cm², respectively. Both components at ${winner} are negative. Their squares give the largest sum.`,
        {purpose:'interpretation',figure:table(['Frame','Δx (cm)','Δy (cm)'],rows,'Three measured offsets.')})
    }
    const x=[1,3,2][i], y=[4,7,5][i], t=b?-1:1
    return one(
      `An overhead tracker reports offsets from the same starting mark. Which frame shows the greatest straight-line separation from that mark?`,
      'Frame C',
      [['Frame A','A large horizontal coordinate alone may still give a short diagonal. Compare squared lengths.','axis'],
       ['Frame B','Inspect both components, even if one is negative.','sign'],
       ['All three are equally far.','Use the same origin and compare x² + y². The greatest sum gives the longest straight-line separation.','magnitude']],
      'You only need a ranking. Square roots preserve order for nonnegative values.',
      'Add the squared offsets in each row.',
      `Frame A gives ${y*y} cm². B gives ${x*x+(y-1)**2} cm². C gives ${x*x+y*y} cm², the largest squared distance.`,
      {purpose:'interpretation',figure:table(['Frame','Δx (cm)','Δy (cm)'],[['A',t*y,0],['B',-x,y-1],['C',x,-t*y]],'Three measured offsets.')})
  }, ({pick})=>{
    const i=laterRecord(pick,'paired')
    if(i>=3){
      const rows:[string,number,number][]=i===3
        ? [['Target',20,16],['A',17,12],['B',19,22],['C',26,15]]
        : [['Target',16,22],['A',18,15],['B',9,20],['C',11,26]]
      const [winner,closeX,closeY]=i===3?['A','B','C']:['C','A','B']
      const [,x,y]=rows[0]
      const squares=rows.slice(1).map(([,u,v])=>(u-x)**2+(v-y)**2)
      return one(
        'A positioning controller reports the target and three actual stops in one coordinate frame. Which stop misses the target by the least straight-line distance?',
        'Stop '+winner,
        [['Stop '+closeX,'That stop nearly matches the target x. Measure its miss in y as well.','component'],
         ['Stop '+closeY,'That stop nearly matches the target y. Check the horizontal miss in the same units.','component'],
         [closeX+' and '+closeY+' tie for closest.','Those stops miss by equal amounts. Compare the third squared error with either of them.','ranking']],
        'Use the target coordinates as a new origin before measuring any distance.',
        'Subtract the target from each stop, component by component. Square each difference and add the two squares.',
        `The squared misses for A, B and C are ${squares.join(', ')} mm², respectively. The smallest belongs to ${winner}. The other two form a tie farther away.`,
        {purpose:'interpretation',figure:table(['Record','x (mm)','y (mm)'],rows,'Target and three measured stop coordinates.')})
    }
    const k=[1,2,3][i]
    return one(
      'A positioning controller reports the target and three actual stops in one coordinate frame. Which stop misses the target by the least straight-line distance?',
      'Stop B',
      [['Stop A','The x error is small there. Include the vertical miss when comparing squared distances.','component'],
       ['Stop C','The height nearly matches at C. Compare both components after subtracting the target coordinates.','component'],
       ['A and C tie for closest.','Those two misses are equal in length. Compare their common value with the remaining reading.','ranking']],
      'Take the target as a temporary origin.',
      'Subtract target x and y separately, square each error and add. The smallest sum gives the smallest distance.',
      `At A and C the squared errors are ${26*k*k} mm². At B the two errors are ${3*k} and ${3*k} mm, giving ${18*k*k} mm². Stop B is closer even though neither individual component is the smallest.`,
      {purpose:'interpretation',figure:table(['Record','x (mm)','y (mm)'],[['Target',10*k,8*k],['A',11*k,13*k],['B',13*k,11*k],['C',15*k,9*k]],'Target and three measured stop coordinates.')})
  })
})

const line='Straight track, positive to the right. Treat each described leg as uniform in its indicated direction. Turns take negligible time.'
const speed=book(physics+'3-1-position-displacement-and-average-velocity',line,{
  diagnostic:twoApplications(({b})=>one(
    `A shuttle runs from home to the ${b?'left':'right'} stop and back home. Which trip quantity must be zero?`,
    'Displacement',
    [['Distance traveled','The wheels still roll on the return. Their odometer adds that travel to the outgoing leg.','path'],
     ['Average speed','A positive path length divided by elapsed time cannot be zero.','path'],
     ['Elapsed time','Even a return to the same coordinate takes time.','origin']],
    'Compare the final and initial positions.',
    'Signed displacement uses the two endpoints, even if the route includes a turn.',
    'The final coordinate equals the starting coordinate. Their difference is zero even though the machine has covered a finite distance.'), ({pick})=>{
    const x=pick(2,3,4), t=pick(4,6,8)
    return one(
      `A delivery cart starts at x = +${x} m. It stays parked for ${t} s, then goes straight to the origin. Which pair gives its total distance and displacement in that order?`,
      `${x} m and −${x} m`,
      [[`${x} m and +${x} m`,'The trip goes toward decreasing x. The displacement must carry that sign.','sign'],
       [`−${x} m and −${x} m`,'A length measured along a path cannot be negative, even on a return leg.','distance'],
       [`${x} m and 0 m`,'The cart ends at zero but began away from it. Compare the two positions.','reference']],
      'The time parked adds no length to the trip.',
      'Subtract the starting position from the ending position. Then compare the result with the length traveled.',
      `The only moving leg is ${x} m long and points left. The position change is 0 − ${x} = −${x} m.`)
  }),
  concept: ({b})=>one(
    `A position trace stays entirely ${b?'below':'above'} zero and slopes ${b?'upward':'downward'} at a steady rate. Which statement about the motion is true?`,
    b?'The parcel moves right.':'The parcel moves left.',
    [[b?'The parcel moves left.':'The parcel moves right.','The sign of the coordinate locates the parcel. Follow how that coordinate changes to determine direction.','position-velocity'],
     ['The parcel stays at rest.','Look for a horizontal segment in a position trace.','slope'],
     ['The parcel is accelerating.','Compare the slopes in the first and last seconds.','slope']],
    'Read position from height and velocity from slope.',
    'A rising trace has positive velocity. A falling trace has negative velocity.',
    `The sign of x locates the parcel. The ${b?'positive':'negative'} slope of x(t) indicates ${b?'rightward':'leftward'} velocity, regardless of where the origin lies.`,
    {figure:plot('Time (s)','Position (m)',[[0,b?-4:4],[3,b?-1:1]],'A straight segment between two nonzero positions.')} ),
  apply: ({pick})=>{
    const r=pick(6,5,8,9), l=pick(2,7,4,12)
    return vector(
      `A package travels ${r} m right, then ${l} m left. Report total distance and signed displacement.`,
      [['Distance','m',r+l,{min:0}],['Displacement','m',r-l]],[
        [[r+l,r+l],'A retraced segment counts twice for travel but cancels in net progress.','path'],
        [[Math.abs(r-l),r-l],'Imagine the total registered on an odometer while retracing the track.','path'],
        [[r+l,l-r],'Check the positive direction assigned to the first leg.','sign']],
      'Record each leg once as a length and once as a signed change.',
      'Distance adds the lengths. Displacement adds the signed changes.',
      `Distance = ${r} + ${l} = ${r+l} m. Displacement = ${r} − ${l} = ${r-l} m. The net change cannot exceed the distance in magnitude.`)
  },
  debug: ({pick})=>{
    const slow=pick(1,2,3,4), fast=slow*3
    return calc(
      `A cart runs half the track at ${slow} m/s and half at ${fast} m/s. A report simply averages those speeds. Find the actual average speed over the full run.`,
      'm/s',1.5*slow,[
        [2*slow,'The slower half of the track takes longer, so it accounts for more of the total time.','weighting'],
        [.75*slow,'You found one leg’s distance divided by total time. Include both legs.','path']],
      'Choose a convenient distance for each half.',
      `If each half is ${fast} m, the slow leg takes 3 s and the fast one 1 s.`,
      `Total distance is ${2*fast} m in 4 s for that choice of scale. The mean is ${1.5*slow} m/s. More of the time was spent at the lower speed.`,
      {min:0,label:'Trip speed',purpose:'interpretation'})
  },
  exit: practiceRetake(({pick})=>{
    const start=pick(3,5,-2,7), final=pick(-1,2,-6,1), t=pick(4,6,5,3), mid=pick(6,8,2,10)
    return calc(
      `A position sensor logs a reversal. Find average velocity over the full ${t} s interval.`,
      'm/s',(final-start)/t,[
        [(2*mid-final-start)/t,'This uses the whole path length. Average velocity uses the final coordinate minus the starting one.','path'],
        [final/t,'The carriage starts away from zero. Subtract the first reading before dividing by elapsed time.','origin'],
        [(start-final)/t,'The final point is left of the start. The signed change in position is negative.','sign']],
      'Only the first and last readings enter the net displacement.',
      'Divide final position minus initial position by the elapsed time.',
      `Average velocity = (${final} − (${start})) / ${t} = ${fmt((final-start)/t)} m/s. The intermediate turn would matter for average speed.`,
      {figure:table(['Time (s)','Position (m)'],[[0,start],[1,mid],[t,final]],'Three track readings.'),label:'Average velocity'})
  },({b})=>{
    const start=b?-8:-3,first=b?6:-4,second=b?-4:5,run=b?3:2,wait=b?1:3,back=b?2:3
    const stop=start+first*run,end=stop+second*back
    const trace=[start,stop,stop,end]
    return sketch(
      `A microscope stage starts at x = ${start} mm. Its drive holds ${first} mm/s for ${run} s, pauses for ${wait} s, then holds ${second} mm/s for ${back} s. Sketch the position by entering the coordinate at each time mark.`,
      'Time (s)',[0,run,run+wait,run+wait+back],'Stage position','mm',trace,[
        [trace.map(x=>x-start),'The changes between readings fit the drive. Check the coordinate already on the display when the clock starts.','origin'],
        [[start,stop,0,end],'The stage holds still while the lens takes a reading. What physical motion would be needed to put it back at zero?','position-velocity']],
      'First locate the stage relative to the microscope’s zero mark.',
      'Multiply each signed velocity by its duration. Carry each ending position into the next interval.',
      `The first move adds ${first*run} mm to ${start} mm, placing the stage at ${stop} mm. It stays there through the pause. The return adds ${second*back} mm. The four coordinates are ${trace.join(', ')} mm.`,
      {purpose:'calculation'})
  }),
  transfer:twoApplications(({pick})=>{
    const pitch=pick(.1,.2,.25,.5), p=pick(160,120,90,60), n=pick(40,45,30,25)
    return calc(
      `A 3D printer must track wear in its guide. The carriage advances ${p} encoder ticks then backs up ${n}. Each tick corresponds to ${pitch} mm. What sliding length should the maintenance counter add?`,
      'mm',(p+n)*pitch,[
        [(p-n)*pitch,'The return stroke retraces part of the path. It adds another pass of sliding contact over that length.','path'],
        [p*pitch,'The return motion also rubs the guide. Include that stroke.','path']],
      'Choose what matters for wear, even if the carriage returns home.',
      'Every tick adds the same contact travel in either direction.',
      `Count both strokes. (${p} + ${n}) × ${pitch} = ${fmt((p+n)*pitch)} mm. Net position would instead use the difference.`,
      {min:0,label:'Sliding length',assumptions:'The carriage stays in contact and the encoder tracks actual travel without slip.'})
  }, ({pick})=>{
    const total=pick(14,22,18,30), net=pick(6,8,4,12), reverse=(total-net)/2
    return calc(
      `A roll of foil feeds forward, then rewinds once. A wheel counts ${total} m of foil passing in either direction. The final mark is ${net} m ahead of the starting mark. How much foil rewound?`,
      'm',reverse,[
        [total-net,'Each meter rewound was also fed out. The excess on the wheel includes both passes.','path'],
        [(total+net)/2,'This is the forward travel. Subtract the useful advance to find the return length.','direction'],
        [net,'The final mark describes net advance. The wheel counts the temporary overrun too.','displacement']],
      'A short section of foil passed the wheel twice. Sketch that section separately from the final advance.',
      'If the forward and return lengths are f and r, the wheel reports f + r and the mark reports f − r.',
      `The difference between ${total} and ${net} m is twice the length that passed both ways. The rewind is ${reverse} m. Feeding ${total-reverse} m forward then rewinding ${reverse} m leaves ${net} m out.`,
      {label:'Rewind length',min:0,assumptions:'Positive travel feeds foil from the roll. The meter counts actual travel without slip. Ignore stretch.'})
  }),
  test1: ({b,pick})=>{
    const x=pick(2,3,1,5), v=b?-2:2
    return sketch(
      b?'Sketch the shuttle position through each stage of its move. Use the initial coordinate in the first row.':
        `A parcel starts at x = ${x} m. It travels right at 2 m/s for 2 s, rests for 1 s, then travels left at 2 m/s for 1 s. Sketch its position through all four time marks.`,
      'Time (s)',[0,2,3,4],'Position','m',[x,x+2*v,x+2*v,x+v],[
        [[0,2*v,2*v,v],'The shape matches the motion. Shift the curve vertically to the stated initial position.','origin'],
        [[x,x+2*v,0,x+v],'When velocity is zero, the current position stays constant.','position-velocity']],
      'The first ordinate is the initial position.',
      'Add velocity times duration to each previous position, keeping the plateau during rest.',
      `Starting at ${x} m, add ${2*v} m, then zero, then ${-v} m. The ordinates are ${x}, ${x+2*v}, ${x+2*v}, ${x+v} m.`,
      b?{figure:table(['Time window','Command'],[['Start','x = '+x+' m'],['0–2 s','−2 m/s'],['2–3 s','Hold'],['3–4 s','+2 m/s']],'Drive command log.')}:{})
  },
  test2: ({b,pick})=>{
    const d=pick(8,12,14,17), v=b?3:2
    return calc(
      b?'Two carts move on parallel lanes from the logged positions. When do their centers reach the same along-track coordinate?':
        `Cart A starts at the origin moving right at 2 m/s. On a parallel track B starts at x = ${d} m moving left at 1 m/s. How long until they pass each other?`,
      's',d/(v+1),[
        [d/v,'The other cart moves during the approach. Both motions change the gap.','reference'],
        [d/(v-1),'One velocity is negative. Subtract the signed velocities to find the rate at which the gap closes.','sign']],
      'Write a position for each cart at the same time t.',
      'Set vₐt = d − t, with lengths in meters and t in seconds.',
      `The gap closes at ${v+1} m/s. Time until the center marks align = ${d}/${v+1} ≈ ${fmt(d/(v+1))} s.`,
      {min:0,label:'Meeting time',...(b?{figure:table(['Cart','Start (m)','Velocity (m/s)'],[['A',0,3],['B',d,-1]],'Two carts on parallel lanes.')}:{})})
  },
  mixed: ({b})=>one(
    `A service tech wants ${b?'motor run distance':'net position change'} from a signed velocity log. Which calculation gives the requested length, including reversals?`,
    b?'Add speed times duration for each leg.':'Add signed velocity times duration for each leg.',
    [[b?'Add signed velocity times duration for each leg.':'Add speed times duration for each leg.','A full return leaves zero displacement and positive travel. The requested total determines which one to keep.','path'],
     ['Multiply the final velocity by the full elapsed time.','A sign change means the final command does not represent the entire run.','weighting'],
     ['Add the velocities alone.','The result must have units of length. Each velocity reading needs a duration.','dimension']],
    'Test the method on a short outward stroke followed by a matching return.',
    'Each signed leg contributes vΔt to displacement and |v|Δt to distance.',
    b?'Wear counts every stroke, so sum |v|Δt. A reversal adds distance even when net motion is zero.':'Net motion allows opposing strokes to cancel, so sum vΔt. A return stroke contributes negative motion if it runs to the left.',{purpose:'model'}),
  exam: examRetake(({b})=>one(
    `A logger reports an average speed of ${b?5:3} m/s and an average velocity of ${b?'+6':'−4'} m/s over the same interval. Which conclusion follows?`,
    'At least one reading, unit or time window is wrong.',
    [['A reversal alone explains the pair.','Retracing any segment adds distance while canceling some displacement. Average speed can only be larger than or equal to the magnitude of average velocity.','path'],
     ['The two readings can differ arbitrarily.','Compare the straight path between endpoints with the actual path.','path'],
     ['The origin must have been misplaced.','A coordinate offset cancels when you subtract two positions.','origin']],
    'Both averages have the same positive time denominator.',
    'A path cannot be shorter than the separation between its endpoints.',
    'The magnitude of average velocity cannot exceed average speed. Here the claimed endpoint separation is larger than the claimed distance traveled.'), ()=>one(
    'During a straight-track run the mean speed is 5 m/s and the mean velocity is +5 m/s. The two calibrated readings cover exactly the same interval. Which motion is compatible with both?',
    'Rightward travel with a brief pause.',
    [['A leftward start followed by a longer rightward leg.','A nonzero return leg adds distance beyond the net displacement. The two given averages would differ.','reversal'],
     ['A round trip ending at the starting point.','A return to the starting position gives zero mean velocity.','distance'],
     ['Travel entirely to the left.','Mean velocity has the sign of the net displacement. The reading here is positive.','sign']],
    'Multiply both averages by the common duration.',
    'Total distance and signed displacement have the same positive value. Any leftward travel adds length without increasing the displacement.',
    'Both readings can follow a rightward run interrupted by a pause. For instance, 10 m to the right in one second and a one-second dwell give both averages as +5 m/s.'))
})

const gravity='Vertical axis positive up. Near Earth use g = 10 m/s² downward and neglect air resistance. Treat objects as points until contact.'
const falling=book(physics+'3-5-free-fall',gravity,{
  diagnostic:twoApplications(({b})=>one(
    `At the highest point of a tossed ${b?'ball':'tool pouch'}, what are its instantaneous vertical velocity and acceleration?`,
    '0 m/s and −10 m/s²',
    [['0 m/s and 0 m/s²','Gravity still acts at the top. It changes the velocity through zero and starts the descent.','velocity-acceleration'],
     ['0 m/s and +10 m/s²','The positive axis points up. Gravity points toward Earth throughout the flight.','sign'],
     ['−10 m/s and 0 m/s²','At reversal the vertical velocity passes continuously from a positive value to a negative one.','velocity-acceleration']],
    'Separate the state of motion from its rate of change.',
    'Gravity continues acting at the top of the path.',
    'The vertical velocity changes sign through zero. The acceleration stays at −10 m/s² throughout the free flight.'), ({pick})=>{
    const t=pick(.2,.4,.6)
    return one(
      `A tossed marker reaches its highest point and continues in free flight. What is its signed vertical velocity ${t} s after that instant?`,
      `−${t*10} m/s`,
      [[`+${t*10} m/s`,'The marker has passed the top and is falling. Its velocity must point downward.','sign'],
       ['0 m/s','Velocity vanishes at the turning point. Gravity keeps changing that velocity during the next interval.','turning-point'],
       ['−10 m/s','The velocity changes by 10 m/s for every full second. Only a fraction of a second has elapsed.','rate']],
      'Set the time origin at the highest point.',
      'Start from zero velocity and multiply the constant signed acceleration by elapsed time.',
      `At the top the marker has v = 0. Gravity adds (−10 m/s²) × ${t} s, giving −${t*10} m/s.`)
  }),
  concept:twoApplications(({b})=>one(
    `A dropped ${b?'sensor':'parcel'} and another object ${b?'three':'five'} times as heavy start side by side at rest. Which reaches the ground first?`,
    'They arrive together.',
    [['The heavier one because its weight is larger.','Doubling mass doubles the weight. In F/m those two factors cancel.','mass-gravity'],
     ['The lighter one because it has less inertia.','The smaller mass also feels a proportionally smaller gravitational force.','mass-gravity'],
     ['It depends on their surface areas.','Shape could affect air drag. This model leaves drag out.','model-scope']],
    'Use the same acceleration for objects in the same gravitational field.',
    'Free fall from rest covers a vertical distance gt²/2.',
    'Mass cancels in a = −mg/m. With identical release conditions both objects follow the same vertical trajectory. Drag could change that result.'), ()=>one(
    'A package falls from a hoist. A second package is released from the same point a moment later. While both are falling freely, what happens to the gap between them?',
    'It grows at a constant rate.',
    [['It remains fixed.','The earlier package already has downward speed when the second starts.','initial-condition'],
     ['It grows at an increasing rate.','Subtract the two downward accelerations to find the acceleration of the gap.','relative-motion'],
     ['It shrinks as the second catches up.','The later package also starts from rest and gains speed at the same rate.','free-fall']],
    'Compare the two downward speeds at the instant of the second release.',
    'Equal accelerations preserve their speed difference.',
    'When the second package starts, the first already has a head start in both position and speed. The speed difference remains constant, so the gap grows linearly until contact.',
    {assumptions:'Both packages start from rest. Treat gravity as constant and neglect air resistance. The second release occurs before the first package lands.'})),
  apply: ({pick})=>{
    const t=pick(.4,.6,.3,.2,.5)
    const d=-projectileY(0,0,t,10)
    return calc(
      `A parcel clears the edge of a horizontal belt with no initial vertical velocity. How far down is it after ${t} s? The receiving bin is well below this point.`,
      'm',d,[
        [10*t*t,'This uses the final vertical speed throughout the drop. The vertical speed begins at zero.','weighting'],
        [10*t,'This is a final speed in meters per second. Use average speed times elapsed time to obtain distance.','dimension']],
      'The initial vertical speed vanishes. Only the acceleration term remains.',
      'For downward distance use gt²/2, a positive magnitude.',
      `The average downward speed is (0 + ${fmt(10*t)})/2 = ${fmt(5*t)} m/s. Multiplying by ${t} s gives ${fmt(d)} m. Doubling flight time would quadruple the drop.`,
      {label:'Drop',min:0})
  },
  debug: ({pick})=>{
    const start=pick(6,8,10,12), end=pick(-2,-7,-5,-3), t=pick(2,3,5,6)
    return calc(
      `A horizontal cart starts at +${start} m/s and ends at ${end} m/s in ${t} s. Its software subtracts speeds and ignores the reversal. Find the correct signed average acceleration.`,
      'm/s²',(end-start)/t,[
        [(-end-start)/t,'The final velocity points left. Keep that sign inside the subtraction.','sign'],
        [(start-end)/t,'On the right-positive axis, keep both velocity signs in final minus initial.','reverse']],
      'Acceleration tracks change in signed velocity, including direction.',
      'Use (final velocity − initial velocity)/elapsed time.',
      `Δv = ${end} − ${start} = ${end-start} m/s. Divide by ${t} s to get ${fmt((end-start)/t)} m/s². The negative sign indicates acceleration to the left.`,
      {source:physics+'3-3-average-and-instantaneous-acceleration',assumptions:'Horizontal track with positive direction right. Velocities use the same ground frame.',label:'Average acceleration'})
  },
  exit: ({pick})=>{
    const v=pick(5,8,10,4), t=pick(.7,1.1,1.4,.6)
    const y=projectileY(0,v,t,10)
    return vector(
      `A vertical launcher gives a marker +${v} m/s at y = 0. At ${t} s, find its height above the release mark and signed vertical velocity.`,
      [['Height','m',y],['Velocity','m/s',v-10*t]],[
        [[v*t,v],'That prediction omits the downward acceleration. Each second removes 10 m/s of upward velocity.','acceleration'],
        [[y,10*t-v],'The marker can be above the launch mark and already descending.','position-velocity']],
      'Compare observation time with time to reach the top.',
      'Use y = v₀t − gt²/2 and v = v₀ − gt.',
      `Height = ${v} × ${t} − 5 × ${t}² ≈ ${fmt(y)} m. Velocity = ${v} − 10 × ${t} = ${fmt(v-10*t)} m/s. The marker is above the origin on its way down.`)
  },
  transfer:twoApplications(({pick})=>{
    const h=pick(.8,.45,1.25,1.8), v=pick(3,5,2,4), t=Math.sqrt(2*h/10)
    return calc(
      `An inspection drone moves horizontally at ${v} m/s when it releases a bead ${h} m above a tray. At what horizontal distance ahead of the release point should the tray center be placed?`,
      'm',v*t,[
        [0,'The bead already has the drone’s horizontal velocity at release. Gravity changes only its vertical component.','inertia'],
        [v*h/10,'Height divided by gravitational acceleration has units of seconds squared. Find a time first.','dimension'],
        [v*Math.sqrt(h/10),'Compare the average downward speed with the speed just before landing.','weighting']],
      'Use the same elapsed time for vertical and horizontal motion.',
      'Solve h = gt²/2 for the positive time. Use constant horizontal speed.',
      `The fall takes √(2 × ${h}/10) = ${fmt(t)} s. In that time the bead advances ${v} × ${fmt(t)} = ${fmt(v*t)} m. Horizontal speed alone does not change the flight time.`,
      {source:physics+'4-3-projectile-motion',min:0,label:'Lead distance'})
  }, ({pick})=>{
    const dt=pick(.8,1.2,.6,1.6), u=5*dt
    return calc(
      `A spring launcher fires a bead straight up through a light gate. The bead crosses the same gate downward ${dt} s later. Find its signed velocity at the first crossing.`,
      'm/s',u,[
        [2*u,'The full interval includes the descent. Gravity changes the velocity from upward to downward in that time.','interval'],
        [-u,'That is the signed return velocity. The first crossing is upward.','sign'],
        [0,'Zero net displacement makes the mean velocity zero. The bead is moving at each crossing.','mean-instant']],
      'Compare the speeds at two crossings of the same height.',
      'The bead spends half the interval rising. At the top the upward velocity has fallen to zero.',
      `It rises for ${fmt(dt/2)} s after the first crossing. Losing 10 m/s each second, it starts at +${fmt(u)} m/s and returns at −${fmt(u)} m/s. The mean velocity over the full interval is zero.`,
      {label:'Velocity at first crossing'})
  }),
  test1: ({b,pick})=>{
    const delay=b?pick(.25,.15,.35,.20):pick(.20,.30,.15,.25)
    const speed=b?pick(4.25,.6,2.25,5.5):pick(3,2.2,4,2)
    const first=-10*delay, second=-speed
    const relative=b?first-second:second-first
    return calc(
      b?'Two markers descend in adjacent shafts. Use the release record to find the signed vertical velocity of A relative to B while both fall.':
        `Marker A drops from rest. After ${delay.toFixed(2)} s, a launcher in the next shaft sends B downward at ${speed} m/s. While both fall, what is B’s signed vertical velocity relative to A?`,
      'm/s',relative,[
        [-relative,'That would be the reading from the other marker. Subtract the observer’s velocity from the observed marker’s velocity.','observer'],
        [b?speed:-speed,'A has already been falling when B leaves its launcher. Compare the two velocities at the same instant.','stagger'],
        [b?first:-first,'B receives a downward launch speed. It is already moving when its own flight clock starts.','release-speed']],
      'Freeze the frame as B leaves the launcher. How fast is A moving then?',
      'Use upward-positive velocities. After B launches, gravity adds the same change in velocity to each marker.',
      `At B’s release, A moves at −10 × ${delay.toFixed(2)} = ${fmt(first)} m/s and B at ${second} m/s. ${b?'A relative to B':'B relative to A'} gives ${b?fmt(first):second} − (${b?second:fmt(first)}) = ${fmt(relative)} m/s. Later, both velocities decrease by 10 m/s each second. Their difference stays fixed.`,
      {revision:2,label:b?'A relative to B':'B relative to A',
        ...(b?{figure:apparatus('drop',[['A released from rest (s)',0],['B launch time (s)',delay],['B downward launch speed (m/s)',speed]],'Two releases timed on one clock.')}:{})})
  },
  test2: ({b,pick})=>{
    const u=b?pick(9,11,7,5):pick(6,8,10,12), t=u/10
    return calc(
      b?'A capsule is launched vertically and returns to its launch height. Use the trace to find the maximum rise above the launch point.':
        `A vertical launcher sends a capsule up at ${u} m/s. What maximum height does it gain before descending?`,
      'm',u*u/20,[
        [u*t,'The capsule slows uniformly from launch speed to zero. Use the mean of those two speeds during ascent.','weighting'],
        [t,'This is the time to the top. Multiply that interval by the average upward speed to get the rise.','dimension']],
      'Find the time when vertical velocity first reaches zero.',
      'Multiply that time by the mean of the initial and final upward speeds.',
      `Time to the top is ${u}/10 = ${t} s. Mean speed is ${u/2} m/s. Their product gives a rise of ${fmt(u*u/20)} m, the positive triangular area under the velocity trace during ascent.`,
      {label:'Maximum rise',min:0,...(b?{figure:plot('Time (s)','Vertical velocity (m/s)',[[0,u],[t,0],[2*t,-u]],'A straight velocity trace through the apex.')}:{})})
  },
  mixed: ({b})=>order(
    `A ball is tossed upward and caught back at its starting level. Arrange these records in time order for a launch speed of ${b?8:6} m/s.`,
    [`Velocity is +${b?8:6} m/s.`,'Velocity is +2 m/s.','Velocity is zero.','Velocity is −2 m/s.',`Velocity is −${b?8:6} m/s.`],
    'The first record after release must have positive velocity.',
    'During a free flight, velocity changes by the same negative amount each second.',
    'Sort the signed velocities from largest to smallest.',
    'The ball starts upward, slows to zero, then speeds up downward. The signed velocity decreases throughout even though the speed eventually increases.'),
  exam: examRetake(({b})=>one(
    `A model for a falling tracker assumes a constant downward acceleration. The measured downward speed approaches a steady ${b?12:18} m/s over a long drop. What should the team investigate first?`,
    'A speed-dependent upward drag force',
    [['Whether the time axis begins at zero','Moving the origin shifts every time label equally and cannot flatten the velocity trace.','origin'],
     ['Reversing the sign convention for velocity','Changing a sign reflects the graph without changing where it flattens.','sign'],
     ['A larger constant acceleration','A larger constant acceleration would give a steeper straight line. The observed line is flattening.','acceleration']],
    'Ask what the slope of the measured speed curve approaches.',
    'At a steady descent the net force tends to zero although weight remains.',
    'An upward drag that increases with speed can approach the weight and give terminal speed. A constant-acceleration model cannot predict this plateau.',
    {purpose:'model',assumptions:'Near-Earth test at ordinary speeds. The sensor remains calibrated. The air is still and the tracker falls vertically.',source:physics+'6-4-drag-force-and-terminal-speed'}), ()=>one(
    'A dropped marker in a vacuum tube starts at rest. A camera reports downward speeds of 2, 4 and 6 m/s at 0.3, 0.5 and 0.7 s on its clock. Which correction makes the constant-gravity model fit all three readings?',
    'Put the release at 0.1 s on the camera clock.',
    [['Put the release at 0.2 s on the camera clock.','A fall of 0.1 s before the first reading would produce only 1 m/s. Check the intercept.','origin'],
     ['Reduce gravity to a constant 8 m/s².','The observed gain is 2 m/s every 0.2 s. A smaller acceleration conflicts with the slope.','rate'],
     ['Add a drag force that increases with speed.','Growing drag would reduce successive gains in speed. The measured increments are equal in the evacuated tube.','model-scope']],
    'Compute the speed change between consecutive frames before deciding whether to change gravity.',
    'The gain per second matches 10 m/s². Extrapolate the straight speed line back to zero.',
    'It takes 0.2 s to reach 2 m/s from rest. The clock reads 0.3 s then, so release occurred at 0.1 s. Times since release of 0.4 and 0.6 s reproduce the next two observations.',
    {purpose:'model'}))
})

export default withChecks({'01-01':units,'01-02':vectors,'01-03':speed,'01-04':falling} satisfies Chapter,checks,variations,reviews,followups)
