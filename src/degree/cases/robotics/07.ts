import drawings from '../../figures/cases/robotics/07'
import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  drawings,
  title:'Can the arm follow a moving ink mark?',
  weeks:['02','04','05','06'],
  setup:'Sketch the camera axes on top of the arm axes. Which part of a point transformation should disappear when it is applied to a velocity?',
  main:{
    brief:'A planar arm has links 0.400 m and 0.300 m. Measure q₁ counterclockwise from base X and q₂ counterclockwise from link one. Only the elbow branch 0 < q₂ < 180° is allowed. A fixed camera has its origin at (0.420, 0.150) m in the base frame. Its positive axes point along base +Y and −X respectively. In camera coordinates a mark is at (0.150, 0.020) m and moving at (0.080, 0.150) m/s. Match the position and planar velocity of the mark at this instant. Joint speed magnitudes may reach 0.28 and 0.24 rad/s respectively. Ignore acceleration, obstacles and orientation.',
    tasks:[
      num('At coincidence with the mark, what relative elbow angle is required?','Elbow angle','°',90,.002,'Translate the rotated point, then use the squared distance from the shoulder.',[
        t('The base coordinates are (0.420 − 0.020, 0.150 + 0.150) m. Squared reach is 0.25 m².'),
        t('The link squares already sum to 0.25 m². The cross term 2L₁L₂ cos q₂ vanishes on the allowed branch at 90°.')],
        'The first link lies along +X and the second along +Y.',[[-90,'That elbow branch also reaches the mark but violates the joint interval.']]),
      num('Find the signed elbow rate needed to match the full velocity before applying limits.','Elbow rate','rad/s',.3,.00005,'Write the tangent velocity produced at the ink mark by each joint moving separately.',[
        t('Rotate the velocity to (−0.150, 0.080) m/s. The first joint has moment arm (0.400, 0.300) m and the second (0, 0.300) m.'),
        t('Vertical motion fixes the shoulder rate at 0.080/0.400 = 0.20 rad/s. The absolute second-link rate is 0.150/0.300 = 0.50 rad/s. Their difference gives 0.30 rad/s.')],
        'The two joints contribute −0.060 and −0.090 m/s horizontally.',[[.5,'That is the second link rate in the fixed frame. The encoder measures relative rotation.'],[-.3,'Increasing either joint angle moves the tip to the left in this pose.']]),
      {...num('The table carrying the ink can slow down. What largest percentage of its speed preserves the requested direction and respects both joint limits?','Allowed speed','%',80,0,'A common scaling of the velocity scales both required rates.',[
        t('The shoulder allows a factor 0.28/0.20 = 1.4. The elbow allows 0.24/0.30 = 0.80. Take the smaller ratio.')],
        'At 80%, the shoulder uses 0.16 rad/s.',[[140,'Inspect the elbow speed at this setting.']]),
        context:'specified limit',limitFeedback:{
          below:'The joint limits still leave room for faster motion. Scale both joint rates by the same factor and test each limit.',
          above:'The elbow would turn too quickly. Compare each permitted speed with the magnitude demanded at full speed.'
        }},
      decide('If only the over-limit joint rate is clipped, how does the tip velocity change in base coordinates?',[
        ['It follows the same line at exactly the allowed percentage.','The other rate would have to scale by the same factor.'],
        ['Only the X component changes.','The elbow column has no vertical component at this pose.'],
        ['It loses both components at a singular pose.','The two tangent directions span the plane.']],1,'Inspect the vertical component of each velocity column.',[
          t('Clipping gives (−0.132, 0.080) m/s. The ratio of the components has changed.')],
        'Compare against uniformly scaled motion of (−0.120, 0.064) m/s.')
    ],
    defend:'Recover the shoulder angle and both velocity columns from one sketch. Explain why a reachable point and a nonsingular pose still leave a tracking error.',
    review:[
      t('The shoulder is at zero angle on this branch because a horizontal first link followed by a vertical second link gives exactly (0.400, 0.300) m. A fixed camera offset affects position only.'),
      t('Each column is its joint-to-mark vector rotated through +90°. The determinant is 0.120 m².',String.raw`\begin{bmatrix}-.30&-.30\\.40&0\end{bmatrix}\dot q=\begin{bmatrix}-.15\\.08\end{bmatrix}`),
      t('With two independent columns the rates are unique. The required elbow rate exceeds its bound, so a different pair cannot reproduce both components. Slowing the mark changes the demand.')
    ]},
  transfer:{
    brief:'The mark must now move at its original speed. Place the shoulder on an additional straight slide parallel to base X. Its current displacement is zero. Take slide velocity s as positive along base +X, with |s| ≤ 60 mm/s. Keep the same fixed camera, pose and revolute rate limits. Find the smallest slide intervention that restores exact tracking now.',
    tasks:[
      {...num('Give the signed slide speed of smallest magnitude that works.','Slide speed','mm/s',-18,0,'The slide adds a horizontal component only. Write the admissible interval for the elbow as an interval for s.',[
        t('The shoulder rate remains 0.20 rad/s. At s in m/s the elbow rate is 0.30 + s/0.300. Its upper limit requires s ≤ −0.018 m/s.'),
        t('The lower elbow limit gives s ≥ −0.162 m/s. Intersect with the slide bounds. The feasible value closest to zero is −18 mm/s.')],
        'The slide supplies the horizontal shortfall left by clipping.',[[18,'The mark travels toward negative X. A positive slide makes the elbow work harder.']]),
        context:'specified limit',limitFeedback:{
          below:'This calls for too much negative slide speed. Check the feasible value closest to zero.',
          above:'This leaves too much of the negative X motion to the elbow. Resolve the horizontal rate with the given slide sign.'
        }},
      num('At full negative slide speed what elbow rate would preserve tracking?','Revised elbow rate','rad/s',.1,.00005,'Substitute the slide velocity with its sign.',[
        t('Slide motion supplies −0.060 m/s and shoulder motion supplies another −0.060 m/s. The elbow supplies −0.030 m/s, requiring +0.10 rad/s.')],
        'Vertical motion is still 0.080 m/s.'),
      decide('Which conclusion can be drawn about the added axis?',[
        ['Several instantaneous allocations work, with no guarantee for the rest of the path.','Both bounds and the velocity map can change with configuration.'],
        ['The three joint rates are uniquely determined by the two velocity components.','The slide and elbow can trade horizontal contributions.'],
        ['The minimum slide speed makes the arm singular.','A speed constraint can bind with a full-rank Jacobian.']],0,'Count independent velocity components and compare two feasible rate choices.',[
          t('Every slide speed from −60 to −18 mm/s gives an admissible rate pair here.')],
        'An entire path would also need travel and acceleration checks.')
    ],
    defend:'Exhibit two distinct feasible rate triples. State exactly what further evidence would justify tracking beyond this instant.',
    review:[
      t('In mm/s and rad/s, (−18, 0.20, 0.24) and (−60, 0.20, 0.10) both give the required velocity. Their difference lies in the null space of the new velocity map.'),
      t('Future poses change both tangent vectors. Integrate a consistent rate choice and check travel, rates and accelerations along the whole path before claiming continuous tracking.')
    ]},
  rubric:['Did I rotate the velocity without translating it?','Did I distinguish relative elbow rate from absolute link rate?','Did I intersect all speed limits and identify the time interval supported by the calculation?']
} satisfies StudyCase
