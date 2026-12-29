import figures from '../figures/solids/10'
import type {Week} from '../types'

export default {
  figures,
  id:'10', title:'Stress transformation and principal planes',
  question:'A seam can be placed at several angles through a loaded plate. Which orientation limits both opening and sliding?',
  goals:['Resolve a stress tensor into the normal and tangential traction on an oriented plane.','Find principal values and their directions using a quadrant-aware angle.','Distinguish maximum in-plane shear from absolute maximum shear under plane stress.'],
  needs:['Dot products and unit normals','Tension-positive stress and complementary shear','Double-angle identities'],workshop:'04-03',
  sections:[
    {title:'Specify a face before a stress component',steps:[
      {text:'A positive x face has outward normal along +x. Use τ as the y component of traction on that face and also the x component on the positive y face. With no body couples the two are equal. Tensile normal stress is positive.'},
      {text:'For a plane with normal n at angle θ counterclockwise from +x, take the in-plane tangent m another 90° counterclockwise from n. Multiply the stress matrix by the normal to get the traction. Its projections on n and m give opening and signed shear.',math:String.raw`\mathbf n=\begin{bmatrix}\cos\theta\\\sin\theta\end{bmatrix},\quad\mathbf m=\begin{bmatrix}-\sin\theta\\\cos\theta\end{bmatrix},\quad \mathbf t=\begin{bmatrix}\sigma_x&\tau\\\tau&\sigma_y\end{bmatrix}\mathbf n`},
      {text:'An angle marked along the seam describes the tangent. Rotate by 90° first to get a normal. Reversing both n and m reverses the traction vector while leaving its two local components unchanged.'},
    ]},
    {title:'Read the moving point on Mohr’s circle',steps:[
      {text:'For the normal projection, multiplying out n·t gives σₓ cos²θ + 2τ sin θ cos θ + σᵧ sin²θ. Both off-diagonal terms contribute. Use the double-angle identities to collect the average C and the half difference A.',math:String.raw`C=\frac{\sigma_x+\sigma_y}2,\quad A=\frac{\sigma_x-\sigma_y}2`},
      {text:'At θ = 0 the result is the original x face. Increasing θ by 90° leaves the sum of the two normal stresses unchanged and reverses the signed shear in the rotating local basis.',math:String.raw`\begin{aligned}\sigma_n&=C+A\cos2\theta+\tau\sin2\theta\\\tau_{nm}&=-A\sin2\theta+\tau\cos2\theta\end{aligned}`},
      {text:'Squaring the deviation from C and the shear, then adding, removes θ. The stress point travels on a circle of radius R in stress coordinates. With positive shear plotted upward, rotating the normal counterclockwise moves this point clockwise through twice the physical angle.',math:String.raw`(\sigma_n-C)^2+\tau_{nm}^2=R^2=A^2+\tau^2`},
    ]},
    {title:'Find the right extremes',steps:[
      {text:'Principal directions have zero tangential traction. The greater in-plane principal stress acts on a normal at θ₁. The two-argument arctangent uses the signs of both inputs. Directions repeat every 180°.',math:String.raw`\sigma_{1,2}^{\rm plane}=C\pm R,\qquad \theta_1=\tfrac12\operatorname{atan2}(\tau,A)`},
      {text:'When A and τ both vanish, every in-plane direction is principal. Otherwise the other principal normal is perpendicular. Maximum in-plane shear magnitude is R on planes 45° from either principal direction. The accompanying normal stress is C.'},
      {text:'In plane stress the out-of-plane principal value is zero. Include that zero before taking half the largest spread among all principal values. When both in-plane values have the same sign, the absolute maximum shear can exceed R.'},
    ]},
    {title:'Check every angle the installation permits',steps:[
      {text:'At one point take σₓ = 110 MPa, σᵧ = 30 MPa and τ = +30 MPa. A surface normal can lie anywhere from 45° to 80° counterclockwise from +x. An illustrative limit permits a shear magnitude of 45 MPa. Does checking both ends settle the question?'},
      {text:'Here C = 70 MPa and A = 40 MPa. At the endpoints the signed shears are −40.0 and about −41.9 MPa. Both magnitudes pass. To look inside, differentiate the two transformation equations with θ in radians.',
        math:'\\frac{d\\sigma_n}{d\\theta}=2\\tau_{nm},\\qquad \\frac{d\\tau_{nm}}{d\\theta}=-2(\\sigma_n-C)'},
      {text:'A maximum or minimum of signed shear in the interior requires σₙ = C. The major principal normal has angle ½ atan2(30, 40), or 18.435°. Turn a further 45° to find an interior shear extreme at 63.435°.'},
      {text:'At that normal the shear is −50 MPa. The allowable interval includes an orientation that fails. For the largest absolute value, compare magnitudes at the endpoints and every stationary point of the signed quantity. Zeros alone cannot hide a larger magnitude.'}
    ]},
  ],
  worked:[
    {title:'Cut a tie diagonally',prompt:'A thin tie carries 80 MPa tension along x with no other in-plane stress. Resolve the traction on a face whose normal is 30° counterclockwise from x. Use the tangent convention above.',steps:[
      {text:'The stress matrix gives a traction entirely along x of magnitude 80 cos 30° = 69.28 MPa.'},
      {text:'The normal projection is 80 cos² 30° = 60 MPa. The tangent projection is −80 cos 30° sin 30° = −34.64 MPa.'},
      {text:'On the perpendicular face the normal stress is 20 MPa. The two normal stresses add to 80 MPa.'},
    ],check:'The vector sum of the resolved components has magnitude 69.28 MPa. The inclined area is larger than a normal cut through the tie.'},
    {title:'Find the orientation of the principal planes',prompt:'A plane stress state has σₓ = −10 MPa, σᵧ = 50 MPa and τ = 40 MPa. Determine both in-plane principal stresses and the normal of the larger one.',steps:[
      {text:'C = 20 MPa and A = −30 MPa. The radius is 50 MPa, so the principal values are +70 and −30 MPa.'},
      {text:'For the larger principal stress, cos 2θ₁ = A/R = −0.6 and sin 2θ₁ = τ/R = +0.8. The doubled angle is in the second quadrant at 126.87°. The physical normal for +70 MPa is at 63.435°. The perpendicular normal at 153.435° carries −30 MPa.'},
      {text:'Substitution gives σₙ = 20 + 18 + 32 = 70 MPa and τₙₘ = 24 − 24 = 0. Using a single inverse tangent could have selected the smaller principal stress.'},
    ],check:'Including the out-of-plane zero leaves the largest spread unchanged because zero lies between −30 and +70 MPa.'},
    {
      title:"A traction report that cannot come from one stress tensor",
      prompt:"An ideal plane-stress calculation gives traction (60, 20) MPa on the +x face and (50, 36) MPa on a face with unit normal (0.6, 0.8). Both vectors use the same global x,y basis at the same point. There are no body couples. Test consistency. If only the x component on the inclined face is suspect, repair it and find the signed shear there with the tangent rotated 90° counterclockwise from the normal.",
      steps:[
        {text:"The first measurement gives the first column of the stress matrix. Moment balance fixes the off-diagonal entry of the other column as well.",math:"\\boldsymbol\\sigma=\\begin{bmatrix}60&20\\\\20&s\\end{bmatrix}\\ \\mathrm{MPa}"},
        {text:"The x traction on the inclined face is already determined. Changing s cannot make the reported 50 MPa correct. Use the trusted y reading to recover s.",math:"t_x=60(0.6)+20(0.8)=52,\\qquad 36=20(0.6)+0.8s\\quad\\Rightarrow\\quad s=30"},
        {text:"Project the corrected traction onto the normal and tangent. The tangent points left and up, so the larger x component contributes negatively to the signed shear.",math:"\\sigma_n=0.6(52)+0.8(36)=60,\\quad \\tau_{nt}=-0.8(52)+0.6(36)=-20\\quad(\\mathrm{MPa})"},
      ],
      check:"For a symmetric stress tensor the x component on the inclined face equals the traction on the x face dotted with the inclined normal. That test also gives 52 MPa. The repaired components preserve the squared length, 52² + 36² = 60² + 20².",
    },
  ],
  practice:[
    {kind:'number',label:'Normal stress',unit:'MPa',value:25,abs:.02,prompt:'A flat bar carries only σₓ = +100 MPa. A bonded seam runs at 30° to the x axis. Find the normal stress opening the seam.',
      hint:'The angle follows the seam. Build a unit normal perpendicular to that line.',slips:[{value:75,feedback:'That value uses the seam angle as the angle of its normal.'}],
      solution:[{text:'A suitable normal points at 120°. Its x component is −0.5.'},{text:'The normal projection is 100(−0.5)² = 25.0 MPa.'}],check:'A seam exactly parallel to the load would experience zero normal traction under this ideal uniaxial field.'},
    {kind:'number',label:'Signed shear',unit:'MPa',value:-35,abs:.02,prompt:'A point has σₓ = +90 MPa, σᵧ = +20 MPa and τ = +15 MPa. The face normal is at +45° from x and m is 90° counterclockwise from the normal. Find signed shear along m.',
      hint:'At twice the normal angle the cosine vanishes and the sine is one.',slips:[{value:35,feedback:'That is the magnitude. Project onto m pointing at 135° to recover the sign.'}],
      solution:[{text:'The half difference of the original normal stresses is 35 MPa.'},{text:'The transformed shear is −35 sin 90° + 15 cos 90° = −35 MPa.'}],check:'The perpendicular plane gives the opposite local shear component.'},
    {kind:'choice',prompt:'Under plane stress the in-plane normal stresses are both 60 MPa with no in-plane shear. Which principal direction is selected within the plane?',
      options:[{text:'Only the x direction.',feedback:'Interchanging x and y changes nothing in this state.'},{text:'Every in-plane direction is principal.',feedback:'The in-plane stress matrix is a scalar times the identity. Traction is parallel to each in-plane normal.'},{text:'Only directions at 45° to x.',feedback:'There is no preferred in-plane pair when the circle radius vanishes.'}],correct:1,hint:'Inspect the circle radius when both the half difference and shear vanish.',
      solution:[{text:'The radius is zero. Every rotation retains σₙ = 60 MPa and zero shear.'},{text:'The angle formula is indeterminate because there is no unique maximizing direction.'}],check:'There is still a zero principal stress perpendicular to the sheet. The three-dimensional state is not hydrostatic.'},
    {kind:'number',label:'Absolute maximum shear',unit:'MPa',value:55,abs:.02,prompt:'The two in-plane principal stresses in plane stress are 110 MPa and 70 MPa. Find the maximum shear magnitude over all planes in three dimensions.',
      hint:'Include the third principal value in the largest-difference calculation.',slips:[{value:20,feedback:'This uses only the in-plane pair. Another pair spans a larger difference.'}],
      solution:[{text:'The principal values are 110, 70 and 0 MPa.'},{text:'Half the largest spread gives 55 MPa.'}],check:'The 20 MPa in-plane maximum remains correct for planes whose normals lie within the sheet.'},
  ],
  assignment:{title:'Place an inspection seam',brief:'At a point in a plate σₓ = 110 MPa, σᵧ = 50 MPa and τ = +40 MPa. Candidate seam normals are at 0°, 10° and 45° counterclockwise from x. The illustrative acceptance checks allow up to 125 MPa tensile normal stress and 28 MPa absolute shear. Assume the seam does not perturb the stress field.',
    deliverables:['Compute the local traction components for each choice and select all that pass both checks.','Find the major principal normal and test the suggestion that removing all seam shear is always preferable.','For the selected listed angle, evaluate a ±2° installation error. Check continuous extremes over that interval.'],
    review:[
      {text:'C = 80, A = 30 and R = 50 MPa. The component pairs in MPa are (110, 40), (121.87, 27.33) and (120, −30). Only the 10° normal passes.'},
      {text:'At about 26.565° the shear vanishes but normal stress reaches 130 MPa. The other principal plane at 116.565° has only 30 MPa normal stress and would pass if available.'},
      {text:'For 8° ≤ θ ≤ 12°, 2θ is below the principal value 53.13°. Both σₙ − C and τₙₘ are positive. With θ in radians, dσₙ/dθ = 2τₙₘ and dτₙₘ/dθ = −2(σₙ − C). Thus the shear decreases and the normal stress increases throughout this interval. The maximum normal stress at 12° is about 123.68 MPa. The maximum shear at 8° is about 30.18 MPa. The nominal choice does not guarantee passage over that tolerance.'},
    ]},
  readings:[
    {title:'MIT 2.001, principal stress',url:'https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/resources/lec15/',lookFor:'Compare the principal directions with the extrema on the circle.'},
    {title:'MIT 3.11, tensor transformations',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_trans/',lookFor:'Recover the angle factors by multiplying a stress matrix by rotated basis vectors.'},
  ],
} satisfies Week
