import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Physics II · Midterm B', minutes:100,
  description:'Draw signed current and field directions before calculating magnitudes. Use conventional current unless electron motion is requested. Keep idealized sensor models separate from their physical limits.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'Two fixed charges lie on the x axis, +4q at x = 0 and −q at x = d, with q and d positive. Which finite point on that axis has zero net electric field?',
      correct:3,
      options:[
        {text:'x = 2d/3, between the charges',feedback:'The two magnitudes match there, but both fields point toward +x between the charges.'},
        {text:'x = −d, on the stronger charge’s side',feedback:'The larger source is closer than the weaker one on this side. Their magnitudes cannot cancel.'},
        {text:'x = d/2, at the midpoint',feedback:'The sources differ in magnitude. In the region between them their fields also point in the same direction.'},
        {text:'x = 2d, beyond the smaller charge',feedback:'The positive source is twice as far away there. The inverse-square distance factor offsets its fourfold charge, and the fields oppose.'},
      ],
      hint:'Separate the axis into regions according to field direction. Only in a region with opposing fields should you equate their magnitudes.',
      solution:[
        {text:'The only possible region is x > d. To the left the stronger source is closer. Between the sources both fields point right.',math:String.raw`\frac{4}{x^2}=\frac{1}{(x-d)^2}\qquad(x>d)`},
        {text:'Use the positive distances in this region.',math:String.raw`2(x-d)=x\quad\Rightarrow\quad x=2d`},
      ],
      check:'The potential there is generally nonzero. Zero field requires a zero local gradient rather than a zero potential reference.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A spherically symmetric insulating ball of radius R carries a charge density that falls linearly to zero at its outer surface. In vacuum compare field magnitudes halfway out and at the surface. Give the ratio E(R/2)/E(R). The center has no point charge.',
      math:String.raw`\rho(r)=\rho_0(1-r/R),\qquad \rho_0>0,\quad 0\le r\le R`,
      label:'Field magnitude ratio', unit:'', value:1.25, abs:0.002,
      slips:[
        {value:0.5,feedback:'This ratio belongs to uniform volume density. Charge in this ball is concentrated more toward the interior.'},
        {value:0.3125,feedback:'That is the enclosed charge fraction. The Gaussian sphere at half radius also has one quarter of the full area.'},
      ],
      hint:'Integrate charge in thin spherical shells. Divide each enclosed charge by its Gaussian surface area when forming the field ratio.',
      solution:[
        {text:'Enclosed charge counts spherical shells. The factor from shell area grows with radius even though density falls. Integrate only as far as the Gaussian surface being tested.',math:String.raw`Q(r)=4\pi\rho_0\int_0^r(1-s/R)s^2\,ds`},
        {text:'Using u = r/R, common constants cancel. The charge integral is proportional to u³/3 − u⁴/4.',math:String.raw`\frac{Q(R/2)}{Q(R)}=\frac{1/24-1/64}{1/3-1/4}=\frac5{16}`},
        {text:'Spherical symmetry and Gauss’s law add the inverse-square area ratio.',math:String.raw`\frac{E(R/2)}{E(R)}=\frac5{16}\frac{R^2}{(R/2)^2}=\frac54=1.25`},
      ],
      check:'The charge enclosed increases with radius while the density near the surface falls. The field can decrease before the outer surface is reached.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A negatively charged particle has mass 4.0 × 10⁻⁶ kg, charge −2.0 μC and initial speed 3.0 m/s. It reaches a point 16 V higher in a fixed electrostatic potential. Neglect every other force. Find the final speed.',
      label:'Final speed', unit:'m/s', value:5, abs:0.009,
      slips:[
        {value:4,feedback:'This computes the speed gained from rest. Keep the original kinetic energy in the balance.'},
        {value:7,feedback:'Electric work adds kinetic energy. Speeds inferred from separate energy contributions do not add directly.'},
      ],
      hint:'Compute the change qΔV in potential energy using the signed charge. The kinetic energy changes by the opposite amount.',
      solution:[
        {text:'The potential energy falls by 32 μJ. The initial kinetic energy is 18 μJ.',math:String.raw`K_f=\tfrac12(4.0\times10^{-6})(3.0)^2-(-2.0\times10^{-6})(16)=50\ \mu\mathrm J`},
        {text:'Solve for the positive speed.',math:String.raw`v_f=\sqrt{2K_f/m}=\sqrt{100/4}=5.00\ \mathrm{m/s}`},
      ],
      check:'The particle gains kinetic energy on moving to higher voltage because its charge is negative. Its total mechanical energy is unchanged.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'An ideal capacitor remains connected to a constant voltage source while a movable plate changes its capacitance from C to 2C slowly. Let U₀ = CV²/2. Ignore losses. How much energy is delivered by the source, and how much does the electric field energy increase?',
      correct:1,
      options:[
        {text:'Source U₀, field U₀',feedback:'The source delivers voltage times the full transferred charge. Some energy also leaves as mechanical work.'},
        {text:'Source 2U₀, field U₀',feedback:'The charge increases by CV at fixed V. The added field energy is only half of V times that charge change.'},
        {text:'Source zero, field decreases by U₀/2',feedback:'That field change describes a disconnected capacitor at fixed charge, not the stated voltage constraint.'},
        {text:'Source 2U₀, field 2U₀',feedback:'The final field energy is 2U₀, but the field already stored U₀ before the motion.'},
      ],
      hint:'Use separate expressions for the energy delivered at the source terminals and for the two stored field energies.',
      solution:[
        {text:'At fixed voltage the source supplies enough charge for the increase in capacitance.',math:String.raw`\Delta Q=CV,\qquad W_s=V\Delta Q=CV^2=2U_0`},
        {text:'The field energy scales linearly with capacitance at fixed voltage.',math:String.raw`\Delta U=\tfrac12(2C)V^2-\tfrac12CV^2=U_0`},
      ],
      check:'The remaining U₀ is available as mechanical work in this ideal slow process. The electrical source must be inside the energy ledger.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A 2.0 m wire has constant cross section 0.50 mm². Its prescribed temperature profile gives local resistivity ρ(x) = ρ₀[1 + (x/L)²] with ρ₀ = 1.8 × 10⁻⁸ Ω·m. A steady current of 4.0 A passes through the wire. Neglect contact resistance and changes to the profile. Find the total electrical heating power.',
      label:'Joule heating', unit:'W', value:1.536, abs:0.002,
      slips:[
        {value:1.152,feedback:'This uses the resistivity at the starting end throughout. Include the increase along the wire.'},
        {value:1.728,feedback:'The mean of endpoint resistivities is exact for linear variation. Here resistivity grows quadratically.'},
      ],
      hint:'The same current passes through every slice. Integrate the differential resistance before multiplying by current squared.',
      solution:[
        {text:'The quadratic term has spatial mean one third. The area is 0.50 × 10⁻⁶ m².',math:String.raw`R=\int_0^L\frac{\rho(x)}{A}\,dx=\frac{1.8(10^{-8})(2)}{0.50(10^{-6})}\left(1+\frac13\right)=0.0960\ \Omega`},
        {text:'Multiply by the squared current.',math:String.raw`P=I^2R=16(0.0960)=1.536\ \mathrm W`},
      ],
      check:'The voltage drop is 0.384 V. Multiplying by 4 A gives the same power.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A DC bridge has two unknown node voltages A and B relative to ground. A connects to +10 V through 2 kΩ and to ground through 2 kΩ. B connects to +10 V through 4 kΩ and to ground through 1 kΩ. A 2 kΩ resistor joins A to B. Find the current through this joining resistor, positive from A to B.',
      label:'Bridge current', unit:'mA', value:3/3.8, abs:0.0013,
      slips:[
        {value:1.5,feedback:'This applies the unloaded voltage difference directly across the bridge. Connecting the resistor changes both node voltages.'},
        {value:-3/3.8,feedback:'The A divider has the higher unloaded voltage. Preserve the specified positive direction from A to B.'},
      ],
      hint:'Find each divider’s open voltage and equivalent resistance. In the transfer loop both internal resistances add to the bridge resistance.',
      solution:[
        {text:'The unloaded dividers give 5 and 2 V. Suppress the common ideal supply to find their equivalent resistances.',math:String.raw`R_A=2\parallel2=1.0\ \mathrm{k\Omega},\qquad R_B=4\parallel1=0.8\ \mathrm{k\Omega}`},
        {text:'As current leaves A its voltage falls below 5 V. Current entering B raises it above 2 V. The remaining difference is the voltage across the joining resistor.',math:String.raw`A=5-1.0I,\quad B=2+0.8I,\quad A-B=2I\quad(\mathrm V,\ I\text{ in mA})`},
        {text:'The driving difference is 3 V across a total 3.8 kΩ.',math:String.raw`I_{AB}=\frac{5-2}{1.0+2.0+0.8}=0.78947\ \mathrm{mA}`},
      ],
      check:'Loading lowers A to about 4.211 V and raises B to about 2.632 V. Their difference gives the same current through 2 kΩ.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'An ideal Hall strip lies along x. Conventional current is toward +x, mobile carriers are electrons, and the applied magnetic field points along +z. The voltmeter reads potential on the +y edge minus that on the −y edge. What sign is the steady Hall reading and which edge accumulates electrons?',
      correct:0,
      options:[
        {text:'Positive reading, with extra electrons on the −y edge',feedback:'Electrons drift along −x. Their magnetic force points toward −y, lowering the potential on that edge.'},
        {text:'Negative reading, with extra electrons on the +y edge',feedback:'The electron charge reverses the direction of the velocity cross field product. Use the electron drift velocity as well.'},
        {text:'Positive reading, with extra electrons on the +y edge',feedback:'A buildup of electrons would lower the potential on the +y edge and would give the opposite sign of the stated reading.'},
        {text:'Zero reading at transverse force balance',feedback:'A nonzero electrostatic field supplies the balancing force. Its potential difference remains measurable.'},
      ],
      hint:'Use signed electron velocity in the cross product. At steady drift, the electric field must cancel the magnetic term per unit charge.',
      solution:[
        {text:'Electron drift is along −x, so the magnetic term per unit charge points toward +y. The force on a negative charge therefore points to −y.',math:String.raw`\mathbf E_H=-\mathbf v_d\times\mathbf B\quad\text{points toward }-y`},
        {text:'Potential increases opposite the field. The +y edge is at higher potential than the electron-rich −y edge.',math:String.raw`V(+y)-V(-y)=-\int_{-y}^{+y}E_y\,dy>0`},
      ],
      check:'Reversing the magnetic field while holding current fixed reverses the ideal reading. Swapping the meter leads also reverses its sign.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A point charge +8 nC sits at (0.30, 0.40) m. A second charge Q sits at (−0.20, 0) m. Find the signed Q that makes the x component of the electric field at the origin zero. Assume the same homogeneous medium everywhere.',
      label:'Compensating charge', unit:'nC', value:0.768, abs:0.0012,
      slips:[
        {value:1.28,feedback:'This equates full field magnitudes. Only the horizontal projection of the first field is opposed by Q.'},
        {value:-0.768,feedback:'The first field points partly left. A source on the negative x axis must be positive to produce a rightward field at the origin.'},
      ],
      hint:'Find the first charge’s distance and its horizontal direction cosine. The Coulomb constant cancels when matching components.',
      solution:[
        {text:'The offset length is 0.50 m. The horizontal component of the first field is negative with magnitude 0.60 of the full value.',math:String.raw`\frac{E_x}{k}=-\frac{(8\times10^{-9})(0.30/0.50)}{0.50^2}+\frac{Q}{0.20^2}\quad (\mathrm{SI})`},
        {text:'Set the two signed components to cancel and retain the sign of the new charge.',math:String.raw`Q=8(0.60)(0.20/0.50)^2\ \mathrm{nC}=+0.768\ \mathrm{nC}`},
      ],
      check:'The remaining y component is downward. A charge on the x axis cannot cancel it at the origin.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'An electrostatic field in the xy plane is given below. With the potential at the origin set to 6 V, find the potential at (2, 3) m. Coordinates in the expression are numerical values in meters.',
      math:String.raw`\mathbf E(x,y)=(2y+3,\ 2x-1)\ \mathrm{V/m}`,
      label:'Potential', unit:'V', value:-9, abs:0.012,
      slips:[
        {value:21,feedback:'The field integral gives the decrease in potential. Subtract it from the reference voltage.'},
        {value:-15,feedback:'That is the voltage change from the origin. Add the assigned origin potential to get the endpoint potential.'},
      ],
      hint:'Use a two-leg path, first along x at y = 0 and then along y at x = 2. Voltage falls by the integral of the field along the path.',
      solution:[
        {text:'The cross derivatives agree on the plane, so either rectangular path works. Walk first from (0, 0) to (2, 0), then to (2, 3). Each leg uses only the field component along it.',math:String.raw`\partial_y E_x=\partial_x E_y=2,\quad V_B-V_A=-\int_A^B\mathbf E\cdot d\mathbf r`},
        {text:'The horizontal component on the first leg is 3 V/m. The vertical component on the second leg is also 3 V/m.',math:String.raw`\int_A^B\mathbf E\cdot d\mathbf r=3(2)+[2(2)-1](3)=15\ \mathrm V`},
        {text:'Use the signed potential change relative to the specified reference.',math:String.raw`V_B=V_A-15=6-15=-9\ \mathrm V`},
      ],
      check:'Reversing the order of the two coordinate legs gives −3 + 18 = 15 V for the field integral. The electrostatic potential difference is path independent.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A conducting track with positive temperature coefficient is tested with fixed current and then with fixed voltage. Both tests start at the same nonzero Joule heating power. External warming raises the resistance slightly. How does electrical heating change?',
      correct:2,
      options:[
        {text:'It rises under both sources because resistance rises.',feedback:'At fixed voltage the same resistance increase reduces current, and the output follows V²/R.'},
        {text:'It falls under fixed current and rises under fixed voltage.',feedback:'The power law at fixed current is proportional to resistance. At fixed voltage the dependence is inverse.'},
        {text:'It rises under fixed current and falls under fixed voltage.',feedback:'At constant I the power is I²R. At constant V it is V²/R, giving opposite temperature feedback.'},
        {text:'It stays fixed under both sources because temperature is externally imposed.',feedback:'The electrical input can change even if an external system controls temperature.'},
      ],
      hint:'Choose the power formula that uses the quantity held constant in each case. Compare before and after at the same resistance ratio.',
      solution:[
        {text:'Let the resistance ratio be r > 1. The source constraint determines how the other electrical variable adjusts.',math:String.raw`P_{I,f}/P_{I,i}=r,\qquad P_{V,f}/P_{V,i}=1/r`},
        {text:'Thus external warming raises electrical generation with current drive and lowers it with voltage drive.'},
      ],
      check:'These signs alone do not establish thermal stability. A heat-loss model is also needed to predict an eventual temperature.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'An initially uncharged capacitor is connected through 2.0 kΩ to +10 V for exactly one charging time constant. The source branch is then removed and the capacitor discharges through a separate 4.0 kΩ resistor for exactly one original charging time constant. Find the voltage left on the positive plate relative to ground. Assume ideal switching, no other current path and the same grounded negative plate throughout.',
      label:'Residual voltage', unit:'V', value:10*(1-Math.exp(-1))*Math.exp(-.5), abs:0.005,
      slips:[
        {value:10*(1-Math.exp(-1))*Math.exp(-1),feedback:'The discharge resistor is twice the charging resistance. The second interval spans only half a discharge time constant.'},
        {value:10*Math.exp(-.5),feedback:'The capacitor was never charged all the way to 10 V. Carry the actual switch voltage into the discharge solution.'},
      ],
      hint:'Express both intervals in multiples of their own RC values. The switching voltage is continuous.',
      solution:[
        {text:'One charging time constant gives a fraction 1 − exp(−1) of the supply.',math:String.raw`v_1=10(1-e^{-1})\ \mathrm V`},
        {text:'The new time constant is twice the old one. The same elapsed time multiplies the stored voltage by exp(−1/2).',math:String.raw`v_2=10(1-e^{-1})e^{-1/2}=3.8340\ \mathrm V`},
      ],
      check:'The final voltage is positive and less than the 6.32 V switching value. The capacitor size cancels because both durations scale with it.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A 25-turn planar loop of area 0.0030 m² carries 2.0 A in the right-hand sense about the unit normal given below. A uniform magnetic field points along +x. Find the signed z component of torque on the loop.',
      math:String.raw`\hat{\mathbf n}=(0,0.60,0.80),\qquad\mathbf B=(0.40,0,0)\ \mathrm T`,
      label:'Torque along z', unit:'N·m', value:-0.036, abs:0.00006,
      slips:[
        {value:0.036,feedback:'Use magnetic moment crossed with field. Interchanging the vectors reverses the direction.'},
        {value:0.06,feedback:'The full torque magnitude is positive 0.060 N·m. Its z component uses only the y part of the moment and has a sign.'},
      ],
      hint:'Use the right-hand normal for the magnetic moment. The field is orthogonal to that normal, but the torque itself has more than one nonzero component.',
      solution:[
        {text:'The moment points along the normal. Its y component is positive.',math:String.raw`\boldsymbol\mu=NIA\hat{\mathbf n}=(0,0.090,0.120)\ \mathrm{A\,m^2}`},
        {text:'Take μ crossed with B. The z component is minus the moment’s y component times the field’s x component.',math:String.raw`\tau_z=\mu_xB_y-\mu_yB_x=-0.090(0.40)=-0.0360\ \mathrm{N\,m}`},
      ],
      check:'The y torque is +0.0480 N·m. Its combination with the z component gives the expected magnitude 0.0600 N·m.',
    }},
  ],
} satisfies Assessment
