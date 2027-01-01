import {roots} from '../entry/bridges/physics1'
import figures,{model} from '../figures/physics1/02'
import type {Week} from '../types'

export default {
  figures,model,
  preparation:[roots],
  id:'02', title:'Projectiles and moving observers',
  question:'Where should a moving tray be when a part leaves the conveyor above it?',
  goals:[
    'Differentiate a position vector and recover direction as well as speed.',
    'Select the physically relevant time when a projectile reaches a prescribed height.',
    'Predict an interception from two frames and explain why both observers agree.',
  ],
  needs:['Velocity as a derivative and displacement as a signed area','Right triangles, quadrants and the quadratic formula','Resolve a 4 m/s velocity at 150° counterclockwise from positive x. The x component should be negative and the y component positive. Check that the squared components sum to 16 m²/s².'],
  workshop:'01-02',
  onPaper: {
    after:"Find the event before the range",
    title:"Clear a height constraint with the slowest water jet",
    ask:"A steady jet leaves a nozzle at the origin and must pass through (4, 2) m. At x = 2 m the jet center must be at least 2.50 m high. Model a fluid particle in free flight with g = 10 m/s², no drag and positive horizontal speed. Find the least launch speed and its direction. Show whether aiming for the endpoint alone meets the height requirement.",
    steps:[
      {text:"Let u be the horizontal launch speed and p the ratio of vertical to horizontal launch speed. Eliminate time with t = x/u. Use meters and seconds throughout.",
        math:"y=px-5x^2/u^2,\\qquad 2=4p-80/u^2\\quad\\Rightarrow\\quad u^2=40/(2p-1)"},
      {text:"The endpoint requires p > 1/2. Substituting at x = 2 gives a simple height constraint.",
        math:"y(2)=2p-20/u^2=p+1/2\\ge2.50\\quad\\Rightarrow\\quad p\\ge2"},
      {text:"Minimize the square of the launch speed. Its derivative changes from negative to positive at p = (1 + √5)/2. That unconstrained optimum reaches only about 2.12 m at the middle.",
        math:"v_0^2=\\frac{40(1+p^2)}{2p-1},\\qquad\\frac{d(v_0^2)}{dp}=\\frac{80(p^2-p-1)}{(2p-1)^2}"},
      {text:"The speed increases over the entire allowed range. Choose p = 2, giving a launch angle about 63.4° above horizontal and a speed about 8.16 m/s.",
        math:"v_{\\min}=\\sqrt{200/3}\\ \\mathrm{m/s}"},
    ],
    verify:"The resulting path in meters is y = 2x − 3x²/8. It gives 2.50 m at x = 2 and 2 m at x = 4. Its slope at the target is −1, so the jet arrives on the descending branch.",
  },
  sections:[
    {title:'One clock for two directions',steps:[
      {text:'Describe a small part by a point at its center of mass. Fix a horizontal x axis to the floor, point y upward, and mark the origin. The unit vectors i and j point along these axes. A vector keeps track of the two signed projections together.',math:String.raw`\mathbf r=x\,\hat{\mathbf i}+y\,\hat{\mathbf j}`},
      {text:'For fixed axes, differentiate the two coordinates at the same time. The dot over a variable is shorthand for a time derivative. The Pythagorean theorem then gives the speed.',math:String.raw`\mathbf v=(\dot x,\dot y),\qquad |\mathbf v|=\sqrt{\dot x^2+\dot y^2}`},
      {text:'If a launch angle is measured counterclockwise from positive x, project the launch speed onto the two axes. When recovering the angle, retain both signs. A calculator returning −45° from a ratio alone could just as easily describe a vector at 135°.',math:String.raw`v_{0x}=v_0\cos\theta,\qquad v_{0y}=v_0\sin\theta`},
      {text:'Acceleration is the derivative of the entire velocity vector. A projectile can change direction at the very instant its speed stops decreasing. Look separately at which components change and which survive.'},
    ]},
    {title:'Find the event before the range',steps:[
      {text:'Model the flight of a compact object over a short distance with uniform downward gravity, no air resistance and no contact after release. Let g be a positive magnitude. Integrate each component starting at release.',math:String.raw`\begin{aligned}\mathbf a&=(0,-g)\\\mathbf v(t)&=(v_{0x},v_{0y}-gt)\\x(t)&=x_0+v_{0x}t\\y(t)&=y_0+v_{0y}t-\tfrac12 gt^2\end{aligned}`},
      {text:'To reach a horizontal plane at a signed height change Δy, the vertical equation must have a real, nonnegative time in the flight interval. The discriminant measures the square of the vertical speed there.',math:String.raw`t_{\pm}=\frac{v_{0y}\pm\sqrt{v_{0y}^2-2g\Delta y}}{g}`},
      {text:'For two distinct positive roots, substituting t₋ into vᵧ = v₀ᵧ − gt gives the positive square root of the discriminant. Substituting t₊ gives its negative. The earlier crossing goes up and the later one comes down. At a repeated root the trajectory just grazes the height. A floor or obstacle encountered earlier ends free flight. Only after choosing the event can you place it horizontally.'},
      {text:'For an upward launch and a return to the original level the later root is twice the time to the apex. Multiplying it by the horizontal component gives the familiar range law. A different landing elevation changes both the time and the best launch angle.',math:String.raw`R=\frac{v_0^2\sin(2\theta)}{g}\quad(\Delta y=0)`},
    ]},
    {title:'An observer on the tray',steps:[
      {text:'Write P for the part, T for the tray and F for the floor. To locate the part from the tray, subtract the two floor positions. Keep the axes parallel and ignore any rotation of the tray.',math:String.raw`\mathbf r_{P/T}=\mathbf r_{P/F}-\mathbf r_{T/F}`},
      {text:'Differentiation gives the same subtraction for velocity and acceleration. A tray with constant velocity assigns the same acceleration to the part as the floor does. If the tray accelerates, subtract that acceleration too. An observer moving with it can measure a horizontal acceleration even when the part has no horizontal force.',math:String.raw`\mathbf v_{P/T}=\mathbf v_{P/F}-\mathbf v_{T/F}`},
      {text:'An interception means the relative position vanishes, or lies within an allowed opening, at one common time. A horizontal overlap at one instant and a vertical crossing at another cannot make a catch.'},
    ]},
    {title:'When the paths miss',steps:[
      {text:'If a catch is impossible, find the smallest separation during the actual flight. Let X and Y be the two components of the position of the part relative to the tray. Squaring the distance keeps the same minimum and removes a square root.',math:String.raw`D^2=X^2+Y^2,\qquad\frac{d(D^2)}{dt}=2(X\dot X+Y\dot Y)`},
      {text:'Test the times when this derivative vanishes and both ends of the interval. For piecewise motion, include the times the rule changes. At a smooth interior minimum with nonzero separation and nonzero relative speed, the relative velocity points across the line of sight.'},
      {text:'For two markers, suppose X = 3 − 2t and Y = 1 + t in meters for 0 ≤ t ≤ 1.5 s, with t in seconds. The squared distance is 10 − 10t + 5t². It reaches 5 m² at 1 s. The endpoints give 10 and 6.25 m², so the closest spacing is √5 m.'},
    ]},
  ],
  worked:[
    {title:'Set the tray lead',prompt:'A part leaves a belt horizontally at 1.80 m/s, 1.25 m above a tray moving the same way at 0.60 m/s. Where must the tray center be at release to catch the part centrally? Model the part as a point and use g = 9.81 m/s² with negligible air drag.',steps:[
      {text:'Take the floor projection of the release point as x = 0. Horizontal motion does not enter the fall time.',math:String.raw`t=\sqrt{\frac{2(1.25\,\mathrm m)}{9.81\,\mathrm{m/s^2}}}=0.50482\,\mathrm s`},
      {text:'The part advances 0.90867 m while the tray travels 0.30289 m. Give the tray their difference as its starting lead.',math:String.raw`x_T(0)=(1.80-0.60)t\approx 0.606\,\mathrm m`},
      {text:'An observer on the tray sees the part begin 0.606 m behind and approach at 1.20 m/s horizontally. The part also arrives moving downward at 4.95 m/s. Centering alone says little about the load on impact.'},
    ],check:'If tray and belt speeds matched, the lead would vanish. A faster tray would have to start behind the release point.'},
    {title:'Distinguish the two crossings',prompt:'A water droplet leaves a nozzle with horizontal and upward components 6.0 and 9.8 m/s. A collector can receive it only from above at a height 3.675 m above the nozzle. Find the horizontal offset under uniform gravity of 9.8 m/s². Ignore drag.',steps:[
      {text:'The vertical motion reaches 4.9 m above release after 1.0 s, so the specified height lies below the apex. Set u equal to time in seconds.',math:String.raw`4.9u^2-9.8u+3.675=4.9(u-0.5)(u-1.5)=0`},
      {text:'The two vertical velocities are +4.9 and −4.9 m/s. Only the second corresponds to entry from above. Horizontal speed stays constant, placing the collector 9.0 m from the nozzle.'},
    ],check:'A collector only 3.0 m away is at the upward crossing. The two offsets average to 6.0 m, directly below the apex.'},
    {title:'Aim a survey boat across a current',prompt:'Water flows uniformly downstream at 3.0 m/s between straight parallel banks 160 m apart. A boat holds a fixed heading and a speed of 5.0 m/s relative to the water. Find the heading to land directly opposite. Would it also give the shortest crossing time?',steps:[
      {text:'Choose x downstream and y across. To eliminate downstream drift, spend 3.0 m/s of the velocity component upstream. The remaining perpendicular component follows from the fixed speed through the water.',math:String.raw`v_y=\sqrt{5^2-3^2}=4\,\mathrm{m/s}`},
      {text:'Head 36.87° upstream from straight across, since the sine of the angle is 3/5. The crossing takes 40 s. To minimize time with a free landing point, direct the entire 5.0 m/s across. The time falls to 32 s but the boat drifts 96 m downstream.'},
    ],check:'A current as fast as the boat would consume the entire available speed just to cancel drift, leaving no way to reach the opposite point.'},
    {title:'Can a drop drift backward past its nozzle?',prompt:'A level carriage moves right at 2.00 m/s at release and continues accelerating right at 1.50 m/s². It ejects a drop at (+0.60, +4.90) m/s relative to the nozzle. Use right and up as positive, parallel axes, g = 9.80 m/s² and no drag. When the drop returns to nozzle height, where is it relative to the nozzle? In which direction is it moving in that frame?',steps:[
      {text:'The carriage has no vertical motion. The drop starts upward and returns through the launch height on descent. Use the later root.',math:String.raw`0=(4.90\,\mathrm{m/s})t-\tfrac12gt^2\quad\Longrightarrow\quad t=1.00\,\mathrm s`},
      {text:'In the floor frame the drop keeps its launch velocity of 2.60 m/s horizontally. In one second the nozzle moves 2.00 + 0.75 = 2.75 m. The drop is 0.150 m behind it.'},
      {text:'Subtract the simultaneous carriage velocity. In the moving frame the horizontal component changes sign after 0.40 s, although the drop continues moving right relative to the floor.',math:String.raw`\mathbf v_{\rm drop/nozzle}=(2.60-3.50,\ 4.90-9.80)\,\mathrm{m/s}=(-0.90,-4.90)\,\mathrm{m/s}`},
      {text:'Both components are negative, so add 180° to the acute angle arctan(4.90/0.90). The direction is 259.59° counterclockwise from positive x.'},
    ],check:'In nozzle coordinates the drop starts 0.60 m/s to the right and accelerates 1.50 m/s² to the left. Its horizontal change after one second is 0.60 − 0.75 = −0.15 m.'},
  ],
  practice:[
    {kind:'number',label:'Heading from positive x',unit:'°',value:180-Math.atan(3/4)*180/Math.PI,abs:0.1,
      prompt:'An overhead tracker gives the following position, with u equal to time in seconds. Find the velocity direction at 3 s, measured counterclockwise from positive x between 0° and 360°.',
      math:String.raw`\mathbf r(u)=(2u-u^2,\,3u)\,\mathrm m`,
      hint:'The direction belongs to the tangent. Determine which quadrant contains the velocity before taking an inverse tangent.',
      slips:[{value:-36.87,feedback:'That angle points down and right. Check both component signs after differentiating.'},{value:36.87,feedback:'That acute angle measures the separation from the leftward horizontal. The requested reference points right.'}],
      solution:[
        {text:'Differentiating gives (2 − 2u, 3) m/s. At 3 s this is (−4, 3) m/s, directed up and left.'},
        {text:'The acute angle above the negative x axis is arctan(3/4). Subtract it from 180°.',math:String.raw`\theta=180^\circ-\tan^{-1}(3/4)\approx143.13^\circ`},
      ],check:'Projecting 5 m/s along that heading recovers a negative horizontal velocity and a positive vertical one.'},
    {kind:'choice',prompt:'A projectile follows a drag-free arc with a nonzero horizontal speed. What can a floor observer say at its highest point under uniform gravity?',
      options:[
        {text:'Speed and acceleration both vanish.',feedback:'The vertical component of velocity vanishes. What changed the horizontal component?'},
        {text:'Velocity is horizontal and acceleration is zero.',feedback:'Gravity still acts. Inspect the slope of the vertical velocity as it passes through zero.'},
        {text:'Speed is least and acceleration is downward.',feedback:'Only horizontal velocity remains. Gravity carries the vertical component through zero.'},
        {text:'Acceleration points along the horizontal velocity.',feedback:'A horizontal acceleration would change horizontal speed. The model supplies only gravity.'},
      ],correct:2,hint:'Write the square of speed as a sum of squares. Which component stays constant?',
      solution:[
        {text:'The vertical term in speed squared is smallest at the apex.',math:String.raw`|\mathbf v|^2=v_{0x}^2+(v_{0y}-gt)^2`},
        {text:'At that instant only the horizontal term survives. Differentiating vertical velocity still gives −g.'},
      ],check:'An instant later the downward component makes the speed larger again.'},
    {kind:'number',label:'Landing coordinate from the release point',unit:'m',value:1.2,abs:0.005,
      prompt:'A vehicle moves east at 5 m/s. A sensor pod leaves it horizontally toward the rear at 2 m/s relative to the vehicle. The pod falls 0.80 m to the floor. Use east as positive, g = 10 m/s² and zero drag. Where does it land in floor coordinates?',
      hint:'First transform the velocity to the frame in which the requested coordinate is measured.',
      slips:[{value:-0.8,feedback:'That motion is relative to a vehicle continuing at 5 m/s. The fixed release mark stays on the floor.'},{value:2.8,feedback:'A backward launch subtracts from the forward vehicle speed.'}],
      solution:[
        {text:'The vehicle contributes +5 m/s and the backward motion contributes −2 m/s. Horizontal floor velocity is +3 m/s.'},
        {text:'The vertical drop gives 0.40 s in flight. Multiplication gives 1.20 m east of the release mark.',math:String.raw`t=\sqrt{2(0.80)/10}\,\mathrm s=0.40\,\mathrm s`},
      ],check:'The vehicle travels 2.0 m during the fall. The pod ends 0.8 m behind it if the vehicle holds speed.'},
    {kind:'number',label:'Minimum upward component',unit:'m/s',value:7,abs:0.01,
      prompt:'A nozzle can vary both launch components independently. A trial droplet must reach a plane 2.50 m higher at least once. There is no restriction on horizontal location. Under g = 9.80 m/s² and negligible drag, what is the smallest initial upward component?',
      hint:'At the limiting speed the two crossing times coincide. What is the vertical speed then?',
      slips:[{value:49,feedback:'That expression has squared speed units. Take the positive root for an upward launch.'}],
      solution:[
        {text:'Reaching the plane requires a nonnegative discriminant. Equality gives the launch component for a grazing trajectory.',math:String.raw`v_{0y,\min}=\sqrt{2g\Delta y}=\sqrt{49}\,\mathrm{m/s}`},
        {text:'The component must be +7.0 m/s. A negative root would place the apex before release.'},
      ],check:'The ascent lasts about 0.714 s at an average vertical speed of 3.5 m/s, enough to gain 2.50 m.'},
  ],
  assignment:{
    title:'Size the opening of a moving receiver',
    brief:'A package leaves a cart with horizontal speed +3.00 m/s relative to the cart and upward speed 4.90 m/s. The cart moves right at a constant speed somewhere from 0.80 to 1.20 m/s. A receiver moves right at 1.50 m/s. Place its center a fixed distance d to the right of the launch point at release. Capture occurs on descent if the package center falls within a horizontal half-width b of that center, including the edges. Treat the package as a point, take g = 9.80 m/s² and neglect drag. The receiver begins at launch height in the first design and sits 0.50 m lower in the second.',
    deliverables:[
      'Derive the descent time and the required center lead as functions of cart speed and receiver height. Check your expression in a frame moving with the receiver.',
      'For each height, choose a single d and the smallest b that covers every allowed speed. Show why the two end speeds suffice.',
      'The original receiver has d = 2.50 m and b = 0.20 m. At the lower height, identify the worst miss and determine whether changing d alone can restore full coverage.',
    ],
    review:[
      {text:'Let U be the cart speed in m/s and h the nonnegative drop in meters. The descending root solves −h = 4.90t − 4.90t² for t in seconds. In the floor frame the package advances (U + 3.00)t and the receiver center reaches d + 1.50t. In receiver coordinates the difference is −d + (U + 1.50)t. Both frames predict a central catch when this difference is zero.',math:String.raw`t=\frac{4.90+\sqrt{4.90^2+19.6h}}{9.80}\,\mathrm s`},
      {text:'With t in seconds, the lead for a central catch lies between 2.30t and 2.70t meters. The relationship is linear in U, so the two extremes set the smallest covering interval. Its midpoint gives d and its half-span gives b.'},
      {text:'At equal height t = 1 s, d = 2.50 m and b = 0.20 m. Lowering the receiver gives t ≈ 1.09333 s, d ≈ 2.7333 m and b ≈ 0.21867 m. These limits use the unrounded midpoint. Rounding d shifts the opening. Increase b by at least the resulting center error. For d = 2.7333 m, the exact midpoint is about 0.0000257 m farther right. Taking b = 0.2187 m then covers both extremes.'},
      {text:'The fastest launch needs a lead of about 2.952 m for a central catch at the lower height. The original forward edge starts only 2.70 m ahead. It misses the forward edge by about 0.252 m. Shifting the original 0.40 m opening cannot cover a span of about 0.437 m.'},
    ],
  },
  readings:[
    {title:'OpenStax University Physics I, 2.2 Coordinate Systems and Components of a Vector',url:'https://openstax.org/books/university-physics-volume-1/pages/2-2-coordinate-systems-and-components-of-a-vector',lookFor:'Relate the sign of each component to its axis. Recover the original vector after projecting it.'},
    {title:'OpenStax University Physics I, 4.3 Projectile Motion',url:'https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion',lookFor:'Identify the steps that depend on launch and landing at the same height.'},
    {title:'OpenStax University Physics I, 4.5 Relative Motion in One and Two Dimensions',url:'https://openstax.org/books/university-physics-volume-1/pages/4-5-relative-motion-in-one-and-two-dimensions',lookFor:'Track the observer associated with each velocity before adding the vectors.'},
  ],
} satisfies Week
