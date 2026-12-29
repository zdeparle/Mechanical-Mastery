import figures from '../figures/fea/02'
import type {Week} from '../types'

export default {
  figures,
  id:'02', title:'Assembly, constraints and reactions',
  question:'How do separate spring equations become one solvable system, and where do reactions go when a displacement is prescribed?',
  goals:['Assemble a symmetric stiffness matrix by global degree of freedom.','Apply prescribed displacements without losing their effect on free equations.','Recover support reactions and diagnose an unconstrained motion.'],
  needs:['Matrix multiplication and linear equations','Hooke’s law','Signed force balance at a joint'],
  sections:[
    {title:'Create an element contribution',steps:[
        {text:'Number the axial displacement at each node and use one positive direction for all of them. For a spring stretching from node i to node j, extension is uⱼ − uᵢ. A common translation produces no extension. The force pair required to hold the spring has equal and opposite components.'},
        {text:'Write these forces as matrix times displacement. A tensile extension requires a leftward holding force at the left node. The spring exerts opposite forces back on its surroundings.',math:String.raw`\mathbf f^e=k\begin{bmatrix}1&-1\\-1&1\end{bmatrix}\begin{bmatrix}u_i\\u_j\end{bmatrix},\qquad U^e=\tfrac12 k(u_j-u_i)^2`},
        {text:'Each row sums to zero for this floating element. A zero eigenvalue here corresponds to motion without elastic energy. A support or another connection must remove that motion before the absolute displacements can be found.'},
      ]},
    {title:'Assemble by matching identifiers',steps:[
        {text:'Each shared node has one displacement in a compatible assembly. Add the contributions of every connected element to that node’s row. For springs a and b joining nodes 1–2 and 2–3 the central diagonal contains both stiffnesses.',math:String.raw`K=\begin{bmatrix}a&-a&0\\-a&a+b&-b\\0&-b&b\end{bmatrix},\qquad K\mathbf u=\mathbf f+\mathbf R`},
        {text:'In this Python example, the three nodes are numbered from zero. Predict the middle row after assembly. Trace why adding into each position matters if two elements share a node.',program:{source:String.raw`K = [[0]*3 for _ in range(3)]
for i, j, k in [(0, 1, 40), (1, 2, 60)]:
    K[i][i] += k
    K[j][j] += k
    K[i][j] -= k
    K[j][i] -= k
print(K[1])`,output:'[-40, 100, -60]',explain:'Node 1 receives both diagonal contributions. The two negatives connect it to the other nodes.'}},
        {text:'A connectivity error can leave an entire component unrestrained. Check for duplicated nodes with identical coordinates but different identifiers and for accidentally disconnected parts. A symmetric matrix can still describe the wrong network.'},
      ]},
    {title:'Prescribe motion, solve free rows, recover reactions',steps:[
        {text:'Partition the unknowns into free f and constrained c sets. The constrained displacements may be nonzero. Move their contributions to the right-hand side of the free equations. Never silently drop the column of an imposed settlement.',math:String.raw`K_{ff}u_f=f_f-K_{fc}u_c,\qquad R_c=K_{cf}u_f+K_{cc}u_c-f_c`},
        {text:'Solve the reduced system, restore the complete displacement vector and multiply by the original stiffness matrix. Subtract every applied force, including any loads applied directly at constrained nodes. Free residuals should be near zero. Constrained residuals are support reactions in this convention.'},
        {text:'For linear elastic assemblies with prescribed nonzero displacements, the energy balance includes support work. If all loads and support displacements increase proportionally from zero, final stored energy is half the complete dot product of displacement and total holding forces.'},
      ]},
    {title:'Can a support remove energy as the load increases?',steps:[
      {text:'A 400 N/mm spring joins two sliders. Both positive directions point right. Starting from zero strain, prescribe +0.30 mm at the left slider and apply +80 N at the right. Increase both inputs proportionally and quasistatically.'},
      {text:'The right slider must move 0.20 mm farther than the left to develop 80 N of tension. Its displacement is +0.50 mm. The left support exerts −80 N on the assembly even as it moves right.'},
      {text:'The right force supplies 20 N·mm. The support takes back 12 N·mm. Compare the net with the spring’s stored energy.',
        math:'\\begin{aligned}W&=\\tfrac12[80(0.50)-80(0.30)]=8\\ \\mathrm{N\\,mm}\\\\U&=\\tfrac12(400)(0.20)^2=8\\ \\mathrm{N\\,mm}\\end{aligned}'},
      {text:'Try a different loading path. Translate the unloaded spring by +0.30 mm, hold the left slider there, then ramp the right force. The support now does zero work and the right force supplies all 8 N·mm. Individual work contributions depend on the loading path.'}
    ]},
  ],
  worked:[
    {title:'Find a shared-node displacement',prompt:'Two springs of 40 and 60 N/mm connect three collinear nodes in order. Both ends are fixed and the middle carries +500 N. Find the displacement and the support reactions.',
      steps:[
        {text:'The single free equation is (40 + 60)u₂ = 500, so the middle moves +5 mm.'},
        {text:'The left spring extends by 5 mm. The right spring shortens by 5 mm. The reactions on the structure are −200 and −300 N.'},
        {text:'At the middle node, the extended left spring pulls left with 200 N and the compressed right spring pushes left with 300 N. Together they balance the applied +500 N.'},
      ],check:'Energy is 0.5(40 + 60)(5²) = 1250 N·mm, matching half of 500 N times 5 mm.'},
    {title:'Move a support under load',prompt:'A 20 N/mm left spring and a 30 N/mm right spring meet at a free node. The left end is fixed and the right end is moved +2 mm. A +40 N load acts at the free node and a +5 N load acts directly at the right end. Find the right reaction.',
      steps:[
        {text:'The free equation is 50u₂ − 30(2) = 40. It gives u₂ = 2 mm.'},
        {text:'The right spring has zero extension. Its holding force at the right node is zero.'},
        {text:'Subtract the applied +5 N at that support to obtain R₃ = −5 N. The left reaction is −40 N.'},
      ],check:'The two applied forces total +45 N, balanced by −45 N reactions. A constrained node can have a reaction even if its attached spring carries no load.'},
    {
      title:"A rigid lever between two spring nodes",
      prompt:"Two horizontal spring nodes A and B are grounded independently by 40 and 30 N/mm springs. A massless pivoted lever moves B twice as far as A in the opposite direction. Use small motions with both coordinates positive right. Apply +32 N at A and −16 N at B. Find both motions and the forces exerted by the lever on the nodes. Assume ideal joints and no preload.",
      steps:[
        {text:"Use u at A as the free coordinate. A compatible virtual motion of one unit at A moves B by minus two. Apply that same weighting to the loads and to each row of the spring equations.",math:"T=\\begin{bmatrix}1\\\\-2\\end{bmatrix},\\qquad T^{\\mathsf T}KT=40+4(30)=160\\ \\mathrm{N/mm}"},
        {text:"The reduced force is 32 + 32 = 64 N. Solve 160u = 64 to get +0.400 mm at A and −0.800 mm at B. The lever ratio enters the stiffness twice and the external work once."},
        {text:"Recover the forces needed beyond the prescribed loads at each original node.",math:"R_A=40(0.400)-32=-16\\ \\mathrm N,\\qquad R_B=30(-0.800)-(-16)=-8\\ \\mathrm N"},
      ],
      check:"The lever force at A equals twice the force at B, so the pair does no work on a compatible motion. Both can point left because the fixed pivot also transmits force. The springs store 12.8 N·mm under the final displacement.",
    },
  ],
  practice:[
    {kind:'number',label:'Central diagonal',unit:'N/mm',value:125,abs:0.05,slips:[
        {value:60,feedback:'Assigning the final contribution overwrites two earlier elements at this shared node.'},
      ],prompt:'In a one-dimensional axial network, a free node connects to three different neighboring nodes through springs of 20, 45 and 60 N/mm. Find the contribution of these springs to its global diagonal.',hint:'Ask what holding force the node requires when displaced by 1 mm with every neighbor fixed.',
      solution:[
        {text:'Each spring resists the same 1 mm test displacement at the node.'},
        {text:'Adding the three force contributions gives 125 N for 1 mm, or 125 N/mm.'},
      ],check:'In an assembly of only floating springs, the other entries in that row sum to −125 N/mm.'},
    {kind:'number',label:'Free displacement',unit:'mm',value:1.6,abs:0.005,slips:[
        {value:0.4,feedback:'This result treats the moving support as a fixed support at zero.'},
      ],prompt:'Two springs of 30 and 20 N/mm connect a free center to left and right ends. The left is fixed. The right displacement is +3 mm and center force is +20 N. Find the free displacement.',hint:'Retain the off-diagonal term multiplying the known right displacement.',
      solution:[
        {text:'The center equation is 50u − 20(3) = 20.'},
        {text:'The effective load is 80 N. Dividing by 50 N/mm gives u = 1.60 mm.'},
      ],check:'Left and right spring forces on the center are −48 and +28 N, leaving −20 N to balance the applied force.'},
    {kind:'choice',correct:0,options:[
        {text:'Every uniform translation is a zero-energy mode.',feedback:'The forces can balance while a family of absolute displacement solutions remains.'},
        {text:'Axial force vanishes in the unloaded resultant case.',feedback:'A self-equilibrated pair can load the interior of the chain.'},
        {text:'Changing from metres to millimetres will make the matrix invertible.',feedback:'Rescaling consistent units cannot supply a missing physical constraint.'},
      ],prompt:'An unsupported connected axial chain has external forces that sum to zero. Why may a linear solver still reject the stiffness matrix?',hint:'Check what happens to each extension when the same displacement is added to all nodes.',
      solution:[
        {text:'A constant displacement vector lies in the null space of the assembled floating chain.'},
        {text:'An appropriate reference displacement removes the arbitrary translation for a self-equilibrated case.'},
      ],check:'If the net force were nonzero, an added support would have to carry it and would change the physical problem.'},
    {kind:'number',label:'Right support reaction',unit:'N',value:35,abs:0.05,slips:[
        {value:50,feedback:'This is the total force required at the node. Part of it is supplied by the applied load.'},
      ],prompt:'A 50 N/mm spring has left displacement −0.2 mm and right displacement +0.8 mm. A +15 N applied load acts at the constrained right node. Find the reaction exerted there on the spring system.',hint:'Separate total holding force from the load already applied at that node.',
      solution:[
        {text:'Extension is 0.8 − (−0.2) = 1.0 mm, requiring +50 N at the right node.'},
        {text:'The reaction is +50 − 15 = +35 N.'},
      ],check:'The left reaction is −50 N. All three external actions sum to zero.'},
  ],
  assignment:{title:'Check a spring network with mixed boundary conditions',brief:'Nodes 1 through 4 form a chain with spring rates 20, 40 and 20 N/mm in order. Prescribe u₁ = 0 and u₄ = +1 mm. Apply +100 N to node 2 and −40 N to node 3. Ramp both loads and the prescribed end motion proportionally from zero. No other loads act apart from the support reactions.',
    deliverables:['Assemble the full matrix and write the two free equations. Solve for u₂ and u₃.','Recover both reactions, every spring extension and total stored energy. Include work at the moving support.','Write a short assembly loop or spreadsheet and reverse the processing order. Predict which numerical results should remain unchanged.'],
    review:[
        {text:'The diagonal is 20, 60, 60, 20. The neighboring off-diagonals are −20, −40 and −20 in either direction. Free equations are 60u₂ − 40u₃ = 100 and −40u₂ + 60u₃ = −20.'},
        {text:'Adding the rows gives 20(u₂ + u₃) = 80. Subtracting the second from the first gives 100(u₂ − u₃) = 120. Their sum and difference yield u₂ = 2.6 mm and u₃ = 1.4 mm. Extensions from left to right are 2.6, −1.2 and −0.4 mm. Reactions are −52 and −8 N. Their sum balances the +60 N resultant.'},
        {text:'Element energies sum to 67.6 + 28.8 + 1.6 = 98 N·mm. Under the proportional ramp, applied loads do 0.5[100(2.6) − 40(1.4)] = 102 N·mm of work. The moving support does 0.5(−8)(1) = −4 N·mm. The net 98 N·mm matches the stored energy.'},
        {text:'Assembly order leaves the physical matrix unchanged apart from floating-point roundoff. A changed central diagonal suggests replacement of existing entries instead of accumulation.'},
      ]},
  readings:[
    {title:'University of Florida EML 4507, spring, bar and truss elements',url:'https://web.mae.ufl.edu/nkim/IntroFEA/Chapter1.pdf',lookFor:'Relate local spring force pairs to stiffness assembly and support reactions.'},
    {title:'MIT 2.092, physical meaning of elimination',url:'https://ocw.mit.edu/courses/2-092-finite-element-analysis-of-solids-and-fluids-i-fall-2009/resources/mit2_092f09_lec13/',lookFor:'Follow how elimination changes the physical interpretation of a reduced equation.'},
  ],
} satisfies Week
