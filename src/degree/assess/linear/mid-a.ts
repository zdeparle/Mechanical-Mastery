import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Linear algebra · Midterm A', minutes:100,
  description:'Use real column vectors throughout. Show the row steps, basis order and dimensions on scratch paper, then check any recovered values against the original equations. Matrix products act on the rightmost input first.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'Three instruments report linear combinations of the same unknowns. A logger has lost the third right-hand side. What value of b makes the system consistent? The surviving measurements are exact.',
      math:String.raw`\begin{aligned}x+2y-z&=6\\3x-y+2z&=-2\\-x+5y-4z&=b\end{aligned}`,
      label:'Consistent reading', unit:'', value:14, abs:0.015,
      slips:[
        {value:10,feedback:'Subtract the entire second equation from twice the first. Its right-hand side is already negative.'},
        {value:8,feedback:'The first row needs a multiplier of two if the y coefficient is to become five after subtracting row two.'},
      ],
      hint:'Look for a linear combination of the first two coefficient rows equal to the third. Apply it to the measured values too.',
      solution:[
        {text:'Twice the first row minus the second reproduces all three coefficients in the last row.',math:String.raw`2(1,2,-1)-(3,-1,2)=(-1,5,-4)`},
        {text:'The first two equations are independent, so they already admit a line of solutions in three unknowns. Eliminating the matching coefficients from the third equation leaves only a consistency test.',math:String.raw`R_3\leftarrow R_3-2R_1+R_2\quad\Rightarrow\quad 0=b-12-2`},
        {text:'The same combination must hold on the right. Otherwise elimination would give a nonzero constant equal to zero.',math:String.raw`b=2(6)-(-2)=14`},
      ],
      check:'For example, setting z to zero gives x = 2/7 and y = 20/7. The third expression then equals 14. Consistency does not make the three unknowns unique.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'Two real vectors u and v are linearly independent. A proposed replacement stores a = u + v and b = u − v. How does this affect their span and the uniqueness of coefficients?',
      correct:3,
      options:[
        {text:'The span loses one direction because both replacements contain u.',feedback:'Sharing a nonzero component does not establish dependence. The sign difference on v matters.'},
        {text:'The span is unchanged, but some targets in the span have several coefficient pairs in a and b.',feedback:'A redundant pair would have a nontrivial zero combination. Recovering u and v from two vectors still requires two independent directions.'},
        {text:'The span gains a third direction because b contains a subtraction.',feedback:'Every sum or difference of u and v is already in their span. No third independent direction is created.'},
        {text:'The span stays fixed with a unique coefficient pair for each target in it.',feedback:'Adding and subtracting the stored vectors recovers twice u and twice v. Their independence is preserved.'},
      ],
      hint:'Recover u and v from a and b. Then test a general zero combination of the replacement vectors.',
      solution:[
        {text:'Both changes of coordinates are possible over the real numbers.',math:String.raw`u=(a+b)/2,\qquad v=(a-b)/2`},
        {text:'Independence of u and v forces both coefficients to vanish in a zero combination.',math:String.raw`\alpha a+\beta b=(\alpha+\beta)u+(\alpha-\beta)v=0\ \Rightarrow\ \alpha=\beta=0`},
      ],
      check:'The example u = (1, 0), v = (0, 1) produces the two distinct diagonals of a square. Both diagonal coordinates are needed.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A linear calibration T maps two command coordinates to three physical channels. Its measured responses on two commands are shown. A display reports the scalar y₁ − 2y₂ + 3y₃ when its input is y = T(x). What does it report for x = (3, 4)?',
      math:String.raw`T(2,1)=(1,0,3),\qquad T(-1,2)=(0,2,-1)`,
      label:'Display reading', unit:'', value:13, abs:0.015,
      slips:[
        {value:5,feedback:'This is only the third output channel. The display combines all three with signs and weights.'},
        {value:2,feedback:'Using (3, 4) as the two multipliers would require calibration data on the coordinate unit vectors. First express the command in the measured basis.'},
      ],
      hint:'Solve for the linear combination of the two measured inputs that equals the command. Apply the same coefficients to their outputs.',
      solution:[
        {text:'The measurement inputs form a basis, and this command is twice the first plus once the second.',math:String.raw`(3,4)=2(2,1)+(-1,2)`},
        {text:'Linearity gives all three output channels. Apply the display weights only after recovering those channels.',math:String.raw`T(3,4)=(2,2,5),\qquad 2-2(2)+3(5)=13`},
      ],
      check:'The composite display readings on the two calibration commands are 10 and −7. Combining those directly also gives 2 × 10 − 7 = 13.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A reusable factorization satisfies PA = LU, where P sends a column (b₁, b₂, b₃) to (b₃, b₁, b₂). For the right-hand side shown, solve Ax = b. Report the first component of x in the original unknown order.',
      math:String.raw`L=\begin{bmatrix}1&0&0\\-1/2&1&0\\1/4&1/2&1\end{bmatrix},\quad U=\begin{bmatrix}4&-2&1\\0&3&1\\0&0&2\end{bmatrix},\quad b=\begin{bmatrix}-6.5\\9.25\\13\end{bmatrix}`,
      label:'First unknown', unit:'', value:2, abs:0.002,
      slips:[
        {value:-3.046875,feedback:'This is the first result of solving LUx = b. Apply the row permutation to b before forward substitution.'},
        {value:3.25,feedback:'The first upper-triangular row still involves x₂ and x₃. Back-substitute from the last row.'},
      ],
      hint:'Permute the measurements once. Solve the lower triangular system for an intermediate vector, then solve the upper system from its last row.',
      solution:[
        {text:'Apply the same permutation to both sides of Ax = b.',math:String.raw`Pb=(13,-6.5,9.25)^T,\qquad Ly=Pb\ \Rightarrow\ y=(13,0,6)^T`},
        {text:'The upper system fixes components in reverse order. The permutation acted on equations, so keep the original unknown order.',math:String.raw`x_3=3,\quad x_2=(0-3)/3=-1,\quad x_1=(13+2x_2-x_3)/4=2`},
      ],
      check:'Multiplying the recovered vector by U and then L gives (13, −6.5, 9.25). Undoing P returns the original measurements.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A nonzero row vector a imposes the constraint ax = 1 on real input vectors. Assume one solution x₀ is known. What exactly describes the reachable set of all solutions?',
      correct:0,
      options:[
        {text:'The translate x₀ + null(a).',feedback:'Adding any homogeneous solution preserves ax = 1. Subtracting x₀ from any solution produces a homogeneous solution.'},
        {text:'The homogeneous space null(a).',feedback:'Every null vector produces zero on the right. The specified right side is one.'},
        {text:'A shifted linear subspace closed under sign reversal.',feedback:'A linear subspace must contain the negative of each member. Here −x₀ gives a right side of −1, while the problem requires 1.'},
        {text:'The linear span of x₀ and null(a).',feedback:'Arbitrary multiples of x₀ change the right-hand side. Its coefficient has to remain one.'},
      ],
      hint:'Subtract a particular solution from another solution and inspect the right-hand side of the new equation.',
      solution:[
        {text:'For every solution x, subtracting x₀ removes the known right side.',math:String.raw`a(x-x_0)=1-1=0`},
        {text:'Conversely every null vector v added to x₀ remains feasible. The set is a translation of a linear space.',math:String.raw`\{x:ax=1\}=x_0+\ker a`},
      ],
      check:'In two coordinates the equation x₁ = 1 gives a vertical line. Its direction is a subspace through the origin, while the original feasible line misses the origin.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'The same planar displacement is represented in the two ordered bases below. Its coordinates in B are (3, −2). Find its second coordinate in C. Keep the order of each basis as printed.',
      math:String.raw`\mathcal B=((1,1),(2,-1)),\qquad\mathcal C=((2,1),(-1,2))`,
      label:'Second C coordinate', unit:'', value:2.2, abs:0.0025,
      slips:[
        {value:5,feedback:'This is the second Cartesian component. Express the full vector in the prescribed C basis.'},
        {value:-2,feedback:'This is the second B coefficient. Different ordered bases need different coordinate pairs.'},
      ],
      hint:'Use B as a synthesis matrix first. Then solve for coefficients of the columns of C.',
      solution:[
        {text:'Translate the B coordinates into a physical vector.',math:String.raw`v=3(1,1)-2(2,-1)=(-1,5)`},
        {text:'The C basis equations are 2u − w = −1 and u + 2w = 5.',math:String.raw`5w=11\quad\Rightarrow\quad w=11/5=2.2`},
      ],
      check:'The other C coefficient is 0.6. Combining 0.6(2, 1) and 2.2(−1, 2) returns the original vector (−1, 5).',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A three-coordinate calibration A has determinant −9. The inverse transpose is followed by an exchange of output coordinates one and three and then by a factor of 3 on every output coordinate. What is the signed determinant of the resulting map B? Here P exchanges the specified coordinates.',
      math:String.raw`B=3P(A^{-1})^T`,
      label:'Signed determinant', unit:'', value:3, abs:0.003,
      slips:[
        {value:-3,feedback:'A single row exchange changes orientation. Include both the negative determinant of the original calibration and the exchange.'},
        {value:1/3,feedback:'Scaling the entire three-dimensional map by three multiplies the determinant by 3³.'},
      ],
      hint:'Use multiplicativity and track separately the inverse, the transpose, the permutation and uniform scaling.',
      solution:[
        {text:'The inverse reverses the volume factor, and the transpose preserves that determinant. The exchange contributes a second negative sign.',math:String.raw`\det((A^{-1})^T)=-1/9,\qquad\det P=-1`},
        {text:'Scaling all three output coordinates scales a volume by 27.',math:String.raw`\det B=3^3(-1)(-1/9)=3`},
      ],
      check:'An input unit cube has final volume 3. Both the inverse calibration and the exchange reverse orientation, so the net orientation is preserved.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A data reduction uses exact arithmetic on a system with four unknowns. The displayed matrix is its row-reduced augmented matrix. A reviewer proposes declaring one free parameter because three coefficient columns have pivots. Which conclusion is justified?',
      math:String.raw`\left[\begin{array}{rrrr|r}1&0&2&0&0\\0&1&-1&0&0\\0&0&0&1&0\\0&0&0&0&1\end{array}\right]`,
      correct:1,
      options:[
        {text:'One free parameter. The third coefficient column lacks a pivot.',feedback:'A parameter count describes the solution family only after consistency has been established.'},
        {text:'No solution. The last row requires 0 = 1.',feedback:'The augmented column contains a pivot unsupported by the coefficient columns. No assignments can satisfy that row.'},
        {text:'One solution. The matrix contains four pivot rows.',feedback:'The last pivot belongs to the augmented column. Read the last equation before counting variables.'},
        {text:'The zero vector solves the system. The coefficient pivots have zero right sides.',feedback:'The zero vector still produces zero in the last row, where the required value is one.'},
      ],
      hint:'Write one scalar equation for the bottom row. Check whether the augmented column adds a pivot.',
      solution:[
        {text:'The coefficient part has rank three but the augmented matrix has rank four.',math:String.raw`\operatorname{rank} A=3<4=\operatorname{rank}[A\mid b]`},
        {text:'The last equation is impossible. The homogeneous problem would have one free coordinate, but the displayed nonhomogeneous problem has no solution.'},
      ],
      check:'A redundant consistent observation would reduce to an entirely zero row, including its right-hand side.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A single channel of a three-input controller is perturbed by changing the second measurement b₂ while keeping b₁ and b₃ fixed. The model is Ax = b. Find the sensitivity of x₁ to a unit increase in b₂. You only need one entry of the inverse.',
      math:String.raw`A=\begin{bmatrix}2&1&0\\1&2&1\\0&1&3\end{bmatrix}`,
      label:'Change in first input', unit:'', value:-3/7, abs:0.0005,
      slips:[
        {value:6/7,feedback:'This is the sensitivity of the second input. Return the first component of the solution to the unit perturbation.'},
        {value:3/7,feedback:'As the middle input increases, the first equation requires the first input to decrease. Check the sign.'},
      ],
      hint:'Solve for the change vector produced by the second coordinate unit vector. Use the first and last rows to express both outer components in terms of the middle one.',
      solution:[
        {text:'Solve once for the original data and once for the perturbed data in symbols. Subtract the equations. Because the same matrix acts on both states, only one right-side entry survives.',math:String.raw`A(x+h)-Ax=(b+e_2)-b=e_2`},
        {text:'The measurement change is (0, 1, 0). Denote the corresponding input change by h.',math:String.raw`Ah=e_2,\qquad h_1=-h_2/2,\quad h_3=-h_2/3`},
        {text:'The middle equation fixes h₂ and hence h₁.',math:String.raw`(-1/2+2-1/3)h_2=1\quad\Rightarrow\quad h_2=6/7,\quad h_1=-3/7\approx -0.42857`},
      ],
      check:'The full change vector (−3, 6, −2)/7 produces exactly (0, 1, 0) when multiplied by A.',
    }},
    {week:'05',task:discrete({
      kind:'number',
      prompt:'A network model stores a real symmetric 5 by 5 matrix. Each row sum must be zero. Off-diagonal entries may have either sign. Find the dimension of this vector space of admissible matrices.',
      label:'Dimension', unit:'', value:10, abs:0,
      slips:[
        {value:15,feedback:'This is the dimension of all symmetric 5 by 5 matrices. Each row-sum equation still determines one diagonal entry.'},
        {value:5,feedback:'Column sums vanish automatically by symmetry. Imposing them again would count dependent constraints.'},
      ],
      hint:'Choose the entries strictly above the diagonal first. Determine whether any of them must be constrained before filling the diagonal.',
      solution:[
        {text:'Symmetry copies each off-diagonal value into its reflected location. There are ten independent unordered pairs.',math:String.raw`\binom52=10`},
        {text:'Each diagonal entry is then fixed by the corresponding row sum. No equation links two of the remaining diagonal unknowns.',math:String.raw`a_{ii}=-\sum_{j\ne i}a_{ij}`},
        {text:'Every choice of the ten off-diagonal entries generates one admissible matrix, and the construction is linear and unique.'},
      ],
      check:'A basis matrix for one pair places ones in the two symmetric off-diagonal positions and minus ones on the two corresponding diagonal positions.',
    },{count:['dimension','dimensions']})},
    {week:'06',task:{
      kind:'choice',
      prompt:'A real matrix A has five rows and three columns and has rank two. Two independent left-null vectors u and v both satisfy uᵀb = vᵀb = 0 for a measured b in five dimensions. Does this guarantee that Ax = b is consistent?',
      correct:2,
      options:[
        {text:'Yes. Rank two requires two independent tests.',feedback:'Rank counts attainable output directions. The number of independent forbidden output directions is the row count minus rank.'},
        {text:'Yes. The left nullspace has one dimension, so one test suffices.',feedback:'Three minus two gives the input nullity. The left nullspace belongs to the five-dimensional output space.'},
        {text:'No. A third independent left-null direction still needs testing.',feedback:'The left nullspace has dimension three. Orthogonality to just two of its independent directions can miss another incompatible output component.'},
        {text:'No. A rank-two matrix cannot produce a nonzero output in five dimensions.',feedback:'The column space contains a plane of attainable outputs. Some nonzero measurements lie in it.'},
      ],
      hint:'Place b in output space. Compute the dimension of the orthogonal complement of the column space before counting consistency checks.',
      solution:[
        {text:'The left nullspace is precisely the orthogonal complement of the attainable output space.',math:String.raw`\dim\ker A^T=5-2=3,\qquad \operatorname{col} A=(\ker A^T)^\perp`},
        {text:'Two independent left-null vectors leave at least one additional left-null direction to test. A measurement along that remaining orthogonal direction passes the two given tests but is unreachable.'},
      ],
      check:'Three independent consistency checks would leave exactly two dimensions of possible measurements, matching the rank.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A solid tetrahedron has one vertex at the origin and corners at the three columns of A, in millimeters. A deformation with determinant −1.50 maps every edge vector linearly. Find the positive volume of the deformed tetrahedron.',
      math:String.raw`A=\begin{bmatrix}4&1&0\\0&3&1\\2&0&5\end{bmatrix}`,
      label:'Deformed volume', unit:'mm³', value:15.5, abs:0.018,
      slips:[
        {value:93,feedback:'This is the volume of the deformed parallelepiped. A tetrahedron spanned from one vertex occupies one sixth of that volume.'},
        {value:-15.5,feedback:'The deformation reverses orientation. Physical volume uses the absolute determinant.'},
      ],
      hint:'Find the signed triple product of the original edges. Apply the deformation factor and the tetrahedral share of the enclosing parallelepiped.',
      solution:[
        {text:'Expanding the first row gives the original signed parallelepiped volume.',math:String.raw`\det A=4(3\cdot5)-1(0-2)=62\ \mathrm{mm^3}`},
        {text:'Take two edges as a triangular base and the third to set the height. The base area is half the corresponding parallelogram, and the pyramid occupies a third of the resulting prism.',math:String.raw`V_0=\frac13\left(\frac12 A_{\rm parallelogram}\right)h=\frac{|\det A|}{6}`},
        {text:'The deformed volume is scaled by the magnitude of the determinant of the deformation.',math:String.raw`V=|-1.50|\frac{62}6=15.5\ \mathrm{mm^3}`},
      ],
      check:'Swapping two vertex columns reverses the triple-product sign while describing the same physical region. The reported volume must remain unchanged.',
    }},
  ],
} satisfies Assessment
