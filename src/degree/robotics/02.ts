import figures from '../figures/robotics/02'
import type {Week} from '../types'

export default {
  figures,
  id:'02', title:'Frames, rotations and camera measurements',
  question:'A camera locates a target correctly in its own frame. How can the commanded robot position still be wrong?',
  goals:['Interpret the columns of a proper rotation and compose frame transforms.','Convert points, directions and tool offsets into a common reference frame.','Estimate a planar camera alignment from fiducials and test it with independent data.'],
  needs:['Matrix products and transpose','Unit vectors and trigonometry','Coordinate differences and distance'],
  sections:[
    {title:'Read the frame names in order',steps:[
        {text:'Write R_AB for a matrix that maps coordinates expressed in frame B into frame A. Its columns are the unit axes of B expressed in A. A valid rotation has mutually orthogonal unit columns and determinant +1. A matrix with determinant −1 may preserve lengths but includes a reflection.'},
        {text:'For planar rotation write c = cos θ and s = sin θ. Positive θ places the B x-axis counterclockwise from the A x-axis. Its first column gives the coordinates of that new axis.',math:String.raw`R_{AB}=\begin{bmatrix}c&-s\\s&c\end{bmatrix},\qquad R_{AB}^{-1}=R_{AB}^T`},
        {text:'In space use a three-by-three rotation with the same orthogonality and right-handedness conditions. Rotation order generally matters. Start with a tool axis along +z. A positive 90° turn about fixed x sends it to −y, where a subsequent positive 90° turn about fixed y leaves it. In the opposite order the first turn sends it to +x and the last leaves it there.'},
      ]},
    {title:'Transform a point and a direction differently',steps:[
        {text:'Let t_AB denote the position of the B origin in A. The coordinates of a point p transform by rotation followed by translation. A direction d is a difference of two points and the translation cancels.',math:String.raw`p_A=R_{AB}p_B+t_{AB},\qquad d_A=R_{AB}d_B`},
        {text:'A homogeneous transformation places rotation and translation in a single matrix. Append one to a point or zero to a direction. The inverse contains a rotated negative translation because the displacement is now expressed in the other frame.',math:String.raw`T_{AB}=\begin{bmatrix}R_{AB}&t_{AB}\\0&1\end{bmatrix},\qquad T_{BA}=\begin{bmatrix}R_{AB}^T&-R_{AB}^Tt_{AB}\\0&1\end{bmatrix}`},
        {text:'In a planar base, suppose a sensor origin is at (50, 70) mm and its unit axes are (12, 5)/13 and (−5, 12)/13. A target at (66, 55) mm has displacement (16, −15) mm from the sensor. Dot with each axis to obtain sensor coordinates.',math:String.raw`p_{\rm sensor}=\frac1{13}\begin{bmatrix}12&5\\-5&12\end{bmatrix}\begin{bmatrix}16\\-15\end{bmatrix}=\begin{bmatrix}9\\-20\end{bmatrix}\ \mathrm{mm}`},
        {text:'Check by adding nine millimeters along the first sensor axis and negative twenty along the second to the sensor origin. The result must be the original base point. An error in the translation sign can leave lengths unchanged while displacing every target.'},
        {text:'Compose by matching the inner frame labels. For a base B, camera C and target T, multiply T_BC by T_CT. The right factor acts first on a coordinate column. A tool offset in the target frame must be rotated into base coordinates before adding it to the target position.'},
      ]},
    {title:'Test an extrinsic calibration',steps:[
        {text:'Camera extrinsics describe the rigid pose of the camera relative to another frame. The examples start with calibrated metric point coordinates in a known plane. A raw image pixel is not a metric position. Camera intrinsics, projection and depth or a known plane are needed to recover geometry.'},
        {text:'For two distinct corresponding planar fiducials, subtract each pair to remove translation. Their direction change gives the planar rotation if the point ordering is known and reflections are excluded. For corresponding nonzero baselines u and v in the source and destination frames, compute the signed rotation as atan2(uₓvᵧ − uᵧvₓ, u · v). Then solve for translation using either point. Check that both coordinate systems use the same scale.'},
        {text:'In space, one baseline cannot determine rotation about itself. Use suitable noncollinear data, estimate the transform and evaluate independent targets across the working region. A very small angle error creates a position error proportional to distance from the calibration origin.'},
      ]},
  ],
  worked:[
    {title:'Transform the tool point',prompt:'A camera origin lies at (0.60,0.20) m in the base. Its x-axis points along base +y and its y-axis along base −x. A target measured in camera coordinates is (0.12,−0.05) m with a desired approach direction (1,0). Find both in the base frame.',
      steps:[
        {text:'The camera has a +90° planar orientation. Its coordinate map sends (x,y) to (−y,x).'},
        {text:'Rotation sends the target vector to (0.05,0.12) m. Adding the camera origin gives (0.65,0.32) m.'},
        {text:'The approach direction becomes (0,1). Predict the printed result when the same rigid transform is applied with different final coordinates.',program:{source:String.raw`def apply(x, y, w):
    return -y + 600*w, x + 200*w
print(apply(120, -50, 1), apply(1, 0, 0))`,output:'(650, 320) (0, 1)',explain:'The point is expressed in millimetres. The direction has a final coordinate of zero and receives no translation.'}},
      ],check:'Subtracting the origin and rotating by −90° returns (0.12,−0.05) m. Translation cannot change the length of an approach unit vector.'},
    {title:'Solve a planar registration',prompt:'Two labeled fiducials have camera coordinates (20,10) and (120,10) mm. Their base coordinates are (400,300) and (400,400) mm. Determine the proper planar transformation.',
      steps:[
        {text:'The camera baseline is (100,0) mm. The base baseline is (0,100) mm. Lengths agree and the rotation is +90°.'},
        {text:'The first camera point rotates to (−10,20) mm. Subtract it from (400,300) to obtain translation (410,280) mm.'},
        {text:'Apply the transform to the second point to recover (410 − 10,280 + 120) = (400,400) mm.'},
      ],check:'Agreement with both fitted points is a consistency check. Use new points off this line to test the calibration.'},
    {
      title:"Find the camera offset from a turn in place",
      prompt:"A planar wrist turns about the base origin. Its camera axes follow the wrist exactly, but the camera origin has an unknown fixed offset c in wrist coordinates. A stationary mark reads (205,80) mm in camera axes at zero heading and (25,−220) mm at +90° counterclockwise. Find c and the mark’s base coordinates. What reading should a 180° inspection give?",
      steps:[
        {text:"Let z denote the reported point. In wrist coordinates the mark is c + z. Rotating this sum to the base must give the same point in both observations.",math:"c+z_0=R_{90}(c+z_{90}),\\qquad R_{90}(x,y)=(-y,x)"},
        {text:"Collect the offset on the left. The right side is (220,25) minus (205,80) mm.",math:"\\begin{bmatrix}1&1\\\\-1&1\\end{bmatrix}c=\\begin{bmatrix}15\\\\-55\\end{bmatrix}\\ \\mathrm{mm},\\qquad c=(35,-20)\\ \\mathrm{mm}"},
        {text:"The mark lies at (240,60) mm in the base. At 180° its wrist coordinates become (−240,−60) mm. Subtract the fixed wrist offset to predict a camera reading of (−275,−40) mm."},
      ],
      check:"Add c back to the second reading to get (60,−240) mm. A quarter turn recovers (240,60) mm. Without any change in heading, the offset equations would collapse and the stationary mark alone could not locate the camera mount.",
    },
  ],
  practice:[
    {kind:'number',label:'Base x coordinate',unit:'mm',value:270,abs:0.02,slips:[
        {value:340,feedback:'This directly adds the unrotated camera x coordinate to the origin.'},
      ],prompt:'A camera frame is rotated +90° from a robot base and its origin lies at (300,−50) mm in the base. A point in the camera is (40,30) mm. Find its base x coordinate.',hint:'The camera y-axis points along negative base x.',
      solution:[
        {text:'The camera displacement rotates to (−30,40) mm.'},
        {text:'Add the camera origin to get (270,−10) mm in the base. The requested x coordinate is 300 − 30 = 270 mm.'},
      ],check:'The point lies 50 mm from the camera origin in either description.'},
    {kind:'choice',correct:1,options:[
        {text:'The matrix is a valid 180° rotation.',feedback:'Any proper three-dimensional rotation, including a half turn, has determinant +1.'},
        {text:'The map reverses handedness.',feedback:'A proper rotation preserves orientation. Check the defined axis directions for a reflection.'},
        {text:'The camera translation is zero.',feedback:'The rotation determinant does not constrain the location of the camera origin.'},
      ],prompt:'A proposed three-dimensional calibration matrix has orthonormal columns and determinant −1. What does that indicate for a map between right-handed frames?',hint:'Consider what happens to the cross product of two basis axes.',
      solution:[
        {text:'A right-handed rotation preserves the oriented relation between the first two columns and the third.'},
        {text:'Check for a sign reversal in image axes or a reflected coordinate convention before using the calibration.'},
      ],check:'The matrix can preserve every pairwise distance despite failing this orientation check.'},
    {kind:'number',label:'Camera y coordinate',unit:'mm',value:40,abs:0.02,slips:[
        {value:-40,feedback:'This is the base x displacement. The camera y-axis points opposite to it.'},
      ],prompt:'Frame C sits at (100,200) mm in B with heading +90°. A target has B coordinates (60,230) mm. Find its y coordinate expressed in C.',hint:'Subtract the camera origin first, then apply the transpose rotation.',
      solution:[
        {text:'The displacement from the camera origin is (−40,30) mm in B.'},
        {text:'A −90° rotation gives (30,40) mm in C. The target lies 40 mm along positive camera y.'},
      ],check:'Forward transformation returns (100 − 40,200 + 30) = (60,230) mm.'},
    {kind:'number',label:'Small-angle position error',unit:'mm',value:1.2,abs:0.002,slips:[
        {value:0.002,feedback:'This is an angle in radians. Multiply by the distance from the rotation center.'},
      ],prompt:'A target lies 600 mm from the camera origin in the plane. For a small heading error of 0.002 rad and zero translation error, estimate its position error magnitude to first order.',hint:'Use arc length with an angle in radians.',
      solution:[
        {text:'The first-order displacement magnitude is r times the absolute angle error.'},
        {text:'At 600 mm the estimate is 600(0.002) = 1.20 mm.'},
      ],check:'The exact chord 2r sin(0.002/2) differs only at higher order here.'},
  ],
  assignment:{title:'Audit a camera-to-base registration',brief:'Three planar metric fiducials have camera coordinates A = (0,0), B = (200,0) and C = (0,150) mm. Their measured base coordinates are (500,100), (500,300) and (350.6,100.8) mm. Use A and B as exact calibration inputs. Point C is a held-out check. The acceptance criterion is Euclidean error no greater than 0.75 mm. For a target at (80,40) mm in camera coordinates, the desired tool center lies 25 mm farther along camera +x.',
    deliverables:['Find the proper planar transformation and its inverse translation.','Predict the held-out point and assess the error. Identify what one residual cannot reveal.','Compute the nominal tool center. Compare two alternative explanations for the failed check and design an additional measurement.'],
    review:[
        {text:'A defines translation (500,100) mm. The baseline rotates from +x into +y, so the rotation is +90°. The inverse maps (x,y) to (y − 100, 500 − x) mm when the inputs are in millimetres. Its translation (−100,+500) mm sends the base origin to its camera coordinates.'},
        {text:'The predicted C is (350,100) mm. Measured minus predicted is (0.6,0.8) mm, with magnitude 1.0 mm. The check fails. This one discrepancy cannot identify the physical cause.'},
        {text:'The desired tool point in camera coordinates is (105,40) mm, giving (460,205) mm in the base. This is a nominal calculation under a calibration that needs investigation.'},
        {text:'Repeat measurements of C and several off-axis targets at different distances. A mislocated C would give a repeatable error at C alone. An error in the camera y scale could leave A and B exact while producing base x errors proportional to camera y. That effect alone cannot explain the 0.8 mm base y residual. Add checks at both signs of camera y to test this prediction.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, rotation matrices',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/3-2-1-rotation-matrices-part-1-of-2/',lookFor:'Check how rotation columns represent the axes of one frame in another.'},
    {title:'Northwestern, Modern Robotics, homogeneous transformations',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/3-3-1-homogeneous-transformation-matrices/',lookFor:'Follow the composition and inversion rules for rigid transformations.'},
    {title:'MIT Robotic Manipulation, geometric pose estimation',url:'https://manipulation.csail.mit.edu/pose.html',lookFor:'Compare a pose estimate with the observations and assumptions used to obtain it.'},
  ],
} satisfies Week
