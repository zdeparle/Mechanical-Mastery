import {fixed} from '../entry/bridges/physics1'
import figures,{model} from '../figures/physics1/13'
import type {Week} from '../types'

export default {
  figures,model,
  preparation:[fixed],
  id:'13', title:'Traveling waves and energy transport',
  question:'A pulse returns inverted from a splice. What can its timing, amplitude and energy tell you about the other line?',
  goals:[
    'Distinguish the propagation speed of a waveform from the transverse velocity of the material.',
    'Derive the wave equation and speed from a tension balance on a short string segment.',
    'Compute energy flux for a sinusoid and total energy for a finite pulse.',
    'Check displacement and force continuity at an ideal junction.',
  ],
  needs:['Traveling motion relative to a fixed observer','Trigonometric and chain-rule derivatives','Power as force times the corresponding velocity component','Take y = A sin(kx − ωt). At x = 0 and t = 0, a positive A gives positive spatial slope and negative vertical velocity when k and ω are positive. Check both derivatives.'],
  workshop:'07-04',
  onPaper: {
    after:"What happens at a splice?",
    title:"End a test string without a returning pulse",
    ask:"A taut string ends on the right at a massless ring sliding on a smooth vertical guide. A dashpot exerts vertical force −bv on the ring, with b ≥ 0 and v its vertical velocity. The guide carries the horizontal pull. Tension is 100 N and line density is 0.010 kg/m. In the small-slope lossless string model, derive the reflected-to-incident displacement ratio for a pulse arriving from the left. Choose b for no return. What fraction of incident energy becomes heat at b = 3 kg/s?",
    steps:[
      {text:"The wave speed is 100 m/s and the string impedance is 1 kg/s. At the ring, the incident and returning velocity contributions add. Their slopes have opposite signs for equal velocity.",
        math:"v=v_i+v_r,\\qquad y_x=(-v_i+v_r)/c,\\qquad Z=S/c"},
      {text:"The string pulls the ring toward the left, with vertical component −S times the slope. A massless ring balances that force against the dashpot at each instant.",
        math:"Z(v_i-v_r)=b(v_i+v_r)"},
      {text:"The returning velocity is a constant multiple of the incoming one. Integrating from the undisturbed state gives the same ratio for displacement. Matching b to 1 kg/s absorbs the whole pulse.",
        math:"v_r=r v_i,\\qquad r=(Z-b)/(Z+b)"},
      {text:"At 3 kg/s the reflected pulse is inverted with half the height. Both waves occupy the same string, so one quarter of the incident energy returns and three quarters becomes heat.",
        math:"r=-\\tfrac12,\\qquad E_{\\rm heat}/E_i=1-r^2=\\tfrac34"},
    ],
    verify:"The damper dissipates b(vᵢ + vᵣ)². Dividing by the incident power Z vᵢ² wherever it is nonzero gives 4bZ/(b + Z)². This goes to zero both for a free end and for the rigid limit.",
  },
  sections:[
    {title:'Follow a crest, then follow one particle',steps:[
      {text:'Label a material point on a stretched string by its undisturbed horizontal coordinate x. A graph of y against x at one time gives the shape. Fix x instead and y records the motion of one point. In a small transverse wave the material moves mainly up and down while the pattern travels along the string.'},
      {text:'A shape F traveling right without changing form is F(x − ct) for c positive. To follow a particular feature keep its argument fixed. As time increases, the same feature must appear farther to the right.',math:String.raw`x-ct=\text{constant}\quad\Rightarrow\quad dx/dt=c`},
      {text:'For a sinusoid, wavelength λ measures one spatial repeat and period T measures one time repeat. The wavenumber k is phase change per meter and angular frequency ω is phase change per second.',math:String.raw`\begin{aligned}y(x,t)&=A\cos(kx-\omega t+\phi)\\k&=2\pi/\lambda,\quad \omega=2\pi/T\\c&=\omega/k=f\lambda\end{aligned}`},
      {text:'A partial derivative changes one variable while holding the other fixed. Differentiate at fixed x to obtain the material velocity. For a right-going feature, a positive spatial slope implies downward motion at that instant.',math:String.raw`v_y=\frac{\partial y}{\partial t}=-c\frac{\partial y}{\partial x}`},
      {text:'For a left-going wave F(x + ct), the sign changes to positive. A particle at a smooth passing crest is instantaneously at rest vertically even though the crest keeps moving.'},
    ]},
    {title:'Take a short piece of the string',steps:[
      {text:'Use a thin, flexible string of constant linear mass density μ under nearly constant tension S. Neglect bending stiffness, gravity along the transverse direction and damping. Assume the slope magnitude is small enough that a tangent’s vertical component is approximately its slope.'},
      {text:'Pull the endpoints of a short element outward along the two local tangents. The two transverse components act in opposite reference directions, so their difference supplies the net transverse force.',math:String.raw`\mu\,\Delta x\,y_{tt}\approx S\,[y_x(x+\Delta x,t)-y_x(x,t)]`},
      {text:'Here a subscript x denotes a spatial derivative and tt denotes two time derivatives at fixed position. Divide by the segment length and let it shrink. Spatial curvature determines local acceleration.',math:String.raw`y_{tt}=\frac{S}{\mu}y_{xx}`},
      {text:'For either traveling form, taking two time derivatives introduces a factor c² relative to the two spatial derivatives. Comparing gives wave speed. One newton divided by kg/m has units of m²/s².',math:String.raw`c=\sqrt{\frac{S}{\mu}}`},
      {text:'In this ideal model, doubling the source frequency leaves c unchanged and halves the wavelength. A real stiff line can transmit different frequencies at different speeds. A visibly spreading pulse is a reason to revisit the idealization.'},
    ]},
    {title:'Follow energy through a section',steps:[
      {text:'At a cut, the string to the left pulls the right-hand portion with transverse component approximately −S times the slope. Multiply by the vertical velocity to obtain power delivered toward increasing x. A left-going wave therefore carries negative signed power.',math:String.raw`P_{+x}=-S\,y_x y_t`},
      {text:'For one right-going wave substitute yₜ = −cyₓ. Define the characteristic impedance Z as tension divided by propagation speed. It has units of kg/s.',math:String.raw`P_{+x}=Z y_t^2,\qquad Z=\frac{S}{c}=\mu c`},
      {text:'The transverse velocity of a sinusoid has amplitude Aω. Its square averages to half its peak value. For a finite pulse, integrate the actual squared particle velocity over the entire passage instead.',math:String.raw`\bar P=\tfrac12 Z A^2\omega^2,\qquad E_{\rm pulse}=Z\int y_t^2\,dt`},
      {text:'In one period a single rightward sinusoidal wave advances one wavelength. Its energy pattern travels at the same speed on this ideal string. The energy carried past a fixed mark in that period equals the energy occupying one wavelength.',math:String.raw`E_{\lambda}=\bar P T=\frac{\bar P}{f}`},
      {text:'These power and energy relations describe a single traveling component. For overlapping incident and reflected waves return to the signed force–velocity product or subtract the separate directional powers.'},
    ]},
    {title:'What happens at a splice?',steps:[
      {text:'Join two strings with the same tension at a massless flexible knot. For a wave arriving from the left, let r and q be reflected and transmitted displacement amplitudes divided by incident amplitude. Include a negative sign for inversion.'},
      {text:'The displacement must agree at the knot. A massless knot also requires zero net transverse force. Because the returning slope has the opposite sign for a given time history, the second equation uses a difference.',math:String.raw`1+r=q,\qquad Z_1(1-r)=Z_2q`},
      {text:'Eliminating q gives the reflection ratio. A higher second impedance gives an inverted reflection. Identical impedances produce no return even though the line has a visible joint. At a rigid clamp the total displacement must vanish at every instant. The reflected displacement there must cancel the incident one.',math:String.raw`r=\frac{Z_1-Z_2}{Z_1+Z_2},\qquad q=\frac{2Z_1}{Z_1+Z_2}`},
      {text:'For the same pulse shape in time, the reflected energy fraction is r². Transmitted energy also depends on the new impedance. The two fractions add to one at this lossless knot.',math:String.raw`r^2+\frac{Z_2}{Z_1}q^2=1`},
    ]},
  ],
  worked:[
    {title:'Read a minus sign from motion',prompt:'A wave has displacement 3.00 mm times cos(2πx/0.800 + 2π × 5.00t), with x in meters and t in seconds. Find its signed propagation velocity and the largest vertical speed of a material point.',steps:[
      {text:'The phase increases with time at fixed x. To keep a crest at the same phase, x must decrease. One spatial repeat travels in 0.200 s.',math:String.raw`v_{\rm pattern}=-(0.800)(5.00)\,\mathrm{m/s}=-4.00\,\mathrm{m/s}`},
      {text:'At fixed x, differentiate the cosine with respect to time. The largest magnitude is Aω = 0.00300 × 10π m/s, or about 0.09425 m/s.'},
    ],check:'The ratio of maximum particle speed to pattern speed is kA ≈ 0.0236, also the maximum slope. The small-slope approximation is plausible.'},
    {title:'Estimate power in a test cord',prompt:'A long test cord has tension 64.0 N and mass per length 0.0100 kg/m. It carries one rightward sinusoid of amplitude 2.00 mm at 50.0 Hz. Find the wavelength and mean power.',steps:[
      {text:'The wave speed is 80.0 m/s, so one 0.0200 s cycle occupies 1.60 m. The characteristic impedance is 0.800 kg/s.'},
      {text:'The vertical velocity amplitude is approximately 0.6283 m/s. Squaring and averaging gives the mean transmitted power.',math:String.raw`\bar P=\tfrac12(0.800)(0.00200)^2(100\pi)^2\,\mathrm W\approx0.1579\,\mathrm W`},
    ],check:'Doubling amplitude at fixed frequency and tension would quadruple power and leave the wavelength unchanged within the linear model.'},
    {title:'Compare reflected height and energy',prompt:'A pulse moves from a string into a second string of four times the linear density at equal tension. The ideal knot has negligible mass. Find the reflected and transmitted displacement ratios and their energy shares.',steps:[
      {text:'The second wave travels half as fast. Since Z = S/c, its impedance is twice the first. Displacement continuity gives q = 1 + r. Transverse force balance at the massless knot also requires 1 − r = 2q. Use both equations to find the ratios.',math:String.raw`r=\frac{1-2}{1+2}=-\tfrac13,\qquad q=1+r=\tfrac23`},
      {text:'One ninth of the incident energy returns. The transmitted fraction is twice the square of 2/3, or eight ninths. The pulse is shorter in space on the slower string but lasts the same time at a fixed sensor.'},
    ],check:'Squaring only the two height ratios gives 5/9 in total. The missing factor is the impedance of the second medium.'},
    {title:'Which way does energy cross the sensor location?',prompt:'On a uniform line, two small transverse waves travel in opposite directions. At one instant a sensor reads upward material velocity +0.300 m/s and spatial slope +0.00200, with x positive right. Tension is 50.0 N and mass per length is 0.0200 kg/m. Infer both contributions to the vertical velocity and the signed instantaneous power flowing right. Ignore loss and dispersion.',steps:[
      {text:'The wave speed is 50.0 m/s and impedance Z = S/c is 1.00 kg/s. Call the vertical velocities contributed by rightward and leftward waves u and w. Displacements add, so their time derivatives add too.',math:String.raw`u+w=y_t=0.300\,\mathrm{m/s}`},
      {text:'The two directions relate slope to velocity with opposite signs. The rightward contribution to slope is −u/c and the leftward contribution is w/c.',math:String.raw`-u+w=c\,y_x=0.100\,\mathrm{m/s}`},
      {text:'Adding the equations gives w = +0.200 m/s. Subtraction gives u = +0.100 m/s. Both contribute upward velocity here even though their patterns move in opposite directions.'},
      {text:'The signed force–velocity product measures the net flow. More power crosses the cut toward the left at this instant.',math:String.raw`P_{+x}=-S y_x y_t=-0.0300\,\mathrm W`},
    ],check:'Subtract the directional powers. Z(u² − w²) = 0.0100 − 0.0400 = −0.0300 W. Treating the total material speed as a single rightward wave would even predict the wrong direction.'},
  ],
  practice:[
    {kind:'number',label:'Signed pattern velocity',unit:'m/s',value:30,abs:0.05,
      prompt:'A displacement wave has the phase below, with x in meters and t in seconds. Find the signed propagation velocity, positive toward increasing x.',
      math:String.raw`\Phi=4\pi x-120\pi t+0.70`,
      hint:'Differentiate the phase along a crest where its value stays fixed.',
      slips:[{value:-30,feedback:'If time increases, which way must x change to keep the negative time term balanced?'}],
      solution:[
        {text:'The constant phase offset drops out. A fixed phase requires 4π dx/dt − 120π = 0.'},
        {text:'The ratio gives +30.0 m/s, toward increasing x.'},
      ],check:'The wavelength is 0.50 m and the frequency is 60 Hz. Their product confirms the speed.'},
    {kind:'number',label:'Signed transverse velocity',unit:'m/s',value:0.6,abs:0.002,
      prompt:'A pulse travels right without changing form at 24.0 m/s. At one instant a marked string element sits on a segment with slope −0.0250. Up is positive. Find that element’s vertical velocity.',
      hint:'A fixed shape moving right replaces the present value with the value just to its left. Is that higher or lower?',
      slips:[{value:-0.6,feedback:'This sign would suit a wave moving left with the same slope. Check the time derivative of F(x − ct).'}],
      solution:[
        {text:'Use the right-going relation between time derivative and spatial derivative.',math:String.raw`y_t=-cy_x=-(24.0)(-0.0250)\,\mathrm{m/s}`},
        {text:'The element rises at +0.600 m/s. Its motion is transverse while the pulse travels horizontally.'},
      ],check:'Over 1 ms the first-order local prediction is an upward movement of 0.60 mm.'},
    {kind:'number',label:'Tension',unit:'N',value:72,abs:0.1,
      prompt:'Two detectors 3.00 m apart record the same traveling feature 50.0 ms apart on a uniform string of mass 20.0 g per meter. Assuming negligible dispersion and a direct path, what tension is implied?',
      hint:'Convert both the time interval and linear density before evaluating μc².',
      slips:[{value:1.2,feedback:'That numerical product μc gives characteristic impedance. Tension requires another factor of wave speed.'}],
      solution:[
        {text:'The feature travels 3.00 m in 0.0500 s, so c = 60.0 m/s. Linear density is 0.0200 kg/m.'},
        {text:'Rearrange the wave speed law to get S = 0.0200 × 60.0² = 72.0 N.'},
      ],check:'A fourfold rise in tension would halve the direct transit time if density stayed fixed.'},
    {kind:'number',label:'Mean transmitted power',unit:'W',value:0.02*Math.PI**2,abs:0.001,
      prompt:'A single right-going sinusoid has peak-to-peak displacement 8.00 mm and frequency 25.0 Hz. The string carries tension 80.0 N with linear density 0.0125 kg/m. Find the average power.',
      hint:'The amplitude is half the peak-to-peak distance. Convert ordinary frequency to angular frequency.',
      slips:[{value:0.08*Math.PI**2,feedback:'Using the full peak-to-peak excursion as amplitude makes the power four times too large.'},{value:0.04*Math.PI**2,feedback:'This is the peak power. Average the squared oscillating velocity over a cycle.'}],
      solution:[
        {text:'Wave speed is 80.0 m/s, giving Z = 1.00 kg/s. The velocity amplitude is 0.00400 × 50π = 0.200π m/s.'},
        {text:'Half the impedance times the squared velocity amplitude is 0.1974 W.'},
      ],check:'Halve the amplitude at the same frequency. The mean power falls to one quarter. Doubling the frequency at that smaller amplitude restores the original power.'},
    {kind:'choice',prompt:'A small transverse pulse travels from a heavy string into a lighter one. Tension is the same and the junction is massless and lossless. Which prediction follows for every such pair of strings?',
      options:[
        {text:'The reflected displacement reverses sign at the junction.',feedback:'The propagation direction reverses for any reflection. The displacement sign depends on the impedance ratio.'},
        {text:'The transmitted pulse has greater amplitude but less energy.',feedback:'The lower second impedance permits a larger displacement with a smaller energy share.'},
        {text:'The reflected and transmitted pulses share the energy equally.',feedback:'The energy shares sum to one, but their ratio depends on the two impedances. Equal shares require a particular impedance ratio.'},
      ],correct:1,hint:'Order the impedances using Z = √(Sμ). Then inspect the transmitted amplitude and energy ratios separately.',
      solution:[
        {text:'The lighter line has lower impedance. The reflection ratio is positive, so displacement continuity gives q = 1 + r greater than one.'},
        {text:'A nonzero reflected energy leaves less than the incident energy for transmission. The factor Z₂/Z₁ multiplying q² accounts for this.'},
      ],check:'As the second impedance approaches zero, the first line approaches a free end. The junction displacement can nearly double while almost all the energy returns.'},
  ],
  assignment:{
    title:'Audit the return from a spliced line',
    brief:'A sensor 3.00 m before an ideal massless splice records a rightward pulse of height 4.00 mm and its first inverted return of height −1.00 mm. Their leading edges are 0.120 s apart. The first string has mass per length 0.0200 kg/m. Both strings carry the same tension. A second sensor 4.50 m beyond the splice reports the transmitted leading edge 0.213 ± 0.001 s after the original incident edge at the first sensor. Use synchronized clocks as the initial hypothesis to test. Assume no other returns and negligible damping. Treat all other data as exact. At a fixed point the incident pulse is A[1 − cos(2πt/D)]/2 from 0 to D = 0.0500 s and zero elsewhere.',
    deliverables:[
      'Infer both wave speeds, the common tension and the second linear density from the first sensor alone. Predict transmitted displacement height.',
      'Differentiate the pulse history and integrate power over the passage. Give the incident, reflected and transmitted energies and check their sum.',
      'Compare the predicted second arrival with the stated timing interval. Suggest a new timing measurement that could distinguish clock offset from a wrong second-line wave speed.',
    ],
    review:[
      {text:'The incident edge travels 3.00 m to the splice before the reflected edge travels 3.00 m back. The round trip takes 0.120 s, giving c₁ = 50.0 m/s. Then S = μ₁c₁² = 50.0 N and Z₁ = μ₁c₁ = 1.00 kg/s. The signed reflection ratio is −0.250. At the splice q = 1 + r = 0.750, giving a transmitted height of 3.00 mm. The force equation gives Z₂/Z₁ = (1 − r)/(1 + r) = 5/3. Under equal tension, c₂/c₁ = Z₁/Z₂. Thus c₂ = 30.0 m/s and μ₂ = S/c₂² ≈ 0.05556 kg/m.'},
      {text:'The derivative has sine amplitude Aπ/D. The integral of the sine squared over this interval is D/2. With A in meters, the incident energy is about 1.5791 mJ.',math:String.raw`E_i=\frac{Z_1 A^2\pi^2}{2D}`},
      {text:'The reflected share is 1/16, about 0.09870 mJ. The transmitted share is 15/16, about 1.48044 mJ. Adding the two positive amounts recovers the incident energy within rounding.'},
      {text:'The sensor-to-splice time is 0.060 s. Another 0.150 s gives a predicted arrival at 0.210 s, outside 0.212 to 0.214 s. One incompatible measurement does not identify the cause. Use two downstream detectors on a common clock with a known separation. With detectors 1.50 m apart the inferred speed predicts a delay of 0.0500 s. This difference cancels a common clock offset. Agreement would support the speed estimate. A separate common timing pulse could then test the clock offset directly.'},
    ],
  },
  readings:[
    {title:'Oregon State University, reflection and transmission at a junction',url:'https://sites.science.oregonstate.edu/portfolioswiki/courses_lecture_wvlec_wvlecsreftran.html',lookFor:'Relate the two boundary conditions to a connected rope and a force balance. Track whether a reflection ratio describes force or displacement.'},
    {title:'OpenStax University Physics I, 16.2 Mathematics of Waves',url:'https://openstax.org/books/university-physics-volume-1/pages/16-2-mathematics-of-waves',lookFor:'Follow the time derivative at a fixed point and distinguish it from the propagation velocity.'},
    {title:'OpenStax University Physics I, 16.3 Wave Speed on a Stretched String',url:'https://openstax.org/books/university-physics-volume-1/pages/16-3-wave-speed-on-a-stretched-string',lookFor:'Locate the two endpoints whose tension components determine the transverse acceleration.'},
    {title:'OpenStax University Physics I, 16.4 Energy and Power of a Wave',url:'https://openstax.org/books/university-physics-volume-1/pages/16-4-energy-and-power-of-a-wave',lookFor:'Check which amplitude is squared in the average power of one traveling sinusoid.'},
  ],
} satisfies Week
