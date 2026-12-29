/** A calculator challenge starts from the stated rig defaults at t = 1.
 * Only the named scalar may change. Targets retain the rig metric's display
 * units and enough precision for root finding. Prompts round for reading.
 * Multiple solutions are intentional. Keep witness settings in tests. */
export type Target = {
  input:string
  metric:string
  target:number
  /** Decimal places in an approximate dial reading quoted in the question. */
  places?:number
  /** A second observable that distinguishes two physical settings. */
  contrast?:string
  prompt:string
  interpret:string
}
export const targets:Record<string,Target>={
  '01-01':{
    input:'speed',metric:'raw',target:2700,
    prompt:'A belt must feed 2700 mm of stock in 3 s. What steady speed will put that length on the raw encoder?',
    interpret:'Convert the raw reading to 2.70 m before dividing by time. Check the tape after the run. A panel that labels each millimeter as a meter will still be wrong at the correct speed.'
  },
  '01-02':{
    input:'angle',metric:'vx',contrast:'vy',target:.6,
    prompt:'Run the belt at 1.2 m/s. Measure heading from east, positive toward north. Between −180° and +180°, which two headings give an eastward component of +0.60 m/s?',
    interpret:'The east component is 1.2 cos θ. The two headings are mirror images about east. Positive angle points north of east. A north–south encoder would tell them apart.'
  },
  '01-03':{
    input:'reverse',metric:'x',target:-.25,
    prompt:'The tray moves out at 1 m/s and back at 0.5 m/s. When must it reverse to end 0.25 m behind its start after 5 s?',
    interpret:'A later turn adds outward travel and removes return time. Delaying the turn by 0.10 s moves the final mark 0.15 m forward. This assumes an instantaneous reversal.'
  },
  '01-04':{
    input:'release',metric:'miss',contrast:'arrival',target:-.05,
    prompt:'The tray leaves zero at 1 m/s and reverses at 3 s, returning at 0.5 m/s. A parcel drops 1.22625 m from rest under 9.81 m/s² with no drag. Which two release times put the tray center 50 mm left of the 2.75 m chute at impact?',
    interpret:'The tray crosses 2.70 m first on the outward run and again on the slower return. Allow 0.50 s for the fall in either case. Compare the arrival time with the 3 s reversal to tell which way the tray is moving.'
  },

  '02-01':{
    input:'v2',metric:'average',target:.15,
    prompt:'The camera starts and ends at rest. Join the markers by straight velocity ramps. At 1 and 3 s the commands are +0.80 and +0.40 m/s. What command at 2 s gives a 4 s average velocity of +0.15 m/s?',
    interpret:'The requested displacement is +0.60 m. The outer markers already contribute +1.20 m. The middle marker has to cancel some of that area, so the camera briefly travels backward.'
  },
  '02-02':{
    input:'shutter',metric:'local',contrast:'aLeft',target:.64,
    prompt:'A 4 s command joins velocities 0, 0.80, 0.80, 0.40 and 0 m/s with straight one-second ramps. At what two percentages of the take does the lens move at +0.64 m/s?',
    interpret:'One frame falls on the first rising ramp and one on the decline after the flat interval. Their velocities match. Compare the accelerations just before the two frames. They have opposite signs.'
  },
  '02-03':{
    input:'v3',metric:'displacement',target:.8,
    prompt:'In a 4 s move from rest to rest, command +0.80 m/s at 1 and 2 s. With straight velocity ramps, what command at 3 s leaves the camera 0.80 m right of the start?',
    interpret:'Each interior marker contributes one second times its signed velocity. The return removes some displacement while increasing total wheel travel. Check both counters.'
  },
  '02-04':{
    input:'accel',metric:'capacity',target:2,
    prompt:'Start and stop at rest. Join four one-second velocity ramps. With a 0.70 m/s speed ceiling, what limit on acceleration magnitude makes 2.00 m the farthest reachable stop?',
    interpret:'The outer markers have one second to reach speed or stop. The middle can reach the speed ceiling. This gives the greatest possible reach after redesigning the commands. The original commands still exceed both limits.'
  },

  '03-01':{
    input:'pull',metric:'normal',target:97.72,
    prompt:'A 12 kg sled slides on a level floor under gravity of 9.81 m/s². The tow cable rises 30° above horizontal. What tension reduces the upward floor force to 97.72 N?',
    interpret:'The floor and upward cable component must sum to 117.72 N. Divide the missing support by sin 30°. Floor resistance acts horizontally in this model.'
  },
  '03-02':{
    input:'brake',metric:'stroke',target:.4,
    prompt:'A 12 kg sled enters at 2 m/s. If only the brake acts horizontally, what constant opposing force stops it in exactly 0.40 m?',
    interpret:'The sled carries 24 J of translational energy. Divide by the stroke to get the force magnitude. Its signed force on the right-moving sled is negative. The controller releases at rest.'
  },
  '03-03':{
    input:'stroke',metric:'peak',target:40,
    prompt:'A constant brake alone stops a 12 kg sled from 2 m/s. What stroke puts peak absorbed power exactly at the 40 W limit?',
    interpret:'Power peaks at first contact, so the limit fixes the largest brake force through P = Fv. Divide 24 J by that force for the shortest stroke. The brake still has to absorb all 24 J.'
  },
  '03-04':{
    input:'duration',metric:'peak',target:64,
    prompt:'Use a symmetric triangular pulse to stop a 12 kg sled from 2 m/s. What stopping time makes the peak force magnitude 64 N?',
    interpret:'The brake must supply 24 N·s of impulse magnitude. A triangle averages half its peak, so its width must make 32 N times duration equal that impulse. A flat pulse would need a different time.'
  },
  '04-01':{
    input:'angle',metric:'M',places:3,contrast:'parallel',target:21.213203435596423,
    prompt:'Apply 100 N at the tip of a horizontal 0.30 m wrench extending right from the pivot. Measure angles counterclockwise from the handle. With no added couple, which two angles give about +21.213 N·m?',
    interpret:'Divide the target moment by 30 N·m to get sin θ. Two upward pulls have the same perpendicular component. Their along-handle forces point opposite ways.'
  },
  '04-02':{
    input:'position',metric:'left',target:-75,
    prompt:'A 600 N lamp runs on a weightless track. A roller sits 4 m right of pin A. How far right of A must the lamp sit for the anchor to pull down with 75 N?',
    interpret:'The roller must push up with 675 N to balance both downward forces. Take moments about A to locate the lamp. A loose foot could not supply the required negative reaction.'
  },
  '04-03':{
    input:'height',metric:'rafter',target:-500,
    prompt:'A pin-jointed triangular truss spans 4 m. A 600 N load acts downward at its centered apex. What rise puts each rafter at exactly 500 N compression?',
    interpret:'Each rafter supplies 300 N vertically. Divide by its axial magnitude to obtain the sine of its slope angle, then use the 2 m half-span. Hanging the load between joints would introduce bending.'
  },
  '04-04':{
    input:'position',metric:'tip',target:320,
    prompt:'A 4 m stand weighs 200 N at midspan. Push right at 2 m height on a floor with μ = 0.40. How far from the left foot must a 600 N lamp sit for slip and lift to coincide at 320 N?',
    interpret:'At μ = 0.40 the 800 N total weight permits 320 N of friction. At lift the push supplies 640 N·m about the right foot. The frame provides 400 N·m, leaving the lamp to balance the rest.'
  },

  '05-01':{
    input:'gauge',metric:'strain',target:.08,
    prompt:'A pair of gauge marks separates by an extra 0.12 mm. What original spacing gives 0.080% engineering strain?',
    interpret:'The strain is a fraction of the initial spacing. Divide the measured extension by 0.00080. A load cell alone cannot tell you how far apart the marks began.'
  },
  '05-02':{
    input:'peak',metric:'set',target:.15,
    prompt:'After unloading, a 100 mm coupon should retain 0.15 mm of extension. With E = 200 GPa and a flat 250 MPa yield plateau, what peak strain should the test reach?',
    interpret:'The permanent strain is 0.15%. At yield the material also carries 250/200000 of recoverable strain. Add that elastic portion before setting the peak. Hardening would change the recovery.'
  },
  '05-03':{
    input:'load',metric:'B',target:2.8,
    prompt:'A guided plate pulls two parallel ties without rotating. A starts taut at 32 kN/mm. B has 0.05 mm slack and stiffness 22.4 kN/mm. What total pull puts 2.80 kN into B?',
    interpret:'Divide the target by B’s stiffness for its elastic extension. Add the gap for the plate travel. A stretches through that full travel, so include its tension in the total pull.'
  },
  '05-04':{
    input:'outer',metric:'twist',places:3,target:1.7590483271239195,
    prompt:'A solid round shaft transmits 100 N·m over 0.80 m with G = 80 GPa. What diameter gives about 1.759° of angular lag?',
    interpret:'Convert the lag to radians. From TL/(GJ) find the required J, then use J = πD⁴/32. A solid shaft can satisfy the angle target and still need a separate stress check.'
  },

  '06-01':{
    input:'cut',metric:'M',contrast:'V',target:15,
    prompt:'A 100 N point load sits halfway along a weightless 1 m pin-and-roller rail. Which two cuts, measured from the left support, carry 15 N·m of bending moment?',
    interpret:'Each support carries 50 N. On either side of the wheel, multiply that reaction by the distance from the nearer end. The moments match at the two cuts while the shear signs differ.'
  },
  '06-02':{
    input:'flange',metric:'y',target:41.5,
    prompt:'A T section has a 4 mm wide, 50 mm tall stem and a 5 mm thick cap. What cap width puts the centroid 41.5 mm above the foot?',
    interpret:'The stem and cap centers sit at 25 and 52.5 mm. Balance their area moments about 41.5 mm. Area weighting locates the bending neutral axis here because both parts are the same steel.'
  },
  '06-03':{
    input:'position',metric:'sag',contrast:'left',target:.405,
    prompt:'Keep the 40 × 10 mm steel rail flat with E = 200 GPa. Model the camera as a 100 N point load moving slowly between simple supports 1 m apart. At which two distances from A does it drop 0.405 mm?',
    interpret:'Sag under the camera varies with the square of the product of its distances from A and B. Exchanging those distances preserves sag and swaps the reactions. The pin carries more of the load when the camera is nearer A.'
  },
  '06-04':{
    input:'height',metric:'critical',places:3,contrast:'width',target:4.211031211131461,
    prompt:'A 2 m steel mast has pinned ends, E = 200 GPa and 400 mm² of solid rectangular area. With neither plane braced, which two heights give an ideal buckling load near 4.211 kN?',
    interpret:'The smaller second moment governs. Swapping width and height leaves the ideal load unchanged and changes the direction of weak bending. Compare widths to identify the section. Euler’s ideal threshold omits imperfections and yielding.'
  },

  '07-01':{
    input:'rate',metric:'travel',places:3,target:47.1238898038469,
    prompt:'A pulley of 10 mm pitch radius starts at +300 rpm and drives a belt to the right without slip. Which constant angular acceleration in rpm/s places the belt about 47.124 mm right of the start after 0.25 s?',
    interpret:'Divide the travel by the 20π mm circumference to get net turns. The mean rotation rate is halfway between the initial and final rates. Use the change in rpm over 0.25 s, keeping the braking sign.'
  },
  '07-02':{
    input:'radius',metric:'a',places:3,contrast:'alpha',target:14.634146341463415,
    prompt:'A 0.20 kg head moves on a belt without slip. Keep the rotor inertia at 20 kg·mm² and net torque at 0.060 N·m. Which two pitch radii give about 14.634 m/s² of head acceleration?',
    interpret:'The head acceleration is torque divided by (J/r + mr). The smaller pulley gains angular velocity faster. The larger feeds more belt per radian. The two radii give equal linear acceleration when their product is J/m.'
  },
  '07-03':{
    input:'mass',metric:'frequency',places:2,target:79.57747154594767,
    prompt:'A toolhead support has lateral stiffness 80 kN/m. What moving mass would put its undamped natural frequency near 79.58 Hz?',
    interpret:'Convert the requested cycles per second to radians per second before using m = k/ωₙ². The measured peak spacing in a damped release gives a slightly different frequency.'
  },
  '07-04':{
    input:'damping',metric:'steady',places:5,target:.1588588412083841,
    prompt:'Drive the 0.20 kg head with a sinusoidal force of 2 N peak at 95 Hz. With a single linear mode and stiffness 80 kN/m, what damping ratio gives about 0.15886 mm steady amplitude?',
    interpret:'Use the harmonic response at 95 Hz. At fixed mass and stiffness, increasing damping enlarges the denominator and reduces steady motion. The corner residual is a separate measurement.'
  },

  '08-01':{
    input:'driven',metric:'speed',target:-480,
    prompt:'An 18-tooth pinion at +1200 rpm directly meshes with an external gear. How many output teeth give −480 rpm?',
    interpret:'Both gears must pass the same number of teeth per minute. Divide the driver’s tooth rate by the required output speed magnitude. The single external mesh supplies the minus sign.'
  },
  '08-02':{
    input:'torque',metric:'low',target:12.5,
    prompt:'A 10 mm test bolt has K = 0.20 with ±20% spread. Which torque setting gives 12.5 kN at the low end of the preload range?',
    interpret:'The largest nut factor gives the least tension for a set torque. Use K = 0.24 with the required minimum preload, then check the high preload separately. A real tightening specification needs joint-specific evidence.'
  },
  '08-03':{
    input:'fraction',metric:'clamp',target:7.2,
    prompt:'A joint starts with 12 kN preload. At 8 kN of axial pull the faces should retain 7.2 kN of compression. What bolt load fraction C gives that reading?',
    interpret:'The drop in clamp is the part of the pull that unloads the faces. The rest stretches the bolt. This division applies only while contact remains compressive.'
  },
  '08-04':{
    input:'torque',metric:'clamp',target:2.25,
    prompt:'A 10 mm bolt sees 2–12 kN of pull. The bolt load fraction is 0.25 and K ranges from 0.16 to 0.24. What tightening torque leaves 2.25 kN minimum clamp over the batch?',
    interpret:'Use the peak pull and the largest nut factor together. Add the lost compression to the required clamp, then convert that preload to torque. Peak stress and fatigue may be governed by a different installation.'
  },

  '09-01':{
    input:'temperature',metric:'gauge',places:3,target:-22.051912954813364,
    prompt:'A sealed 0.050 mol ideal gas expands to 2.40 L in a 100 kPa room. Use R = 8.314462618 J/(mol·K). Which final temperature gives a gauge pressure near −22.052 kPa?',
    interpret:'Add the room pressure to the signed gauge reading. Use that positive absolute pressure in pV = nRT. In kPa and liters the product pV is in joules.'
  },
  '09-02':{
    input:'ratio',metric:'work',places:3,target:-27.82978073825934,
    prompt:'A sealed 0.050 mol ideal gas stays at 300 K. Use R = 8.314462618 J/(mol·K). Which final-to-initial volume ratio gives about −27.830 J of work by the gas in a reversible stroke?',
    interpret:'For isothermal work, divide W by nRT to obtain the natural logarithm of the volume ratio. The negative sign places the final volume below the initial one. Heat must leave to hold temperature fixed.'
  },
  '09-03':{
    input:'temperature',metric:'difference',places:3,target:-6.7424489686615985,
    prompt:'A 0.050 mol ideal gas at 300 K expands quasi-statically to 1.50 times its volume. Change temperature at fixed volume and volume at fixed temperature. Use R = 8.314462618 J/(mol·K). What final temperature gives about 6.742 J less work if temperature changes first?',
    interpret:'Subtract the two isothermal works. Their difference is nR(T₂ − 300 K) ln(1.50). A negative result means the gas must cool before expanding on the temperature-first path. Both paths still reach the same gas state.'
  },
  '09-04':{
    input:'recovery',metric:'efficiency',places:2,target:42.36078770604274,
    prompt:'Run the Stirling cycle between 600 and 300 K at volume ratio 2 with Cᵥ = 2.5R. What percentage of the constant-volume heat must the regenerator recover for about 42.36% efficiency?',
    interpret:'Recovery leaves the cycle work fixed. Divide that work by the efficiency as a fraction to obtain the required heat input. Subtract the hot isotherm’s work. The remainder is unrecovered heat on the constant-volume heating leg.'
  },

  '10-01':{
    input:'cover',metric:'gauge',target:14.62,
    prompt:'A tap sits 2 m below the surface of still water at 1000 kg/m³. Take g = 9.81 m/s². Using one gauge reference, what gas pressure above the water makes the tap read +14.62 kPa?',
    interpret:'The water adds 19.62 kPa between surface and tap. Subtract that contribution to recover the gas pressure relative to the room. A negative gauge value can still represent positive absolute pressure.'
  },
  '10-02':{
    input:'share',metric:'a',places:3,target:.7957747154594769,
    prompt:'Split 12 L/min between full 8 mm and 16 mm hoses at equal mean speed, about 0.796 m/s. What percentage of flow belongs in the smaller hose A?',
    interpret:'For equal speed, the flow split must follow the bore areas. Square each diameter and take A’s share of their sum. This split is metered. An ordinary tee also needs a pressure and loss calculation.'
  },
  '10-03':{
    input:'bore',metric:'power',places:3,target:4.720797623342559,
    prompt:'Pump 12 L/min of water between vented tanks through 6 m of round pipe with 2 m lift, 15 µm roughness and total fitting coefficient 3. Use ρ = 1000 kg/m³, ν = 10⁻⁶ m²/s, g = 9.81 m/s² and Colebrook friction. What bore requires about 4.721 W of hydraulic power?',
    interpret:'Convert the power target to head using ρgQ. Leave 2 m for lift and match the remaining pipe and fitting losses. Recompute speed, Reynolds number and Darcy factor for each bore. Motor losses are separate.'
  },
  '10-04':{
    input:'bypass',metric:'B',places:3,target:3.988468434947255,
    prompt:'At rated speed, total flow Q in L/min leaves branch head H = 12 − 0.050 Q² in meters. Cooler flow is √(H/K) with K = 0.12 for A and 0.27 for B. A fully open bypass passes √(H/0.18) at that head. What percentage of that bypass conductance leaves about 3.988 L/min in B?',
    interpret:'Multiply the square of B’s flow by 0.27 to find H. Find A’s flow at that head, then total Q. Divide the remaining flow by √(H/0.18). This gives the fraction of open bypass conductance.'
  },

  '11-01':{
    input:'k',metric:'source',target:47,
    prompt:'A 20 W module sits on a 2 mm pad of area 100 cm². With a 35 °C sink and a 0.50 K/W joint, what pad conductivity gives a 47 °C module temperature?',
    interpret:'Divide the 12 K rise by 20 W to find the resistance budget. Subtract the joint resistance before using L/(kA) for the pad. A better pad cannot remove the joint’s temperature drop.'
  },
  '11-02':{
    input:'fins',metric:'source',target:45,
    prompt:'A 20 W case cools by convection alone in 25 °C air. With h = 20 W/(m²·K), 200 cm² exposed base and 80% fin efficiency, what fin area gives a steady 45 °C?',
    interpret:'Divide power by h and the temperature rise to get effective area. Subtract the exposed base, then divide by fin efficiency. Real fin spacing can change both airflow and efficiency.'
  },
  '11-03':{
    input:'surroundings',metric:'net',places:3,target:-3.913465999164883,
    prompt:'A gray case at 80 °C has area 200 cm² and emissivity 0.90. Use σ = 5.670374419 × 10⁻⁸ W/(m²·K⁴). What uniform black enclosure temperature would drive about 3.913 W of net radiation into the case?',
    interpret:'An inward gain is negative on the outward meter. The wall must be hotter than the case. Solve the difference of fourth powers in kelvins, then convert the wall result back to Celsius.'
  },
  '11-04':{
    input:'duration',metric:'T',places:2,target:33.38780960890579,
    prompt:'Switch off power and cool from 80 °C in 20 °C air. With a 60 s convection time constant and no radiation, how long until the case reads about 33.39 °C?',
    interpret:'Subtract air temperature from the target and divide by the original 60 K excess. The negative natural logarithm of that fraction gives elapsed time in time constants. A powered case would approach a different limit.'
  },

  '12-01':{
    input:'width',metric:'min',target:.1,
    prompt:'At 20 °C the slot is 40.00 ± 0.02 mm. The printed tongue can vary by ±0.08 mm. What nominal tongue width leaves 0.10 mm total clearance for the tightest allowed pair?',
    interpret:'Start with the smallest opening. Reserve the full required gap, then allow for the widest print. This controls only size. Misalignment or a temperature change can use more of the clearance.'
  },
  '12-02':{
    input:'reading',metric:'lower',target:.1,
    prompt:'A gauge reads 0.010 mm high with a remaining ±0.020 mm error bound. Which indicated gap puts the lower end of its corrected interval exactly on the 0.100 mm limit?',
    interpret:'The smallest supported gap is the reading minus the high bias minus the residual bound. This is the acceptance boundary for one indication. The drawing still needs its own tolerance check.'
  },
  '12-03':{
    input:'paths',metric:'margin',target:.36025,
    prompt:'A 39.90 mm CAD body shrinks by 0.50%, then varies by ±0.08 mm. With a centered 36.20 mm pocket and 0.45 mm pitch, how many full paths per wall leave 0.36025 mm spare on each side of the narrowest print?',
    interpret:'Use the narrowest print and divide the remaining width equally between walls. Subtract the desired margin before counting whole pitches. Check the slicer and wall requirement before approving fewer paths.'
  },
  '12-04':{
    input:'cad',metric:'wall',target:1.76,
    prompt:'A printed carriage needs 1.760 mm minimum wall at 20 °C beside a centered 36.20 mm pocket. With 0.50% shrinkage and ±0.08 mm variation, what CAD width gives that wall?',
    interpret:'Allow for both walls and the pocket, add the width tolerance, then undo shrinkage. The room-temperature wall check leaves the hot fit unresolved. Using the frame’s expansion coefficient for both materials conflicts with the simulated fixture.'
  }
}
