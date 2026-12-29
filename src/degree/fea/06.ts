import figures from '../figures/fea/06'
import type {Week} from '../types'

export default {
  figures,
  id:'06', title:'Beam and frame elements',
  question:'Why can a single beam element need nodal moments to represent a force distributed along its span?',
  goals:['Construct a cubic bending field with end deflections and slopes.','Recover end forces after including consistent distributed loading.','Connect axial and bending terms at a frame joint and distinguish a release from a restraint.'],
  needs:['Beam curvature and bending rigidity','Integrating polynomials','A force or couple doing virtual work'],
  workshop:'06-02',
  sections:[
    {title:'Choose the nodal motions that bending requires',steps:[
        {text:'Use local coordinate x along a slender straight beam from left to right, deflection v positive upward and slope θ = dv/dx positive counterclockwise. The Euler–Bernoulli approximation keeps plane cross sections perpendicular to the displaced centerline. Shear deformation is neglected.'},
        {text:'Curvature for small rotations is the second derivative of v. Bending energy involves the square of curvature. A displacement approximation with matching deflection and slope at ordinary element junctions permits piecewise integration of this energy.',math:String.raw`U=\frac12\int_0^L EI(v'')^2\,dx,\qquad \mathbf d=[v_1,\theta_1,v_2,\theta_2]^T`},
        {text:'Four endpoint conditions determine a cubic. With s = x/L, these Hermite functions multiply the four nodal values in order. The slope functions contain L because a rotation times a length contributes a displacement.',math:String.raw`\begin{aligned}H_1&=1-3s^2+2s^3,& H_2&=L(s-2s^2+s^3)\\H_3&=3s^2-2s^3,& H_4&=L(-s^2+s^3)\end{aligned}`},
        {text:'Check one condition at a time. H₂ vanishes at both ends, but its derivative with respect to x is one at the left and zero at the right. A straight tilted line has no curvature and should produce no bending force.'},
      ]},
    {title:'Integrate curvature and load work',steps:[
        {text:'Form B from the second derivatives of the four shape functions. Integrating BᵀEIB for constant EI gives the local bending stiffness. Rows conjugate to displacement give forces and rows conjugate to rotation give moments.',math:String.raw`K_e=\frac{EI}{L^3}\begin{bmatrix}12&6L&-12&6L\\6L&4L^2&-6L&2L^2\\-12&-6L&12&-6L\\6L&2L^2&-6L&4L^2\end{bmatrix}`},
        {text:'Integration of the four functions against a uniform signed transverse load q produces both forces and moments. For a unit virtual rotation at the left, the field is H₂. Its integral is L²(1/2 − 2/3 + 1/4) = L²/12, giving the left moment qL²/12. The integral of H₄ has the opposite sign. Neither moment contributes a transverse force.',math:String.raw`\mathbf f_q=q\begin{bmatrix}L/2&L^2/12&L/2&-L^2/12\end{bmatrix}^T`},
        {text:'After solving, recover the external end actions required on an isolated member as Kₑd − f_q. Reconstruct shear and moment along it with equilibrium and the original distributed load. The raw interpolated curvature of a cubic gives a linear moment and can miss a distributed load’s quadratic contribution.'},
      ]},
    {title:'Connect a frame without inventing restraint',steps:[
        {text:'For a planar frame add one axial displacement to each local end. The resulting six end motions are axial translation, transverse translation and rotation at each end. Rotate global translation components onto the member axes. Scalar planar rotation retains the same positive sense under a proper coordinate rotation.'},
        {text:'At a rigid frame joint, connected members share both translations and the same rotation. An internal hinge shares translations but allows relative rotation. Release the appropriate end moment using an independent rotation or a consistent reduction of the element equations.'},
        {text:'A prescribed zero rotation models a restraint. A released end moment allows rotation under load. If the model leaves a free rotation with no attached stiffness, remove the unused degree of freedom or implement a consistent release.'},
      ]},
    {title:'What load must a released beam end still transmit?',steps:[
      {text:'A horizontal 4 m beam with constant EI = 4000 kN·m² is clamped on the left and supported on a roller at the right. A uniform 2.4 kN/m acts downward. Both end deflections vanish in the bending element. Only the right slope is free.'},
      {text:'The right end carries no external support couple. The consistent load still has a positive right moment of 3.2 kN·m. Set the right moment of the stiffness action minus the consistent load to zero.',
        math:'(4EI/L)\\theta_2-3.2=0,\\qquad\\theta_2=+0.0008\\ \\mathrm{rad}'},
      {text:'The two consistent vertical forces are −4.8 kN each. Subtract those entries when recovering the support forces.',
        math:'\\begin{aligned}R_2&=-6EI\\theta_2/L^2+4.8=3.6\\ \\mathrm{kN}\\\\R_1&=+6EI\\theta_2/L^2+4.8=6.0\\ \\mathrm{kN}\\end{aligned}'},
      {text:'Moment balance requires a +4.8 kN·m left reaction, since 9.6(2) − 3.6(4) = 4.8. Deleting the right load moment before solving would suppress the rotation and send the wrong shear to the roller.'}
    ]},
  ],
  worked:[
    {title:'Check the tip of a cantilever',prompt:'A uniform cantilever 2 m long has EI = 200000 N·m². A downward tip force of 600 N acts without end moment. Find the nodal motion with one element.',
      steps:[
        {text:'Eliminate the fixed-end translation and rotation. The free equations have stiffness rows EI/L³ times (12, −6L) and (−6L, 4L²).'},
        {text:'The moment equation gives θ₂ = 3v₂/(2L). Substituting into the force equation gives v₂ = −600L³/(3EI) = −0.008 m.'},
        {text:'The tip slope is −0.006 rad. Recovered root actions are +600 N and +1200 N·m.'},
      ],check:'The exact bending moment is linear in x. Twice integrating its curvature yields a cubic field that this element can reproduce.'},
    {title:'Find reactions when every end motion vanishes',prompt:'A beam of length 3 m is fixed at both ends under a uniform downward 2 kN/m load. With one element, find the support forces and moments acting on the beam.',
      steps:[
        {text:'The consistent force vector has vertical entries −3 kN and end moments −1.5 and +1.5 kN·m.'},
        {text:'With d = 0 the support vector equals the negative of the consistent loads. Each support exerts +3 kN and the left and right moments are +1.5 and −1.5 kN·m.'},
        {text:'The one-element interpolated displacement is identically zero. A physical loaded beam still bends between the fixed ends. Use more elements or an enriched field to predict that displacement.'},
      ],check:'The vertical reactions equal the total downward load and the support couples cancel each other globally. Correct reactions can coexist with a poor interior field.'},
    {
      title:"The axial load applied above a beam node",
      prompt:"A horizontal cantilever is fixed at its left end. Length is 0.800 m, EA = 20.0 MN and EI = 6000 N·m². A rigid attachment rises 0.120 m above the free node. A horizontal force of 300 N acts to the right at the top of this attachment. With small rotations and one Euler–Bernoulli frame element, find the rightward displacement at the load point. What would a force at the bare node predict?",
      steps:[
        {text:"Move the load to the beam axis. Preserve the 300 N force and add a clockwise end moment. With counterclockwise rotation positive, the moment is −36.0 N·m."},
        {text:"Constant axial force produces uniform axial strain. Constant end moment produces uniform curvature. Both fields fit the frame element exactly.",math:"u=\\frac{PL}{EA}=0.0120\\ \\mathrm{mm},\\qquad \\theta=\\frac{ML}{EI}=-0.00480\\ \\mathrm{rad}"},
        {text:"Clockwise rotation carries the top of the attachment to the right. Add that rigid motion to the beam-axis extension.",math:"u_{\\rm load}=u-e\\theta=0.0120-120(-0.00480)=0.588\\ \\mathrm{mm}"},
        {text:"Applying only the centered force would predict 0.0120 mm, just one forty-ninth of the required load-point response."},
      ],
      check:"The strain energy is 0.0018 J in extension plus 0.0864 J in bending. Half of 300 N times the actual load-point displacement gives 0.0882 J, the same total.",
    },
  ],
  practice:[
    {kind:'number',label:'Right consistent end moment',unit:'N·m',value:120,abs:0.05,slips:[
        {value:-120,feedback:'This is the left applied end moment. The right shape function has the opposite sign.'},
      ],prompt:'A horizontal element 2 m long carries a uniform load of 360 N/m downward. With upward displacement and counterclockwise rotation positive, find the moment entry at the right node of the consistent applied load vector.',hint:'The fourth shape function is nonpositive inside the element and the distributed load is negative.',
      solution:[
        {text:'Use q = −360 N/m and L = 2 m.'},
        {text:'The right applied moment is −qL²/12 = +120 N·m.'},
      ],check:'In a fully fixed one-element model the reaction at the same rotation would have opposite sign.'},
    {kind:'choice',correct:2,options:[
        {text:'Both translations and the same rotation.',feedback:'A shared rotation models a rigid joint and can transfer moment between the beams.'},
        {text:'Both translations with each rotation fixed at zero.',feedback:'This adds two rotational restraints and creates reactions that the pin cannot supply.'},
        {text:'Both translations with separate rotations.',feedback:'The endpoint positions agree while the relative angle remains free.'},
      ],prompt:'Two beams are joined by an ideal internal pin with no applied couple. What degrees of freedom should be shared in a planar bending-frame model?',hint:'The pin prevents separation of the member ends but permits a change of included angle.',
      solution:[
        {text:'The translational compatibility equations retain both components of joint force.'},
        {text:'An independent free end rotation has no externally supplied couple, yielding its zero-moment condition.'},
      ],check:'The full structure still needs a stability check because a hinge may create a mechanism.'},
    {kind:'number',label:'Tip rotation',unit:'rad',value:-0.004,abs:0.000005,slips:[
        {value:0.004,feedback:'The magnitude is correct. Downward bending gives clockwise rotation at the right tip.'},
      ],prompt:'A horizontal 2 m cantilever with EI = 150000 N·m² is fixed at the left and carries a downward 300 N force at the right tip. Calculate the signed tip slope with counterclockwise rotation positive.',hint:'The curvature diagram is triangular, ending at zero moment at the tip.',
      solution:[
        {text:'The internal moment at the fixed end is −300(2) N·m and the tip moment is zero. The external support couple on the beam is +600 N·m. Use the internal moment for curvature.'},
        {text:'Integrating the triangle gives θ₂ = −300(2²)/(2 × 150000) = −0.004 rad.'},
      ],check:'The tip displacement is also negative and the ratio of slope to displacement is 3/(2L).'},
    {kind:'number',label:'Frame joint stiffness',unit:'N/m',value:37500,abs:1,slips:[
        {value:150000,feedback:'This coefficient applies with the right rotation held at zero. Here rotation relaxes the stiffness.'},
      ],prompt:'A horizontal 2 m beam with EI = 100000 N·m² has a fixed left end. At the right end rotation is free, no moment is applied and only vertical translation is loaded. Find the effective vertical stiffness after allowing rotation.',hint:'Eliminate the free rotation from the two endpoint equations.',
      solution:[
        {text:'The zero-moment equation gives θ₂ = 3v₂/(2L).'},
        {text:'The reduced force becomes (12 − 9)EI v₂/L³. Thus stiffness is 3(100000)/8 = 37500 N/m.'},
      ],check:'Imposing a rotational restraint would raise the effective stiffness by a factor of four.'},
  ],
  assignment:{title:'Check a uniformly loaded cantilever',brief:'A fixed-left beam has L = 2 m, EI = 240000 N·m² and q = −1200 N/m. Use one cubic bending element. Measure displacement upward and rotation counterclockwise. There are no applied point forces or couples.',
    deliverables:['Compute the consistent load vector and solve the two free equations. Recover the fixed reactions.','Compare cubic midspan deflection with the exact expression v = qx²(6L² − 4Lx + x²)/(24EI).','Explain the difference and specify how you would test a mesh with a node at the midpoint.'],
    review:[
        {text:'The load vector is (−1200 N, −400 N·m, −1200 N, +400 N·m). With displacements in metres and angles in radians the free rows are 360000v₂ − 360000θ₂ = −1200 and −360000v₂ + 480000θ₂ = 400. Add the two numerical rows to eliminate v₂ after dividing the moment equation by 1 m. This gives θ₂ = −800/120000 ≈ −0.006667 rad and v₂ = −0.010 m. Reactions are +2400 N and +2400 N·m.'},
        {text:'At s = 0.5, H₃ = 0.5 and H₄ = −0.25 m. The interpolated displacement is −3.333 mm. The exact value is −1200(24 − 8 + 1)/(24 × 240000) m, or −3.542 mm.'},
        {text:'The exact field is quartic, while a single element uses a cubic. The magnitude error is about 5.88% at midspan despite correct tip values.'},
        {text:'Form two 1 m elements with their own consistent loads. Share the middle displacement and slope, then compare the nodal displacement with −3.542 mm. Check recovered reactions and a second point inside an element as well.'},
      ]},
  readings:[
    {title:'University of Florida EML 4507, beams and frames',url:'https://web.mae.ufl.edu/nkim/IntroFEA/Chapter3.pdf',lookFor:'Derive the Hermite interpolation and the complete consistent force vector.'},
    {title:'Duke CEE 541, structural element matrices',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/StructuralElements.pdf',lookFor:'Identify the bending terms in a planar frame element.'},
    {title:'University of Illinois, beams in bending',url:'https://mechref.engr.illinois.edu/sol/bending.html',lookFor:'Compare the resulting deflections with an integrated moment–curvature relation.'},
  ],
} satisfies Week
