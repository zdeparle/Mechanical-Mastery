import figures from '../figures/robotics/03'
import type {Week} from '../types'

export default {
  figures,
  id:'03', title:'Twists, screw axes and rigid motion',
  question:'The wrist origin travels on a circle while the tool rotates about a fixed hinge. Why might the linear part of its spatial twist be zero?',
  goals:['Compute point velocities from angular velocity and a reference velocity.','Express a fixed screw axis and distinguish spatial from body twist coordinates.','Construct a finite rotation about an offset axis and verify its fixed points.'],
  needs:['Cross products in a right-handed frame','Rotation matrices and homogeneous transforms','Velocity of two points on a rigid body'],
  workshop:'07-01',
  onPaper: {
    after:"Normalize a screw axis",
    title:"Which probe sees the missing rotation?",
    ask:"Can two markers identify the instantaneous twist of a rigid gripper? In one right-handed frame the markers are A at the origin and B at (0.40, 0, 0) m. Their velocities are (0.10, 0, 0) and (0.10, 0.20, −0.40) m/s. Determine what remains unknown. Then add a reading of −0.60 m/s along z at C = (0, 0.30, 0) m and find the signed screw pitch.",
    steps:[
      {text:"A supplies the constant term of the spatial twist. Subtract its velocity from the reading at B. Rotation about the line AB contributes nothing to this difference.",
        math:"\\begin{aligned}\\omega\\times p_B&=(0,0.40\\omega_z,-0.40\\omega_y)\\\\\\omega&=(w,1,0.50)\\ \\mathrm{rad/s}\\end{aligned}"},
      {text:"C lies off the marker line. Its z velocity fixes the missing component.",
        math:"v_{Cz}=0.30w=-0.60\\quad\\Rightarrow\\quad w=-2\\ \\mathrm{rad/s}"},
      {text:"Project the velocity at A along the angular velocity and divide by the angular speed. A negative pitch means advance opposite the positive rotation axis.",
        math:"h=\\frac{\\omega\\cdot v_A}{\\omega\\cdot\\omega}=\\frac{-0.20}{5.25}\\approx-0.0381\\ \\mathrm{m/rad}"},
    ],
    verify:"Using B instead gives the same numerator, −0.20 + 0.20 − 0.20 = −0.20. A third marker anywhere on AB would still miss the rotation about that line.",
  },
  sections:[
    {title:'Describe an entire instantaneous velocity field',steps:[
        {text:'If point A has velocity vₐ and the body angular velocity is ω, every material point P has a velocity obtained by adding the rotational contribution about A. Express all coordinates and velocities in one frame.',math:String.raw`v_P=v_A+\omega\times(p_P-p_A)=\omega\times p_P+v_s`},
        {text:'The constant term vₛ = vₐ − ω × pₐ is the velocity assigned by this rigid motion to the point instantaneously at the space origin. There need not be material there. A spatial twist stacks angular velocity first and that constant term second.'},
        {text:'For pure rotation about an axis through the space origin, vₛ vanishes. A wrist at a nonzero radius still has a nonzero origin velocity. Confusing those two linear quantities can corrupt both a velocity calculation and a power calculation.'},
      ]},
    {title:'Normalize a screw axis',steps:[
        {text:'For a revolute joint let the unit axis direction be s and let q be any point on its axis, both described in the space frame. A rotation at unit angular speed gives zero velocity at q, so the constant term must cancel s × q. A screw of pitch h adds h metres per radian along the axis.',math:String.raw`S=\begin{bmatrix}s\\-s\times q+hs\end{bmatrix},\qquad V_s=S\dot\theta`},
        {text:'For a rigid body with nonzero angular velocity, the cross product term is perpendicular to ω. Every point has the same velocity component parallel to the axis. Points on the instantaneous screw axis have just that parallel component. To test a proposed axis point q, calculate',math:String.raw`v(q)=v_s+\omega\times q,\qquad \omega\times v(q)=0\quad\text{on the axis}.`},
        {text:'For instance, take ω = (0, 2, 0) rad/s and vₛ = (−0.6, 0.1, 0.4) m/s. At q = (0.20, 0, 0.30) m the rotational contribution is (0.6, 0, −0.4) m/s. The remaining velocity is along +y, corresponding to a pitch of 0.050 m/rad.'},
        {text:'Choosing a different point along the same axis adds a vector parallel to s and leaves its cross product unchanged. A prismatic joint uses the separate convention S = (0,d), with unit translation direction d and displacement coordinate in metres.'},
        {text:'If a body frame has orientation R and origin p in the space frame, transform the actual origin velocity back into the body axes. For the same instantaneous motion, the angular part is rotated as a direction.',math:String.raw`\omega_b=R^T\omega_s,\qquad v_b=R^T(v_s+\omega_s\times p)`},
        {text:'The body twist uses the velocity at the body origin expressed in body coordinates. Compare twists only after aligning both the axes and the point about which the linear term is defined.'},
      ]},
    {title:'Integrate a fixed axis without small-angle drift',steps:[
        {text:'Write [s] for the skew matrix that multiplies a vector to give s crossed with it. Split a vector into its projection along s and a perpendicular remainder. A rotation leaves the projection fixed. In the perpendicular plane the remainder gains a cosine factor and its quarter-turn s × v gains a sine factor. Since s × (s × v) = s(s · v) − v for unit s, collecting terms gives Rodrigues’ formula.',math:String.raw`R=I+\sin\theta\,[s]+(1-\cos\theta)[s]^2`},
        {text:'For an offset revolute axis, subtract q from the point, rotate and add q back. A screw also advances hθ along the axis. This is the action of the homogeneous matrix exponential of the constant screw generator.',math:String.raw`p'=q+R(p-q)+h\theta s,\qquad t=(I-R)q+h\theta s`},
        {text:'Check zero angle, rotations of points on the axis and preservation of pairwise distances. For pure translation skip the rotation and add the displacement along d. An arbitrary sequence of rotations about different axes generally requires an ordered product. For an independent velocity check at constant joint rate, evaluate the position at times t + Δt and t − Δt using the same axis. Divide their difference by 2Δt. In the transverse plane this secant scales the instantaneous velocity by sin(ωΔt)/(ωΔt) for angular speed ω. Taylor expansion predicts roughly a fourfold error reduction when the step halves, until rounding becomes important.'},
      ]},
  ],
  worked:[
    {title:'Compare the wrist velocity and spatial twist',prompt:'A planar body rotates at +3 rad/s about the space z-axis through the origin. Its body origin is p = (0.4,0.2,0) m. Body axes are rotated +90° about z from space axes. Find the linear parts of both twists.',
      steps:[
        {text:'Pure rotation about the space origin gives vₛ = (0,0,0) m/s.'},
        {text:'The origin velocity in space is (0,0,3) × (0.4,0.2,0) = (−0.6,1.2,0) m/s.'},
        {text:'Express that vector in body axes by a −90° rotation. The body linear term is (1.2,0.6,0) m/s.'},
      ],check:'Speed magnitude is 3√(0.4² + 0.2²) ≈ 1.342 m/s. The two descriptions agree on the actual point velocity.'},
    {title:'Rotate about an offset hinge',prompt:'A vertical revolute axis passes through q = (0.3,0,0) m. With unit direction +z, rotate point p = (0.5,0.1,0) m through +90°. Find the screw linear term and the new point.',
      steps:[
        {text:'The unit-rate contribution is −s × q = (0,−0.3,0) m per radian.'},
        {text:'Relative to the hinge, the point starts at (0.2,0.1,0) m. Rotation sends this vector to (−0.1,0.2,0) m.'},
        {text:'Adding q back gives (0.2,0.2,0) m. Equivalently the homogeneous translation is (0.3,−0.3,0) m.'},
      ],check:'The offset transformation maps q back to itself. A rotation about the space origin alone would fail that test.'},
    {
      title:"Locate a helical guide from one measured transform",
      prompt:"One stroke maps every point p in a tool from its initial to its final base coordinates by p′ = R p + (150,50,−3) mm. R is a +90° rotation about the z direction. The motion follows one fixed screw through exactly this angle with no extra turns. Recover the screw axis and signed advance per radian. Find the translation term after two identical strokes.",
      steps:[
        {text:"A point on the axis can advance along z but has no transverse motion. Take the axis point q with z = 0. Matching its two transverse coordinates gives a nonsingular pair of equations.",math:"q_x+q_y=150,\\qquad -q_x+q_y=50\\quad(\\mathrm{mm})"},
        {text:"The axis is parallel to +z through (50,100,0) mm. The negative axial translation belongs to a positive rotation, so the signed pitch is negative.",math:"h=\\frac{-3}{\\pi/2}=-\\frac6\\pi\\approx-1.910\\ \\mathrm{mm/rad}"},
        {text:"The first translation t rotates during the second stroke. The composed translation is R t + t = (−50,150,−3) + (150,50,−3) = (100,200,−6) mm."},
      ],
      check:"A half-turn around the recovered axis sends the base origin to twice the transverse axis offset, with 6 mm of descent. Four strokes cancel all transverse translation and leave a signed axial advance of −12 mm.",
    },
  ],
  practice:[
    {kind:'number',label:'Spatial linear y component',unit:'m/s',value:-0.8,abs:0.002,slips:[
        {value:0.8,feedback:'This is the rotational velocity assigned to the axis point by rotation about the space origin. The constant term cancels it.'},
      ],prompt:'A body rotates at +2 rad/s about the +z axis direction through (0.4,0,0) m in a right-handed space frame. There is no axial translation. Find the y component of the linear part of its spatial twist.',hint:'The axis point must have zero total velocity.',
      solution:[
        {text:'The y component of ω × q is +2(0.4) = +0.8 m/s.'},
        {text:'The spatial constant term therefore has y component −0.8 m/s.'},
      ],check:'A material point at x = 0.5 m and y = 0 has velocity +0.2 m/s along y, consistent with its 0.1 m radius.'},
    {kind:'choice',correct:1,options:[
        {text:'The linear part increases by 2s.',feedback:'Moving the reference point along the axis does not add physical translation.'},
        {text:'Neither part changes.',feedback:'The new point lies on the same line and s × s is zero.'},
        {text:'The angular part changes sign.',feedback:'The selected positive axis direction was retained.'},
      ],prompt:'A point q used to define a revolute axis is moved 2 m along the same unit axis direction s. Which part of the normalized screw changes?',hint:'Evaluate the added term s crossed with a vector parallel to s.',
      solution:[
        {text:'Replacing q with q + 2s adds −2s × s to the linear part.'},
        {text:'This term vanishes. Both descriptions assign zero instantaneous velocity to every point on the axis.'},
      ],check:'Changing the actual axis direction and reversing the angle sign together is a different equivalent parameterization.'},
    {kind:'number',label:'Axial advance',unit:'mm',value:6,abs:0.005,slips:[
        {value:37.699,feedback:'Twelve is the advance per full turn. The normalized pitch for a radian is smaller by 2π.'},
      ],prompt:'A screw advances 12 mm per complete positive revolution. What positive axial displacement accompanies a rotation of π radians?',hint:'Convert advance per turn to advance per radian before applying the angle.',
      solution:[
        {text:'The axial pitch per radian is 12/(2π) mm.'},
        {text:'Multiplying by π gives 6 mm.'},
      ],check:'A full turn would restore the initial orientation while advancing by 12 mm.'},
    {kind:'number',label:'Transformed x coordinate',unit:'m',value:0.5,abs:0.001,slips:[
        {value:-0.1,feedback:'This rotates around the space origin. The actual pivot has a nonzero offset.'},
      ],prompt:'Rotate a point at (0.1,0.2) m through 180° around a fixed pivot at (0.3,0.1) m. Find its new x coordinate.',hint:'Work with the vector from the pivot to the point.',
      solution:[
        {text:'The initial x offset is 0.1 − 0.3 = −0.2 m.'},
        {text:'A half turn reverses that offset. Adding it to 0.3 m gives 0.5 m.'},
      ],check:'The midpoint of initial and final positions coincides with the pivot.'},
  ],
  assignment:{title:'Check a screw motion in two frames',brief:'A vertical screw axis runs through (0.20,−0.10,0) m with unit direction +z. The carriage turns at +4 rad/s and advances 0.005 m per radian. At the instant studied, its body origin is (0.50,0.10,0.25) m and its axes are rotated +90° about z from the space axes. Assume this screw is fixed in space.',
    deliverables:['Calculate the normalized screw and spatial twist. Recover the carriage origin velocity in both frames.','Predict the new origin position after a further positive quarter turn. Check radius and axial advance.','Independently approximate the instantaneous velocity from a centered difference of the finite-motion formula using a small time step. Explain the expected error trend.'],
    review:[
        {text:'The normalized lower block is (−0.10,−0.20,0.005) m per radian. Multiplying by four gives (−0.40,−0.80,0.020) m/s. Angular velocity is (0,0,4) rad/s.'},
        {text:'At the carriage origin the space velocity is (−0.80,1.20,0.020) m/s. The body representation is (1.20,0.80,0.020) m/s.'},
        {text:'The lower block is evaluated at the space origin, so converting to the carriage first adds ω × p = (−0.40, 2.00, 0) m/s before rotating axes. A quarter turn rotates the transverse offset (0.30,0.20) into (−0.20,0.30) m. The new point is (0,0.20,0.25 + 0.005π/2) m. The radius remains √0.13 m.'},
        {text:'For times ±Δt use angles ±4Δt and divide the position difference by 2Δt. For Δt = 0.01 s the transverse components are about (−0.79979, 1.19968) m/s. Each exact component is scaled by sin(4Δt)/(4Δt) in the difference. Its leading error factor is −(4Δt)²/6, so halving the step cuts this error by about four until roundoff matters. The axial term is linear in time.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, twists',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/3-3-2-twists-part-1-of-2/',lookFor:'Identify the reference frame and point encoded by the two blocks of a twist.'},
    {title:'Northwestern, Modern Robotics, exponential coordinates of rigid-body motion',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/3-3-3-exponential-coordinates-of-rigid-body-motion/',lookFor:'Recover finite displacement from a constant screw motion.'},
    {title:'Northwestern, Modern Robotics, homogeneous transformations',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/3-3-1-homogeneous-transformation-matrices/',lookFor:'Relate the translation column of an offset rotation to the fixed point condition.'},
  ],
} satisfies Week
