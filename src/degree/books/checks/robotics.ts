import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "strang",
    "section": "1.1",
    "page": 6,
    "end": 6,
    "viewer": 16,
    "focus": "Look at the region swept out by two independent directions. A real slide limits the coefficients in the linear combination.",
    "ask": "An inspection gantry adds two strokes. The first can move 0 to 80 mm along (1, 0). The second can move 0 to 100 mm along (0.6, 0.8). Can the probe reach (30, 64) mm from the common zero?",
    "explain": "Only the diagonal slide contributes vertical motion, so it must advance 64/0.8 = 80 mm. That also supplies 48 mm horizontally, requiring −18 mm on the first slide. The target lies outside the reachable set despite two independent directions."
  },
  {
    "week": "02",
    "book": "strang",
    "section": "8.1",
    "page": 401,
    "end": 402,
    "viewer": 411,
    "focus": "Compare the image of a point with the image of a displacement. Test what a proposed coordinate map does to zero.",
    "ask": "A fixed camera maps a point (x, y) in camera millimeters to (100 − y, 40 + x) in robot millimeters. A feature moves from (2, 7) to (5, 3) in camera coordinates. Which robot displacement should be sent to a tracking controller?",
    "explain": "The two robot positions are (93, 42) and (97, 45) mm. Their difference is (+4, +3) mm. The common translation cancels, leaving a rotation of the camera displacement alone."
  },
  {
    "week": "03",
    "book": "kreyszig",
    "section": "9.3",
    "page": 372,
    "end": 372,
    "viewer": 398,
    "focus": "The rotational velocity field depends on distance from an axis. Use the cross product to recover a point on that axis from a velocity measured elsewhere.",
    "ask": "A rigid tool rotates about a fixed axis with angular velocity (0, 0, +4) rad/s and no axial advance. At one instant the tool point at the world origin moves at (+0.12, −0.08, 0) m/s in the same right-handed frame. Where does the axis pierce the xy plane?",
    "explain": "Call the intersection (a, b, 0). The offset to the moving point is (−a, −b, 0), so its velocity is (4b, −4a, 0). This puts the axis at (0.020, 0.030, 0) m."
  },
  {
    "week": "04",
    "book": "strang",
    "section": "8.2",
    "page": 414,
    "end": 414,
    "viewer": 424,
    "focus": "Trace the order in which transformations act on a vector. A tool direction can reveal a reversed joint order without measuring link lengths.",
    "ask": "A wrist maps a tool vector into base coordinates by Rz(90°) Rx(90°) acting on a column, with right-hand rotations about the named axes. A calibration beam points along tool +z. Would applying the factors in reverse produce the same beam direction?",
    "explain": "The stated product rotates +z first to −y, then to +x. In the reversed product, rotation about z leaves +z fixed before the x rotation takes it to −y. The two predicted beam directions are perpendicular."
  },
  {
    "week": "05",
    "book": "colley",
    "section": "1.3",
    "page": 20,
    "end": 21,
    "viewer": 42,
    "focus": "Form the squared norm of a sum of link vectors. The dot product exposes which elbow angles remain possible at a fixed reach.",
    "ask": "A planar arm has two 250 mm links. Its first joint can turn freely, but the second is limited to −100° through +100° relative to a straight elbow at zero. Can either inverse branch place the tip 250 mm from the shoulder?",
    "explain": "The required angle q satisfies 250² = 2 × 250²(1 + cos q). Thus cos q = −0.5 and the two principal branches require +120° or −120°. Both violate the elbow stop."
  },
  {
    "week": "06",
    "book": "strang",
    "section": "7.2",
    "page": 371,
    "end": 371,
    "viewer": 381,
    "focus": "Use orthonormal singular directions to compare velocity demands in the same norm. Independent checks along each axis may hide a combined actuator limit.",
    "ask": "A 2 × 2 arm Jacobian has singular values 0.50 and 0.10 m/rad. The requested tip velocity has components 0.40 and 0.070 m/s along the corresponding left singular directions. Is a joint-rate vector of Euclidean norm at most 1 rad/s sufficient?",
    "explain": "The components in the right singular basis must be 0.80 and 0.70 rad/s. Each is below 1, but their combined norm is √1.13 ≈ 1.063 rad/s. Full rank allows a unique kinematic solution that exceeds the limit."
  },
  {
    "week": "07",
    "book": "strang",
    "section": "3.2",
    "page": 135,
    "end": 136,
    "viewer": 145,
    "focus": "A null vector can redistribute a local correction without changing its task effect. Use actual joint limits to bound how much redistribution is useful.",
    "ask": "A differential driven by three slides gives a tool increment (a + b, b + c) in mm. The proposed increments (3, 1, 2) meet the task but a must be at most 2. Both b and c must stay in [0, 2]. Can the identical increment be achieved, and if so how?",
    "explain": "All changes proportional to (−1, 1, −1) leave both sums fixed. The limit on a requires at least one unit of this change and the upper bound on b allows at most one. The unique feasible increments are (2, 2, 1) mm."
  },
  {
    "week": "08",
    "book": "kreyszig",
    "section": "9.3",
    "page": 371,
    "end": 372,
    "viewer": 397,
    "focus": "Look at the direction a moment generated by a force can have. A wrist sensor can also detect a couple independent of the chosen origin.",
    "ask": "A sensor reports force (0, 0, 80) N and moment (2, 0, 0.4) N·m about the wrist origin. All readings are exact and share one frame. Can a single point force anywhere on the tool account for this wrench?",
    "explain": "A position vector crossed with the measured force gives (80y, −80x, 0) N·m for coordinates in meters. A 25 mm y offset explains the first component, but no offset generates a moment along z. A 0.4 N·m axial couple remains unexplained by the point force."
  },
  {
    "week": "09",
    "book": "giancoli",
    "section": "8–7",
    "page": 213,
    "end": 213,
    "viewer": 234,
    "focus": "Separate translation of a moving link’s center from rotation about that center. A wrist can move quickly even when one body point is stationary.",
    "ask": "A rigid robot link has mass 2 kg and planar inertia 0.050 kg·m² about its center. Its center travels at 0.60 m/s while it spins at 3 rad/s. A dynamics model assigns all mass to the center. What kinetic energy does that approximation omit at this instant?",
    "explain": "Both descriptions include 0.5 × 2 × 0.60² = 0.36 J of translation. The actual link also stores 0.5 × 0.050 × 3² = 0.225 J in rotation. That term is missing even with the correct center velocity."
  },
  {
    "week": "10",
    "book": "colley",
    "section": "2.5",
    "page": 143,
    "end": 143,
    "viewer": 165,
    "focus": "Apply the chain rule twice to a path defined by one progress variable. The second derivative includes the changing slope of the path.",
    "ask": "A gripper slide position is x = 0.30s² m for dimensionless progress s. At s = 0.50, progress increases at 2 per second but slows with second derivative −3 per second squared. What is the signed acceleration of the slide?",
    "explain": "Velocity is 0.60s times the progress rate. Differentiating again gives 0.60(2² + 0.50 × (−3)) = +1.5 m/s². Increasing path slope more than offsets the slowing progress."
  },
  {
    "week": "11",
    "book": "kreyszig",
    "section": "23.3",
    "page": 981,
    "end": 981,
    "viewer": 1007,
    "focus": "Check what must be included in a planning state before using the shortest path to that state. Future edge cost can depend on how the robot arrived.",
    "ask": "Two routes reach the same station in 4 s facing west or 6 s facing east. The only onward corridor takes 3 s and requires an eastward heading. Reversing heading at the station takes 5 s. Is it valid to discard the slower arrival when minimizing total time?",
    "explain": "The west-facing arrival finishes after 4 + 5 + 3 = 12 s. The east-facing arrival needs only 6 + 3 = 9 s. The graph must distinguish headings at the station to preserve the cheaper continuation."
  },
  {
    "week": "12",
    "book": "shigley",
    "section": "8–4",
    "page": 437,
    "end": 437,
    "viewer": 458,
    "focus": "Use the series-spring argument from the bolt model to track compliance across the wrist and its environment. The same force can produce unequal deflections.",
    "ask": "A rigid actuator advances the base of a compliant wrist 0.50 mm from first contact. The wrist and work support act as two linear springs in series, initially unloaded. The wrist rate is 120 N/mm and the support rate lies between 30 and 60 N/mm. In static equilibrium, can one guarantee a contact force between 10 and 18 N?",
    "explain": "The common contact force is 0.50 divided by the sum of reciprocal stiffnesses. It rises from 12 N to 20 N across the allowed support range. The stiffest support breaks the upper limit by 2 N."
  },
  {
    "week": "13",
    "book": "giancoli",
    "section": "8–3",
    "page": 205,
    "end": 205,
    "viewer": 226,
    "focus": "Relate a wheel’s angular motion to the distance traveled at the axle. The effective rolling radius can matter as much as angular resolution.",
    "ask": "A no-slip differential drive has 0.40 m wheel spacing and effective radii of 49 mm on the left and 51 mm on the right. Both wheels turn forward by exactly 20 rad. Taking left turns as positive, what heading change should replace a prediction of straight travel?",
    "explain": "The left and right wheel paths are 0.98 and 1.02 m. Their difference equals wheel spacing times signed heading change, giving (1.02 − 0.98)/0.40 = +0.10 rad. The platform turns left despite equal encoder angles."
  },
  {
    "week": "14",
    "book": "stewart",
    "section": "4.2",
    "page": 292,
    "end": 293,
    "viewer": 327,
    "focus": "Use a derivative bound to check what two torque samples can establish about the interval between them. Apply the bound from both ends.",
    "ask": "An arm’s joint torque is 8.0 N·m at time zero and 9.0 N·m at 0.10 s. It is differentiable with absolute rate bounded by 30 N·m/s. Can these data certify an absolute limit of 10.0 N·m over the entire interval?",
    "explain": "At time t in seconds the torque is at most the smaller of 8 + 30t and 9 + 30(0.10 − t). These bounds cross at t = 1/15 s and give an upper bound of 10.0 N·m. Even the first sample alone keeps torque above 5 N·m throughout, so the absolute limit is certified."
  }
] satisfies ReadingCheck[]
