import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Fluid mechanics · Midterm B', minutes:100,
  description:'Resolve hydrostatic loading on inclined surfaces, reconstruct a particle trajectory and test energy and angular momentum balances against the chosen boundary.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'Two Newtonian oils have the same kinematic viscosity at the test temperature. Oil B is 20% denser than oil A. At identical nonzero shear rate in simple shear, what happens to shear stress magnitude when A is replaced with B?',
      correct:1,
      options:[
        {text:'The stress magnitude is 1.00 times the original.',feedback:'Equal kinematic viscosities do not imply equal dynamic viscosities when the densities differ.'},
        {text:'The stress magnitude is 1.20 times the original.',feedback:'Dynamic viscosity scales with density at the specified fixed kinematic viscosity.'},
        {text:'The stress magnitude is 1/1.20 times the original.',feedback:'The density multiplies the kinematic viscosity when solving for the dynamic value.'},
        {text:'The stress magnitude is 1.44 times the original.',feedback:'Density enters the viscosity conversion once. Shear stress at given rate introduces no second density factor.'},
      ],
      hint:'Write the constitutive law using dynamic viscosity first.',
      solution:[
        {text:'Kinematic viscosity is the ratio of dynamic viscosity to density.',math:String.raw`\mu=\rho\nu,\qquad \tau=\mu\,du/dy`},
        {text:'Divide the two constitutive laws. The profile gradients and the kinematic viscosities cancel.',math:String.raw`\frac{|\tau_B|}{|\tau_A|}=\frac{\rho_B}{\rho_A}=1.20`},
      ],
      check:'Pascals result from density times kinematic viscosity times inverse seconds.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'An inverted liquid-filled tube draws water upward from an open pool at absolute air pressure 96 kPa. A gas pocket above the static water in the tube is at 29 kPa absolute. Find the tube water surface elevation above the pool. Neglect capillarity and gas weight. Use ρ = 998 kg/m³ and g = 9.81 m/s².',
      label:'Elevation', unit:'m', value:67000/(998*9.81), abs:0.01,
      slips:[
        {value:96000/(998*9.81),feedback:'That assumes zero pressure in the gas pocket.'},
        {value:29000/(998*9.81),feedback:'Use the pressure difference between both free surfaces.'},
      ],
      hint:'Traverse from the gas pocket down to the elevation of the pool surface.',
      solution:[
        {text:'The tube and pool contain the same connected stationary liquid.',math:String.raw`p_{\rm pool}=p_{\rm gas}+\rho gh`},
        {text:'Subtract the absolute pressures and convert kilopascals to pascals.',math:String.raw`h=\frac{(96-29)10^3}{998(9.81)}=6.84\ \mathrm m`},
      ],
      check:'A pressure difference below one atmosphere supports a column shorter than about ten meters of water.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A rectangular hatch is 1.50 m long down an incline at 30° above horizontal. Its horizontal upper edge lies 0.50 m vertically below the water surface. Width is constant. Exterior air pressure equals that above the water. Measure along the incline from the upper edge. Where does the net hydrostatic resultant act? Take density and g as uniform.',
      label:'Distance down hatch', unit:'m', value:(.5*1.5**2/2+.5*1.5**3/3)/(.5*1.5+.5*1.5**2/2), abs:0.001,
      slips:[
        {value:0.75,feedback:'That is the area centroid. The pressure grows along the hatch.'},
        {value:1,feedback:'Two thirds of the length applies to a triangular pressure patch starting at zero. This upper edge is already submerged.'},
      ],
      hint:'Use the pressure at strip s as a weight when computing the first moment of the load.',
      solution:[
        {text:'The pressure profile is proportional to vertical depth. Width, density and gravity cancel in the moment ratio.',math:String.raw`h(s)=0.50+s\sin 30^\circ=0.50+0.50s`},
        {text:'A strip of width b and sloping length ds sees pressure ρgh normal to the hatch. Use the along-hatch distance s as the lever arm. Vertical depth sets the pressure, while sloping distance sets the moment.',math:String.raw`dF=\rho g h(s)b\,ds,\qquad s_R\int dF=\int s\,dF`},
        {text:'Divide the moment about the upper edge by total force.',math:String.raw`s_R=\frac{\int_0^{1.5}s(0.50+0.50s)\,ds}{\int_0^{1.5}(0.50+0.50s)\,ds}=\frac{1.125}{1.3125}=0.8571\ \mathrm m`},
      ],
      check:'The line lies between the centroid at 0.75 m and the triangular-load limit at 1.00 m.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A steady planar field is given below in SI units. Consider an infinitesimal square whose edges initially align with x and y. What are its instantaneous fractional area change rate and local rigid rotation rate about +z?',
      math:String.raw`u=2y,\qquad v=2x`,
      correct:3,
      options:[
        {text:'Area rate +4 s⁻¹ and rotation 0 rad/s.',feedback:'The area rate uses the two direct derivatives. Cross derivatives enter shear and spin.'},
        {text:'Area rate 0 s⁻¹ and rotation +2 rad/s.',feedback:'The equal cross derivatives cancel in the antisymmetric part of the gradient.'},
        {text:'Area rate 0 s⁻¹ and rotation +4 rad/s.',feedback:'Four per second describes the engineering shear rate here.'},
        {text:'Area rate 0 s⁻¹ and rotation 0 rad/s.',feedback:'The symmetric off-diagonal gradient stretches the diagonal directions.'},
      ],
      hint:'Split the velocity gradient into its symmetric and antisymmetric parts.',
      solution:[
        {text:'The trace controls the fractional area derivative.',math:String.raw`\nabla\cdot \mathbf V=u_x+v_y=0`},
        {text:'The difference of cross terms controls the spin. Their sum controls engineering shear.',math:String.raw`\Omega_z=(v_x-u_y)/2=0,\qquad \dot\gamma_{xy}=v_x+u_y=4\ \mathrm{s^{-1}}`},
      ],
      check:'The two principal stretching rates are +2 and −2 per second, conserving area at this instant.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A piston expands a chamber at 0.018 m³/s. At the instant of interest the gas volume is 0.30 m³, its density is spatially uniform at 4.0 kg/m³ and the density is falling at 0.15 kg/(m³·s). A fixed inlet admits 0.050 kg/s. Find the outward mass flow through the sole other port. The piston is impermeable.',
      label:'Outward mass flow', unit:'kg/s', value:0.023, abs:0.0001,
      slips:[
        {value:0.095,feedback:'The gas occupies increasing volume. Include that contribution to stored mass.'},
        {value:0.027,feedback:'That is the rate of increase of mass inside. The outlet receives the balance of the inlet.'},
      ],
      hint:'Differentiate stored mass with both factors changing.',
      solution:[
        {text:'Mass increases due to expansion at the current density and decreases due to the falling density.',math:String.raw`\frac{dm}{dt}=V\dot\rho+\rho\dot V=0.30(-0.15)+4(0.018)=0.027\ \mathrm{kg/s}`},
        {text:'The net inward flow gives the accumulation.',math:String.raw`\dot m_o=0.050-0.027=0.023\ \mathrm{kg/s}`},
      ],
      check:'The outlet flow is smaller than the inlet even though the density decreases.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A steady radial impeller passes 25 kg/s. At the inlet radius 0.10 m, the tangential component of absolute velocity is −3.0 m/s. At the outlet radius 0.24 m it is +8.0 m/s. The rotor turns at +80 rad/s. Neglect all torques on the fluid except the rotor torque. Find the signed power delivered from the rotor to the fluid.',
      label:'Rotor power to fluid', unit:'kW', value:4.44, abs:0.005,
      slips:[
        {value:3.24,feedback:'The incoming swirl is negative. Subtracting that angular momentum adds to the required torque.'},
        {value:3.84,feedback:'Include angular momentum flowing into the rotor at the smaller radius.'},
      ],
      hint:'Take the outgoing minus incoming angular momentum flux in the stationary frame.',
      solution:[
        {text:'The rotor raises the specific angular momentum from −0.30 to +1.92 m²/s.',math:String.raw`T_z=25[0.24(8)-0.10(-3)]=55.5\ \mathrm{N\,m}`},
        {text:'Torque and shaft speed are positive under the same convention.',math:String.raw`P=T_z\omega=55.5(80)=4440\ \mathrm W`},
        {text:'Convert the shaft power to the requested kilowatts. Reversing the swirl from negative to positive adds more angular momentum than starting from zero, so the inlet contribution increases the required drive power.',math:String.raw`4440\ \mathrm W=+4.44\ \mathrm{kW}`},
      ],
      check:'The same outlet swirl with zero inlet swirl would require 600 W less power.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'Water rotates steadily at Ω > 0 as a rigid body in an open vessel about a vertical axis. Speed is Ωr and outward pressure gradient is ρΩ²r. Assume constant density and neglect interior viscosity. What follows for p/ρ + V²/2 + gz?',
      correct:0,
      options:[
        {text:'At fixed height it is constant on circles and rises outward.',feedback:'Both the pressure and kinetic terms grow outward.'},
        {text:'It has one common value throughout the rotating liquid.',feedback:'Different streamlines in rotational flow can carry different Bernoulli constants.'},
        {text:'It falls with radius as the speed increases at fixed height.',feedback:'The radial pressure gradient supplied in the problem is positive.'},
        {text:'It rises as a fluid particle travels around a circle.',feedback:'The centripetal acceleration is perpendicular to the tangential velocity.'},
      ],
      hint:'Compare motion tangent to a streamline with motion normal to it.',
      solution:[
        {text:'At fixed r and z, there is no azimuthal change of any term. Moving outward at fixed z gives two positive contributions.',math:String.raw`\partial_r(p/\rho+V^2/2+gz)=\Omega^2r+\Omega^2r`},
        {text:'Integrate between two radii.',math:String.raw`B_2-B_1=\Omega^2(r_2^2-r_1^2)`},
      ],
      check:'For vanishing rotation the cross-stream difference disappears.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A rigid disk of radius 0.12 m turns at 50 rad/s above a stationary plane. Only one disk face has oil in the 0.40 mm gap. Approximate simple shear at each radius using dynamic viscosity 0.060 Pa·s, no slip, and negligible rim and inertial effects. Find the drive torque magnitude required by this oil film.',
      label:'Drive torque', unit:'N·m', value:.060*50*Math.PI*.12**4/(2*.0004), abs:0.002,
      slips:[
        {value:.060*50*Math.PI*.12**4/.0004,feedback:'That doubles the single-face integral. Check the radius dependence of both shear and lever arm.'},
        {value:2*.060*50*Math.PI*.12**4/(3*.0004),feedback:'That takes shear at the rim throughout. Surface speed decreases toward the center.'},
      ],
      hint:'Write torque on one thin circular ring before integrating.',
      solution:[
        {text:'The local velocity jump is ωr and the loaded area of a ring is 2πr dr.',math:String.raw`dT=r\left(\mu\frac{\omega r}{h}\right)2\pi r\,dr`},
        {text:'Integrate from the axis to the rim.',math:String.raw`T=\frac{\pi\mu\omega R^4}{2h}=2.443\ \mathrm{N\,m}`},
      ],
      check:'The outer half of the radius contributes 15/16 of the torque because of the fourth power of R.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A level platform displaces 24 m³ of water. Its center of buoyancy is 0.50 m above the keel and its center of mass is at 1.10 m. Two layouts raise the combined center of mass by 0.20 m on the centerline. A keeps the waterplane second moment about the roll axis at 18 m⁴. B moves the floats apart, increasing that moment to 24 m⁴. Displacement and buoyancy height stay fixed. With no free surfaces in tanks, what are the initial transverse metacentric heights for A and B?',
      correct:2,
      options:[
        {text:'A +0.15 m and B +0.40 m',feedback:'These retain the original mass center. The 0.20 m rise reduces both heights.'},
        {text:'A −0.05 m and B −0.05 m',feedback:'Widening the float spacing changes the waterplane second moment even at constant displacement. Include its effect in B.'},
        {text:'A −0.05 m and B +0.20 m',feedback:'The mass center ends above the metacenter in A. The extra 6 m⁴ in B lifts the metacenter by 0.25 m.'},
        {text:'A +0.05 m and B −0.20 m',feedback:'These signs give the height of the mass center above the metacenter. Positive metacentric height puts the metacenter above the mass center.'},
      ],
      hint:'Compute the new mass-center height once. For each waterplane find the metacenter height above the same keel datum.',
      solution:[
        {text:'The new mass center lies 1.30 m above the keel. The initial metacentric radius is the waterplane second moment divided by displaced volume.',math:String.raw`GM=KB+\frac{I_{\rm wp}}{\nabla}-KG`},
        {text:'Use the separate second moments. Only B has a positive initial restoring margin.',math:String.raw`GM_A=0.50+18/24-1.30=-0.05\ \mathrm m,\qquad GM_B=0.50+24/24-1.30=0.20\ \mathrm m`},
      ],
      check:'Neutral initial stability would require a second moment of 24 × 0.80 = 19.2 m⁴, between the two values. This test does not establish large-angle stability.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'In a steady planar field a tracer starts at (0.20, 0.50) m at t = 0. Coordinates remain positive. Find its y coordinate at the first time x reaches 0.80 m. Speeds are in m/s with coordinates in meters.',
      math:String.raw`u=0.40x,\qquad v=-0.40y`,
      label:'Tracer height', unit:'m', value:0.125, abs:0.0002,
      slips:[
        {value:2,feedback:'That would make y grow with x. The given vertical velocity is negative.'},
        {value:0.5,feedback:'A steady field can still move a tracer across y coordinates.'},
      ],
      hint:'Divide the vertical velocity by the horizontal velocity to eliminate time.',
      solution:[
        {text:'Use the ratio of the velocity components along the trajectory.',math:String.raw`\frac{dy}{dx}=-\frac yx\quad\Rightarrow\quad d(xy)=0`},
        {text:'The starting point fixes the product of the two coordinates.',math:String.raw`y=\frac{0.20(0.50)}{0.80}=0.125\ \mathrm m`},
      ],
      check:'Over this interval x grows by a factor of four while y falls by the same factor.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A uniform horizontal water jet travels at 16 m/s with cross section 600 mm². An isolated large plate perpendicular to the jet moves away in the same direction at a constant 6 m/s. All jet fluid reaching the plate turns sideways with zero relative normal exit velocity. Use ρ = 1000 kg/m³. Ignore gravity, air drag and pressure differences. Find the horizontal force magnitude on the plate while the jet reaches it.',
      label:'Plate force', unit:'N', value:60, abs:0.1,
      slips:[
        {value:96,feedback:'That uses one factor of absolute jet speed. Mass intercepted per second also depends on plate motion.'},
        {value:153.6,feedback:'That is the force on a fixed plate. The receding plate meets less fluid per second.'},
      ],
      hint:'Choose a boundary moving with the plate. Identify the approaching mass rate and the change in normal velocity separately.',
      solution:[
        {text:'In the constant-speed plate frame the jet approaches at 10 m/s.',math:String.raw`\dot m_{\rm hit}=1000(600\times10^{-6})(16-6)=6\ \mathrm{kg/s}`},
        {text:'In the laboratory frame the intercepted water exits with a horizontal speed of 6 m/s. The normal speed vanishes only relative to the plate. The same 10 m/s difference determines both the intercepted mass rate and the change in horizontal speed.',math:String.raw`V_{x,\rm out}=U_{\rm plate},\qquad V_{x,\rm in}-V_{x,\rm out}=16-6=10\ \mathrm{m/s}`},
        {text:'The fluid loses that relative velocity component. The plate receives the opposite reaction.',math:String.raw`F=\dot m_{\rm hit}(16-6)=60\ \mathrm N`},
      ],
      check:'As plate speed approaches jet speed, both intercepted mass flow and change in velocity tend to zero.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Water flows steadily through a horizontal test section of constant area with mean speed 3.0 m/s at both ends. Gauge pressure drops 8.0 kPa. Kinetic energy correction factors are 1.05 at entry and 2.00 at exit. Take ρ = 1000 kg/m³ and g = 9.81 m/s², with no shaft work. Find the mechanical head loss using the section balance shown.',
      math:String.raw`H=p/(\rho g)+\alpha V^2/(2g)+z`,
      label:'Head loss', unit:'m', value:(8-.95*9/2)/9.81, abs:0.0006,
      slips:[
        {value:8/9.81,feedback:'Equal mean speeds do not make the kinetic energy fluxes equal when the profiles differ.'},
        {value:(8+.95*9/2)/9.81,feedback:'The higher exit correction factor takes some of the available pressure energy.'},
      ],
      hint:'Evaluate the specific energy carried through each end using that end’s correction factor.',
      solution:[
        {text:'The same mean speed does not guarantee the same kinetic energy flux. The larger exit correction factor means more energy leaves in the velocity profile. Only the pressure energy left over after that increase is dissipated.',math:String.raw`g h_L=\frac{p_1-p_2}{\rho}-(\alpha_2-\alpha_1)\frac{V^2}{2}`},
        {text:'Subtract the kinetic energy increase from the static pressure energy released per unit mass.',math:String.raw`g h_L=8+(1.05-2.00)3^2/2=3.725\ \mathrm{J/kg}`},
        {text:'Divide by gravity to obtain a length.',math:String.raw`h_L=3.725/9.81=0.3797\ \mathrm m`},
      ],
      check:'The dissipation remains positive. A pressure drop smaller than 4.275 kPa would contradict this passive model at the stated speeds.',
    }},
  ],
} satisfies Assessment
