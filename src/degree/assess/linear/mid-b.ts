import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Linear algebra · Midterm B', minutes:100,
  description:'Keep the unknowns in their declared order. Distinguish linear reachability from restrictions on coefficient signs, and retain permutation information through elimination. Work over the real numbers unless specified otherwise.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A manifold splits 18 L/min into branches x, y and z. A second meter gives the exact weighted sum 2x + y = 21 L/min. A logging fault leaves only the exact difference z − y = 3 L/min from the last two branches. Solve for the flow in branch z.',
      label:'Branch z flow', unit:'L/min', value:6, abs:0.006,
      slips:[
        {value:3,feedback:'This is the y flow and also the difference between the branches. Add that difference to y to recover the z reading.'},
        {value:9,feedback:'This is the flow in x. Keep the branch order when the reduced equations are solved.'},
      ],
      hint:'Use the difference reading to eliminate z from total flow. Then solve the two remaining equations in x and y.',
      solution:[
        {text:'The missing direct readings can be recovered because the difference ties z to y.',math:String.raw`z=y+3,\qquad x+2y=15,\qquad 2x+y=21`},
        {text:'Subtract the weighted meter equation from twice the reduced total.',math:String.raw`3y=9,\qquad y=3,\quad x=9,\quad z=6\ \mathrm{L/min}`},
      ],
      check:'The flows add to 18. They also recover 2(9) + 3 = 21 and 6 − 3 = 3, and every branch remains nonnegative.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A calibration library uses the following polynomials as candidate basis functions for a three-term model. Find the value of a for which they become linearly dependent.',
      math:String.raw`p_1(t)=1+t,\quad p_2(t)=t+t^2,\quad p_3(t)=2+at+5t^2`,
      label:'Exceptional coefficient', unit:'', value:7, abs:0.007,
      slips:[
        {value:3,feedback:'Both the constant-matching and quadratic-matching multiples contribute to the linear term with the same sign.'},
        {value:5,feedback:'The second polynomial alone cannot reproduce the constant term. Include the contribution of p₁ to the linear coefficient.'},
      ],
      hint:'The first two polynomials are independent. Try to express the third as their linear combination by matching constant and highest-power coefficients first.',
      solution:[
        {text:'The constant and quadratic coefficients force a unique pair of multipliers.',math:String.raw`p_3=\alpha p_1+\beta p_2\quad\Rightarrow\quad\alpha=2,\quad\beta=5`},
        {text:'The resulting coefficient on t is the sum of these multipliers.',math:String.raw`2(1+t)+5(t+t^2)=2+7t+5t^2\quad\Rightarrow\quad a=7`},
      ],
      check:'At any other value the unmatched first-degree term introduces a third independent coefficient direction.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A test stand has two independent commands. A linear calibration A produces five channel values, and a linear reduction B turns those values into three displayed readings. The two calibrator columns are independent. What further condition is exactly what is needed to recover every command uniquely from its displayed readings?',
      correct:2,
      options:[
        {text:'B must have five independent columns.',feedback:'A map into three coordinates cannot have five independent columns. It needs to preserve only the reachable channel vectors.'},
        {text:'B must have three independent rows, which always preserves the two commands.',feedback:'A full-row-rank reduction can still erase a nonzero direction in the range of A.'},
        {text:'The only reachable channel vector in the nullspace of B must be zero.',feedback:'Then B erases no nonzero output of A. As A already distinguishes commands, the composite also distinguishes them.'},
        {text:'The product AB must be the identity on the command coordinates.',feedback:'With these sizes AB is undefined. Applying A first gives the product BA.'},
      ],
      hint:'Suppose two commands give identical displays. Track the difference of their channel vectors through each map.',
      solution:[
        {text:'If BAx and BAy agree, the intermediate difference belongs both to the column space of A and the nullspace of B.',math:String.raw`A(x-y)\in\operatorname{col}A\cap\ker B`},
        {text:'A trivial intersection forces A(x − y) to vanish, and independence of the two columns forces x = y. Conversely, a nonzero vector in the intersection produces an indistinguishable command.',math:String.raw`\operatorname{rank}(BA)=2\iff \operatorname{col}A\cap\ker B=\{0\}`},
      ],
      check:'The five-to-three reduction may discard two independent channel directions. They must avoid collapsing any direction that the commands actually produce.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'Apply Gaussian elimination with partial row pivoting to the matrix below. At each step choose the largest absolute candidate in the current pivot column. Do not scale the rows. In PA = LU with a unit diagonal in L, what is the entry L₃₁ after both pivot decisions?',
      math:String.raw`A=\begin{bmatrix}2&5&0\\-4&-6&1\\1&7&3\end{bmatrix}`,
      label:'Final multiplier in row three', unit:'', value:-0.5, abs:0.0006,
      slips:[
        {value:-0.25,feedback:'This was the lower first-column multiplier before the second pivot. A later row exchange must also move stored multipliers.'},
        {value:0.5,feedback:'Multipliers in L are the ratios used in row minus multiplier times pivot. The pivot itself is negative.'},
      ],
      hint:'Record the first-column multipliers next to the original row labels. Reorder those labels when choosing the second pivot.',
      solution:[
        {text:'The first pivot is −4 in original row two. The other original rows have multipliers −1/2 and −1/4.',math:String.raw`a'_{12}=5-(-1/2)(-6)=2,\qquad a'_{32}=7-(-1/4)(-6)=5.5`},
        {text:'The second pivot uses 5.5. Original row three moves into the second position, and original row one becomes the last row.',math:String.raw`P:\ (2,3,1),\qquad L_{31}=2/(-4)=-0.5`},
      ],
      check:'The last row of PA begins with 2. The corresponding row of LU begins with (−0.5)(−4) = 2, confirming the stored sign and position.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A real 4 by 7 matrix A has rank three. A new row is appended that is independent of its existing rows. No columns are added. How do the dimensions of the input nullspace and output left nullspace change?',
      correct:0,
      options:[
        {text:'The input nullity falls from four to three. The left nullity remains one.',feedback:'The rank increases by one and the number of outputs also increases by one. The number of inputs stays fixed.'},
        {text:'Both nullities fall by one.',feedback:'The new row also creates an extra output coordinate. Account for the enlarged output dimension.'},
        {text:'The input nullity stays four because the number of inputs is unchanged. The left nullity rises to two.',feedback:'The new constraint is independent, so its addition changes rank.'},
        {text:'The input nullity rises from four to five. The left nullity falls to zero.',feedback:'An additional independent homogeneous condition removes one input direction. It does not create another.'},
      ],
      hint:'Apply rank-nullity before and after the change, once to A and once to its transpose.',
      solution:[
        {text:'Originally there are seven inputs, four outputs and rank three.',math:String.raw`\dim\ker A=7-3=4,\qquad\dim\ker A^T=4-3=1`},
        {text:'After appending an independent row the matrix has five rows and rank four.',math:String.raw`\dim\ker A_{\rm new}=7-4=3,\qquad\dim\ker A_{\rm new}^T=5-4=1`},
      ],
      check:'The old dependence among the original rows remains. Assigning zero coefficient to the extra row extends that existing left-null relation.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A linear map T has the standard-coordinate matrix A given below. The same ordered basis B is used for domain and codomain. What is the entry in row two, column one of the matrix of T in that basis?',
      math:String.raw`A=\begin{bmatrix}2&1\\-1&3\end{bmatrix},\qquad\mathcal B=((1,2),(2,-1))`,
      label:'Entry in row two, column one', unit:'', value:3/5, abs:0.0007,
      slips:[
        {value:-1,feedback:'This is the entry in the standard-coordinate matrix. Apply T to the first vector of the new basis before reading its coordinates.'},
        {value:5,feedback:'This is the second Cartesian component of the image. Decompose it in the ordered basis first.'},
      ],
      hint:'To get the first column, apply the map to the first basis vector. Resolve the resulting vector in the same basis.',
      solution:[
        {text:'The first basis vector maps to (4, 5). The two basis vectors are orthogonal and each has squared norm five.',math:String.raw`A(1,2)^T=(4,5)^T,\qquad (1,2)\cdot(2,-1)=0`},
        {text:'The second coordinate is the projection coefficient along the second basis vector.',math:String.raw`c_2=\frac{(4,5)\cdot(2,-1)}{5}=\frac35`},
      ],
      check:'The first coefficient is 14/5. The combination (14/5)(1, 2) + (3/5)(2, −1) recovers the image (4, 5).',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A solver transforms a square matrix A by interchanging two rows once, dividing one row by four, and then replacing other rows by themselves plus multiples of a different row. The resulting upper triangular matrix has diagonal (−2, 5, 3, 1). No other row operations were used. Recover det A.',
      label:'Original determinant', unit:'', value:120, abs:0.13,
      slips:[
        {value:-120,feedback:'A single row exchange reversed orientation before the triangular form was obtained.'},
        {value:7.5,feedback:'The triangular determinant is one fourth of the signed pre-scaling determinant. Undo division by multiplying by four.'},
      ],
      hint:'Track the multiplier applied to the original determinant. The product of the final diagonal belongs to the transformed matrix.',
      solution:[
        {text:'The triangular determinant is the diagonal product. Adding a multiple of another row leaves determinant unchanged.',math:String.raw`\det U=(-2)(5)(3)(1)=-30`},
        {text:'The single exchange and division by four give the complete change.',math:String.raw`\det U=-\tfrac14\det A\qquad\Rightarrow\qquad \det A=120`},
      ],
      check:'Applying the logged operations to 120 gives −120 after the swap and −30 after the division, matching the final diagonal.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A technician changes units on the second equation of Ax = b, multiplying the entire second row of A by 1000 but leaving the second entry of b unchanged. Assume the original system is consistent, b₂ ≠ 0 and exact arithmetic. Which conclusion follows?',
      correct:1,
      options:[
        {text:'The solutions are unchanged because scaling an equation by a nonzero constant is a legal row operation.',feedback:'An equation includes both sides. Only the coefficients were scaled in this case.'},
        {text:'No original solution can satisfy the edited second equation. Scale the corresponding right-hand entry as well.',feedback:'An original solution now gives 1000b₂ on the left but still requires b₂ on the right. These differ under the stated assumption.'},
        {text:'The new system must always have infinitely many solutions since a row was rescaled.',feedback:'A nonzero row multiplier preserves coefficient rank. Consistency and uniqueness depend on the rest of the system.'},
        {text:'Dividing the second unknown by 1000 restores every original solution automatically.',feedback:'The edit affects one equation, whereas changing one unknown alters every row involving its column.'},
      ],
      hint:'Insert any original solution into the edited second equation. Keep the two sides of that equation separate.',
      solution:[
        {text:'Let a₂ denote the original second row. Every original solution satisfies the first identity and therefore the second.',math:String.raw`a_2x=b_2,\qquad(1000a_2)x=1000b_2`},
        {text:'The edited equation still requests b₂. For a nonzero value these demands cannot agree.',math:String.raw`1000b_2\ne b_2`},
      ],
      check:'For the scalar example 2x = 6, changing only 2 into 2000 changes the answer from 3 to 0.003. Changing 6 into 6000 as well restores it.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'Three actuators generate planar forces along a = (1, 0), b = (0, 1) and c = (0.6, 0.8). Each coefficient is a nonnegative force in newtons. The required resultant is (9, 8) N. No upper bounds apply except nonnegativity of all three commands. What is the greatest admissible command on c?',
      label:'Third command', unit:'N', value:10, abs:0.012,
      slips:[
        {value:15,feedback:'This makes the x command zero. Check whether the y command could still stay nonnegative.'},
        {value:8,feedback:'This is the full vertical demand. Only 0.8 of each newton from the third actuator contributes vertically.'},
      ],
      hint:'Let the third command vary. Express both remaining commands from the desired resultant and require both to be nonnegative.',
      solution:[
        {text:'The required Cartesian commands are the residual components after applying t along c.',math:String.raw`u=9-0.6t,\qquad v=8-0.8t`},
        {text:'A pull-only command cannot supply a negative residual. Both bounds must hold.',math:String.raw`0\le t\le\min(9/0.6,\ 8/0.8)=10\ \mathrm N`},
      ],
      check:'The commands (3, 0, 10) achieve the target. Any larger third command would exceed the required y force before b contributes.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'Two linear maps act on a pair of real commands. The composite applies A first and then B. A developer swaps their order without changing the input. Compute the signed change in the first output component, revised minus original.',
      math:String.raw`A=\begin{bmatrix}1&2\\0&1\end{bmatrix},\qquad B=\begin{bmatrix}0&-1\\1&0\end{bmatrix},\qquad x=(4,-2)^T`,
      label:'Change in first component', unit:'', value:8, abs:0.009,
      slips:[
        {value:-8,feedback:'The revised output is ABx. Subtract the original BAx in the order requested.'},
        {value:10,feedback:'This is the revised first component alone. Compare it with the original first component.'},
      ],
      hint:'Carry the input through both possible sequences, saving the intermediate two-vector each time.',
      solution:[
        {text:'The original shear changes the input to (0, −2), which the second map rotates.',math:String.raw`Ax=(0,-2)^T,\qquad BAx=(2,0)^T`},
        {text:'With the order reversed the rotation comes first. The shear then acts on different components.',math:String.raw`Bx=(2,4)^T,\quad ABx=(10,4)^T,\quad 10-2=8`},
      ],
      check:'The difference map AB − BA is diagonal with entries 2 and −2. Its first component on this input is twice 4.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A fixed invertible matrix describes a fixture. Six different right-hand sides must be solved. A pivoted factorization PA = LU has already been checked. Which procedure reuses it correctly for each load b while retaining an independent numerical check?',
      correct:3,
      options:[
        {text:'Solve Ly = b and Ux = Py, then check LUx − b.',feedback:'The row permutation acts before the lower solve. This proposal permutes the intermediate result instead.'},
        {text:'Apply P to the unknown coordinates after solving LUx = b.',feedback:'P permutes the equations. It does not generally permute solution coordinates.'},
        {text:'Form a fresh inverse for each load and verify only that the inverse has finite entries.',feedback:'Finite entries alone do not establish that the computed vector satisfies the original equations. The checked factors already describe A.'},
        {text:'Solve Ly = Pb and Ux = y for each load. Check Ax − b in the original row units.',feedback:'Permuting the right side maintains the factorization convention, and the original residual checks the complete solve.'},
      ],
      hint:'Left-multiply the original equation by P and replace PA by its factors. Use the original matrix for the final independent check.',
      solution:[
        {text:'For each load the matrix factors are unchanged. Only the permuted right side changes.',math:String.raw`Ax=b\quad\Rightarrow\quad LUx=Pb`},
        {text:'Use triangular substitutions, then evaluate the original equation and compare each row with a suitable tolerance.',math:String.raw`Ly=Pb,\qquad Ux=y,\qquad r=Ax-b`},
      ],
      check:'If a later design change alters even one coefficient of A, verify whether the factors still apply. A load change alone does not alter the matrix.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A four-channel acquisition map has rank three. The vector u shown spans its left nullspace. A record is missing only the second channel, which is denoted by q. Assuming exact data, find the value of q for which the record is attainable.',
      math:String.raw`u=(2,-3,1,4)^T,\qquad b=(5,q,7,-2)^T`,
      label:'Missing channel', unit:'', value:3, abs:0.004,
      slips:[
        {value:25/3,feedback:'The fourth reading is negative. Its contribution to the compatibility equation is −8.'},
        {value:9,feedback:'The three known terms sum to nine. The unknown coefficient in the left-null equation is −3.'},
      ],
      hint:'A reachable record must be orthogonal to every left-null vector. Use the fact that this one vector spans the entire left nullspace.',
      solution:[
        {text:'If b = Ax, then uᵀb vanishes because uᵀA is zero.',math:String.raw`2(5)-3q+7+4(-2)=0`},
        {text:'The single test is also sufficient because the output rank is three in four dimensions.',math:String.raw`9-3q=0\quad\Rightarrow\quad q=3`},
      ],
      check:'The left-null condition certifies compatibility of the readings. It does not by itself establish uniqueness of the underlying command.',
    }},
  ],
} satisfies Assessment
