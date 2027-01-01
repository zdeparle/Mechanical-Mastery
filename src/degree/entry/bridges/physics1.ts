import {math,opening,prepare} from './prepare'

export const power=opening('physics1','power-rule',1,prepare(
  'Read a tangent from a polynomial',
  'A stylus follows x = 6 − 5t + t³, in mm for time in seconds. A constant position offset contributes no velocity. For a power tⁿ, bring n down and reduce the exponent by one.',
  math`\begin{aligned}v&=\frac{dx}{dt}=-5+3t^2\\a&=\frac{dv}{dt}=6t\end{aligned}`,
  'At 1 s the stylus travels toward decreasing x at 2 mm/s. Its acceleration is +6 mm/s². The signs differ because the stylus is slowing down at this instant.',
  'With the same units, let x = 8 + 3t² − 2t³. Find the signed velocity at 2 s.',
  'Velocity','mm/s',-12,
  'Differentiate each power first. The constant 8 makes no contribution.',
  'The velocity is 6t − 6t². Substituting t = 2 gives 12 − 24 = −12 mm/s.',
  'At 1 s the velocity vanishes. Just after 1 s the negative quadratic term dominates.'
))
export const accumulate=opening('physics1','position',1,prepare(
  'Rebuild position from velocity',
  'At t = 0, a cart is at x = −3 m. Its velocity is v = (2t + 1) m/s, where t counts seconds. A primitive reverses differentiation. Raise the power of t by one, then divide by the new power.',
  math`\begin{aligned}\Delta x&=\int_0^2(2t+1)\,dt\\&=[t^2+t]_0^2=6\ \mathrm m\end{aligned}`,
  'Position equals starting position plus displacement. The final reading is +3 m. As a check, the average of the two endpoint velocities works here because velocity is linear in time.',
  'At t = 0, a second cart is at x = +4 m. Its velocity is v = (3t² − 2) m/s for t in seconds. Where is it at t = 2 s?',
  'Final position','m',8,
  'Start with the primitive t³ − 2t. What does its endpoint difference measure?',
  'The displacement is (8 − 4) − 0 = 4 m. Add the initial 4 m to obtain 8 m.',
  'A constant can shift every position reading by the same amount without changing any velocity.'
))
export const components=opening('physics1','components',2,prepare(
  'Build a direction from two offsets',
  'From a point on a chart, a guide runs 5 cm left and 12 cm down. With right and up positive, its direction has two negative components. Divide by the 13 cm length to express direction alone.',
  math`\hat{\mathbf u}=\frac{(-5,-12)}{\sqrt{5^2+12^2}}=\frac{(-5,-12)}{13}`,
  'Multiply this unit vector by the speed for a velocity along the guide. At 26 cm/s the components are −10 and −24 cm/s.',
  'A robot heads along a line from the origin to (−7, 24) m at 5 m/s. What is its x component?',
  'Horizontal velocity','m/s',-1.4,
  'Keep the sign of the horizontal offset. Divide it by the straight-line distance to get a direction cosine.',
  'The offset length is 25 m, so the x component is 5(−7/25) = −1.4 m/s.',
  'The other component is +4.8 m/s. Their squares add to 25 m²/s².'
))
export const delta=opening('physics1','velocity-change',3,prepare(
  'Subtract velocities with a sign',
  'Right is positive. A carriage initially moves left at 6 m/s, then moves right at 2 m/s after 4 s. Subtract the full initial velocity, including its sign.',
  math`\bar a=\frac{2-(-6)}{4}=2\ \mathrm{m/s^2}`,
  'A positive average acceleration says the final velocity is farther to the right on the number line. It does not say how the speed changed at every instant.',
  'A 2 kg carriage changes velocity from +3 to −5 m/s over 2 s. Find its mean net force along the rail.',
  'Mean force','N',-8,
  'First calculate (final velocity − initial velocity) divided by elapsed time. Multiply by mass.',
  'The average acceleration is −8/2 = −4 m/s². At constant mass the average net force is 2(−4) = −8 N.',
  'A leftward impulse changes the momentum by −16 kg·m/s.'
))
export const roots=prepare(
  'Choose the crossing the question asks for',
  'A rising ball returns to a marker when its height relative to that marker is zero. A model in meters and seconds gives y = −5t² + 20t − 15.',
  math`-5(t-1)(t-3)=0`,
  'The ball passes the marker at 1 s and 3 s. The velocity 20 − 10t is positive on the first pass and negative on the second. A positive time alone does not select a crossing.',
  'For y = −5t² + 25t − 20, at what time does the ball cross y = 0 while descending?',
  'Crossing time','s',4,
  'Find both roots or factor out −5. Then ask which root has negative vertical velocity.',
  'The factors are (t − 1)(t − 4). At 4 s the derivative 25 − 10t is −15 m/s.',
  'The roots straddle the peak at 2.5 s.'
)
export const eliminate=prepare(
  'Cancel an internal interaction',
  'Two blocks of 2 kg and 3 kg move together on a smooth level rail. A 20 N push acts on the lighter one. Let C be its push on the heavier one. Choose rightward positive for both.',
  math`\begin{aligned}20-C&=2a\\ C&=3a\end{aligned}`,
  'Adding the two equations removes C. The acceleration is 4 m/s² and C = 12 N. The two contact forces belong to different bodies.',
  'A 30 N push on a 4 kg block drives a 6 kg block in front. They stay together on a smooth level rail. What is the force magnitude at contact?',
  'Contact force','N',18,
  'Divide the external force by the combined mass. Which horizontal force accelerates the front block?',
  'Both blocks accelerate at 30/10 = 3 m/s². The 6 kg front block needs 18 N.',
  'The remaining 12 N of net force accelerates the rear 4 kg block.'
)
export const decay=prepare(
  'Read a decay time from a logarithm',
  'A speed falls as v₀ exp(−t/τ), with τ = 4 s. Divide by the initial speed before taking the natural logarithm. A logarithm acts on a dimensionless ratio.',
  math`\frac{v}{v_0}=\frac12\quad\Rightarrow\quad t=4\ln2\ \mathrm s`,
  'The half-speed time is about 2.77 s. A fraction below one has a negative logarithm. The minus sign in the exponent gives a positive elapsed time.',
  'For τ = 2 s, how long before the speed falls to one quarter of its initial value?',
  'Elapsed time','s',2*Math.log(4),
  'Take the natural log of 1/4 and multiply by −2 s.',
  'The time is 2 ln 4 s, about 2.773 s.',
  'Two identical halving intervals give one quarter.'
)
export const projection=prepare(
  'Project force along a displacement',
  'A pull of (12, 5) N acts while a point moves (−2, 3) m. Each force component contributes work through the matching component of displacement.',
  math`W=12(-2)+5(3)=-9\ \mathrm J`,
  'The horizontal contribution is negative and larger in magnitude. A force perpendicular to the entire displacement would give a zero dot product.',
  'A constant force (−3, 8) N acts through a displacement (4, 1) m. How much work does this force do?',
  'Work','J',-4,
  'Do the horizontal multiplication before adding the vertical contribution.',
  'The work is (−3)(4) + (8)(1) = −4 J.',
  'The 8 J vertical contribution only partly offsets the −12 J horizontal contribution.'
)
export const curvature=prepare(
  'Check a stationary point from both sides',
  'For a track profile y = (x − 2)² + 1, a horizontal tangent occurs where the first derivative vanishes. The second derivative tells which way the slope changes there.',
  math`y'=2(x-2),\qquad y''=2`,
  'At x = 2 the slope changes from negative to positive. This point is a local minimum. If the second derivative had vanished, the test alone would leave the question open.',
  'For the profile y = 12x − 3x², what is the second derivative at the stationary point?',
  'Second derivative','',-6,
  'Differentiate twice. The first derivative tells you where the tangent is level.',
  'The derivative 12 − 6x vanishes at x = 2. Its slope there is −6.',
  'The negative result agrees with a maximum. The profile falls on both sides of the crest.'
)
export const pulse=prepare(
  'Read the signed area of a pulse',
  'A force rises linearly from zero to 8 N, then returns linearly to zero. The full pulse lasts 0.3 s. Its area on a force–time plot gives the impulse.',
  math`J=\tfrac12(0.3)(8)=1.2\ \mathrm{N\,s}`,
  'Moving the peak earlier without changing the two straight sides into curves preserves the triangle’s base and height. The impulse stays the same.',
  'A constant +5 N acts for 0.4 s. A negative triangular pulse with a 0.2 s base and a peak magnitude of 30 N follows. Find the total impulse.',
  'Signed impulse','N·s',-1,
  'Give the area below the time axis a minus sign. Use half the peak for the average of the triangle.',
  'The rectangle contributes +2 N·s and the triangle contributes −3 N·s. Their sum is −1 N·s.',
  'The force acts in the negative direction for less time but transfers more momentum there.'
)
export const radians=prepare(
  'Convert revolutions before using a radius',
  'At 90 rpm a wheel makes 1.5 turns each second. Multiply by 2π radians per turn before converting angular speed to rim speed.',
  math`\omega=3\pi\ \mathrm{rad/s},\quad v=r\omega`,
  'A mark at radius 0.10 m travels at 0.30π m/s. A mark halfway to the center has the same angular speed and half the linear speed.',
  'A wheel turns at 180 rpm. Find the speed of a mark 40 mm from its fixed axis.',
  'Speed','m/s',.24*Math.PI,
  'Convert the radius to meters and the rotation to radians per second.',
  'The angular speed is 6π rad/s. Multiplying by 0.040 m gives 0.24π m/s, about 0.7540 m/s.',
  'In one second the mark travels three circumferences.'
)
export const moment=prepare(
  'Use the signed lever arm',
  'On an xy drawing, use counterclockwise positive. At (−0.20, 0.10) m a force of (0, −15) N acts downward. Take the moment about the origin.',
  math`\begin{aligned}M_z&=xF_y-yF_x\\&=(-0.20)(-15)\ \mathrm{N\,m}\\&=3\ \mathrm{N\,m}\end{aligned}`,
  'The vertical force on the left tends to turn the body counterclockwise. Shifting this force along its vertical line leaves x unchanged.',
  'A force of (12, −4) N acts at (0.50, 0.25) m. Find its signed moment about the origin.',
  'Moment','N·m',-5,
  'Subtract the product of the vertical offset and horizontal force.',
  'The two terms are 0.50(−4) and −0.25(12). They add to −5 N·m.',
  'Each component alone would turn the body clockwise.'
)
export const area=prepare(
  'Convert a stress without losing a square',
  'One square millimeter is a square with sides 10⁻³ m long. Its area is 10⁻⁶ m². Dividing a newton by that area gives a million pascals.',
  math`1\ \mathrm{N/mm^2}=10^6\ \mathrm{Pa}=1\ \mathrm{MPa}`,
  'A 150 N axial load spread uniformly over 25 mm² gives 6 MPa. The two factors of length account for the large conversion.',
  'What uniform tensile stress does a 1.2 kN axial load produce across a 10 mm by 8 mm rectangle?',
  'Tensile stress','MPa',15,
  'Convert kN to N. Keep the area in square millimeters.',
  'The area is 80 mm². Dividing 1200 N by that area gives 15 N/mm², or 15 MPa.',
  'In base units, 1200 divided by 0.000080 gives 15 million pascals.'
)
export const inward=prepare(
  'Find the inward acceleration on a circle',
  'A point moving at constant speed v on a circle of radius r changes direction at v/r radians each second. Its velocity vector turns at that same angular rate.',
  math`a_n=v\frac{v}{r}=\frac{v^2}{r}`,
  'At 6 m/s on a circle of radius 12 m the inward acceleration is 3 m/s². Its direction changes around the circle despite the constant magnitude.',
  'A particle follows a circle of radius 200 m at a constant 30 m/s. Find the inward acceleration.',
  'Acceleration magnitude','m/s²',4.5,
  'Square only the speed. Divide by the radius.',
  'The acceleration is 900/200 = 4.5 m/s².',
  'The velocity vector turns by 0.15 rad each second. Multiplying by 30 m/s gives the same result.'
)
export const oscillation=prepare(
  'Differentiate a phase twice',
  'For x = 3 cos(2t) mm, with t in seconds and phase in radians, each derivative carries a factor of 2 from the moving angle.',
  math`v=-6\sin(2t),\qquad a=-12\cos(2t)`,
  'The velocity is in mm/s and acceleration in mm/s². At a positive displacement peak the velocity vanishes while the acceleration points back toward zero.',
  'For x = 2 cos(5t) mm in the same units, what is the signed acceleration at t = 0?',
  'Acceleration','mm/s²',-50,
  'A cosine differentiated twice changes sign. Each derivative also multiplies by 5.',
  'The acceleration is −2 × 5² cos(5t). It begins at −50 mm/s².',
  'Dividing the acceleration by the displacement at this instant gives −25 s⁻².'
)
export const fixed=prepare(
  'Hold one coordinate fixed',
  'A sensor reads f(x,t) = sin(3x − 2t) at a fixed coordinate x. The argument is in radians. Only the time term changes for this sensor.',
  math`\frac{\partial f}{\partial t}=-2\cos(3x-2t)`,
  'A spatial scan at fixed time gives 3cos(3x − 2t) instead. The signs differ. Choosing what stays fixed is part of the measurement.',
  'Let y = 4 sin(2x − 6t) mm for x in meters and t in seconds. A sensor at x = 0 watches one location. Find the vertical velocity at t = 0.',
  'Vertical velocity','mm/s',-24,
  'The coefficient of t sets the rate at which the phase passes a stationary sensor.',
  'The time derivative is −24 cos(2x − 6t) mm/s. At the origin and time zero this gives −24 mm/s.',
  'Just after t = 0, the phase at this location is slightly negative and so is the displacement.'
)
export const phase=prepare(
  'Translate a delay into phase',
  'At 200 Hz a cycle lasts 5 ms. A 1.25 ms delay is one quarter of that repeat time. Multiplying the fraction by 2π gives the phase lag.',
  math`\Delta\phi=2\pi f\Delta t=\pi/2`,
  'A quarter-cycle lag puts a zero of one cosine at a peak of the other. The two signals can still have the same amplitude.',
  'A 400 Hz tone reaches a second microphone 0.75 ms later. Find the phase lag in radians without wrapping it.',
  'Phase lag','rad',.6*Math.PI,
  'Convert milliseconds to seconds before multiplying by hertz.',
  'The lag is 400 × 0.00075 = 0.30 cycle, or 0.60π rad, about 1.885 rad.',
  'The delay lies between a quarter of a cycle and half a cycle, so the angle lies between π/2 and π.'
)
