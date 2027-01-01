import {math,opening,prepare} from './prepare'
import {drawing,arrow,path,circle,label,ink,gray,red,wash} from '../../figures/Ink'

export const direction=opening('physics2','projection',1,prepare(
  'Choose a unit direction before projecting',
  'A probe axis runs from (1, 1) to (6, 13). Subtract the start from the end, then divide by the length. A dot product with that unit direction gives a signed component.',
  math`\hat{\mathbf u}=\frac{(5,12)}{13},\qquad (4,-6)\cdot\hat{\mathbf u}=-4`,
  'The result is negative because the vector points largely against the probe. Reversing the probe would flip the sign while leaving the vector alone.',
  'With the same probe orientation, what component of (−13, 26) N lies along its positive axis?',
  'Signed component','N',19,
  'Multiply each component by the corresponding component of (5/13, 12/13) and add.',
  'The first product gives −5 N, the second +24 N. Their sum is +19 N.',
  'A projection onto a unit axis cannot exceed the original magnitude, here about 29.1 N.'
))
export const distance=opening('physics2','inverse-square',2,prepare(
  'Compare inverse squares without finding the constant',
  'Two observations obey F = A/r² with A fixed. Divide the new force by the old one. The unknown source factor cancels.',
  math`\frac{F_2}{F_1}=\left(\frac{r_1}{r_2}\right)^2`,
  'Halving the separation multiplies the force by four. If the source factor changes too, multiply by its new-to-old ratio separately.',
  'The magnitude is 24 N at 3 m. The separation increases to 6 m and the source factor triples. Find the new magnitude.',
  'Force','N',18,
  'Doubling the separation puts a factor of four in the denominator. Treat the source change independently.',
  'The ratio is 3 × (3/6)² = 3/4. The new force is 18 N.',
  'Tripling the source cannot quite compensate for the larger separation.'
))
export const element=opening('physics2','line-charge',3,{
  ...prepare(
    'Turn a charge per length into a charge element',
    'A quarter-circle wire of radius R carries a uniform line density λ. A short arc subtends dθ radians. Its length is R dθ, so multiplying by λ gives the small charge to use in a field integral.',
    math`\begin{aligned}dq&=\lambda R\,d\theta\\Q&=\int_0^{\pi/2}\lambda R\,d\theta=\lambda R\pi/2\end{aligned}`,
    'At R = 0.10 m and λ = 4 nC/m, the arc holds 0.20π nC. Its field contributions can point in different directions. Resolve each contribution before integrating a component.',
    'A new wire spans 0 ≤ θ ≤ π/3 at R = 0.20 m. Its density is (6 cos θ) nC/m. Write dq first, then find the total charge.',
    'Charge','nC',1.2*Math.sin(Math.PI/3),
    'Multiply the density by 0.20 dθ. Integrate the cosine over the given angle range in radians.',
    'The element is 1.2 cos θ dθ nC. At the two ends, 1.2 sin θ gives about 1.0392 nC and 0 nC. The difference is 1.0392 nC.',
    'Using the maximum density everywhere gives an upper bound of 0.4π nC, above this result.'
  ),
  figure:drawing('A short piece of the quarter circle',
    'A wire spans the first quadrant from the positive x-axis to the positive y-axis. Two radii of length R isolate a short arc at angle θ with angular width dθ.',194,<>
      {arrow(62,157,265,157,ink,true,1.3)}{arrow(62,157,62,12,ink,true,1.3)}
      {path('M193 157A131 131 0 0 0 62 26',6,gray)}
      {path('M62 157L162.35 72.80A131 131 0 0 0 146.20 56.65Z',1.4,ink,wash)}
      {path('M162.35 72.80A131 131 0 0 0 146.20 56.65',7,red)}
      {path('M110 157A48 48 0 0 0 98.77 126.15',1.4)}
      {path('M155 64L203 32H239M132 98L218 107H240',1.15)}
      {circle(62,157,3,ink)}{label(118,143,'θ')}{label(119,85,'R')}
      {label(249,37,'short arc',red,'start')}{label(249,112,'angle dθ',ink,'start')}
      {label(46,22,'y')}{label(268,178,'x')}{label(46,178,'O')}
    </>)
})
export const normal=opening('physics2','normal-component',3,prepare(
  'Distinguish a normal from a tangent',
  'A flat patch faces along +y. The field (5, −2, 4) has only one component through the patch. The two tangent components slide along its face.',
  math`(5,-2,4)\cdot(0,1,0)=-2`,
  'For a uniform field, multiplying this signed projection by the area gives flux. Reversing the normal changes the sign.',
  'A 3 m² patch has normal along −y. A uniform velocity is (1, 4, −2) m/s. Find the signed volume flow in the chosen direction.',
  'Volume flow','m³/s',-12,
  'The unit normal is (0, −1, 0). Which velocity component points through the surface?',
  'The projected velocity is −4 m/s. Multiplying by 3 m² gives −12 m³/s.',
  'A negative reading means the net passage is opposite the chosen normal.'
))
export const cylinder=prepare(
  'Separate the caps from the side',
  'Unroll the side of a cylinder of radius r and length L. Its rectangle has height L and width equal to the circumference. Each flat cap is a disk.',
  math`A_{\mathrm{side}}=2\pi rL,\qquad A_{\mathrm{cap}}=\pi r^2`,
  'A purely radial vector field measured from the cylinder axis runs tangent to both caps. With that field, only the side contributes to the flux.',
  'A purely radial flow crosses a coaxial cylinder of radius 0.25 m and length 2 m. What area carries the outward flux?',
  'Area','m²',Math.PI,
  'Use the circumference times the length. The cap normals are axial.',
  'The side area is 2π × 0.25 × 2 = π m², about 3.142 m².',
  'Doubling only the length would double the relevant area.'
)
export const gradient=prepare(
  'Hold the transverse coordinate fixed',
  'For a surface f(x,y) = 3x² − 2xy, the slope along x uses a cut with y constant. The slope along y uses a different cut.',
  math`\nabla f=(6x-2y,-2x)`,
  'At (2, 1) these slopes are 10 and −4. The gradient points uphill. Its negative points toward the steepest local decrease.',
  'For g(x,y) = x² + 5xy, what is the x component of −∇g at (−1, 2)?',
  'Signed component','',-8,
  'Treat y as fixed while differentiating. Apply the minus sign to the entire result.',
  'The x derivative is 2x + 5y = −2 + 10 = 8. Its negative is −8.',
  'A small increase in x raises g there. A direction of steepest descent therefore has a negative x component.'
)
export const gap=prepare(
  'Convert a plate area and a gap',
  'An overlap of 600 mm² and a gap of 0.20 mm involve different powers of the length conversion. Write each in SI before dividing.',
  math`\frac{600(10^{-3})^2}{0.20(10^{-3})}\,\mathrm m=3\ \mathrm m`,
  'Area divided by gap has units of length. When a permittivity in farads per meter multiplies this ratio, the product is in farads.',
  'Divide an overlap of 48 mm² by a gap of 80 µm. Give the result in meters.',
  'Area divided by gap','m',.6,
  'One square millimeter and one micrometer each bring a numerical factor of 10⁻⁶ when converted to their SI units.',
  'The quotient is (48 × 10⁻⁶ m²)/(80 × 10⁻⁶ m) = 0.60 m.',
  'Holding the area fixed and halving the gap would double the quotient.'
)
export const signedRate=prepare(
  'Find the net charge past a section',
  'Take the positive current direction as marked on the wire. A constant +3 mA passes for 2 s, then −1 mA for 3 s. Treat current as signed charge per time.',
  math`Q=\int I\,dt=3(2)-1(3)=3\ \mathrm{mC}`,
  'A current in the opposite direction subtracts from the net transport. The unsigned amount that crossed the section was 9 mC.',
  'A constant −4 mA flows for 0.5 s, then +6 mA for 0.25 s. Find the net charge in the positive reference direction.',
  'Net charge','mC',-.5,
  'Each rectangle on the current–time plot has units of mA·s, or mC.',
  'The first interval contributes −2 mC and the second +1.5 mC. Together they give −0.5 mC.',
  'The smaller current persists for twice as long and dominates the sign.'
)
export const logarithm=prepare(
  'Solve for an elapsed time',
  'A temperature difference decays from 12 K toward zero with a 3 s time constant. When it has fallen to 2 K, its remaining fraction is 1/6.',
  math`e^{-t/3}=\tfrac16\quad\Rightarrow\quad t=3\ln6\ \mathrm s`,
  'Time appears in an exponent, so a natural logarithm isolates it. Divide the two temperature differences before taking that logarithm.',
  'A deviation obeys d(t) = d₀ exp(−t/4) with t in seconds and d₀ positive. How long does it take to remove 80% of the deviation?',
  'Elapsed time','s',4*Math.log(5),
  'What fraction of the deviation remains after removing 80%?',
  'The fraction left is 0.20. The time is −4 ln(0.20) = 4 ln 5 s, about 6.438 s.',
  'At one time constant roughly 37% remains, so this must take longer than 4 s.'
)
export const cross=prepare(
  'Set the order of a cross product',
  'In a right-handed xyz frame the ordered pairs xy, yz and zx give the third positive axis. Reversing a pair reverses the result. Parallel vectors contribute zero.',
  math`(2\hat{\mathbf y})\times(3\hat{\mathbf x})=-6\hat{\mathbf z}`,
  'Doubling either factor doubles the result. Reversing both vectors leaves the product unchanged.',
  'Let a = (3, 0, 0) and b = (2, −4, 0). Find the signed z component of a × b.',
  'Component','',-12,
  'Only the component of b perpendicular to a contributes. Use the order x then y.',
  'The z component is aₓbᵧ − aᵧbₓ = 3(−4) − 0(2) = −12.',
  'Swapping the factors would produce +12.'
)
export const circuit=prepare(
  'Integrate along a circular path',
  'Walk counterclockwise around a circle of radius 2 m. A flow has constant tangential speed 3 m/s in your direction. Multiply the component along the path by each arc length.',
  math`\oint\mathbf v\cdot d\boldsymbol\ell=3(2\pi)(2)=12\pi\ \mathrm{m^2/s}`,
  'A radial component makes no contribution. Reversing the circuit changes the sign of the integral.',
  'Follow a circle clockwise against a counterclockwise flow of 2 m/s tangent everywhere. The radius is 0.50 m. Find the signed circulation.',
  'Circulation','m²/s',-2*Math.PI,
  'Use the full circumference and the component along the chosen direction of travel.',
  'The circumference is π m and the tangential component is −2 m/s. The circulation is −2π m²/s, about −6.283 m²/s.',
  'Adding a purely radial velocity would leave the value unchanged.'
)
export const flux=prepare(
  'Measure the angle from the face normal',
  'A flat window of area 3 m² faces a uniform field of 4 T. The field makes 60° with the chosen normal. The component through the window is 2 T.',
  math`\Phi=BA\cos\theta=6\ \mathrm{Wb}`,
  'For an angle measured from the plane itself use the complementary angle. A field in the plane gives zero flux.',
  'A uniform 0.8 T field makes 120° with the positive normal of a 0.25 m² loop. Find the signed magnetic flux.',
  'Flux','Wb',-.1,
  'Cosine is negative between 90° and 180°.',
  'The flux is 0.8 × 0.25 × (−0.5) = −0.10 Wb.',
  'The absolute value is below the maximum of 0.20 Wb.'
)
export const components=prepare(
  'Add perpendicular sinusoidal components',
  'A signal contains 3 cos θ and 4 sin θ. The cosine subtraction identity combines them into one shifted cosine.',
  math`3\cos\theta+4\sin\theta=5\cos(\theta-\phi)`,
  'Match coefficients to get cos φ = 3/5 and sin φ = 4/5. The amplitude is the hypotenuse of a right triangle because the two waves differ by a quarter cycle.',
  'A voltage equals 5 cos θ − 12 sin θ volts. Find its peak magnitude over a cycle.',
  'Peak magnitude','V',13,
  'Use both coefficients as perpendicular components. A negative sign affects phase.',
  'The peak is √(5² + 12²) = 13 V.',
  'At θ = 0 the voltage is only 5 V. The peak occurs at another phase.'
)
export const average=prepare(
  'Distinguish the mean square from the peak',
  'A sinusoid of peak value 6 has zero mean over a period. To find its mean square, square each reading before taking the average.',
  math`36\cos^2\theta=18+18\cos(2\theta)`,
  'The second term averages to zero over a full cycle. The mean square is 18, and its square root is the RMS value.',
  'A sinusoidal field has a peak of 10 V/m and no constant offset. Find its RMS value over one full period.',
  'RMS field','V/m',Math.sqrt(50),
  'The average of cosine squared is one half. Take the square root after averaging.',
  'The mean square is 100/2 = 50 (V/m)². Its square root is about 7.071 V/m.',
  'A genuine oscillation spends most of the period below its peak magnitude.'
)
export const reciprocal=prepare(
  'Keep a sign when solving for a reciprocal',
  'Two signed distances satisfy 1/a + 1/b = 1/f. For f = 10 cm and a = 6 cm subtract the reciprocal of a before inverting.',
  math`\frac1b=\frac1{10}-\frac16=-\frac1{15}\ \mathrm{cm^{-1}}`,
  'The result is b = −15 cm. Subtracting the distances directly would have lost both the scale and the sign.',
  'In the same relation take f = −12 cm and a = 24 cm. Find b with its sign.',
  'Distance b','cm',-8,
  'Compute −1/12 − 1/24, then invert the signed result.',
  'The reciprocal is −3/24 cm⁻¹. The distance is −8 cm.',
  'Substitution gives 1/24 − 1/8 = −1/12 in inverse centimeters.'
)
export const pathLength=prepare(
  'Count each transit of a gap',
  'A reflected beam crosses a gap twice. Moving the mirror 75 nm along the beam changes the air path by 150 nm. Treat the air index as one and take the wavelength as 600 nm.',
  math`|\Delta\phi|=2\pi\frac{150}{600}=\frac{\pi}{2}`,
  'Use the path difference in the numerator. A constant reflection phase cancels when comparing the same mirror before and after a small translation.',
  'A 500 nm beam reflects normally from a mirror in air. The mirror moves 100 nm along the beam. Find the magnitude of the phase change.',
  'Phase change','rad',.8*Math.PI,
  'Include the outgoing and returning segments before dividing by wavelength.',
  'The change in path is 200 nm. The phase change is 2π × 200/500 = 0.8π rad, about 2.513 rad.',
  'Moving the mirror one quarter wavelength would change the phase by π.'
)
export const pitch=prepare(
  'Convert spatial repetition into frequency',
  'An equally spaced pattern advances 0.24 m each second. Each repeat occupies 3 mm. Use one unit of length for both quantities.',
  math`f=\frac{240\ \mathrm{mm/s}}{3\ \mathrm{mm}}=80\ \mathrm{Hz}`,
  'This counts complete repeats per second. A detector counting both edges of each bright band could report twice as many events.',
  'A pattern with 0.40 mm pitch travels at 0.60 m/s. What frequency does a stationary sensor see if one period corresponds to a full pitch?',
  'Frequency','Hz',1500,
  'Express the travel speed in millimeters per second, then divide by the pitch.',
  'The pattern travels 600 mm/s, so the frequency is 600/0.40 = 1500 Hz.',
  'The reciprocal period is consistent with traveling 0.40 mm in about 0.667 ms.'
)
