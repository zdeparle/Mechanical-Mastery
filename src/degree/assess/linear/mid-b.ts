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
      prompt:'A calibration routine fits a linear combination of the three polynomials below. Find the value of a for which they become linearly dependent.',
      math:String.raw`p_1(t)=1+t,\quad p_2(t)=2t+t^2,\quad p_3(t)=2+at+5t^2`,
      label:'Exceptional coefficient', unit:'', value:12, abs:0.007,
      slips:[
        {value:8,feedback:'Both matched multiples contribute positively to the coefficient of t. Subtracting their contributions changes the sign of the first one.'},
        {value:10,feedback:'This counts the linear term from the second polynomial only. The multiple of the first polynomial needed for the constant also contributes to the linear term.'},
      ],
      hint:'The first two polynomials are independent. Try to express the third as their linear combination by matching constant and highest-power coefficients first.',
      solution:[
        {text:'The constant and quadratic coefficients force a unique pair of multipliers.',math:String.raw`p_3=\alpha p_1+\beta p_2\quad\Rightarrow\quad\alpha=2,\quad\beta=5`},
        {text:'The linear term of the second polynomial has coefficient two. Add that contribution to the one from the first polynomial.',math:String.raw`2(1+t)+5(2t+t^2)=2+12t+5t^2\quad\Rightarrow\quad a=12`},
      ],
      check:'At t = 1 this combination gives 2(2) + 5(3) = 19. The third polynomial gives 7 + a. Any other a fails this check even though the outer coefficients still match.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A linear calibration A sends two commands to five channels, and a linear reduction B maps these to three displayed readings. A has independent columns. Which condition is necessary and sufficient to recover every command uniquely from the display?',
      correct:2,
      options:[
        {text:'The five columns of B are linearly independent.',feedback:'A map into three coordinates cannot have five independent columns. It needs to preserve only the reachable channel vectors.'},
        {text:'The three rows of B are linearly independent.',feedback:'A full-row-rank reduction can still erase a nonzero direction in the range of A.'},
        {text:'The range of A intersects null(B) only at zero.',feedback:'Then B erases no nonzero output of A. As A already distinguishes commands, the composite also distinguishes them.'},
        {text:'The product AB equals the command-space identity.',feedback:'With these sizes AB is undefined. Applying A first gives the product BA.'},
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
        {text:'Input nullity 4 → 3. Left nullity 1 → 1.',feedback:'The rank increases by one and the number of outputs also increases by one. The number of inputs stays fixed.'},
        {text:'Input nullity 4 → 3. Left nullity 1 → 0.',feedback:'The new row also creates an extra output coordinate. Account for the enlarged output dimension.'},
        {text:'Input nullity 4 → 4. Left nullity 1 → 2.',feedback:'The new constraint is independent, so its addition changes rank.'},
        {text:'Input nullity 4 → 5. Left nullity 1 → 0.',feedback:'An additional independent homogeneous condition removes one input direction. It does not create another.'},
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
        {text:'The second coordinate is the projection coefficient along the second basis vector.',math:String.raw`c_2=\frac{(4,5)\cdot(2,-1)}{5}=\frac35=0.6`},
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
        {text:'Each old solution still satisfies the rescaled equation.',feedback:'An equation includes both sides. Only the coefficients were scaled in this case.'},
        {text:'Each old solution now fails the second equation.',feedback:'An original solution now gives 1000b₂ on the left but still requires b₂ on the right. These differ under the stated assumption.'},
        {text:'The rescaled system necessarily has infinitely many solutions.',feedback:'A nonzero row multiplier preserves coefficient rank. Consistency and uniqueness depend on the rest of the system.'},
        {text:'Dividing the second unknown by 1000 restores the old solutions.',feedback:'The edit affects one equation, whereas changing one unknown alters every row involving its column.'},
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
      prompt:'Three actuators generate planar forces along a = (1, 0), b = (0, 1) and c = (0.6, 0.8). Each coefficient is a nonnegative force in newtons. The required resultant is (9, 8) N. No actuator has a separate upper limit. What is the greatest admissible command on c?',
      label:'Third command', unit:'N', value:10, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Check the residual components after subtracting a smaller nonnegative command along c. Both other actuators can still push. Increase the command until one residual reaches zero.",
        above:"The vertical projection of that command exceeds the requested y force. The other actuators cannot undo it. Compute the separate x and y ceilings."
      },
      slips:[
        {value:15,feedback:'This makes the x command zero. Check whether the y command could still stay nonnegative.'},
        {value:8,feedback:'This is the full vertical demand. Only 0.8 of each newton from the third actuator contributes vertically.'},
      ],
      hint:'Let the third command vary. Express both remaining commands from the desired resultant and require both to be nonnegative.',
      solution:[
        {text:'The required Cartesian commands are the residual components after applying t along c.',math:String.raw`u=9-0.6t,\qquad v=8-0.8t`},
        {text:'Once c supplies more than 8 N vertically, meeting the target would require b to pull in reverse. The horizontal actuator can still supply the positive remainder at that boundary.',math:String.raw`0.8t\le8,\qquad 0.6t\le9`},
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
      prompt:'A checked factorization satisfies PA = LU. On vectors of three entries P sends (v₁, v₂, v₃)ᵀ to (v₃, v₁, v₂)ᵀ. For b = (1, 2, 4)ᵀ a routine accidentally solves Ly = b and Ux = y, with no permutation applied. In exact arithmetic what is the original residual Ax − b?',
      options:[
        {text:'(0, 0, 0)ᵀ', feedback:'The triangular solves give LUx − b = 0. The original equations still require the load in its original row order.'},
        {text:'(3, −1, −2)ᵀ', feedback:'This is Pb − b. Undo the row permutation to obtain Ax from PAx.'},
        {text:'(−1, −2, 3)ᵀ', feedback:'The residual has been taken in reverse order. The requested convention is computed load minus original load.'},
        {text:'(1, 2, −3)ᵀ', feedback:'The routine produces PAx = b, hence Ax = (2, 4, 1)ᵀ. Subtract b in that order.'},
      ],
      correct:3,
      hint:'Use the product of the two triangular factors to write what the routine really solved. Undo the row permutation once.',
      solution:[
        {text:'The intermediate vector cancels on substitution.', math:'PAx=LUx=Ly=b'},
        {text:'Put the entries of Ax back into their original positions.', math:'Ax=P^{-1}b=(2,4,1)^T,\\qquad Ax-b=(1,2,-3)^T'},
      ],
      check:'Permuting the reconstructed load gives (1, 2, 4)ᵀ. A three-cycle is different from its inverse.',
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
