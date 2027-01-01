import figures from '../figures/dynamics/01'
import type {Week} from '../types'

export default {
  figures,
  id:'01', title:'Coordinates and path constraints',
  question:'A motor takes in cable at constant speed. Why can the carriage accelerate as it approaches a guide?',
  goals:['Choose independent coordinates for a constrained mechanism.','Differentiate a length constraint twice without dropping the geometric term.','Decide whether a commanded trajectory is compatible with a taut cable or a rigid link.'],
  needs:['Velocity and acceleration as vector derivatives','Chain rule and implicit differentiation','Length of a vector'],
  workshop:'02-02',
  sections:[
    {title:'Count what can move',steps:[
        {text:'An unconstrained point in a plane needs two coordinates. A point confined to a known smooth curve usually needs one. A prescribed input can determine its remaining motion. Count independent equations locally. Two equations encoding the same length contribute only one restriction.'},
        {text:'Position equations carry geometric information that a velocity ratio alone cannot recover. A horizontal slider at x and a vertical slider at y joined by a link of length L satisfy the following constraint when both coordinates use the intersection of the guides as origin.',math:String.raw`x^2+y^2=L^2`},
        {text:'Eliminating y gives two branches. The physical assembly determines which branch to use. Near a vertical tangent in a plot of y against x, using x as the input coordinate can demand very large values of the other speed. Switching to link angle can keep the geometry regular.'},
      ]},
    {title:'Differentiate the actual constraint',steps:[
        {text:'Differentiate at constant L, divide by two, then differentiate the products once more. A dot means a time derivative in the stationary frame.',math:String.raw`x\dot x+y\dot y=0,\qquad x\ddot x+y\ddot y=-(\dot x^2+\dot y^2)`},
        {text:'The squared speeds on the right describe the changing direction of the constraint. A link can maintain constant length even though its endpoints have relative acceleration along the link. In vector form r points between the two points and the dots refer to their relative motion.',math:String.raw`\mathbf r\cdot\dot{\mathbf r}=0,\qquad\mathbf r\cdot\ddot{\mathbf r}=-|\dot{\mathbf r}|^2`},
        {text:'At y = 0 and x = L, the velocity equation demands zero horizontal speed. Dividing by y there discards this information. Use the original equation to test a given command. At x = L and y = 0 the acceleration equation becomes Lẍ = −ẏ². Any nonzero finite vertical speed requires horizontal acceleration back toward the crossing. If both speeds vanish then ẍ also vanishes at that instant.'},
      ]},
    {title:'Translate a cable drawing into a length sum',steps:[
        {text:'Give each moving body a signed coordinate. Add all variable spans of one continuous cable. Fixed arcs and fixed lengths can be grouped into a constant if the wrap geometry stays unchanged. A moving pulley can change two or more spans simultaneously.'},
        {text:'For a cable with two parallel spans supporting a moving pulley, let y increase downward and let s increase when the motor reels in cable. Inextensibility gives 2y + s = constant. One meter reeled in raises the pulley half a meter.',math:String.raw`2\dot y+\dot s=0,\qquad 2\ddot y+\ddot s=0`},
        {text:'A diagonal span must be written as a distance. Its derivative is a velocity projection and that projection changes as the span turns. A slack cable can only impose an inequality on endpoint distance. A force calculation may be needed to confirm positive tension even after the geometry checks out.'},
      ]},
    {title:'Can a stationary reel hold the span for another instant?',steps:[
      {text:'An eye moves on a carriage. From a fixed reel to the eye, the position vector is (0.12, 0.16) m. The carriage velocity is (0.20, −0.15) m/s and acceleration is (0.10, 0.05) m/s² in the same frame. The straight cord starts taut. Count payout as positive.'},
      {text:'Square the free length D before differentiating. The velocity points across the span, so the reel speed can be zero right now.',
        math:'D^2=\\mathbf r\\cdot\\mathbf r,\\qquad D\\dot D=\\mathbf r\\cdot\\mathbf v=0'},
      {text:'Differentiate both products. Even with zero payout speed, the direction of the span is turning.',
        math:'D\\ddot D=\\mathbf v\\cdot\\mathbf v+\\mathbf r\\cdot\\mathbf a-\\dot D^2'},
      {text:'The drive must start paying out. A locked reel would force a change in the prescribed carriage motion if the cord stays taut and inextensible.',
        math:'\\ddot D=\\frac{0.0625+0.0200}{0.20}=0.4125\\ \\mathrm{m/s^2}'}
    ]},
  ],
  worked:[
    {title:'Drive two perpendicular sliders',prompt:'A 0.50 m rigid link joins perpendicular sliders at x = 0.30 m, y = 0.40 m. The horizontal slider is moving at +0.20 m/s with zero acceleration. Find vertical velocity and acceleration.',
      steps:[
        {text:'First check the position. The given coordinates satisfy 0.30² + 0.40² = 0.50². Use the velocity equation to find ẏ = −0.30(0.20)/0.40 = −0.15 m/s.'},
        {text:'The two speed squares add to 0.0625 m²/s². The acceleration equation gives 0.40ÿ = −0.0625, or ÿ = −0.15625 m/s².'},
        {text:'Both y and its time derivative decrease at this instant. The magnitude of the vertical speed rises even though the horizontal slider speed stays fixed.'},
      ],check:'The relative speed is 0.25 m/s. Its square divided by the link length gives 0.125 m/s² of inward relative acceleration, matching the link projection.'},
    {title:'Check a split cable command',prompt:'A carriage moves on a vertical guide. Take y positive downward. Three parallel spans of one taut cable grow with y. An independent horizontal end moves away from its fixed guide with coordinate x, adding one span. The horizontal end has velocity +0.90 m/s and acceleration −0.60 m/s². Assume fixed wrap lengths and a taut inextensible cable. Find carriage motion.',
      steps:[
        {text:'The fixed material length gives 3y + x = constant. Differentiate once to find carriage velocity −0.30 m/s.'},
        {text:'A second derivative gives 3ÿ − 0.60 = 0. The acceleration is +0.20 m/s², downward.'},
      ],check:'A negative velocity and positive acceleration imply that the carriage is moving upward and slowing down. The result relies on all three spans staying parallel.'},
    {
      title:"Two changing lengths and a horizontal guide",
      prompt:"Two telescoping struts join fixed pins at (0, 0) and (1.20, 0) m to a common pin at (0.60, 0.80) m. All pins move or lie in one plane. Near this instant the left strut extends steadily at 0.30 m/s and the right retracts steadily at 0.30 m/s. Determine the velocity and acceleration of the common pin. Can a horizontal guide through that pin enforce these commands for a short interval?",
      steps:[
        {text:"Take the current instant as t = 0. Each initial length is 1 m. For t in seconds the two squared distances in square meters give independent constraints.",math:"x^2+y^2=(1+0.30t)^2,\\qquad(x-1.20)^2+y^2=(1-0.30t)^2"},
        {text:"Subtract the equations first. The quadratic time terms cancel. The pin therefore advances horizontally at 0.50 m/s with no horizontal acceleration.",math:"2.40x-1.44=1.20t,\\qquad x=0.60+0.50t"},
        {text:"Substitute back. The vertical velocity vanishes at t = 0, yet a nonzero second derivative remains. Use the positive branch because the pin is above the fixed pins.",math:"y^2=0.64-0.16t^2,\\quad 2y\\dot y=-0.32t,\\quad 2(\\dot y^2+y\\ddot y)=-0.32"},
        {text:"The pin velocity is (0.50, 0) m/s and its acceleration is (0, −0.20) m/s². The guide would require zero vertical acceleration. The guided motion matches both length commands in velocity at that instant, but cannot maintain them."},
      ],
      check:"Hold the pin at y = 0.80 m while x advances at the calculated rate. Each required squared length then contains 0.25t², while the drives prescribe 0.09t². The discrepancy starts at second order, which explains why a velocity test misses it.",
    },
  ],
  practice:[
    {kind:'number',label:'Downward velocity',unit:'m/s',value:-0.4,abs:0.001,slips:[
        {value:0.4,feedback:'The magnitude matches half the cable speed. The pulley rises on a downward-positive axis.'},
      ],prompt:'A moving pulley has two vertical spans of the same taut inextensible cable. Both lengthen with downward coordinate y. The drum reels in cable at 0.80 m/s, positive, and no other span or wrap changes length. Find the signed pulley velocity.',hint:'A positive amount wound onto the drum reduces the sum of free spans.',
      solution:[
        {text:'The cable length condition is 2y + s = constant.'},
        {text:'The time derivative gives ẏ = −0.80/2 = −0.40 m/s.'},
      ],check:'The two spans each shorten by 0.40 m in one second of steady motion.'},
    {kind:'number',label:'Vertical speed component',unit:'m/s',value:0.6,abs:0.002,slips:[
        {value:-0.6,feedback:'For the positive coordinate branch, decreasing x requires increasing y.'},
      ],prompt:'A rigid link joins sliders at x = 0.80 m and y = 0.60 m on perpendicular axes through one origin. The x coordinate is decreasing at 0.45 m/s. Determine the signed y velocity.',hint:'Differentiate the sum of the squared distances to the crossing.',
      solution:[
        {text:'The constraint gives 0.80(−0.45) + 0.60ẏ = 0.'},
        {text:'Solving yields ẏ = +0.600 m/s.'},
      ],check:'At this instant the relative velocity is perpendicular to the link.'},
    {kind:'choice',correct:0,options:[
        {text:'No. The horizontal speed must be zero.',feedback:'The link lies along the horizontal direction. There can be no relative speed along its length.'},
        {text:'Yes. Choose a sufficiently large vertical speed.',feedback:'Multiplying any finite vertical speed by y still gives zero at that point.'},
        {text:'Yes. The acceleration can compensate.',feedback:'A finite acceleration cannot correct a nonzero first derivative of a fixed length at the same instant.'},
      ],prompt:'Two sliders on perpendicular axes are at x = L and y = 0, joined by a rigid link of length L. A command specifies nonzero horizontal speed and a finite vertical speed. Is it admissible?',hint:'Substitute the actual coordinates in the original velocity equation before dividing by any coordinate.',
      solution:[
        {text:'The velocity equation reduces to L times the horizontal speed equal to zero.'},
        {text:'For a nonzero link length this rules out the proposed command.'},
      ],check:'A vertical speed can be nonzero there if the horizontal velocity vanishes and the acceleration constraint is satisfied.'},
    {kind:'number',label:'Horizontal acceleration',unit:'m/s²',value:-1.8,abs:0.002,slips:[
        {value:0,feedback:'Constant length eliminates the rate of extension. It still allows an inward relative acceleration.'},
      ],prompt:'Two sliders on perpendicular axes through one origin are joined by a rigid link. At x = 0.80 m and y = 0, the vertical slider moves upward at 1.20 m/s. Find the required horizontal acceleration.',hint:'Differentiate the length constraint twice. Retain the squared speed terms at alignment.',
      solution:[
        {text:'Differentiate x² + y² = L² once. At y = 0, the equation x ẋ + y ẏ = 0 requires ẋ = 0 because x is positive.'},
        {text:'Differentiate again before setting y and ẋ to zero. The acceleration condition becomes 0.80ẍ = −1.20², with y = 0 eliminating the vertical acceleration term.'},
        {text:'The result is −1.80 m/s².'},
      ],check:'Reversing vertical velocity would leave this instantaneous acceleration unchanged.'},
  ],
  assignment:{title:'Program a diagonal cable retractor',brief:'A point carriage on a level guide is x meters to the right of a point directly beneath a fixed eye 0.60 m above the guide. The only changing straight span has length ℓ from the eye to the carriage. Assume an ideal eye and a taut inextensible cable. Initially x = 0.80 m. Take t = 0 during steady retraction at 0.20 m/s, after startup. Continue at that rate while the geometry permits it.',
    deliverables:['Derive velocity and acceleration in terms of x, ℓ and the commanded span derivatives.','Compute carriage motion initially and when x = 0.45 m. Find the elapsed time and the earliest time the command becomes geometrically impossible to continue.','Replace the command with a constant leftward carriage speed of 0.25 m/s. Specify the required cable speed at x = 0.45 m and as x tends to zero.'],
    review:[
        {text:'The geometry gives x² + 0.60² = ℓ². Differentiate twice to obtain the signed relations.',math:String.raw`x\dot x=\ell\dot\ell,\qquad x\ddot x=\dot\ell^2+\ell\ddot\ell-\dot x^2`},
        {text:'Initially ℓ = 1 m, ẋ = −0.25 m/s and ẍ = −0.028125 m/s². At x = 0.45 m the span is 0.75 m, ẋ = −0.3333 m/s and ẍ = −0.1580 m/s². This takes 1.25 s.'},
        {text:'The eye-to-guide height is the minimum span. At 2.00 s the prescribed length reaches 0.60 m. The predicted carriage speed grows without bound on approach. A finite-speed system must change the command sooner.'},
        {text:'At constant ẋ = −0.25 m/s, the span must shorten at 0.15 m/s when x = 0.45 m. Since ℓ̇ = (x/ℓ)ẋ, the required shortening rate tends to zero at the closest point. Passing that point at the same carriage velocity would require paying cable out. A force balance would still be needed to verify tension.'},
      ]},
  readings:[
    {title:'MIT 16.07, degrees of freedom and constraints',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec02/',lookFor:'Identify a configuration constraint and the local number of independently selectable inputs.'},
    {title:'MIT 16.07, curvilinear motion in Cartesian coordinates',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec04/',lookFor:'Separate prescribed motion in a coordinate from the resulting motion along a path.'},
    {title:'MIT 2.003SC, velocity, acceleration and rotational motion',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/velocity-acceleration-and-rotational-motion/',lookFor:'Check the velocity and acceleration definitions used when differentiating a length.'},
  ],
} satisfies Week
