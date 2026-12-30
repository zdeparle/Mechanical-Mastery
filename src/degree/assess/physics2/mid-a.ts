import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Physics II · Midterm A', minutes:100,
  description:'Keep the signs of charges, field components and potential changes through the calculation. Use ideal circuit elements, electrostatic equilibrium and the stated geometric assumptions. All needed numerical constants are supplied.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A thin insulating rod lies on the x axis from x = 0.10 m to x = 0.40 m. Its uniform charge density is +2.0 nC/m. Find the signed x component of the electric field at the origin in vacuum. Use k = 9.00 × 10⁹ N·m²/C².',
      label:'Electric field along x', unit:'V/m', value:-135, abs:0.18,
      slips:[
        {value:135,feedback:'Every positive source element lies to the right of the origin. Its field there points left.'},
        {value:-86.4,feedback:'Replacing the rod by a point at its geometric center loses the larger weighting of nearby elements.'},
      ],
      hint:'Write the field of a slice with charge λ dx. Every slice has the same direction at the observation point.',
      solution:[
        {text:'Cut a small length dx from the charged rod. The field is evaluated at zero, so the vector from this slice to the observation point is −x along the axis.',math:String.raw`dq=\lambda\,dx,\qquad d\mathbf E=k\,dq\,\frac{-x\hat{\mathbf x}}{x^3}`},
        {text:'Field from a positive slice at x points toward negative x at the origin. Its contribution falls as the inverse square of its distance.',math:String.raw`E_x=-k\lambda\int_{0.10}^{0.40}\frac{dx}{x^2}`},
        {text:'The charge density is 2.0 × 10⁻⁹ C/m. Evaluate the inverse-distance difference.',math:String.raw`E_x=-18(1/0.10-1/0.40)=-135\ \mathrm{V/m}`},
      ],
      check:'The total charge is 0.60 nC. Its field magnitude must lie between the values obtained by placing that charge at the far and near ends, 33.75 and 540 V/m.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'An isolated conductor has two separate closed cavities containing fixed charges of +5 nC and −4 nC, with no contact. The metal initially carries net charge −3 nC. It is now grounded in an otherwise charge-free exterior. Assume electrostatic equilibrium and zero potential at infinity. What is the signed change in the total charge of the metal?',
      correct:2,
      options:[
        {text:'−2 nC',feedback:'The initial outer surface carries −2 nC. Removing that negative charge increases the total charge of the conductor.'},
        {text:'+3 nC',feedback:'Grounding fixes potential, without necessarily making the metal neutral. The inner surfaces still screen their cavity charges.'},
        {text:'+2 nC',feedback:'The inner charges add to −1 nC. The exterior loses its initial −2 nC on grounding, so metal charge changes from −3 to −1 nC.'},
        {text:'Zero',feedback:'Unlike an isolated conductor, the grounded metal can exchange charge with its reference. The initial exterior field must change here.'},
      ],
      hint:'Use one Gaussian surface in the metal around each cavity. Account separately for the outer surface once the exterior potential is fixed at zero.',
      solution:[
        {text:'Zero field in the metal requires induced inner charges of −5 and +4 nC, irrespective of the ground connection.',math:String.raw`Q_{\rm inner}=-5+4=-1\ \mathrm{nC},\quad Q_{\rm outer,initial}=-3-(-1)=-2\ \mathrm{nC}`},
        {text:'With no exterior charges and zero potential on the conductor and at infinity, the exterior solution is zero. The outer surface then carries no charge.',math:String.raw`\Delta Q_{\rm metal}=(-1)-(-3)=+2\ \mathrm{nC}`},
      ],
      check:'The cavity charges are held fixed. Adding the final metal charge to both cavity charges gives zero, consistent with the zero external flux.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A particle of charge −3.0 μC moves from A = (0, 2) m to B = (3, −1) m in the electrostatic potential below. Find the work done by the field in microjoules.',
      math:String.raw`V(x,y)=4x^2-2xy+5y\quad(\mathrm V,\ x,y\ \mathrm{in\ m})`,
      label:'Field work', unit:'μJ', value:81, abs:0.12,
      slips:[
        {value:-81,feedback:'This is the change in electrostatic potential energy. The field’s work has the opposite sign.'},
        {value:111,feedback:'Include the nonzero starting potential. Only the potential difference contributes to the work.'},
      ],
      hint:'Evaluate both endpoint voltages with signed coordinates. Multiply their difference by the signed charge to get the potential-energy change first.',
      solution:[
        {text:'At A the first two terms vanish. At B the mixed term contributes positively.',math:String.raw`V_A=10\ \mathrm V,\qquad V_B=4(9)-2(3)(-1)-5=37\ \mathrm V`},
        {text:'The field does work equal to the decrease in potential energy.',math:String.raw`W_{\rm field}=-q(V_B-V_A)=-(-3)(27)=81.0\ \mu\mathrm J`},
      ],
      check:'A negative charge loses potential energy when it moves toward higher voltage. The work is independent of the path in this static field.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'Two isolated ideal capacitors have voltages +12 V for the 4.0 μF unit and −6 V for the 2.0 μF unit. Read each voltage as the potential of the marked terminal minus that of the unmarked terminal. Join marked terminals together and unmarked terminals together, with enough resistance for equilibration. No external source is present. Find the final voltage with that same polarity.',
      label:'Final voltage', unit:'V', value:6, abs:0.009,
      slips:[
        {value:10,feedback:'The second capacitor has negative charge on its marked plate. Its initial contribution subtracts from the first.'},
        {value:3,feedback:'An unweighted average of voltages assumes equal capacitances. Here the charge per volt differs.'},
      ],
      hint:'Track the sum of signed charges on the two plates that become one isolated node. The parallel capacitances add.',
      solution:[
        {text:'The two marked plates start with opposite charge signs.',math:String.raw`Q_{\rm marked}=4(12)+2(-6)=36\ \mu\mathrm C`},
        {text:'After settling, both capacitors have the same terminal voltage.',math:String.raw`V_f=Q_{\rm marked}/(C_1+C_2)=36/(4+2)=6.00\ \mathrm V`},
      ],
      check:'The final energy is 108 μJ, below the initial 324 μJ. The resistance dissipates the difference while total node charge is conserved.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A metal ribbon 0.20 mm thick and 5.0 mm wide carries 1.6 A of conventional current along +x. Assume uniform current density and one mobile species of electrons at number density 5.0 × 10²⁸ m⁻³. With electron charge −1.60 × 10⁻¹⁹ C, find the signed mean electron drift velocity along x in mm/s.',
      label:'Electron drift velocity', unit:'mm/s', value:-0.2, abs:0.00035,
      slips:[
        {value:0.2,feedback:'Conventional current is positive along x. The negative charge carriers drift in the opposite direction.'},
        {value:-0.0002,feedback:'That numerical value is in meters per second. Convert to millimeters per second or type the explicit SI unit.'},
      ],
      hint:'The current through area A is n q A times signed drift speed. Use square meters with number density per cubic meter.',
      solution:[
        {text:'The ribbon area is 1.00 mm². In SI its current density is positive.',math:String.raw`J_x=1.6/(10^{-6})=1.60(10^6)\ \mathrm{A/m^2}`},
        {text:'A signed drift distance vₓ dt sweeps volume A vₓ dt. Multiply by carrier number density and signed charge to get the conventional charge crossing the section.',math:String.raw`I\,dt=nqA v_{d,x}\,dt,\qquad J_x=nqv_{d,x}`},
        {text:'Divide current density by the signed mobile charge density.',math:String.raw`v_{d,x}=\frac{1.60(10^6)}{5.0(10^{28})(-1.60)(10^{-19})}=-0.000200\ \mathrm{m/s}=-0.200\ \mathrm{mm/s}`},
      ],
      check:'The product n q v is positive and reproduces the current density. This slow drift is distinct from the propagation speed of a changing signal.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A resistor R connects a DC source to a node, and a capacitor C connects that node to ground. A meter of resistance R is added from node to ground. The source steps from zero to V > 0. Neglect meter capacitance. Compared with an infinite-resistance meter, how do final voltage and time constant change?',
      correct:0,
      options:[
        {text:'The final voltage halves and the time constant halves.',feedback:'The equal resistors divide the supply in half. With the independent voltage source suppressed, they appear in parallel to C.'},
        {text:'The final voltage halves and the time constant doubles.',feedback:'The two resistors are in series for the steady divider. Looking into the capacitor terminals with the source shorted instead puts them in parallel.'},
        {text:'The final voltage stays V and the time constant halves.',feedback:'A real meter draws a steady current through the feed resistor, causing a nonzero voltage drop.'},
        {text:'The final voltage stays V and the time constant stays RC.',feedback:'The extra branch adds both a DC load and a discharge path.'},
      ],
      hint:'Analyze the settled divider separately from the resistance seen by the capacitor when the source voltage is set to zero.',
      solution:[
        {text:'At steady state the capacitor draws no current. The two equal resistances divide V.',math:String.raw`V_\infty=V/2`},
        {text:'With an ideal voltage source suppressed to a short circuit, both resistors connect to ground from the same node.',math:String.raw`R_{\rm seen}=R/2,\qquad\tau=(R/2)C`},
      ],
      check:'The initial slope V/(RC) is unchanged. Both the final step size and the settling time scale are halved.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A particle of charge −4.0 μC moves with velocity (3, −2, 1) m/s through magnetic flux density (0.20, 0.10, −0.30) T. No electric field acts. Find the signed z component of the magnetic force in a right-handed frame.',
      label:'Force along z', unit:'μN', value:-2.8, abs:0.004,
      slips:[
        {value:2.8,feedback:'The cross product has a positive z component. The particle charge reverses its sign.'},
        {value:0.4,feedback:'The z component uses vx By minus vy Bx. The negative y velocity makes the second contribution positive before multiplying by charge.'},
      ],
      hint:'Take velocity crossed with magnetic flux density. Multiply the specified component by the signed charge.',
      solution:[
        {text:'Only the x and y entries contribute to the z component of the cross product.',math:String.raw`(\mathbf v\times\mathbf B)_z=3(0.10)-(-2)(0.20)=0.70`},
        {text:'Using microcoulombs directly produces micronewtons in these SI velocity and field units.',math:String.raw`F_z=(-4.0)(0.70)=-2.80\ \mu\mathrm N`},
      ],
      check:'The complete force is (−2.0, −4.4, −2.8) μN. Its dot product with velocity is zero, as required for magnetic force alone.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A rigid neutral electric dipole consists of charges +q at x = a and −q at x = −a. At both points the applied field is along +x with magnitude E₀ + kx, where k > 0 and E₀ > ka. Ignore the dipole’s own field. What is the net force and torque about the midpoint?',
      correct:1,
      options:[
        {text:'Zero force and zero torque',feedback:'Equal opposite charges would cancel in a uniform field. Their field magnitudes differ here.'},
        {text:'Force 2qka along +x and zero torque',feedback:'The positive charge sees the stronger field. Both forces lie on the line through the midpoint.'},
        {text:'Force 2qE₀ along +x and zero torque',feedback:'The uniform field terms act oppositely on the positive and negative charges. They cancel.'},
        {text:'Zero force and a torque of magnitude 2qaE₀',feedback:'The forces are collinear with the dipole. No transverse lever arm exists.'},
      ],
      hint:'Evaluate the field separately at each endpoint. Apply each charge sign before adding forces or taking moments.',
      solution:[
        {text:'Summing the signed forces eliminates the constant field contribution.',math:String.raw`F_x=q(E_0+ka)-q(E_0-ka)=2qka`},
        {text:'Both position vectors are parallel or antiparallel to their forces. Each cross product about the midpoint therefore vanishes.'},
      ],
      check:'As the gradient k tends to zero, the aligned dipole has neither translational force nor torque from the applied field.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A rectangular box occupies 0 ≤ x ≤ 0.30 m, 0 ≤ y ≤ 0.40 m and 0 ≤ z ≤ 0.50 m. In free space with a distributed charge, the electrostatic field is specified below, with coordinates in meters. Find the net outward electric flux through all six faces.',
      math:String.raw`\mathbf E=(20x^2,\,-3y,\,4)\ \mathrm{N/C}`,
      label:'Outward electric flux', unit:'N·m²/C', value:0.18, abs:0.00035,
      slips:[
        {value:0.36,feedback:'The two x faces contribute this amount. Include the signed y-face flux as well.'},
        {value:0.54,feedback:'At the outer y face the field points inward. That contribution must enter with a negative sign.'},
      ],
      hint:'For each opposing face pair, subtract the component on the lower coordinate face from that on the upper and multiply by their common area.',
      solution:[
        {text:'The two z faces cancel for the constant z field. The nonzero x and y contributions have opposite signs.',math:String.raw`\Phi_x=20(0.30)^2(0.40)(0.50)=0.360,\qquad\Phi_y=-3(0.40)(0.30)(0.50)=-0.180`},
        {text:'Sum with outward normals on every face.',math:String.raw`\Phi_{\rm net}=0.360-0.180=+0.180\ \mathrm{N\,m^2/C}`},
      ],
      check:'The divergence is 40x − 3. Its volume average is 3 in SI units, and the box volume 0.060 m³ gives the same integrated flux.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A positive test charge is released near the origin in the static potential below. Its motion is confined to the xy plane and all other forces are absent. What kind of equilibrium occurs at the origin for A > 0?',
      math:String.raw`V(x,y)=A(x^2-y^2)`,
      correct:3,
      options:[
        {text:'Stable in both directions because the field is zero at the origin',feedback:'Zero force at a point establishes equilibrium. Stability depends on the forces after small displacements.'},
        {text:'Unstable in x and restoring in y',feedback:'That reverses the sign of the potential gradient used for electric field.'},
        {text:'Neutral in all directions because the two curvatures sum to zero',feedback:'A zero sum of curvatures does not imply each curvature vanishes. The curvatures have opposite signs.'},
        {text:'Restoring along x and unstable along y',feedback:'The field opposes x displacement and reinforces y displacement. The origin is a saddle of potential energy for positive charge.'},
      ],
      hint:'Compute both components of minus the potential gradient. Follow their signs after separate small positive displacements on each axis.',
      solution:[
        {text:'The electric field vanishes at the origin but its derivatives differ along the two axes.',math:String.raw`\mathbf E=(-2Ax,\ 2Ay)`},
        {text:'For q > 0 the x force points toward zero while the y force points away from zero. Arbitrarily small pure y disturbances can grow.'},
      ],
      check:'Changing to a negative charge exchanges the two axis roles. The potential still gives a saddle in this plane.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A parallel-plate capacitor has an empty-gap capacitance of 12 pF. A slab of relative permittivity 5 fills the entire gap over 40% of the plate area. The remaining area is vacuum. With plate spacing unchanged and fringing neglected, what capacitance results?',
      label:'Capacitance', unit:'pF', value:31.2, abs:0.04,
      slips:[
        {value:24,feedback:'This counts only the dielectric-filled part. The remaining plate area also stores charge.'},
        {value:12/(.6+.4/5),feedback:'That series-layer result would require the materials to lie one behind the other along the electric field.'},
      ],
      hint:'Separate the plate area into two regions sharing the same potential difference. Scale capacitance by area fraction and permittivity in each.',
      solution:[
        {text:'Both paths span the same gap. They connect the same pair of conducting plates.',math:String.raw`C_1=12(0.40)(5)=24.0\ \mathrm{pF},\quad C_2=12(0.60)=7.2\ \mathrm{pF}`},
        {text:'The charges add at common voltage, so the capacitances add.',math:String.raw`C=C_1+C_2=31.2\ \mathrm{pF}`},
      ],
      check:'The result lies between 12 pF for an empty gap and 60 pF for a fully filled gap.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A 20 μF capacitor has one plate grounded. The other plate starts at −2.0 V relative to ground. At t = 0 this second plate connects to the junction of two resistors. One 6 kΩ resistor leads to an ideal +12 V node and one 3 kΩ resistor leads to ground. Find the first time the junction reaches +2.0 V.',
      label:'Crossing time', unit:'ms', value:40*Math.log(3), abs:0.07,
      slips:[
        {value:120*Math.log(3),feedback:'The capacitor sees both resistors in parallel when the ideal independent supply is set to zero.'},
        {value:40*Math.log(2),feedback:'This treats the initial voltage as zero. The stated initial value lies below ground.'},
      ],
      hint:'Obtain the final divider voltage. Use the ratio of remaining distance to the final value to the initial distance from it.',
      solution:[
        {text:'The steady junction voltage is 4 V. The resistance looking into the divider is 2 kΩ, so the time constant is 40 ms.',math:String.raw`v(t)=4+(-2-4)e^{-t/(40\,\mathrm{ms})}`},
        {text:'The starting difference from 4 V is 6 V. At the requested crossing the difference is 2 V.',math:String.raw`e^{-t/(40\,\mathrm{ms})}=2/6,\qquad t=40\ln3=43.94\ \mathrm{ms}`},
      ],
      check:'The response is monotone and the crossing is just after one time constant. At one time constant the voltage is about 1.79 V.',
    }},
  ],
} satisfies Assessment
