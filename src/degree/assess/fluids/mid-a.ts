import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Fluid mechanics · Midterm A', minutes:100,
  description:'Follow pressure and momentum through a moving collection surface, a reducing nozzle and a pumped line. Examine where local gradients differ from a section average.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'Two immiscible Newtonian layers fill the gap between large parallel plates. The lower layer is 0.50 mm thick with dynamic viscosity 0.10 Pa·s. The upper layer is 0.75 mm thick with viscosity 0.30 Pa·s. The bottom plate is fixed and the top moves at 0.90 m/s. Assume steady planar shear, no slip at either wall or across the interface, no pressure gradient or body force along the plates, and no tangential stress jump. Find the fluid shear stress magnitude.',
      label:'Shear stress', unit:'Pa', value:120, abs:0.1,
      slips:[
        {value:180,feedback:'That puts the full speed change across the lower layer. The interface moves as well.'},
        {value:216,feedback:'The upper viscosity cannot be applied over the entire gap. Add velocity changes at equal stress.'},
      ],
      hint:'Sketch a continuous piecewise linear velocity profile. Identify the quantity shared by the two slopes.',
      solution:[
        {text:'Take y across the gap and u along the moving plate. With no streamwise pressure gradient or body force, the tangential forces on a thin slice must balance. The stress is constant, but the viscosity change makes the velocity slope jump.',math:String.raw`\frac{d\tau}{dy}=0,\qquad \frac{du_i}{dy}=\frac{\tau}{\mu_i}`},
        {text:'Tangential equilibrium makes shear stress constant through both layers. Each layer takes a different share of the speed difference.',math:String.raw`\Delta U_i=\tau h_i/\mu_i`},
        {text:'Add the two changes between the solid boundaries.',math:String.raw`\tau=\frac{0.90}{0.00050/0.10+0.00075/0.30}=120\ \mathrm{Pa}`},
      ],
      check:'The interface moves at 0.60 m/s. The upper layer supplies the remaining 0.30 m/s.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A U-tube contains water of density 1000 kg/m³ in its continuous lower section. The left water surface is under gas A. On the right, 0.40 m of oil at 750 kg/m³ lies above the water under gas B. The right oil–water interface is 0.25 m below the left water surface. Neglect gas weight and capillarity. Find pA − pB at rest for g = 9.81 m/s².',
      label:'Signed pressure difference', unit:'Pa', value:490.5, abs:0.6,
      slips:[
        {value:-490.5,feedback:'Check which gas pressure you subtract. From A to B, first descend through water.'},
        {value:2943,feedback:'The oil column alone gives the right interface pressure above B. There is a water correction on the left.'},
      ],
      hint:'At the elevation of the right interface, both paths must give the same pressure.',
      solution:[
        {text:'Compare pressures at the oil–water interface height. The right path crosses 0.40 m of oil. The left path crosses only 0.25 m of water. Equal pressure at equal elevation applies within the same connected static water.',math:String.raw`p_{\rm lower}=p_{\rm upper}+\rho g\,\Delta h\qquad(\Delta h>0\text{ downward})`},
        {text:'Descend from each gas to the same elevation in connected water.',math:String.raw`p_A+1000g(0.25)=p_B+750g(0.40)`},
        {text:'Solve in the requested subtraction order.',math:String.raw`p_A-p_B=(300-250)g=490.5\ \mathrm{Pa}`},
      ],
      check:'The heavier water column is shorter. Its mass per unit area is 50 kg/m² smaller, so gas A must be at the higher pressure.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A vertical rectangular inspection cover is completely below the surface of a static liquid of constant density. Initially the gas over the liquid and the dry side of the cover are at the same pressure. Raise only the gas pressure over the liquid, holding the free-surface elevation fixed. How does the resultant net pressure force change?',
      correct:3,
      options:[
        {text:'The force stays fixed and acts along its original line.',feedback:'The slope stays constant, but there is a new uniform term on one side.'},
        {text:'The force rises and its line shifts toward the deeper edge.',feedback:'Adding the same increment everywhere gives proportionately more weight to the shallower end.'},
        {text:'The force rises and its line stays at the original depth.',feedback:'Uniform pressure has its own line of action at the area centroid.'},
        {text:'The force rises and its line approaches the area centroid.',feedback:'The added component acts above the old resultant, at the centroid itself.'},
      ],
      hint:'Decompose the new pressure diagram into the original one and an added patch.',
      solution:[
        {text:'Measure downward from the centroid. The old moment there is positive because of increasing pressure with depth.',math:String.raw`M_c=\rho g I_c`},
        {text:'The uniform increment has zero centroidal moment and adds a positive force.',math:String.raw`e_{\rm new}=\frac{M_c}{F_{\rm old}+\Delta p A}<e_{\rm old}`},
      ],
      check:'With a dominant uniform pressure the line of action tends to the centroid.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A planar flow has the velocity components shown in SI units, with x and y in meters and t in seconds. At t = 1 s a tracer passes through (2, 1) m. Find the signed y component of its acceleration.',
      math:String.raw`u=-(2+t)y,\qquad v=(2+t)x`,
      label:'Vertical acceleration', unit:'m/s²', value:-7, abs:0.01,
      slips:[
        {value:-9,feedback:'The angular rate changes with time. A fixed probe records a nonzero local derivative.'},
        {value:2,feedback:'That is the acceleration term at a fixed position. The tracer also moves across the gradient of v.'},
      ],
      hint:'Differentiate v along the moving tracer using its instantaneous horizontal speed.',
      solution:[
        {text:'The tracer moves between locations as the velocity field changes in time. Differentiate its vertical velocity v(x(t),y(t),t) along that moving point. The coordinate derivatives are the local velocity components.',math:String.raw`\frac{dv}{dt}=\frac{\partial v}{\partial t}+\frac{\partial v}{\partial x}\dot x+\frac{\partial v}{\partial y}\dot y,\qquad (\dot x,\dot y)=(u,v)`},
        {text:'The coefficient of x changes at unit rate. The y component also varies with x.',math:String.raw`a_y=\partial_t v+u\partial_x v+v\partial_y v=x+u(2+t)`},
        {text:'Evaluate u and the velocity gradient at the same instant.',math:String.raw`a_y=2+(-3)(3)=-7\ \mathrm{m/s^2}`},
      ],
      check:'The angular acceleration gives +2 m/s² vertically. The centripetal term is −9 m/s² there.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A notional plane sweeps toward the right at 6 m/s through uniform gas flowing right at 4 m/s. It forms the right face of a moving control volume, with outward normal to the right. For positive density ρ and area A, what is the signed outward mass flux integrated over this face?',
      correct:0,
      options:[
        {text:'−2ρA, with gas entering relative to this face',feedback:'The face overtakes gas, adding it to the control volume.'},
        {text:'+4ρA, with gas leaving across this face',feedback:'That would apply to a stationary face.'},
        {text:'+2ρA, with gas leaving relative to this face',feedback:'The gas approaches the face from its outward side in the moving frame.'},
        {text:'−6ρA, with the face sweeping through stationary gas',feedback:'Include the gas motion as well as the motion of the face.'},
      ],
      hint:'Imagine observing the gas while riding on this face.',
      solution:[
        {text:'Project the relative velocity onto the chosen outward normal.',math:String.raw`(\mathbf V-\mathbf V_b)\cdot\mathbf n=4-6=-2\ \mathrm{m/s}`},
        {text:'The velocity and density are uniform over the face.',math:String.raw`\dot m_{\rm out,net}=\int_A\rho(\mathbf V-\mathbf V_b)\cdot\mathbf n\,dA=-2\rho A`},
      ],
      check:'A face moving at 4 m/s would have zero normal flux even though both gas and face move.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'Water of density 1000 kg/m³ flows steadily to the right through a horizontal nozzle. At the 0.010 m² inlet it has speed 3 m/s and gauge pressure 120 kPa. The 0.0020 m² outlet discharges to the atmosphere. Use uniform section velocities and take ambient pressure on the exterior. Find the signed horizontal force exerted by the water on the nozzle relative to ambient, positive rightward. Neglect weight.',
      label:'Water force on nozzle', unit:'N', value:840, abs:0.5,
      slips:[
        {value:-840,feedback:'That is the nozzle wall force on the fluid. The requested force acts on the nozzle.'},
        {value:360,feedback:'That is the net force on the water. The upstream pressure also acts on the control volume.'},
      ],
      hint:'Write a force balance for the water first, including the inlet pressure on the cut.',
      solution:[
        {text:'Continuity sets the jet speed and mass flow.',math:String.raw`V_2=3(0.010/0.002)=15\ \mathrm{m/s},\qquad \dot m=30\ \mathrm{kg/s}`},
        {text:'The wall force W on the fluid closes the momentum balance. Reverse it to find the force on the nozzle.',math:String.raw`120000(0.010)+W=30(15-3),\qquad -W=840\ \mathrm N`},
      ],
      check:'The pressure drop is large enough to supply the required 108 kPa increase in dynamic pressure. A pressure drop of 12 kPa remains for losses.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A steady water line contracts while rising 1.20 m. Static gauge pressure is 85 kPa at section 1 and 62 kPa at section 2. Speeds are 2.0 and 4.0 m/s respectively. No machine acts between them. Assume uniform profiles, ρ = 1000 kg/m³ and g = 9.81 m/s². Find the head lost between sections.',
      label:'Head loss', unit:'m', value:(23-6)/9.81-1.2, abs:0.001,
      slips:[
        {value:23/9.81,feedback:'Part of the pressure head feeds the elevation and kinetic increases.'},
        {value:17/9.81+1.2,feedback:'A rise consumes some of the available pressure head. Check the sign of z₁ − z₂.'},
      ],
      hint:'Subtract final mechanical head from initial mechanical head along the flow direction.',
      solution:[
        {text:'In energy per unit mass, the pressure difference releases 23 J/kg. Kinetic energy increases by 6 J/kg.',math:String.raw`g h_L=(p_1-p_2)/\rho +(V_1^2-V_2^2)/2 +g(z_1-z_2)`},
        {text:'Use the measured elevation change and express the remainder as a height.',math:String.raw`h_L=(23-6)/9.81-1.20=0.533\ \mathrm m`},
      ],
      check:'Dissipation is positive and smaller than the 2.345 m pressure-head drop.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'Two pressure taps on a horizontal water line are at the same elevation. A differential U-tube uses a denser immiscible liquid and contains water above both interfaces. Tap A has higher static pressure than tap B. The measured interface difference h is positive. Which interpretation of h is correct?',
      correct:2,
      options:[
        {text:'The interface on A is higher, and pA − pB = (ρd − ρw)gh.',feedback:'Trace the denser column from high pressure to low pressure. It rises toward B.'},
        {text:'The interface on A is lower, and pA − pB = ρdgh.',feedback:'The water columns have different vertical lengths and also contribute to pressure.'},
        {text:'The interface on A is lower, and pA − pB = (ρd − ρw)gh.',feedback:'The denser column replaces a height h of water on one traverse.'},
        {text:'The interface on A is higher, and pA − pB = (ρd + ρw)gh.',feedback:'The denser liquid and displaced water make opposing contributions.'},
      ],
      hint:'Follow the pressure through all three columns. Keep the water in the two legs in the calculation.',
      solution:[
        {text:'Let the interface on A lie d below its tap and the interface on B lie d − h below its tap.',math:String.raw`p_B=p_A+\rho_wgd-\rho_dgh-\rho_wg(d-h)`},
        {text:'The shared depth cancels. This ordering gives a positive difference as specified.',math:String.raw`p_A-p_B=(\rho_d-\rho_w)gh>0`},
      ],
      check:'An arbitrarily small density contrast would require a very large h for the same pressure difference.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A sealed body of volume 18 L floats freely across the horizontal interface of two immiscible liquids. It is entirely covered by liquid. Its mass is 16.8 kg. The upper liquid density is 800 kg/m³ and the lower liquid density is 1100 kg/m³. Neglect surface tension. How much of the body volume lies in the lower liquid?',
      label:'Volume in lower layer', unit:'L', value:8, abs:0.01,
      slips:[
        {value:10,feedback:'That is the portion above the interface. Report the portion in the denser liquid.'},
        {value:16.8/1.1,feedback:'Both liquids contribute buoyancy. The body displaces upper liquid as well.'},
      ],
      hint:'Replace the body by the two fluids it displaces and compare total mass.',
      solution:[
        {text:'Use masses per liter so each term carries kilograms. Gravity cancels in vertical equilibrium.',math:String.raw`0.80(18-V)+1.10V=16.8`},
        {text:'Collect terms in the displaced volume of the lower liquid.',math:String.raw`V=(16.8-14.4)/(1.10-0.80)=8.0\ \mathrm L`},
      ],
      check:'Ten liters of upper liquid weigh as much as 8.0 kg and eight liters of lower liquid as much as 8.8 kg.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'At a circular gas outlet the radius is 0.10 m. Both normal speed and density vary with radius as shown. Use the instantaneous profiles as given. Find outward mass flow through the entire disk.',
      math:String.raw`\eta=r/R,\quad V_n=12(1-\eta^2)\ \mathrm{m/s},\quad\rho=(1+0.6\eta^2)\ \mathrm{kg/m^3}`,
      label:'Mass flow', unit:'kg/s', value:12*.01*Math.PI*.6, abs:0.0003,
      slips:[
        {value:6*.01*Math.PI*1.3,feedback:'Multiplying two separate area averages discards the correlation between density and speed.'},
        {value:6*.01*Math.PI,feedback:'The center density does not apply at the edge of the disk.'},
      ],
      hint:'On each annular strip multiply the local density and normal velocity before summing.',
      solution:[
        {text:'The area of a thin annulus is its circumference times its radial thickness. Multiply speed by density at the same radius before summing the annuli, since the fastest region also has the lowest density.',math:String.raw`d\dot m=\rho(r)V_n(r)\,2\pi r\,dr,\qquad d[(r/R)^2]=2r\,dr/R^2`},
        {text:'With s = (r/R)² the area of a strip is πR² ds.',math:String.raw`\dot m=12\pi R^2\int_0^1(1-s)(1+0.6s)\,ds`},
        {text:'Expand the product and integrate.',math:String.raw`\dot m=12\pi(0.10)^2(1-0.2-0.2)=0.22619\ \mathrm{kg/s}`},
      ],
      check:'The faster gas occurs at lower density. The mass flow lies below the product of the two area averages times area.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A steady stream passes through a short vaneless annular channel at decreasing radius. There is no net external torque about the axis, and each section has uniform conditions at one effective radius. The inlet tangential speed is positive. The outlet radius is half the inlet radius. Which statement follows in the stationary frame?',
      correct:1,
      options:[
        {text:'The outlet tangential speed is unchanged because torque vanishes.',feedback:'The moment arm of tangential momentum also changes.'},
        {text:'Tangential speed doubles at fixed angular momentum per unit mass.',feedback:'The angular momentum flux is mass flow times radius times tangential speed.'},
        {text:'The outlet tangential speed halves to preserve angular velocity.',feedback:'The channel does not impose solid-body rotation.'},
        {text:'The outlet tangential speed vanishes because there are no vanes.',feedback:'Existing angular momentum can pass through a vaneless channel.'},
      ],
      hint:'Balance angular momentum flux at the two radii using the same axis.',
      solution:[
        {text:'Mass flow is the same at both cuts. Zero external torque requires equality of angular momentum flux.',math:String.raw`0=\dot m(r_2 V_{\theta 2}-r_1 V_{\theta 1})`},
        {text:'Insert the radius ratio with signed velocities.',math:String.raw`V_{\theta 2}=(r_1/r_2)V_{\theta 1}=2V_{\theta 1}`},
      ],
      check:'The additional swirl kinetic energy must be consistent with changes in pressure, height or meridional speed.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A transfer line carries 12 L/s of water from an open reservoir to a second reservoir whose gas space is at 30 kPa gauge. The receiving surface is 8.0 m higher. Line loss at this flow is 2.5 m. Pump hydraulic output divided by shaft input is 0.75, and motor shaft output divided by electric input is 0.90. Neglect surface velocities. Use ρ = 1000 kg/m³ and g = 9.81 m/s². Find electric input power.',
      label:'Electric input', unit:'kW', value:.012*(30+9.81*10.5)/(.75*.9), abs:0.003,
      slips:[
        {value:.012*(30+9.81*10.5)/.75,feedback:'That reaches the motor shaft. The electrical input must cover motor losses too.'},
        {value:.012*9.81*10.5/(.75*.9),feedback:'The receiving surface has additional gas pressure relative to the source.'},
      ],
      hint:'Take both liquid surfaces as endpoints, then follow the power path back through the motor.',
      solution:[
        {text:'The required pressure rise equivalent includes gas pressure, lift and dissipation.',math:String.raw`\rho g H_p=30+9.81(8+2.5)=133.005\ \mathrm{kPa}`},
        {text:'Multiply by volume flow for hydraulic power and divide by both efficiencies.',math:String.raw`P_e=\frac{0.012(133.005)}{0.75(0.90)}=2.365\ \mathrm{kW}`},
      ],
      check:'The delivered hydraulic power is about 1.60 kW. The electric input is greater because each conversion stage has losses.',
    }},
  ],
} satisfies Assessment
