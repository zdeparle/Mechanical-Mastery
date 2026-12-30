import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Physics II · Final A', minutes:160,
  description:'Use a right-handed coordinate system and the orientation of each surface or loop as specified. Distinguish peak and RMS fields, and state whether an optical image is real or virtual on your scratch diagram.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A thin wire forms the boundary of a quarter-annulus in the xy plane, centered at O. Current of 3.0 A runs counterclockwise around the outer arc of radius 0.12 m as viewed from +z, inward on a radial edge, clockwise on the inner arc of radius 0.040 m, then outward on the other edge. Use μ₀ = 4π × 10⁻⁷ T·m/A. Find the signed z field at O.',
      label:'Magnetic field along z', unit:'μT', value:-2.5*Math.PI, abs:0.009,
      slips:[
        {value:2.5*Math.PI,feedback:'The smaller inner arc produces the stronger field at O. Its clockwise current gives negative z.'},
        {value:-5*Math.PI,feedback:'The outer arc opposes the inner arc. Subtract the two field magnitudes before applying the net sign.'},
      ],
      hint:'In the Biot–Savart integral, radial segments have zero cross product to O. Each arc gives a contribution proportional to angle divided by radius.',
      solution:[
        {text:'For an arc through angle φ, the current element is perpendicular to the radius and every contribution has the same axial sign.',math:String.raw`B_{\rm arc}=\frac{\mu_0 I}{4\pi}\int\frac{R\,d\theta}{R^2}=\frac{\mu_0 I\phi}{4\pi R}`},
        {text:'Use positive sign on the outer arc and negative sign on the inner. The angle is π/2 for both.',math:String.raw`B_z=10^{-7}(3)\frac\pi2\left(\frac1{0.12}-\frac1{0.040}\right)=-7.854\ \mu\mathrm T`},
      ],
      check:'As the radii approach one another, the oppositely directed arc contributions cancel. The radial edges remain zero.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A flexible single-turn circular loop lies in a uniform +z magnetic field. Positive circulation is counterclockwise from +z. At one instant the radius is 0.20 m, the radius is decreasing at 0.030 m/s, the field magnitude is 0.50 T and it is increasing at 0.10 T/s. Find the signed induced emf.',
      label:'Induced emf', unit:'mV', value:2*Math.PI, abs:0.009,
      slips:[
        {value:-4*Math.PI,feedback:'A calculation with fixed area omits the flux decrease caused by the shrinking radius.'},
        {value:6*Math.PI,feedback:'This is the emf from area change alone. The increasing field supplies an opposing term.'},
      ],
      hint:'Differentiate the full product of field and oriented area. The circulation sign follows Faraday’s minus sign.',
      solution:[
        {text:'The area rate is 2πr times the signed radial rate. The two flux-rate terms oppose.',math:String.raw`\dot\Phi=\pi r^2\dot B+2\pi rB\dot r=\pi(0.004-0.006)\ \mathrm{Wb/s}`},
        {text:'The net positive-z flux falls. The counterclockwise emf is positive.',math:String.raw`\mathcal E=-\dot\Phi=0.002\pi\ \mathrm V=6.283\ \mathrm{mV}`},
      ],
      check:'Counterclockwise current in a resistive loop would create a positive-z field opposing the net flux decrease.',
    }},
    {week:'10',task:{
      kind:'choice',
      prompt:'A series circuit with positive resistance has measured RMS drops of 30 V on R, 50 V on L and 90 V on C during sinusoidal steady operation. Which source RMS voltage and phase relation follow for ideal components?',
      correct:3,
      options:[
        {text:'170 V, current in phase with the source',feedback:'The reactive drops are opposite in phase. Adding all three RMS magnitudes ignores that relation.'},
        {text:'70 V, current lagging the source',feedback:'The resistor drop is perpendicular in phase to the net reactive drop. The larger capacitive term also makes current lead.'},
        {text:'50 V, current lagging the source',feedback:'The magnitude is correct, but a net capacitive reactance puts voltage behind current.'},
        {text:'50 V, current leading the source',feedback:'Taking current as reference gives a source phasor of 30 − 40i V. Its magnitude is 50 V and its phase is negative.'},
      ],
      hint:'Take the current phasor as real and positive. The inductor and capacitor voltage phasors then lie on opposite imaginary axes.',
      solution:[
        {text:'The net reactive component is negative because the capacitive drop is larger.',math:String.raw`\tilde V_s=30+i(50-90)=30-40i\ \mathrm V`},
        {text:'The source magnitude is 50 V and its phase relative to current is −53.13°. Current therefore leads.',math:String.raw`|\tilde V_s|=\sqrt{30^2+40^2}=50\ \mathrm V`},
      ],
      check:'The power factor is 30/50 = 0.60. Only the resistor contributes mean real power.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A circular surface in vacuum has radius R. The instantaneous rate of change of the normal electric field varies across it as shown, with r measured from its center. The total displacement current through the full disk is +0.80 A. What displacement current crosses the concentric disk of radius 0.40R, using the same normal?',
      math:String.raw`\partial_t E_n(r)=K\left[1-(r/R)^2\right]\qquad (0\le r\le R)`,
      label:'Enclosed displacement current', unit:'A', value:0.23552, abs:0.00035,
      slips:[
        {value:0.128,feedback:'This result assumes uniform field change. Here the inner part carries a higher displacement current per unit area.'},
        {value:0.32,feedback:'A radius fraction alone does not give flux. Include the annular area factor and the radial variation of field change.'},
      ],
      hint:'Use the displacement current density ε₀ times the normal field rate. Integrate concentric annuli and divide by the full-disk integral.',
      solution:[
        {text:'With normalized radius u = r/R the annular weighting is u du. The common coefficient cancels in a ratio.',math:String.raw`\frac{I_d(aR)}{I_d(R)}=\frac{\int_0^a(1-u^2)u\,du}{\int_0^1(1-u^2)u\,du}=2a^2-a^4`},
        {text:'Evaluate at a = 0.40 and scale by the measured full-disk current.',math:String.raw`I_d(0.40R)=0.80[2(0.40)^2-(0.40)^4]=0.23552\ \mathrm A`},
      ],
      check:'The inner disk contains 16% of the area and 29.44% of the displacement current. The field is changing fastest near the center.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'An infinitesimal positive test charge is at rest exactly midway between two identical fixed positive charges on the x axis. Ignore gravity. If the test charge is displaced slightly, what initial behavior follows along the source axis and along a perpendicular line through the midpoint?',
      correct:1,
      options:[
        {text:'Restoring along x and restoring across the axis',feedback:'A zero field fixes the equilibrium, but the signs after displacement depend on direction. Along the perpendicular line both forces point partly away.'},
        {text:'Restoring along x and repelling across the axis',feedback:'Moving toward one source increases its opposing repulsion. Away from the axis both perpendicular components reinforce the transverse displacement.'},
        {text:'Repelling along x and restoring across the axis',feedback:'Nearer positive sources repel more strongly. On the source axis this pushes a small displacement back toward the midpoint.'},
        {text:'Neutral along x and neutral across the axis',feedback:'The cancellation of the two vectors occurs at the midpoint itself. A displacement generally changes magnitudes or directions.'},
      ],
      hint:'Move the test charge first toward one source along x. Then put it above the midpoint and add the vertical components by symmetry.',
      solution:[
        {text:'For sources at ±a, a displacement 0 < x < a leaves the nearer right source stronger.',math:String.raw`E_x=kQ[(a+x)^{-2}-(a-x)^{-2}]<0`},
        {text:'At a point above the midpoint the horizontal components cancel and the perpendicular components add.',math:String.raw`E_y=\frac{2kQy}{(a^2+y^2)^{3/2}}>0\quad(y>0)`},
      ],
      check:'Restricting the test charge to a line could hide the unstable transverse direction. Unconstrained equilibrium is unstable.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A thin positive lens projects a real image onto a fixed screen 0.90 m from a flat object. The image is inverted and twice the object’s height in magnitude. Find the lens focal length. Neglect thickness and use the paraxial model.',
      label:'Focal length', unit:'mm', value:200, abs:0.3,
      slips:[
        {value:300,feedback:'This is the object-to-lens distance. The focal length follows from combining both conjugate distances.'},
        {value:225,feedback:'That value corresponds to a symmetric one-to-one projection with equal object and image distances.'},
      ],
      hint:'For a real inverted image the magnitude of magnification equals image distance divided by object distance. Their sum is the object-to-screen distance.',
      solution:[
        {text:'The two positive distances satisfy a sum and a ratio constraint.',math:String.raw`s_i=2s_o,\qquad s_i+s_o=900\ \mathrm{mm}\quad\Rightarrow\quad s_o=300,\quad s_i=600\ \mathrm{mm}`},
        {text:'Apply the thin-lens law to these conjugate distances.',math:String.raw`f=\frac{s_os_i}{s_o+s_i}=\frac{300(600)}{900}=200\ \mathrm{mm}`},
      ],
      check:'The object lies between f and 2f. A magnified real inverted image on the opposite side is consistent with that placement.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A closed Gaussian surface encloses two fixed point charges and a small isolated metal inclusion of unknown net charge. No charge lies on the surface. The total outward electric flux in vacuum is −200 N·m²/C. The known point charges are +6.0 nC and −4.0 nC. With ε₀ = 8.85 × 10⁻¹² C²/(N·m²), infer the inclusion’s net charge.',
      label:'Inclusion charge', unit:'nC', value:-3.77, abs:0.006,
      slips:[
        {value:-1.77,feedback:'The measured flux fixes the total enclosed charge. Subtract the net contribution of the known point charges.'},
        {value:0.23,feedback:'The measured flux is negative, so the total enclosed charge must be negative. Use the outward orientation.'},
      ],
      hint:'Apply Gauss’s law once to the entire closed surface. Polarization of the metal may move charge around without changing its net value.',
      solution:[
        {text:'The measured flux gives a total charge through the vacuum permittivity.',math:String.raw`Q_{\rm enc}=\varepsilon_0\Phi_E=8.85(10^{-12})(-200)=-1.77\ \mathrm{nC}`},
        {text:'The two known charges add to +2.0 nC.',math:String.raw`Q_{\rm metal}=-1.77-(6-4)=-3.77\ \mathrm{nC}`},
      ],
      check:'An external charge could redistribute surface flux but cannot change its net integral if the enclosed charges remain fixed.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'A linearly polarized beam passes through two ideal linear analyzers. Measured counterclockwise from the original polarization in the same view, their axes are +30° and +60° in that order. What fraction of incident intensity leaves the second analyzer?',
      correct:0,
      options:[
        {text:'9/16',feedback:'Each analyzer is 30° from the polarization entering it. The two intensity factors are both 3/4.'},
        {text:'3/16',feedback:'This uses the original polarization for the second projection. The first analyzer has already rotated the transmitted polarization.'},
        {text:'1/4',feedback:'This would describe only the 60° analyzer receiving the original beam. The intermediate analyzer affects the second input state.'},
        {text:'3/4',feedback:'This counts one intensity projection or two field-amplitude projections. The output intensity needs both squared projections.'},
      ],
      hint:'After an ideal analyzer the transmitted polarization follows that analyzer’s axis. Apply the intensity law to each relative angle.',
      solution:[
        {text:'The incident beam is already linearly polarized. The first intensity ratio follows directly from its 30° offset.',math:String.raw`I_1/I_0=\cos^2 30^\circ=3/4`},
        {text:'The next relative angle is 60° − 30°. Multiply the two intensity ratios.',math:String.raw`I_2/I_0=(3/4)\cos^2(60^\circ-30^\circ)=9/16`},
      ],
      check:'Removing the first analyzer would give only 1/4 of the original intensity. Inserting an intermediate axis can increase the final transmission.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'The surface voltage near a test point is represented below with x,y in meters. A probe moves a small positive distance in the direction of the unit vector (0.60, 0.80). At (1, 2) m, what is the signed component of the electric field in the direction of probe motion?',
      math:String.raw`V(x,y)=10+3x^2-4xy+2y^2\quad(\mathrm V)`,
      label:'Directional field component', unit:'V/m', value:-2, abs:0.004,
      slips:[
        {value:2,feedback:'The potential increases in the direction of travel. The field is the negative of that directional derivative.'},
        {value:Math.sqrt(20),feedback:'This is the magnitude of the entire gradient. A signed component requires projection onto the supplied unit vector.'},
      ],
      hint:'Evaluate the two components of the voltage gradient at the point. Negate that vector before taking its dot product with the travel direction.',
      solution:[
        {text:'The derivatives are 6x − 4y and −4x + 4y, giving a signed field at the probe.',math:String.raw`\nabla V(1,2)=(-2,4),\qquad \mathbf E=(2,-4)\ \mathrm{V/m}`},
        {text:'Project the field onto the given unit vector.',math:String.raw`E_s=2(0.60)-4(0.80)=-2.00\ \mathrm{V/m}`},
      ],
      check:'For a small step of 1 mm along this direction, voltage rises by about 2 mV to first order.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A quadrature readout issues four counts per 20 μm scale period. An engineer therefore claims every 5 μm feature on the scale must be optically resolved, and absolute position error must be below 5 μm. Which assessment is justified from the stated information?',
      correct:2,
      options:[
        {text:'Optical resolution is established. The error bound is established.',feedback:'A count interval alone gives no optical contrast or calibration evidence.'},
        {text:'Optical resolution is established. The error bound remains unverified.',feedback:'The electronics can interpolate a periodic waveform without imaging an isolated feature that small.'},
        {text:'Optical resolution remains unverified. The error bound remains unverified.',feedback:'Counts quantify nominal displacement per event. Aperture, contrast, scale errors and calibration affect the other claims.'},
        {text:'Optical resolution remains unverified. The error bound is established.',feedback:'Even if quantization were the sole rounding uncertainty, the stated data do not exclude scale factor, interpolation or alignment errors.'},
      ],
      hint:'Separate three questions. How much travel generates one counted edge? What image contrast remains? What links counts to actual position?',
      solution:[
        {text:'The electronic increment uses the geometric period and the number of counted edges.',math:String.raw`\Delta x_{\rm count}=20/4=5\ \mu\mathrm m`},
        {text:'Optical transfer and signal contrast determine whether reliable edges exist. Calibration against known displacements and a measurement uncertainty analysis address absolute position.'},
      ],
      check:'A misprinted period could still produce four edges per cycle while giving a systematic travel error over many cycles.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'The capacitance of a variable-overlap sensor has the local dependence below, valid for small displacement x in millimeters. An ideal source holds the plates at 20 V. At x = 0, what signed force does the field exert in the +x direction? Neglect losses and use quasistatic motion.',
      math:String.raw`C(x)=(40-3x+0.4x^2)\ \mathrm{pF}`,
      label:'Electrostatic force', unit:'μN', value:-0.6, abs:0.001,
      slips:[
        {value:0.6,feedback:'At fixed voltage the source supplies or absorbs electrical work. The force points toward increasing capacitance, here negative x.'},
        {value:-1.2,feedback:'Part of the source work changes stored field energy. Only half of V² times the capacitance gradient gives mechanical force.'},
      ],
      hint:'Use the fixed-voltage work balance. Convert the local capacitance gradient from pF per millimeter to F per meter.',
      solution:[
        {text:'At zero displacement the linear term sets dC/dx. The quadratic correction has zero derivative there.',math:String.raw`C'(0)=-3\ \mathrm{pF/mm}=-3(10^{-9})\ \mathrm{F/m}`},
        {text:'At constant voltage the source exchanges charge as the plates move. Subtract the change in stored energy from the source work. The remainder is mechanical work delivered by the field.',math:String.raw`F_x\,dx=V\,d(CV)-d\!\left(\tfrac12 CV^2\right)=\tfrac12 V^2\,dC`},
        {text:'At fixed voltage the electrical work V² dC exceeds the change of field energy by V² dC/2.',math:String.raw`F_x=\tfrac12V^2C'(0)=\tfrac12(20)^2[-3(10^{-9})]=-0.600\ \mu\mathrm N`},
      ],
      check:'Reversing voltage polarity would leave this force unchanged because the voltage enters squared.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'Two straight wires pierce the page carrying equal and opposite steady currents in vacuum. A simple closed curve in the page encloses both wires and no other current. What does the magnetostatic circulation law alone establish about the magnetic field B?',
      correct:1,
      options:[
        {text:'The field itself vanishes at each point on the curve.',feedback:'Zero net circulation permits local fields that differ in magnitude and direction around the path.'},
        {text:'The signed tangential component integrates to zero around the curve.',feedback:'The signed enclosed currents cancel. No additional symmetry was given that would make the integrand constant.'},
        {text:'The field magnitude integrates to zero around the curve.',feedback:'The circulation law uses a signed tangential projection. The magnitude does not include that cancellation.'},
        {text:'The flux vanishes through any surface patch sharing an edge with the curve.',feedback:'Enclosed current controls a line integral. It does not determine magnetic flux through arbitrary patches.'},
      ],
      hint:'Use the signed current enclosed by the entire loop. Ask whether any symmetry permits recovering a local value from the integral.',
      solution:[
        {text:'Steady currents allow the magnetostatic form of Ampère’s law.',math:String.raw`\oint\mathbf B\cdot d\boldsymbol\ell=\mu_0(I-I)=0`},
        {text:'Local fields superpose vectorially. At a point close to one wire, its field can dominate despite the zero total circulation.'},
      ],
      check:'A contour enclosing only one of the two wires would instead have circulation of magnitude μ₀I.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A 4.0 Ω resistor carries a current that ramps linearly from −2.0 A to +4.0 A over 3.0 s. Assume constant resistance. Find the electrical energy dissipated over that interval.',
      label:'Dissipated energy', unit:'J', value:48, abs:0.055,
      slips:[
        {value:12,feedback:'Squaring the mean current loses heating from the variation, including the portion with negative sign.'},
        {value:120,feedback:'The mean of the two endpoint powers assumes power is linear. The current is linear but its square is quadratic.'},
      ],
      hint:'Write current as a function of time. Joule heating integrates the square of that signed current.',
      solution:[
        {text:'With t in seconds, the slope is 2 A/s and the zero crossing is at t = 1.',math:String.raw`i(t)=-2+2t,\qquad P(t)=4(-2+2t)^2=16(t-1)^2`},
        {text:'Integrate over the full interval, retaining the heat generated before the current reversed.',math:String.raw`W=16\left[\frac{(t-1)^3}{3}\right]_0^3=48.0\ \mathrm J`},
      ],
      check:'The mean power is 16 W. An RMS current of 2 A gives exactly that heating, although the arithmetic mean current is only 1 A.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A rigid 60-turn sensing coil translates along x in a static field. The flux per turn has local derivative −0.0040 Wb/m along increasing x. Use e = −N dΦ/dt. The coil resistance is 12 Ω and the connected input resistance is 48 Ω. With negligible inductance the input reads +0.144 V in the emf polarity. Determine the signed instantaneous velocity along x.',
      label:'Velocity along x', unit:'m/s', value:0.75, abs:0.0012,
      slips:[
        {value:0.6,feedback:'This treats the input reading as the open-circuit emf. Include the loss across the coil resistance.'},
        {value:-0.75,feedback:'The supplied flux gradient is negative. With the specified lead convention a positive reading implies positive velocity.'},
      ],
      hint:'Recover the generated emf from the loaded divider. The flux derivative with respect to time is its spatial derivative times velocity.',
      solution:[
        {text:'The instrument receives 48/60 of the generated voltage.',math:String.raw`e=0.144(12+48)/48=0.180\ \mathrm V`},
        {text:'In a fixed field the coil samples different flux values as it translates. Use the chain rule. Positive motion sees falling flux, so the stated leads should indicate a positive voltage.',math:String.raw`\dot\Phi=\frac{d\Phi}{dx}v_x,\qquad e=-N\dot\Phi`},
        {text:'Account for the number of turns and the oriented flux gradient.',math:String.raw`v=e/[-N(d\Phi/dx)]=0.180/[60(0.0040)]=+0.750\ \mathrm{m/s}`},
      ],
      check:'The current is 3.0 mA. The 36 mV internal drop plus the measured 144 mV recovers the generated emf.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A two-terminal DC source made from ideal independent sources and resistors has positive open-circuit voltage 8.0 V. A 12 kΩ test resistor across it measures 6.0 V. That load is removed and a 5.0 μF capacitor is placed across the same terminals. Which prediction follows for the capacitor after connection?',
      correct:3,
      options:[
        {text:'It tends to 6.0 V with a 60 ms time constant.',feedback:'The 6 V reading includes the voltage drop caused by the test current. The test resistor is removed.'},
        {text:'It tends to 8.0 V with an 80 ms time constant.',feedback:'This puts the removed 12 kΩ test resistor in series with the source resistance.'},
        {text:'It tends to 6.0 V with a 20 ms time constant.',feedback:'The time constant follows from the terminal resistance. A settled ideal capacitor draws zero DC current and tends to the open voltage.'},
        {text:'It tends to 8.0 V with a 20 ms time constant.',feedback:'The test current of 0.50 mA produces a 2 V terminal drop, giving 4 kΩ resistance. A capacitor draws no steady DC current.'},
      ],
      hint:'Use the loaded reading to measure the source resistance. Then remove the test load from the model before connecting the capacitor.',
      solution:[
        {text:'The 12 kΩ resistor draws half a milliampere. The internal drop is 2 V.',math:String.raw`R_{\rm th}=(8-6)/(0.50\ \mathrm{mA})=4.0\ \mathrm{k\Omega}`},
        {text:'A capacitor directly across this equivalent settles at the open-circuit voltage with the product time constant.',math:String.raw`v_\infty=8.0\ \mathrm V,\qquad\tau=4000(5.0\times10^{-6})=20.0\ \mathrm{ms}`},
      ],
      check:'The equivalent source with its test resistor connected gives 8 × 12/(4 + 12) = 6 V. That reproduces the calibration reading.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'An isolated RL decay loop has total resistance 8 Ω and an ideal inductor whose initial current is 2.0 A. At t = 15 ms the magnetic energy has fallen to one quarter of its initial value. With constant inductance, find L.',
      label:'Inductance', unit:'mH', value:120/Math.log(2), abs:0.2,
      slips:[
        {value:120/Math.log(4),feedback:'This assigns the energy ratio to current. Magnetic energy varies with the square of current.'},
        {value:120,feedback:'A one-time-constant decay would leave current at 1/e of its initial value. The measured energy ratio implies a different current fraction.'},
      ],
      hint:'Convert the magnetic energy fraction to a current fraction before using the homogeneous RL current response.',
      solution:[
        {text:'The current retains its sign as it decays. The quarter-energy reading means the current has halved.',math:String.raw`\frac{U_L(t)}{U_L(0)}=\frac{i(t)^2}{i_0^2}=\tfrac14,\qquad e^{-Rt/L}=\tfrac12`},
        {text:'Solve for the inductance and convert henries to millihenries.',math:String.raw`L=Rt/\ln2=8(0.015)/\ln2=0.17312\ \mathrm H=173.12\ \mathrm{mH}`},
      ],
      check:'At the recorded time the current is 1.00 A. Repeating the same time interval would halve it again.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A nonrelativistic particle of mass 4.0 × 10⁻⁸ kg and charge magnitude 2.0 μC enters a uniform 0.50 T magnetic field with speed components 6.0 m/s along the field and 8.0 m/s perpendicular to it. No other force acts. Find the distance traveled parallel to the field during one full transverse orbit.',
      label:'Helix pitch', unit:'m', value:.48*Math.PI, abs:0.002,
      slips:[
        {value:.64*Math.PI,feedback:'The perpendicular speed sets the orbit radius. The axial advance uses the parallel speed.'},
        {value:.8*Math.PI,feedback:'The total speed times the period gives length along the helix, rather than its advance parallel to the field.'},
      ],
      hint:'Find the period of circular motion in the transverse plane. The parallel velocity stays constant under magnetic force alone.',
      solution:[
        {text:'The angular speed magnitude is |q|B/m, independent of transverse speed in this model.',math:String.raw`T=\frac{2\pi m}{|q|B}=\frac{2\pi(4.0\times10^{-8})}{2.0\times10^{-6}(0.50)}=0.080\pi\ \mathrm s`},
        {text:'The advance along the field is parallel velocity times period.',math:String.raw`p=v_\parallel T=6.0(0.080\pi)=1.508\ \mathrm m`},
      ],
      check:'Reversing the sign of charge reverses the sense of the orbit. Its period and the axial advance stay the same.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'At one point in a traveling electromagnetic plane wave in vacuum, the electric field points along +y and the magnetic field along −z. Both are nonzero. Which propagation direction and amplitude relation are consistent with Maxwell’s equations? Use c for the vacuum light speed.',
      correct:0,
      options:[
        {text:'Direction −x and electric amplitude c times magnetic amplitude',feedback:'The Poynting direction follows +y crossed with −z. A traveling vacuum wave has electric-to-magnetic amplitude ratio c.'},
        {text:'Direction +x and electric amplitude c times magnetic amplitude',feedback:'Crossing the magnetic field into the electric field reverses the propagation direction.'},
        {text:'Direction −x and magnetic amplitude c times electric amplitude',feedback:'The vector direction is correct, but the field magnitude ratio has been inverted.'},
        {text:'Direction +y and equal numerical SI amplitudes',feedback:'The propagation direction is perpendicular to both fields. A field ratio with dimensions of speed relates their SI amplitudes.'},
      ],
      hint:'Use the direction of electric field crossed with magnetic field. Check the units of volts per meter divided by teslas.',
      solution:[
        {text:'The Poynting vector is proportional to the ordered cross product.',math:String.raw`\mathbf S=\frac1{\mu_0}\mathbf E\times\mathbf B,\quad \hat{\mathbf y}\times(-\hat{\mathbf z})=-\hat{\mathbf x}`},
        {text:'For a single traveling vacuum wave, Faraday’s law fixes the amplitude ratio.',math:String.raw`E_0/B_0=c`},
      ],
      check:'Both fields reverse together after half a period. Their cross product keeps the same direction.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A two-path optical instrument has equal geometric arm lengths. A 12.0 mm transparent cell in only one arm is traversed twice before recombination. A refractive-index change adds 18 complete cycles of optical phase in that arm relative to the other. The vacuum wavelength is 600 nm. Neglect changes of thickness and reflection phase. Find the positive refractive-index change.',
      label:'Index change', unit:'', value:0.00045, abs:7e-7,
      slips:[
        {value:0.0009,feedback:'The beam passes through the cell twice. Both passes add optical path for a given index change.'},
        {value:0.000025,feedback:'This is the index change for a single fringe. The phase count spans eighteen complete cycles.'},
      ],
      hint:'Convert cycles of phase to optical path difference using the vacuum wavelength. Each pass through length L contributes L times the index change.',
      solution:[
        {text:'The total increase in optical path is 18 vacuum wavelengths.',math:String.raw`\Delta(\mathrm{OPL})=18(600\ \mathrm{nm})=10.8\ \mu\mathrm m`},
        {text:'Two passes through the cell give a 24 mm geometric path sensitive to index.',math:String.raw`\Delta n=\frac{10.8\times10^{-6}}{2(0.012)}=4.50\times10^{-4}`},
      ],
      check:'If the instrument recorded only the final intensity, an integer number of cycles could be missed. The stated phase count removes that ambiguity.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'An encoder produces one complete A/B quadrature cycle per 32 μm of travel. Electronics count every rising and falling transition of both channels. A processing budget permits at most 180,000 counted transitions per second across two axes during uniform travel. The other axis continuously uses 30,000 of those transitions per second. What is the maximum steady speed from that rate bound alone, assuming perfect signals?',
      label:'Rate-limited speed', unit:'m/s', value:1.2, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Some transition capacity remains. Subtract the other axis’s demand and multiply the remaining rate by the distance between successive edges.",
        above:"Count rising and falling edges on both channels. A full encoder cycle consumes several counts, and the other axis is already using part of the budget."
      },
      slips:[
        {value:1.44,feedback:'The first axis cannot use the full transition capacity. The other axis is consuming part of the shared budget.'},
        {value:4.8,feedback:'This counts only one event per scale period. Both edges of both channels are included.'},
      ],
      hint:'Find the displacement per counted event. Multiply by the available events per second, converting micrometers to meters.',
      solution:[
        {text:'Each channel has two edges per cycle. Four counted transitions represent 32 μm of travel.',math:String.raw`\Delta x_{\rm event}=32/4=8.0\ \mu\mathrm m`},
        {text:'The second axis leaves 150,000 transitions per second. Apply that budget in SI units.',math:String.raw`v_{\max}=150000(8.0\times10^{-6})=1.200\ \mathrm{m/s}`},
      ],
      check:'At that speed the cycle rate is 37.5 kHz. Its four transitions per cycle and the 30,000 events per second on the other axis use the full budget.',
    }},
  ],
} satisfies Assessment
