import {phase} from '../entry/bridges/physics1'
import figures,{model} from '../figures/physics1/14'
import type {Week} from '../types'

export default {
  figures,model,
  preparation:[phase],
  id:'14', title:'Standing waves, sound and interference',
  question:'A tube shows peaks at 150, 450 and 750 Hz. Can those three observations identify whether one end is closed?',
  goals:[
    'Build a standing wave from traveling components and enforce the actual boundary conditions.',
    'Relate pressure nodes to particle motion in an acoustic mode.',
    'Separate changes of intensity, beats and Doppler shifts using measured quantities.',
    'Design an observation that distinguishes two models consistent with the same resonance data.',
  ],
  needs:['Wavelength, frequency and propagation speed','Adding sinusoids and using logarithms','Relative velocity in a specified reference frame','Two equal cosines are in phase at a point. Adding them doubles amplitude there. What happens if one is delayed by half a cycle? The two contributions cancel at that point.'],
  workshop:'07-04',
  sections:[
    {title:'Find the places that never move',steps:[
      {text:'In a linear medium, displacements from separate disturbances add. Superpose equal sinusoidal waves traveling in opposite directions on a string. A trigonometric identity separates the spatial and temporal factors.',math:String.raw`A\sin(kx-\omega t)+A\sin(kx+\omega t)=2A\sin(kx)\cos(\omega t)`},
      {text:'A displacement node stays at zero for all times. Nodes occur where sin(kx) vanishes and lie half a wavelength apart. A displacement antinode lies halfway between nodes. The whole string also passes through zero at certain times. One such snapshot cannot identify the nodes.'},
      {text:'At a fixed end the displacement must vanish. With two fixed ends a distance L apart, require kL to be a positive integer multiple of π. Each allowed pattern is a normal mode.',math:String.raw`\lambda_n=\frac{2L}{n},\qquad f_n=\frac{nc}{2L},\qquad n=1,2,\ldots`},
      {text:'A standing wave stores and exchanges energy between motion and elastic deformation. The equal counterpropagating components carry equal power in opposite directions. Net average transport vanishes in the ideal standing pattern.'},
    ]},
    {title:'A microphone measures pressure',steps:[
      {text:'Sound in air is primarily longitudinal. Let ξ describe the displacement of an air element along a narrow straight tube. Neighboring elements moving closer compress the gas. For a small disturbance the pressure change depends on the spatial derivative of ξ, with B the effective bulk modulus and ρ the undisturbed mass per unit volume of the gas.',math:String.raw`p'=-B\frac{\partial\xi}{\partial x},\qquad c=\sqrt{B/\rho}`},
      {text:'At a rigid closed end the normal particle motion vanishes. The standing pressure variation has an antinode there. At an ideal open end the pressure variation vanishes and displacement has an antinode. A pressure probe and a motion probe can give opposite impressions at the same point.'},
      {text:'Two open ends admit a whole number of half-wavelengths, as do two rigid closed ends for their nonzero acoustic modes. With one end closed and the other open, the nearest pressure antinode and node span a quarter wavelength. Each further mode adds half a wavelength.',math:String.raw`f_n=\frac{(2n-1)c}{4L_{\rm eff}},\qquad n=1,2,\ldots`},
      {text:'Actual open ends radiate and may shift the effective reflection location. Use an effective length if one is supplied. Peaks can also disappear from a measurement because an actuator excites a mode weakly or a sensor sits near its node.'},
    ]},
    {title:'Intensity and interference answer different questions',steps:[
      {text:'The pressure disturbance p′ is the departure from the ambient value. Its signed mean can be zero even when the sound carries energy. For a periodic pressure, square the disturbance, average over one period T and take the square root. This is the root mean square pressure.',math:String.raw`p_{\rm rms}=\sqrt{\frac1T\int_0^T[p'(t)]^2\,dt}`},
      {text:'A sinusoid with peak disturbance A has root mean square pressure A/√2 because the average of the squared sine is 1/2. A recorded value of 2 Pa RMS already includes this operation. Squaring it gives 4 Pa².'},
      {text:'Intensity measures mean energy crossing unit area per second. For an isolated isotropic source in a lossless medium the same power crosses each surrounding sphere. For a plane wave moving right, particle velocity u = ∂ξ/∂t equals −c ∂ξ/∂x. Since B = ρc², the pressure disturbance is p′ = ρcu. For a wave moving left the sign reverses. Averaging p′u over one cycle gives the intensity. The plane-wave formula below is the magnitude for a single traveling wave.',math:String.raw`I_{\rm sphere}=\frac{P}{4\pi r^2},\qquad I_{\rm plane}=\frac{p_{\rm rms}^2}{\rho c}`},
      {text:'Avoid applying the single traveling-wave pressure formula to a pressure antinode of a standing wave. Its pressure amplitude can be large while net energy transport averages to zero. For intensity ratios the level change in decibels is logarithmic. Double the distance from the isotropic source in this lossless model. The intensity falls to one quarter, so the change is 10 log₁₀(1/4) ≈ −6.02 dB.',math:String.raw`\Delta L_I=10\log_{10}(I_2/I_1)\,\mathrm{dB}`},
      {text:'With coherent waves at the same frequency, sum the pressure disturbances before squaring. Two in-phase contributions of equal amplitude can double pressure. Equal opposing contributions can cancel locally. The energy distribution depends on the phase relation.'},
      {text:'At a fixed sensor, take two close frequencies of equal pressure amplitude, each with zero initial phase for the displayed identity. Their sum is a fast pressure oscillation multiplied by a slowly varying cosine. Other initial phases shift the times of the maxima while preserving their spacing. Its magnitude reaches a maximum twice in each full envelope cycle. The beat rate is the absolute frequency difference.',math:String.raw`\begin{aligned}p'(t)&=2A\cos[\pi(f_2-f_1)t]\cos[\pi(f_2+f_1)t]\\f_{\rm beat}&=|f_2-f_1|\end{aligned}`},
    ]},
    {title:'Measure velocity relative to the air',steps:[
      {text:'Consider subsonic motion along the line from source to receiver in still air. Take positive x from the source toward the receiver. Let uₛ and uᵣ be signed velocities in that direction relative to the air. During one source cycle an earlier wavefront advances c/fₛ while the source advances uₛ/fₛ.'},
      {text:'This sets the spacing of the forward wavefronts. The receiver meets them at relative speed c − uᵣ. Divide the encounter speed by the spacing.',math:String.raw`\lambda=\frac{c-u_s}{f_s},\qquad f_r=f_s\frac{c-u_r}{c-u_s}`},
      {text:'A source moving toward the receiver has positive uₛ and shortens the wavelength ahead. A receiver approaching the source has negative uᵣ and meets more crests each second. The two motions enter different parts of the fraction.'},
      {text:'Two instruments moving together at the same velocity through uniform air read the source frequency along this line. If a local reference creates beats, their rate alone loses the sign of the frequency shift. Use a known direction of motion or a second reference to recover it.'},
    ]},
  ],
  worked:[
    {title:'Recover tension from adjacent modes',prompt:'A string fixed at both ends is 0.900 m long and has linear density 0.00800 kg/m. Consecutive resonances occur at 150 and 200 Hz. Find the tension and the number of moving loops in the lower mode.',steps:[
      {text:'Consecutive fixed-end frequencies differ by c/(2L). A 50 Hz spacing makes the lower peak the third mode. Its pattern has three half-wave loops and two interior nodes.'},
      {text:'The wave speed is 2L times the spacing, or 90.0 m/s. Use the density to recover tension.',math:String.raw`S=\mu c^2=(0.00800)(90.0)^2\,\mathrm N=64.8\,\mathrm N`},
    ],check:'At 150 Hz the wavelength is 0.600 m. Exactly three half-wavelengths fit the 0.900 m string.'},
    {title:'Resolve the sign of a beat measurement',prompt:'A stationary pressure sensor sees 4.0 beats per second between a steady test source and a 500.0 Hz reference. After raising only the reference to 501.0 Hz, the rate drops to 3.0 beats per second. Find the test frequency.',steps:[
      {text:'The first rate permits 496.0 or 504.0 Hz. Both differ from 500.0 Hz by 4.0 Hz in magnitude.'},
      {text:'The new reference is closer to the higher candidate and farther from the lower one. Only 504.0 Hz gives the second observed rate.',math:String.raw`|504-501|=3,\qquad |496-501|=5`},
    ],check:'The measurement comparison assumes the test source stayed fixed. A drifting source would need simultaneous references or a separate frequency trace.'},
    {title:'Distinguish a moving source from a moving sensor',prompt:'A source emits at 680 Hz in still air with c = 340 m/s. Compare a source approaching a fixed receiver at 17 m/s with a receiver approaching a fixed source at 17 m/s. Assume motion along their line of separation.',steps:[
      {text:'A moving source shortens the spacing to (340 − 17)/680 = 0.475 m. The stationary receiver meets the fronts at 340 m/s.',math:String.raw`f_r=680\frac{340}{323}\,\mathrm{Hz}\approx715.79\,\mathrm{Hz}`},
      {text:'A moving receiver instead meets unchanged 0.500 m spacing at 357 m/s. It observes 714.0 Hz. Equal closing speeds can give different shifts because the air supplies the propagation frame.'},
    ],check:'Both readings are higher than 680 Hz. For speeds small compared with c, their leading fractional changes agree.'},
    {title:'How much sound power comes back?',prompt:'A uniform, lossless duct carries two coherent plane waves at one frequency, a stronger one traveling right and a reflection traveling left. A microphone scan finds a pressure RMS maximum of 3.00 Pa and an adjacent minimum of 1.00 Pa, 0.200 m apart. Use c = 340 m/s and ρ = 1.20 kg/m³. Determine the frequency, reflected power fraction and net intensity toward the right.',steps:[
      {text:'The forward and reflected phases change in opposite directions as the microphone moves. The relative phase changes by 2kΔx. From a maximum to the adjacent minimum this change is π.',math:String.raw`2k\Delta x=\pi,\qquad \lambda=4\Delta x=0.800\,\mathrm m,\qquad f=c/\lambda=425\,\mathrm{Hz}`},
      {text:'Let A and B be the individual RMS pressures. At the maximum their pressure signals reinforce. At the minimum they oppose. The stronger forward wave fixes the sign of the difference.',math:String.raw`A+B=3.00\,\mathrm{Pa},\qquad A-B=1.00\,\mathrm{Pa}`},
      {text:'Solving gives A = 2.00 Pa and B = 1.00 Pa. Both waves see the same impedance. The reflected power fraction is (B/A)² = 0.250.'},
      {text:'For instantaneous pressure components p₊ and p₋, the particle velocity toward the right is (p₊ − p₋)/(ρc). Multiplying by total pressure p₊ + p₋ cancels the cross terms. Average the product over a cycle.',math:String.raw`I_{+x}=\frac{A^2-B^2}{\rho c}=\frac{4-1}{1.20(340)}\,\mathrm{W/m^2}\approx0.007353\,\mathrm{W/m^2}`},
    ],check:'Putting the 3.00 Pa maximum directly into the single-wave formula would give three times the net intensity. For equally strong opposing waves, the same calculation could indicate transport even when net intensity is zero.'},
  ],
  practice:[
    {kind:'number',label:'Third allowed frequency',unit:'Hz',value:850,abs:0.5,
      prompt:'A straight tube has one rigid closed end and one ideal open end. Its effective length is 0.500 m and the sound speed is 340 m/s. Find the third positive resonance in order of increasing frequency.',
      hint:'List the allowed odd multiples of the fundamental. The ordinal of a resonance can differ from its harmonic number.',
      slips:[{value:510,feedback:'That is the third harmonic, which is the second allowed resonance in this tube.'},{value:1020,feedback:'This sequence would fit a tube with matching end conditions. One end here enforces a pressure node and the other an antinode.'}],
      solution:[
        {text:'One quarter wavelength fits the fundamental, giving 340/(4 × 0.500) = 170 Hz.'},
        {text:'The allowed multipliers are 1, 3, 5 and so on. The third resonance is 5 × 170 = 850 Hz.'},
      ],check:'The effective length contains five quarter wavelengths at 850 Hz.'},
    {kind:'choice',prompt:'A microphone flush with the sealed, rigid end of an ideal air column reports a large pressure oscillation in a standing mode. Which motion of the adjacent air is consistent with this?',
      options:[
        {text:'Maximum longitudinal displacement at the wall',feedback:'The wall blocks normal motion. A large pressure variation can arise from a large spatial displacement gradient.'},
        {text:'Coincident pressure and displacement nodes at the wall',feedback:'The microphone already detects a pressure oscillation. Inspect the displacement derivative near a rigid end.'},
        {text:'A displacement node and a pressure antinode',feedback:'A rigid wall gives a displacement node and pressure antinode. Air next to that point can alternately compress and expand.'},
      ],correct:2,hint:'Distinguish the displacement itself from the rate at which it changes with position.',
      solution:[
        {text:'Air cannot pass through a stationary sealed wall. Its longitudinal displacement vanishes at that boundary.'},
        {text:'A standing displacement proportional to sin(kx) near x = 0 has a derivative proportional to cos(kx). This permits the largest pressure oscillation at the displacement node.'},
      ],check:'At an ideal open end the roles of the pressure and displacement boundary conditions exchange.'},
    {kind:'number',label:'Received frequency',unit:'Hz',value:735,abs:0.1,
      prompt:'In still air at sound speed 350 m/s, a source emitting 700 Hz travels toward a receiver at 10 m/s. The receiver travels toward the source at 7 m/s along the same line. Find the received frequency.',
      hint:'Take positive from source to receiver. Substitute the signed velocities into the encounter speed and the wavelength separately.',
      slips:[{value:734,feedback:'Adding the two approach speeds in the numerator is a first-order estimate. Source motion changes the spacing itself.'}],
      solution:[
        {text:'The source sends wavefronts separated by (350 − 10)/700 m. The approaching receiver meets them at 350 + 7 m/s.'},
        {text:'Divide the encounter speed by the spacing.',math:String.raw`f_r=700\frac{357}{340}\,\mathrm{Hz}=735\,\mathrm{Hz}`},
      ],check:'The result exceeds the fixed-receiver value of about 720.6 Hz because the receiver also approaches.'},
    {kind:'number',label:'Source power',unit:'W',value:0.08*Math.PI,abs:0.001,
      prompt:'A compact isotropic source radiates in a lossless unbounded medium. At radius 2.00 m the measured mean outward intensity is 0.00500 W/m². Estimate total radiated power.',
      hint:'Multiply flux by the whole area through which it passes. Use a sphere centered on the source.',
      slips:[{value:0.02*Math.PI,feedback:'That uses a disk of area πr². All directions around the source contribute.'}],
      solution:[
        {text:'The surrounding sphere has area 4π × 2.00² = 16π m². Multiply by the outward intensity.'},
        {text:'Total power is 0.0800π W, or about 0.2513 W.'},
      ],check:'At 4.00 m the intensity falls to a quarter of its earlier value while the spherical area quadruples.'},
    {kind:'number',label:'Time between consecutive minima',unit:'s',value:0.125,abs:0.001,
      prompt:'Two equal-amplitude sinusoidal pressure signals of 396 and 404 Hz reach a fixed sensor. How much time separates successive minima of the slow beat envelope magnitude?',
      hint:'The slow cosine can be negative. Count minima of its magnitude, which occur each time that cosine crosses zero.',
      slips:[{value:0.25,feedback:'This is the full signed envelope period. Its magnitude reaches zero twice during that interval.'},{value:0.0025,feedback:'That interval describes the fast carrier. Use the frequency difference to find the separation of beat minima.'}],
      solution:[
        {text:'The difference between the input frequencies gives 8 beats per second. Consecutive minima are separated by one beat period.'},
        {text:'The interval is 1/8 s = 0.125 s. The signed envelope cosine oscillates at 4 Hz.'},
      ],check:'There are 50 cycles of the 400 Hz carrier in each beat interval.'},
  ],
  assignment:{
    title:'Identify the end condition of a hidden duct',
    brief:'An instrument housing contains either an open–open duct of effective length 1.120 m or an open–closed duct of effective length 0.560 m. Both are straight, and the sound speed is 336 m/s. A stationary sensor has detected peaks at 150, 450 and 750 Hz. Other peaks may have been missed. You can vary the excitation and reposition a small pressure sensor. A separate receiver moves toward the stationary outlet at 4.00 m/s through still air, directly against the outgoing wavefronts. It mixes the radiated 450 Hz component with an onboard 450 Hz reference.',
    deliverables:[
      'List the predicted positive resonance frequencies through 800 Hz for each candidate. State what the original three peaks establish and which uncertainty remains.',
      'Choose a drive frequency and a pressure-probe location or scan that can distinguish the two models. Explain how a node or weak excitation could invalidate a single negative test.',
      'Predict the received frequency and beat rate on the moving receiver. Decide whether this measurement can identify the duct. Describe a useful control trial.',
    ],
    review:[
      {text:'The open–open fundamental is 336/(2 × 1.120) = 150 Hz. Its modes through 800 Hz are 150, 300, 450, 600 and 750 Hz. The shorter mixed-end duct has the same fundamental but supports only 150, 450 and 750 Hz in the band. All three reports fit both possibilities.'},
      {text:'Sweep near 300 Hz while varying the source location. In the long open–open duct the pressure profile for mode n is proportional to sin(nπx/L) with x measured from the effective open end. At 300 Hz, n = 2. The first antinode is where 2πx/L = π/2, or x = L/4 = 0.280 m. A check only at the 0.560 m midpoint of the longer duct could miss the mode entirely because pressure has a node there. Scan near the antinode and look for a repeatable resonance.'},
      {text:'A missing response at one point could reflect a pressure node or weak coupling. Verify sensitivity on a shared mode. Then scan around 600 Hz, starting near x = L/8 = 0.140 m for mode four of the longer duct. At the earlier 0.280 m station this mode would have a pressure node. Check for a resonant peak rather than simply detecting the externally supplied frequency.'},
      {text:'For a moving receiver, the forward wavelength stays 336/450 m while the closing speed with the fronts is 340 m/s. The observed frequency is about 455.36 Hz and the beat rate is about 5.36 Hz.',math:String.raw`f_{\rm beat}=450\left(\frac{340}{336}-1\right)\,\mathrm{Hz}`},
      {text:'Both ducts supply the same stationary 450 Hz component. The beat test therefore checks motion and frequency calibration. Stopping the receiver should remove the beat if the two sources remain accurately matched.'},
    ],
  },
  readings:[
    {title:'Syracuse University, MAE 600 Acoustics · Surface Reflection and Transmission',url:'https://ecs.syr.edu/faculty/zigunov/teaching/MAE600_Acoustics/files/06%20-%20Surface%20Reflection%20and%20Transmission.pdf',lookFor:'Compare the pressure and particle-velocity signs of an incident plane wave and its reflection.'},
    {title:'OpenStax University Physics I, 16.6 Standing Waves and Resonance',url:'https://openstax.org/books/university-physics-volume-1/pages/16-6-standing-waves-and-resonance',lookFor:'Follow the fixed-end conditions from displacement nodes to the mode frequencies.'},
    {title:'OpenStax University Physics I, 17.4 Normal Modes of a Standing Sound Wave',url:'https://openstax.org/books/university-physics-volume-1/pages/17-4-normal-modes-of-a-standing-sound-wave',lookFor:'Check the difference between pressure and displacement patterns for each air-column boundary.'},
    {title:'OpenStax University Physics I, 17.6 Beats',url:'https://openstax.org/books/university-physics-volume-1/pages/17-6-beats',lookFor:'Compare the signed envelope period and the observed beat period.'},
    {title:'OpenStax University Physics I, 17.7 The Doppler Effect',url:'https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect',lookFor:'Track the medium, source and observer velocities in the derivation.'},
  ],
} satisfies Week
