import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Physics II · Final B', minutes:160,
  description:'Check the field or ray direction before using a scalar formula. Treat stated apertures, contacts and circuits as ideal within each problem. Use the supplied wave, sampling and signal conventions.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'Two identical thin circular current loops are centered on the z axis at z = ±a with a > 0. They carry equal currents in opposite senses. The loop at +a has magnetic moment along +z. For a point on the axis, what holds at the midpoint z = 0? The supplied expression gives the signed axial field of the pair.',
      math:String.raw`B_z(z)=K\left\{[R^2+(z-a)^2]^{-3/2}-[R^2+(z+a)^2]^{-3/2}\right\},\qquad K>0`,
      correct:1,
      options:[
        {text:'Both field and axial derivative vanish.',feedback:'The fields cancel at zero, but the slopes of the two signed contributions reinforce each other.'},
        {text:'The field vanishes and its derivative is positive.',feedback:'Moving slightly toward the positive-moment coil makes its contribution larger and the opposing contribution weaker.'},
        {text:'The field is positive and the derivative vanishes.',feedback:'That describes equal currents in the same sense. Here the moments oppose at equal distances.'},
        {text:'The field vanishes and its derivative is negative.',feedback:'The nearer loop for a small positive displacement has positive axial field. Differentiate the shifted arguments with their signs.'},
      ],
      hint:'Evaluate the field and its derivative at zero as two separate quantities. Account for the minus sign between the loops.',
      solution:[
        {text:'At the midpoint the two denominator factors agree exactly, so Bz(0) = 0. The derivatives of the two shifted factors have opposite signs.',math:String.raw`\frac d{dz}[R^2+(z-a)^2]^{-3/2}=-3(z-a)[R^2+(z-a)^2]^{-5/2}`},
        {text:'Subtracting the second derivative contribution at z = 0 doubles the positive slope.',math:String.raw`B_z'(0)=6Ka(R^2+a^2)^{-5/2}>0`},
      ],
      check:'The field is an odd function of position on the axis. An odd field can have a nonzero linear gradient at the origin.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'An ideal 200-turn rigid coil of area 0.0020 m² rotates in a uniform but changing magnetic field. Use positive flux along the coil normal. At the observed instant the field is 0.30 T, increasing at 0.50 T/s. The angle between field and normal is 60° and increasing at 4 rad/s. Find the signed emf in the associated positive circulation direction.',
      label:'Induced emf', unit:'V', value:.4*(1.2*Math.sin(Math.PI/3)-.25), abs:0.00045,
      slips:[
        {value:.4*1.2*Math.sin(Math.PI/3),feedback:'This is the rotation contribution. The increasing field contributes an oppositely signed emf.'},
        {value:-0.1,feedback:'That is the emf for a fixed orientation. The coil normal is moving away from the field direction.'},
      ],
      hint:'Differentiate the product of field magnitude and the cosine of angle. Use radians for the angular rate and apply Faraday’s minus sign.',
      solution:[
        {text:'Flux linkage and its derivative involve both the changing magnitude and the rotating normal.',math:String.raw`\Lambda=NAB\cos\theta,\qquad\mathcal E=NA(B\sin\theta\,\dot\theta-\dot B\cos\theta)`},
        {text:'The rotation term is larger, so the emf is positive.',math:String.raw`\mathcal E=0.40[0.30(4)\sin60^\circ-0.50\cos60^\circ]=0.31569\ \mathrm V`},
      ],
      check:'At the instant of the reading the flux is positive but decreasing. The emf would drive current that opposes the decrease.',
    }},
    {week:'01',task:discrete({
      kind:'number',
      prompt:'Two identical conducting spheres are widely separated and initially carry +6.4 nC and −1.6 nC. Connect them temporarily with no charge loss. By symmetry their final charges are equal. Treat the charges as exact within this model and use 1.60 × 10⁻¹⁹ C for the elementary charge magnitude. Find the net number of electrons transferred into the initially positive sphere.',
      label:'Electrons transferred', unit:'count', value:25000000000, abs:10000000,
      slips:[
        {value:15000000000,feedback:'This counts the final charge magnitude on one sphere in elementary units. Transfer is determined by its change of charge.'},
        {value:50000000000,feedback:'The initial charge difference represents twice the actual transfer needed to equalize the spheres.'},
      ],
      hint:'Conserve the sum of both charges. Compare the final charge of one sphere with its own initial charge before dividing by the elementary charge.',
      solution:[
        {text:'The total is +4.8 nC, so each identical sphere ends with +2.4 nC. The initially positive sphere changes by −4.0 nC.',math:String.raw`\Delta Q_1=(6.4-1.6)/2-6.4=-4.0\ \mathrm{nC}`},
        {text:'Each transferred electron brings negative elementary charge.',math:String.raw`N=\Delta Q_1/(-e)=\frac{4.0\times10^{-9}}{1.60\times10^{-19}}=2.50\times10^{10}`},
      ],
      check:'The second sphere loses the same number of electrons and gains 4.0 nC of net charge. Total charge remains +4.8 nC.',
    },{count:['electron','electrons']})},
    {week:'10',task:{
      kind:'number',
      prompt:'A series RLC circuit in steady sinusoidal operation has R = 30 Ω, L = 0.080 H and drive angular frequency 500 rad/s. The RMS source voltage is 50 V and RMS current is 1.0 A. The current leads the voltage. Determine the capacitance.',
      label:'Capacitance', unit:'μF', value:25, abs:0.03,
      slips:[
        {value:50,feedback:'This value would give equal inductive and capacitive reactances, producing zero phase angle. The current is measured to lead.'},
        {value:40,feedback:'The ratio of voltage to current gives impedance magnitude. Remove the resistance contribution before solving for the capacitive reactance.'},
      ],
      hint:'The impedance magnitude fixes the magnitude of net reactance. Use the observed phase sign to select the capacitive branch.',
      solution:[
        {text:'The measured impedance magnitude is 50 Ω. Current leads, so reactance is negative.',math:String.raw`X=-\sqrt{50^2-30^2}=-40\ \Omega,\qquad X_L=500(0.080)=40\ \Omega`},
        {text:'Choose current as the phase reference. The source voltage lies below the real axis because it lags current. The capacitor must both cancel the positive inductive reactance and supply the remaining negative reactance.',math:String.raw`Z=30+j(40-X_C)=30-j40\quad(\Omega),\qquad X_C=\frac1{\omega C}`},
        {text:'The relation X = XL − XC gives an 80 Ω capacitive magnitude.',math:String.raw`C=1/(500\cdot80)=25.0\ \mu\mathrm F`},
      ],
      check:'The reconstructed impedance is 30 − 40i Ω. Its magnitude is 50 Ω and its negative phase is consistent with the leading current.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A plane wave in vacuum strikes two equal-area targets normally under the same nonzero irradiance. One absorbs it completely and one reflects it specularly without loss. Ignore reradiation. How do time-averaged force and energy deposition compare?',
      correct:3,
      options:[
        {text:'The forces match. The absorber takes up more energy.',feedback:'The outgoing wave from the mirror carries momentum in the reverse direction. Its reversal changes the target force.'},
        {text:'The absorber feels twice the force and takes up more energy.',feedback:'Net energy deposition and change in wave momentum need not be proportional when reflection reverses direction.'},
        {text:'The mirror takes up no energy and feels no force.',feedback:'A stationary mirror can reverse light momentum without requiring mechanical work through a displacement.'},
        {text:'The mirror feels twice the force. The absorber takes up more energy.',feedback:'Absorption removes the incident momentum flux. Ideal reflection reverses it and deposits negligible energy in a stationary target.'},
      ],
      hint:'Compare incoming and outgoing momentum per unit time. Consider the target energy balance separately.',
      solution:[
        {text:'For intercepted power P, incident momentum arrives at rate P/c. The reflected beam leaves with the opposite directed flux.',math:String.raw`F_{\rm abs}=P/c,\qquad F_{\rm refl}=P/c-(-P/c)=2P/c`},
        {text:'The stationary ideal reflector sends the incoming energy back into the wave. The absorber retains the incident power under the stated assumptions.'},
      ],
      check:'Mechanical power on a stationary target is zero even when force is nonzero. A moving reflector would require an energy transfer analysis.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A very long insulating cylinder of radius R = 0.040 m has free volume charge density ρ(r) = ρ₀r/R inside and zero outside. Take uniform permittivity ε₀ = 8.85 × 10⁻¹² F/m everywhere and ρ₀ = 6.00 μC/m³. Assuming cylindrical symmetry, find the field magnitude at r = 0.020 m.',
      label:'Radial field', unit:'V/m', value:6e-6*.02**2/(3*8.85e-12*.04), abs:0.36,
      slips:[
        {value:6e-6*.02/(2*8.85e-12),feedback:'This uses the outer density throughout the enclosed volume. The density grows from zero at the axis.'},
        {value:3e-6*.02/(2*8.85e-12),feedback:'This treats the local density at the target radius as the average density throughout that smaller cylinder.'},
      ],
      hint:'Integrate charge using a cylindrical shell of radius s and thickness ds. For a unit Gaussian length the lateral area is 2πr.',
      solution:[
        {text:'The enclosed charge per meter is a weighted integral of the radial density.',math:String.raw`\lambda(r)=\int_0^r\frac{\rho_0s}{R}2\pi s\,ds=\frac{2\pi\rho_0r^3}{3R}`},
        {text:'The end caps carry no flux by symmetry. Use the lateral surface to solve for the field.',math:String.raw`E=\frac{\lambda(r)}{2\pi r\varepsilon_0}=\frac{\rho_0r^2}{3R\varepsilon_0}=2259.9\ \mathrm{V/m}`},
      ],
      check:'The field scales quadratically with radius inside, vanishes at the axis and reaches four times this value at the edge.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A thin diverging lens images a real object 300 mm in front of it. The upright virtual image has height one third of the object height. In the paraxial convention with positive image distance on the opposite side from the real object, find the signed focal length.',
      label:'Focal length', unit:'mm', value:-150, abs:0.2,
      slips:[
        {value:-100,feedback:'This is the signed image distance. Use both distances in the thin-lens equation to obtain focal length.'},
        {value:75,feedback:'That treats the image as real. The positive magnification requires a negative image distance for a real object.'},
      ],
      hint:'Use signed lateral magnification to locate the virtual image. Then apply the lens equation with that sign.',
      solution:[
        {text:'The central ray continues straight through a thin lens. Similar triangles on that ray tie signed image height to signed image distance. The virtual image is upright and lies on the object side.',math:String.raw`\frac{h_i}{h_o}=-\frac{s_i}{s_o},\qquad h_i/h_o>0,\quad s_o>0`},
        {text:'With a real object at positive distance, a positive magnification implies an image on the object side.',math:String.raw`m=-s_i/s_o=1/3\quad\Rightarrow\quad s_i=-100\ \mathrm{mm}`},
        {text:'The signed reciprocal distances add.',math:String.raw`\frac1f=\frac1{300}-\frac1{100}=-\frac1{150}\ \mathrm{mm^{-1}},\quad f=-150\ \mathrm{mm}`},
      ],
      check:'The virtual image is 100 mm from the lens, inside the 150 mm magnitude of the focal distance. It is reduced and upright as expected.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A static planar field has Ex = 4y and Ey = x throughout 0 ≤ x ≤ 1 and 0 ≤ y ≤ 1, with positions in meters and fields in V/m. Is a single-valued electrostatic potential possible?',
      correct:0,
      options:[
        {text:'No. The two paths along the edges from (0, 0) to (1, 1) give different integrals.',feedback:'Integrate from (0, 0) to (1, 1). Going along x first gives a field integral of 1 V. Going along y first gives 4 V.'},
        {text:'Yes. The linear components integrate to a common potential.',feedback:'The mixed derivative test fails. The derivative of Ex with respect to y differs from that of Ey with respect to x.'},
        {text:'Yes. The vanishing divergence implies zero circulation.',feedback:'Divergence addresses enclosed flux. Electrostatic path independence requires zero curl.'},
        {text:'No. An electrostatic field requires nonzero divergence throughout.',feedback:'Charge-free regions can support electrostatic fields with zero divergence. The problem lies in the circulation of this particular fit.'},
      ],
      hint:'Take a unit step along each coordinate in turn. Then repeat the integral with the order of the two legs reversed.',
      solution:[
        {text:'Along x at y = 0 the integral vanishes. Along y at x = 1 it contributes 1 V. Reversing the order yields 0 V and 4 V.',math:String.raw`\int_{x\ {\rm then}\ y}\mathbf E\cdot d\mathbf r=1\ \mathrm V,\qquad\int_{y\ {\rm then}\ x}\mathbf E\cdot d\mathbf r=4\ \mathrm V`},
        {text:'Their difference is a nonzero circulation. Such a field cannot equal the negative gradient of a single-valued static potential.'},
      ],
      check:'The out-of-plane curl is 1 − 4 = −3 V/m². It gives the same nonzero circulation on the unit square.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A transparent coating of index 1.60 lies between air of index 1.00 and a substrate of index 1.30. Light of vacuum wavelength 640 nm enters normally from air. Compare the first two reflected rays, neglecting absorption. What is the smallest strictly positive coating thickness that makes these rays opposite in phase?',
      label:'Coating thickness', unit:'nm', value:200, abs:0.27,
      slips:[
        {value:100,feedback:'This quarter-wave thickness adds a half cycle from travel. The reflection phases already differ by half a cycle, so the rays then reinforce.'},
        {value:400,feedback:'This is another destructive thickness. A smaller positive thickness produces a full cycle of optical path difference.'},
      ],
      hint:'Check the direction of each refractive-index step. Count phase reversals separately from propagation through the film.',
      solution:[
        {text:'The second ray makes a round trip through the coating. Its extra propagation phase adds to a relative half-cycle from the two reflections. Opposite phase means an odd multiple of π in total.',math:String.raw`\Delta\phi=\frac{2\pi}{\lambda_0}(2nt)+\pi\pmod{2\pi}`},
        {text:'The air-to-coating reflection reverses phase. The coating-to-substrate reflection does not. Thus propagation must add a whole number of cycles for a reflected minimum.',math:String.raw`2nt=m\lambda_0,\qquad m=1,2,\ldots`},
        {text:'Take the first strictly positive order.',math:String.raw`t=\lambda_0/(2n)=640/[2(1.60)]=200\ \mathrm{nm}`},
      ],
      check:'The two rays already oppose at zero thickness in this phase model, which is why the prompt requires a positive thickness. Unequal amplitudes can leave residual reflection.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A normally illuminated transmission grating has period 2.0 μm and equally spaced narrow slits. Two wavelengths, 450 and 600 nm, are present. Ignore the single-slit envelope. Which pair of positive principal orders coincides at one propagation angle strictly below 90°? Give the 450 nm order first.',
      correct:2,
      options:[
        {text:'Third and fourth',feedback:'The products of order and wavelength are 1350 and 2400 nm. They differ, and the latter exceeds the grating period.'},
        {text:'Second and first',feedback:'The products are 900 and 600 nm. Both are possible but they correspond to different angles.'},
        {text:'Fourth and third',feedback:'Both products are 1800 nm. The common sine of the angle is 0.90, below unity.'},
        {text:'Eighth and sixth',feedback:'The products agree at 3600 nm, but the required sine would exceed one at this period.'},
      ],
      hint:'For each wavelength compute order times wavelength. Test equality first and the bound on sine second.',
      solution:[
        {text:'A common angle requires equal products, with a value below the grating period.',math:String.raw`450m_1=600m_2=2000\sin\theta\quad(\mathrm{nm})`},
        {text:'The smallest positive integers in this ratio are four and three. They give a physical angle.',math:String.raw`\sin\theta=4(450)/2000=3(600)/2000=0.90`},
      ],
      check:'The next simultaneous multiple would require a sine of 1.80. The order overlap is therefore unique on the positive side in this ideal model.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A variable capacitor is initially charged to +6.0 V at 20 μF, then disconnected from its source. An external agent slowly reduces its capacitance to 12 μF without charge leakage. Neglect friction and other losses. How much mechanical work does the agent supply?',
      label:'Mechanical work', unit:'mJ', value:0.24, abs:0.0004,
      slips:[
        {value:0.6,feedback:'This is the final stored energy alone. The capacitor already held energy in the initial state.'},
        {value:-0.144,feedback:'That energy difference assumes constant voltage even though the source has been disconnected.'},
      ],
      hint:'The capacitor charge remains fixed. Write both energies using Q²/(2C), then take the difference with the correct work sign.',
      solution:[
        {text:'The isolated plates retain charge magnitude 120 μC. Their voltage therefore rises to 10.0 V.',math:String.raw`Q=20(6)=120\ \mu\mathrm C,\qquad V_f=120/12=10.0\ \mathrm V`},
        {text:'The mechanical input raises the stored electric energy, since there is no source exchange.',math:String.raw`W_{\rm ext}=\tfrac12Q(V_f-V_i)=\tfrac12(120)(10-6)=240\ \mu\mathrm J=0.240\ \mathrm{mJ}`},
      ],
      check:'The voltage increase and positive work agree. Reducing capacitance at fixed charge raises field energy.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'A long cylindrical wire of radius 3.0 mm carries a uniform 9.0 A current along +z. A coaxial shell carries the full return current uniformly over its annular cross section from radius 5.0 to 7.0 mm. Find the magnitude of the magnetic field at radius 6.0 mm in the return material. Take μ₀ = 4π × 10⁻⁷ T·m/A and relative permeability one.',
      label:'Magnetic field magnitude', unit:'μT', value:162.5, abs:0.19,
      slips:[
        {value:150,feedback:'Half the radial thickness is enclosed, but the return current is uniform per area. Use squared radii for the enclosed fraction.'},
        {value:300,feedback:'This is the field from the inner wire before subtracting the enclosed portion of the return current.'},
      ],
      hint:'The circular contour encloses all the inner current and part of the return. Find the enclosed annular area fraction before applying Ampère’s law.',
      solution:[
        {text:'An Amperian circle at 6 mm encloses the whole inner conductor and just the inner part of the return shell. Compare annular areas to count the returning current inside that circle.',math:String.raw`A_{\rm part}=\pi(6^2-5^2),\qquad A_{\rm shell}=\pi(7^2-5^2)\quad(\mathrm{mm^2})`},
        {text:'Uniform return current density makes the enclosed return fraction 11/24.',math:String.raw`I_{\rm enc}=9\left(1-\frac{6^2-5^2}{7^2-5^2}\right)=4.875\ \mathrm A`},
        {text:'The enclosed current is positive and the circular symmetry gives a uniform tangential field.',math:String.raw`B=\frac{\mu_0 I_{\rm enc}}{2\pi r}=\frac{2\times10^{-7}(4.875)}{0.006}=162.5\ \mu\mathrm T`},
      ],
      check:'At the inner shell boundary the full 9 A remains enclosed. At the outer shell boundary the enclosed total falls to zero.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'Two uniform wires of the same material at the same temperature have equal resistance and carry equal nonzero current distributed uniformly across each cross section. The second wire is twice as long. How do area and volumetric heating compare in the second wire?',
      correct:0,
      options:[
        {text:'Area doubles and heat generation per volume falls to a quarter.',feedback:'Holding resistance fixed at twice the length requires twice the area. Current density halves, so local ρJ² heating falls fourfold.'},
        {text:'Its cross section doubles and heating per volume stays fixed.',feedback:'The total electrical power stays fixed. The second wire has four times the material volume.'},
        {text:'Its cross section halves and heating per volume rises fourfold.',feedback:'A smaller area combined with greater length would raise resistance instead of preserving it.'},
        {text:'Its cross section quadruples and heating per volume falls to one sixteenth.',feedback:'Doubling diameter would quadruple area and halve the resistance for this length ratio. The specified resistance is unchanged.'},
      ],
      hint:'First constrain the length-to-area ratio. Then divide the unchanged total Joule power by each wire’s material volume.',
      solution:[
        {text:'The common resistivity and resistance fix the ratio L/A. Doubling length requires a doubling of area.',math:String.raw`A_2/A_1=2,\quad (A_2L_2)/(A_1L_1)=4`},
        {text:'Total power I²R is the same. Four times the volume makes the average generation per volume one quarter of its original value.',math:String.raw`p_2/p_1=(I^2R/4A_1L_1)/(I^2R/A_1L_1)=1/4`},
      ],
      check:'The same ratio follows from the local law ρJ². No prediction of operating temperature follows without heat-transfer data.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'Two fixed coils have constant mutual inductance M = +18 mH for their chosen orientations. Coil 2 is open, and the signed emf is e₂ = −M di₁/dt. A record on coil 1 is given below. Find the instantaneous emf at t = 20 ms. Ignore stray coupling.',
      math:String.raw`i_1(t)=2[1-e^{-t/(40\,\mathrm{ms})}]\ \mathrm A`,
      label:'Induced emf', unit:'V', value:-.9*Math.exp(-.5), abs:0.0009,
      slips:[
        {value:0.5458775937413701,feedback:'The drive current is increasing and M is positive. Keep the minus sign in the stated emf convention.'},
        {value:-0.9,feedback:'This is the initial emf at t = 0. The drive-current rate decays during the first 20 ms.'},
      ],
      hint:'Differentiate the primary current with time in seconds. At the requested instant half a drive time constant has elapsed.',
      solution:[
        {text:'The derivative is positive and decreasing. The time constant is 0.040 s.',math:String.raw`\frac{di_1}{dt}=\frac{2}{0.040}e^{-t/0.040},\qquad \left.\frac{di_1}{dt}\right|_{0.020}=50e^{-1/2}\ \mathrm{A/s}`},
        {text:'Multiply by the signed mutual coefficient in henries.',math:String.raw`e_2=-0.018(50)e^{-1/2}=-0.54588\ \mathrm V`},
      ],
      check:'As the drive current approaches its final constant value, this emf approaches zero even though linked flux remains nonzero.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A voltage source with unknown positive series resistance has open-circuit voltage 15 V. A 10 kΩ meter connected directly to the terminals indicates 12 V. With that meter still connected, a separate 5 kΩ load is placed across the terminals. What voltage will the meter then indicate?',
      label:'Loaded voltage', unit:'V', value:60/7, abs:0.01,
      slips:[
        {value:10,feedback:'That is the output with only the 5 kΩ load. The original meter is still connected.'},
        {value:4,feedback:'This divides the first 12 V reading as though it were an independent ideal source in series with the meter. The measurement branch is parallel to the new load.'},
      ],
      hint:'Use the first measurement to infer the series resistance. Find the equivalent resistance of the two actual parallel loads for the second measurement.',
      solution:[
        {text:'With the meter alone, current is 1.20 mA and internal voltage drop is 3 V.',math:String.raw`R_s=(15-12)/(12/10000)=2500\ \Omega`},
        {text:'The parallel load resistance becomes 10/3 kΩ. Apply the divider again from the 15 V open-circuit source.',math:String.raw`V=15\frac{10/3}{2.5+10/3}=\frac{60}{7}=8.571\ \mathrm V`},
      ],
      check:'At 8.571 V the meter and load draw a combined 2.571 mA. Their current drops about 6.429 V across the inferred source resistance.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A beam meets a planar boundary from glass of refractive index 1.60. At one setting the sine of the angle of incidence is 0.75 and a transmitted ray enters the second medium at less than 90° to the normal. At a second setting this sine is 0.875 and there is total internal reflection strictly above the critical angle. Both media are transparent, uniform and isotropic. The beam frequency stays fixed. Which interval contains all and only the second-medium indices n consistent with both observations?',
      options:[
        {text:'1.20 ≤ n ≤ 1.40', feedback:'At n = 1.20 the first transmitted ray would graze the boundary. At n = 1.40 the second angle would be exactly critical.'},
        {text:'1.20 < n < 1.60', feedback:'This includes n = 1.50. The second transmitted sine would then be 1.40/1.50, so the second observation fails.'},
        {text:'1.20 < n < 1.40', feedback:'The first measurement puts a strict lower limit on n and the second supplies a strict upper limit.'},
        {text:'1.40 < n < 1.60', feedback:'Above 1.40 both incident rays admit a real transmitted angle below 90° to the normal.'},
      ],
      correct:2,
      hint:'For each incident angle θ in the glass, form 1.60 sin θ. Compare each with the largest value the other side can supply.',
      solution:[
        {text:'For the first ray the transmitted sine is strictly less than one. This puts n above the first product.', math:'1.60(0.75)=1.20=n\\sin\\theta_t<n'},
        {text:'For the second ray, transmission would require a sine greater than one. The second product must exceed n.', math:'1.60(0.875)=1.40>n'},
      ],
      check:'Test n = 1.30. The required sines are 1.20/1.30 and 1.40/1.30. Only the first is below one.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A charged particle travels without deflection at constant velocity through uniform mutually perpendicular electric and magnetic fields. The electric field is +900 V/m along y, and the magnetic field is +0.030 T along z. The particle’s z velocity is independently measured as +40,000 m/s. No other force acts. Find its total speed.',
      label:'Particle speed', unit:'m/s', value:50000, abs:60,
      slips:[
        {value:30000,feedback:'This is the perpendicular component fixed by the crossed fields. The measured parallel velocity also contributes to total speed.'},
        {value:70000,feedback:'The selected transverse velocity and the known parallel velocity are orthogonal. Combine squared speeds.'},
      ],
      hint:'Find the component of velocity perpendicular to the field that cancels the electric force. The component parallel to B drops out of the force law.',
      solution:[
        {text:'Resolve velocity into parts parallel and perpendicular to the magnetic field. The parallel part contributes nothing to the magnetic force. A straight, constant-velocity trajectory requires the electric and magnetic terms to cancel.',math:String.raw`\mathbf 0=q(\mathbf E+\mathbf v_\perp\times\mathbf B),\qquad q\ne0`},
        {text:'The magnetic term is (vyB, −vxB, 0). Setting E + v × B to zero requires vy = 0 and positive vx.',math:String.raw`v_x=900/0.030=30000\ \mathrm{m/s}`},
        {text:'The axial velocity is unconstrained by these fields but is given independently.',math:String.raw`v=\sqrt{30000^2+40000^2}=50000\ \mathrm{m/s}`},
      ],
      check:'The same velocity cancels the force for either sign of nonzero charge. Without the axial measurement the total speed would be undetermined.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A rigid rectangular wire loop translates at constant velocity entirely inside a uniform static magnetic field. Area and orientation stay fixed. Which statement about motional emf holds for every translation direction and loop orientation?',
      correct:1,
      options:[
        {text:'The moving sides combine to produce a nonzero total emf.',feedback:'Each side can contribute, but the circulation of a constant vector around a closed path vanishes.'},
        {text:'The side contributions cancel around the closed loop.',feedback:'The oriented flux is constant and opposite line elements cancel in the loop integral of v × B.'},
        {text:'Opposite sides add to twice the emf of the leading side.',feedback:'The trailing edge has the opposite oriented line element. Its contribution cancels the leading-edge term for uniform translation.'},
        {text:'Cancellation requires motion parallel to the field.',feedback:'Parallel velocity is sufficient for every local contribution to vanish. Opposing contributions can also cancel for other orientations.'},
      ],
      hint:'The loop velocity and magnetic field have the same values everywhere along the contour. Factor their cross product out of the line integral.',
      solution:[
        {text:'The motional field is constant over the loop. Its circulation reduces to a constant vector dotted with the sum of all directed line elements.',math:String.raw`\mathcal E=\oint(\mathbf v\times\mathbf B)\cdot d\boldsymbol\ell=(\mathbf v\times\mathbf B)\cdot\oint d\boldsymbol\ell=0`},
        {text:'The flux description agrees. Translation inside a uniform field leaves the magnetic flux through the loop unchanged.'},
      ],
      check:'Moving one edge outside the field region would break this cancellation. The observation interval explicitly excludes that case.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'An ideal sinusoidal plane wave in vacuum illuminates a flat detector of area 0.020 m². The propagation direction makes 60° with the detector normal. The detector absorbs 75% of intercepted power and records a steady mean absorption of 0.150 W. With vacuum wave impedance 377 Ω, find the RMS electric field of the incident wave.',
      label:'RMS electric field', unit:'V/m', value:Math.sqrt(20*377), abs:0.12,
      slips:[
        {value:Math.sqrt(10*377),feedback:'Use projected area perpendicular to the propagation direction. The given angle is measured from the detector normal.'},
        {value:Math.sqrt(40*377),feedback:'That is the peak electric amplitude of a sinusoidal field. The question asks for its RMS value.'},
      ],
      hint:'Recover intercepted power, then incident intensity using projected area. Use the RMS convention for the ratio of field squared to wave impedance.',
      solution:[
        {text:'The incident mean power crossing the detector is 0.150/0.75 = 0.200 W. Its projected area is 0.010 m².',math:String.raw`\langle S\rangle=\frac{0.150}{0.75(0.020)\cos60^\circ}=20.0\ \mathrm{W/m^2}`},
        {text:'For a traveling plane wave the instantaneous energy flux equals electric field squared over wave impedance. Averaging the square defines the RMS field. A factor of one half would enter if using the peak field.',math:String.raw`\langle S\rangle=\frac{\langle E^2\rangle}{Z_0}=\frac{E_{\rm rms}^2}{Z_0}`},
        {text:'In vacuum the time-average intensity equals the squared RMS electric field divided by wave impedance.',math:String.raw`E_{\rm rms}=\sqrt{377(20.0)}=86.83\ \mathrm{V/m}`},
      ],
      check:'The incident intensity times physical area would overestimate intercepted power by a factor of two at this angle.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'Two incoherent point emitters separated laterally by 0.80 mm are 4.0 m from a diffraction-limited circular aperture. The wavelength in air is 520 nm. Find the minimum clear diameter that just resolves the pair. Use the small-angle Rayleigh criterion with a first-minimum coefficient of 1.22. Ignore aberrations and detector sampling.',
      label:'Minimum diameter', unit:'mm', value:3.172, abs:0, context:'length limit',
      limitFeedback:{
        below:"A smaller positive aperture broadens the central diffraction spot. Compare the angle to its first dark ring with the separation of the two emitters.",
        above:"A larger aperture gives a narrower spot than required in this model. Set the first-minimum angle equal to the angular separation for the limiting diameter."
      },
      slips:[
        {value:2.6,feedback:'The coefficient for a circular aperture’s first diffraction zero is 1.22. Include it in the angular criterion.'},
        {value:6.344,feedback:'Rayleigh separation compares one peak with the other pattern’s first minimum, using the angular radius rather than full diameter.'},
      ],
      hint:'Convert the source spacing to an angular separation. Equate that angle to the first-minimum radius of the circular diffraction pattern.',
      solution:[
        {text:'The separation is small compared with range. Its angular value in radians is approximately the ratio of these lengths.',math:String.raw`\theta_s=(0.00080)/4.0=2.00\times10^{-4}`},
        {text:'For a circular aperture the first dark ring sets the Rayleigh angle. The sources are just resolved when one central maximum reaches the first dark ring of the other. Increasing diameter narrows that ring.',math:String.raw`\theta_{\rm ring}\simeq1.22\,\lambda/D,\qquad\theta_{\rm ring}\le\theta_s`},
        {text:'At the ideal resolution threshold, 1.22 times wavelength divided by aperture equals the separation.',math:String.raw`D_{\min}=\frac{1.22(520\times10^{-9})}{2.00\times10^{-4}}=0.003172\ \mathrm m=3.172\ \mathrm{mm}`},
      ],
      check:'Doubling the range at the same emitter spacing would halve the angular separation and double the required aperture under this criterion.',
    }},
  ],
} satisfies Assessment
