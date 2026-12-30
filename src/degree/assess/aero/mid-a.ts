import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Applied aerodynamics · Midterm A', minutes:100,
  description:'Reduce low-speed tunnel balances and pressure records. Use the assigned angle and circulation conventions and test the limits of the idealized models.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A model chord slopes downward by 6° from the downstream horizontal. After tare correction the balance reports +0.95 N along the chord from leading to trailing edge and +8.40 N in the upward normal direction. Find drag, defined as the total downstream force component.',
      label:'Drag', unit:'N', value:.95*Math.cos(Math.PI/30)+8.4*Math.sin(Math.PI/30), abs:0.002,
      slips:[
        {value:0.95,feedback:'The normal force also has a downstream component at this incidence.'},
        {value:.95*Math.cos(Math.PI/30)-8.4*Math.sin(Math.PI/30),feedback:'The upward normal to a downward-sloping chord points partly downstream.'},
      ],
      hint:'Sketch the downstream projection of the upward normal before summing the two instrument components.',
      solution:[
        {text:'Use x downstream and y upward. The chord points right and slightly down. Rotate that direction 90° counterclockwise to get the upper normal, which points slightly downstream as well as up.',math:String.raw`\mathbf e_A=(\cos\alpha,-\sin\alpha),\qquad\mathbf e_N=(\sin\alpha,\cos\alpha),\qquad\alpha=6^\circ`},
        {text:'The chord and upper-normal unit directions have x components cos α and sin α respectively.',math:String.raw`D=A\cos\alpha+N\sin\alpha`},
        {text:'Apply the instrument signs.',math:String.raw`D=0.95\cos6^\circ+8.40\sin6^\circ=1.823\ \mathrm N`},
      ],
      check:'The normal projection alone contributes about 0.878 N. Treating axial force as drag would miss nearly half the result.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A geometrically similar tunnel model has half the full article’s chord. At the model test condition the speed of sound is 80% of the full-scale value. In this idealized study the tunnel speed and kinematic viscosity can be selected independently. At nonzero speed, which pair of model-to-full-scale ratios matches both Mach number and chord Reynolds number?',
      options:[
        {text:'Speed 1.25 and kinematic viscosity 0.40.', feedback:'A lower sound speed requires a lower speed at matched Mach number. A speed ratio of 1.25 raises the Mach ratio to 1.5625.'},
        {text:'Speed 0.80 and kinematic viscosity 1.60.', feedback:'The Mach match holds. The smaller chord reduces the speed–length product to 0.40 of full scale. With viscosity ratio 1.60, Reynolds number falls to one quarter.'},
        {text:'Speed 0.80 and kinematic viscosity 0.40.', feedback:'The speed ratio matches the sound-speed ratio. The speed–chord product and the kinematic viscosity both change by the same factor.'},
        {text:'Speed 1.25 and kinematic viscosity 1.60.', feedback:'These choices increase the Mach number while reducing Reynolds number. Compute both ratios in the stated model-to-full direction.'},
      ],
      correct:2,
      hint:'Fix the speed ratio using the acoustic condition first. Then use the model’s actual chord in the Reynolds condition.',
      solution:[
        {text:'Mach number is the ratio of speed to local sound speed. For equal Mach numbers, speed must change in the same proportion as sound speed.', math:'\\frac{U_m}{U_f}=\\frac{a_m}{a_f}=0.80'},
        {text:'Reynolds number uses kinematic viscosity in the denominator. Matching it requires the viscosity ratio to compensate for both speed and chord.', math:'\\frac{\\nu_m}{\\nu_f}=\\frac{U_m}{U_f}\\frac{c_m}{c_f}=0.80(0.50)=0.40'},
      ],
      check:'The resulting Mach ratio is 0.80/0.80. The Reynolds ratio is 0.80 × 0.50/0.40. Both are one under the supplied assumptions.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'In a thin-section tunnel reduction the measured pressure-coefficient jump is lower minus upper, and varies as shown with ξ = x/c. Positive normal load acts upward. Find the nose-up-positive moment coefficient about the quarter chord. Place the distributed force on the chord and neglect shear.',
      math:String.raw`\Delta C_p=1.8(1-\xi),\qquad 0\le\xi\le1`,
      label:'Quarter-chord moment coefficient', unit:'', value:-0.075, abs:0.0002,
      slips:[
        {value:0.075,feedback:'The triangular load acts aft of the quarter chord. An upward force there produces a nose-down moment.'},
        {value:-0.3,feedback:'This is the leading-edge moment. Transfer it to the quarter chord.'},
      ],
      hint:'Find the area and centroid of the triangular pressure jump before applying the moment sign.',
      solution:[
        {text:'Each strip contributes its pressure jump times normalized width. Weight each strip by its chord coordinate for the first moment, then divide by total normal load. The pressure is largest near the leading edge.',math:String.raw`\bar\xi=\frac{\int_0^1\xi\,1.8(1-\xi)\,d\xi}{\int_0^1 1.8(1-\xi)\,d\xi}=\frac{0.30}{0.90}`},
        {text:'The resultant normal coefficient is 0.90 at one third chord.',math:String.raw`C_N=\tfrac12(1.8),\qquad \bar \xi=1/3`},
        {text:'An upward resultant aft of the reference gives negative moment.',math:String.raw`C_{m,1/4}=-(1/3-1/4)(0.90)=-0.075`},
      ],
      check:'Integrating the pressure jump times the signed moment arm gives the same moment. The resultant lies only one twelfth chord behind the reference.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A two-dimensional incompressible field is specified by the streamfunction below in coherent SI units. Use u = ∂ψ/∂y and v = −∂ψ/∂x. Find the local speed at (x,y) = (0.50,0.75) m.',
      math:String.raw`\psi=4xy+2y`,
      label:'Speed', unit:'m/s', value:5, abs:0.005,
      slips:[
        {value:4,feedback:'This is the horizontal component. The vertical component also contributes to the speed.'},
        {value:Math.sqrt(13),feedback:'Differentiating the term 2y adds 2 to horizontal velocity. Include the uniform component.'},
      ],
      hint:'Differentiate the complete streamfunction before evaluating the two velocity components.',
      solution:[
        {text:'Use the stated sign convention.',math:String.raw`u=4x+2=4,\qquad v=-4y=-3\quad\mathrm{m/s}`},
        {text:'Combine the perpendicular components.',math:String.raw`|\mathbf V|=\sqrt{4^2+(-3)^2}=5\ \mathrm{m/s}`},
      ],
      check:'The spatial derivatives give uₓ + vᵧ = 4 − 4 = 0, consistent with incompressibility.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'An attached potential-flow model has a sharp cusped trailing edge. Signed circulation is scaled as g = Γ/(Uc), positive counterclockwise. At fractional distance ε > 0 from the edge, the two surface velocities measured in the downstream direction have the expansions below. Each omitted term vanishes as ε tends to zero. Which g and common limiting velocity satisfy finite smooth departure?',
      math:String.raw`\frac{u_\pm}{U}=1-g\ \pm\frac{1+2g}{\sqrt{\varepsilon}}+O(\sqrt{\varepsilon})`,
      correct:0,
      options:[
        {text:'g = −0.5 and limiting velocity 1.5U.',feedback:'Both divergent terms vanish. The remaining constant gives a common, finite downstream velocity.'},
        {text:'g = −0.5 and limiting velocity zero.',feedback:'This circulation removes the singularity, but the common regular term remains 1 − g. A cusp permits finite nonzero departure speed.'},
        {text:'g = +0.5 and limiting velocity 0.5U.',feedback:'The constant would be 0.5, but the singular coefficient becomes 2. The velocities diverge with opposite signs.'},
        {text:'g = 0 and limiting velocity U.',feedback:'Zero circulation leaves a coefficient of one multiplying the inverse square root. The surface velocities do not converge.'},
      ],
      hint:'Separate the common finite part of the two velocities from the term that grows as the edge is approached.',
      solution:[
        {text:'If the coefficient of the inverse square root is nonzero, the surface velocities separate without bound. Smooth departure requires its cancellation.',math:String.raw`1+2g=0\quad\Rightarrow\quad g=-0.5`},
        {text:'Substitute the selected circulation into the regular part. The two remainders vanish.',math:String.raw`\lim_{\varepsilon\to0^+}u_\pm=U(1-g)=1.5U`},
      ],
      check:'The limiting velocity difference is zero even though the limiting velocity itself is positive. These are separate conditions at a cusp.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'For a thin section let ξ = (1 − cos θ)/2 run from leading to trailing edge. The camber slope m = dz/dx and the linear zero-lift relation are given below. Find the zero-lift incidence in degrees. Positive incidence raises the nose. The integral gives radians.',
      math:String.raw`\begin{aligned}m(\theta)&=0.060\cos\theta+0.012(1+3\cos2\theta)\\ \alpha_{L=0}&=\frac1\pi\int_0^\pi m(\theta)(1-\cos\theta)\,d\theta\end{aligned}`,
      label:'Zero-lift incidence', unit:'°', value:(-.018)*180/Math.PI, abs:0.002,
      slips:[
        {value:-.030*180/Math.PI,feedback:'The fundamental supplies this negative term. Also include the nonzero mean slope in θ.'},
        {value:.012*180/Math.PI,feedback:'Averaging m alone drops the cosine weight. The product of two first harmonics has a nonzero mean.'},
        {value:.018*180/Math.PI,feedback:'The relation uses 1 − cos θ. The first-harmonic product enters with a minus sign.'},
      ],
      hint:'Evaluate the two averages of m and m cos θ separately. Products of unequal cosine harmonics integrate to zero over this interval.',
      solution:[
        {text:'Averaging over θ cancels each pure cosine. It leaves the constant term.',math:String.raw`\langle m\rangle=0.012`},
        {text:'The product with cos θ selects the first harmonic. The second harmonic gives cos 3θ and cos θ after product expansion, both with zero mean.',math:String.raw`\langle m\cos\theta\rangle=0.060\langle\cos^2\theta\rangle=0.030`},
        {text:'The two contributions partially cancel. Convert the signed result at the end.',math:String.raw`\alpha_{L=0}=0.012-0.030=-0.018\ \mathrm{rad}\approx-1.0313^\circ`},
      ],
      check:'The incidence is negative. In the linear model, zero incidence would already give positive lift. The camber also closes because the integral of m sin θ over 0 to π vanishes.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A finite tunnel wing produces 160 N of lift at dynamic pressure 400 Pa. Span is 1.60 m and assigned span efficiency is 0.80. Use the classical planar induced-drag model to find induced drag only.',
      math:String.raw`C_{D_i}=C_L^2/(\pi e AR),\qquad AR=b^2/S`,
      label:'Induced drag', unit:'N', value:160**2/(Math.PI*.8*400*1.6**2), abs:0.01,
      slips:[
        {value:160**2/(Math.PI*400*1.6**2),feedback:'This assumes ideal span efficiency of unity. Include the given loading penalty.'},
        {value:160**2/(Math.PI*.8*400*1.6),feedback:'The common reference area cancels through the squared span, not the span alone.'},
      ],
      hint:'Insert C_L = L/(qS) in the given coefficient and recover force using the same reference area.',
      solution:[
        {text:'The area cancels at fixed lift and span.',math:String.raw`D_i=qS\frac{(L/qS)^2}{\pi e(b^2/S)}=\frac{L^2}{\pi e q b^2}`},
        {text:'Substitute the test values.',math:String.raw`D_i=160^2/[\pi(0.80)(400)(1.60)^2]=9.947\ \mathrm N`},
      ],
      check:'The ideal value at e = 1 would be about 7.96 N. Additional profile and support drag are outside this estimate.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A tunnel report lists a nonzero measured force component and a nonzero pitching moment. A new comparison doubles reference area and halves reference chord without changing dynamic pressure or the moment reference point. How do the force and moment coefficients change?',
      correct:3,
      options:[
        {text:'The force coefficient halves and the moment coefficient halves.',feedback:'The moment denominator contains the reference chord as well as area.'},
        {text:'The force coefficient stays fixed and the moment coefficient stays fixed.',feedback:'The force denominator increases even though the physical load is unchanged.'},
        {text:'The force coefficient stays fixed and the moment coefficient doubles.',feedback:'The change in area affects the force scale and cancels the chord change in the moment scale.'},
        {text:'The force coefficient halves and the moment coefficient stays fixed.',feedback:'The force denominator doubles. The product of reference area and chord remains fixed.'},
      ],
      hint:'Track the dimensional reference products associated with each reported coefficient.',
      solution:[
        {text:'The two scales are different.',math:String.raw`C_F=F/(qS),\qquad C_m=M/(qSc)`},
        {text:'Doubling S doubles qS. The new area-chord product is (2S)(c/2) = Sc, so the moment coefficient stays fixed.'},
      ],
      check:'A change of moment reference point would require a separate force-arm correction.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'The same steady tunnel run gives drag coefficient 0.03750 from the instrument display and 0.04000 from an independent reference. Treat the reference as exact. The indicated drag force is 1.25% high relative to its true value. Density and area are correct. Both reductions divide drag by dynamic pressure times area, with positive speed. What is the signed speed indication error in percent, relative to true speed?',
      label:'Speed indication error', unit:'%', value:3.9230484541326494, abs:0.005,
      slips:[
        {value:3.279555898864439, feedback:'This would fit an unbiased force channel. An overreading force increases the numerator and requires a larger speed overread to explain the low coefficient.'},
        {value:8, feedback:'That is the relative error in speed squared and thus in dynamic pressure. Take the positive square root of the ratio before subtracting one.'},
        {value:-3.7749551350623856, feedback:'This is the inverse speed ratio minus one. The question uses the true speed in the denominator.'},
      ],
      hint:'Take the ratio of the two drag coefficients for the same run. Keep the indicated-to-true force ratio in the numerator.',
      solution:[
        {text:'Use r for indicated speed divided by true speed. Density, the factor one half and area cancel.', math:'\\frac{0.03750}{0.04000}=\\frac{1.0125}{r^2}'},
        {text:'Solve for the positive speed ratio. Subtract one only after undoing the square.', math:'r^2=1.0800,\\qquad r-1=\\sqrt{1.0800}-1\\approx+3.923\\%'},
      ],
      check:'An 8% increase in dynamic pressure more than offsets the indicated drag increase. Multiplying 0.04000 by 1.0125/1.0800 recovers 0.03750.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A section at 30 m/s in air of density 1.2 kg/m³ has uniform panel-average upper pressure coefficient −0.65 and lower coefficient +0.15 over a projected chordwise width of 0.12 m. Find the pressure contribution of this panel to upward normal force per unit span.',
      label:'Normal force per span', unit:'N/m', value:51.84, abs:0.02,
      slips:[
        {value:32.4,feedback:'Subtract the signed upper coefficient from the lower one. Suction and positive lower pressure reinforce each other.'},
        {value:432,feedback:'This is the pressure difference in Pa. Multiply by the projected panel width to obtain force per span.'},
      ],
      hint:'Convert the signed coefficient jump into a pressure difference and use projected area per unit span.',
      solution:[
        {text:'The dynamic pressure is 540 Pa.',math:String.raw`\Delta p=540[0.15-(-0.65)]=432\ \mathrm{Pa}`},
        {text:'Integrate the panel-average pressure jump.',math:String.raw`N'=432(0.12)=51.84\ \mathrm{N/m}`},
      ],
      check:'A span of half a meter at the same pressure loading would carry 25.92 N over the panel.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A circular cylinder in ideal steady, incompressible, irrotational flow has no circulation. The surface pressure follows the law below. A student claims the front stagnation pressure alone establishes positive drag. Which response is justified?',
      math:String.raw`C_p=1-4\sin^2\theta`,
      correct:1,
      options:[
        {text:'Integrate the projected pressure over the upstream half of the cylinder.',feedback:'The model specifies a pressure field all around the cylinder, including the rear stagnation point.'},
        {text:'Integrate the projected pressure around the complete cylinder.',feedback:'Reflection across the transverse diameter preserves pressure while reversing the streamwise normal.'},
        {text:'Replace the surface pressures with the freestream value before integration.',feedback:'An inviscid fluid still supports pressure gradients and normal forces.'},
        {text:'Use the most negative pressure coefficient to calculate drag directly.',feedback:'The local minimum contributes according to its area and normal direction. It is not a net force.'},
      ],
      hint:'Pair each surface location with its fore-aft mirror and track both pressure and normal direction.',
      solution:[
        {text:'The pressure drag is proportional to an integral over the full perimeter.',math:String.raw`D'\propto-\int_0^{2\pi}(1-4\sin^2\theta)\cos\theta\,d\theta=0`},
        {text:'The front and rear contributions cancel under this idealized pressure symmetry. A real separated wake can break that symmetry.'},
      ],
      check:'The ideal zero result does not supply the drag of a physical cylinder in a viscous tunnel.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'For an ideal two-dimensional lifting section of chord 0.45 m the measured lift coefficient is +0.64 at 25 m/s. Use freestream along +x, lift positive up and circulation positive counterclockwise. Find the signed circulation under the attached-flow relation.',
      math:String.raw`L'=-\rho U\Gamma,\qquad c_l=L'/(\tfrac12\rho U^2 c)`,
      label:'Circulation', unit:'m²/s', value:-3.6, abs:0.002,
      slips:[
        {value:3.6,feedback:'With counterclockwise-positive circulation, upward lift requires a negative sign.'},
        {value:-7.2,feedback:'The dynamic-pressure reference contains the one-half factor.'},
      ],
      hint:'Substitute the force relation into the coefficient so density cancels.',
      solution:[
        {text:'Collect the common velocity and density factors.',math:String.raw`c_l=-2\Gamma/(Uc)`},
        {text:'Solve for circulation under the stated convention.',math:String.raw`\Gamma=-0.64(25)(0.45)/2=-3.60\ \mathrm{m^2/s}`},
      ],
      check:'Reinserting the negative value gives positive lift. The unit of circulation is velocity times length.',
    }},
  ],
} satisfies Assessment
