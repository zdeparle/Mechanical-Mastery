/** The tutorial workshop and the semester sequence keep separate records.
 * A catalog entry describes the scope. Only shipped weeks link to a reader. */
export type Course={
  id:string
  title:string
  question:string
  prerequisites:string[]
  term:number
}
type Plan=[id:string,title:string,question:string,prerequisites?:string]
export const terms=[
  'Motion and mathematical models','Space, forces and matter','Fields and deformation','Dynamics and energy',
  'Flow, measurement and manufacturing','Mechanical and thermal systems','Analysis and design','Integration and verification'
]
const plan:Plan[][]=[
  [
    ['calc2','Calculus II','How much work can a fading force deliver, and how accurate is the approximation?'],
    ['physics1','Physics I · Mechanics','Can a position record tell you when a cart turned around and which forces acted on it?'],
    ['computing','Computing for engineers','Turn a messy sensor log into a reproducible calculation with checks for units and bad data.'],
    ['graphics','Engineering graphics and design','Specify a fixture another engineer can build from the drawings and inspect against a datum.']
  ],[
    ['calc3','Multivariable calculus','Recover the flux through a curved surface and the inertia of a body with variable density.','calc2'],
    ['linear','Linear algebra','Which motions remain possible when several constraints appear to lock a mechanism?','calc2'],
    ['chemistry','Chemistry for engineers','Account for species, energy and charge in a corroding cooling circuit.'],
    ['statics','Statics','Trace a load through a jointed frame. Decide which support forces equilibrium alone can determine.','physics1']
  ],[
    ['diffeq','Differential equations','Use an initial condition, a forcing history and boundary data to predict motion and diffusion.','calc3 linear'],
    ['physics2','Physics II · Electricity, magnetism and optics','Explain the signal from a moving coil and the resolution of an optical encoder.','physics1 calc3'],
    ['solids','Mechanics of materials','Predict strain, twist, bending and loss of stability in a frame with several load paths.','statics calc3'],
    ['materials','Materials science','Relate processing and microstructure to measured toughness, strength and creep.','chemistry statics']
  ],[
    ['dynamics','Dynamics','Relate the motion of a linkage to the torque at its input and the loads at its bearings.','statics diffeq'],
    ['thermo','Thermodynamics','Balance mass, energy and entropy through a turbine and across a complete cycle.','calc2 physics1 chemistry'],
    ['numerical','Numerical methods','Estimate the error in a computed root, integral or transient before using the result.','computing linear diffeq'],
    ['circuits','Circuits and electronics','Condition a small bridge signal so a controller can distinguish it from electrical noise.','physics2 diffeq'],
    ['statistics','Probability and engineering statistics','Separate process variation from measurement error and design a fair comparison.','calc2 computing']
  ],[
    ['fluids','Fluid mechanics','Size a flow path from conservation laws, boundary conditions and measured losses.','thermo calc3 diffeq'],
    ['mechanisms','Mechanisms and machine elements','Select a shaft, gear pair and bearings for a specified life under a changing load.','solids materials dynamics'],
    ['measure','Measurements and experimentation','Calibrate a sensor, quantify uncertainty and defend a conclusion with an independent trial.','circuits statistics computing'],
    ['manufacture','Manufacturing processes','Choose a process chain for a dimensioned part and check capability against its tolerances.','materials graphics statistics']
  ],[
    ['heat','Heat and mass transfer','Estimate the warmest point in an enclosure and the time it takes to reach a limit.','fluids numerical thermo'],
    ['vibrations','Mechanical vibrations','Find which mode a drive excites and decide whether a change in damping will help.','dynamics linear numerical'],
    ['controls','Feedback control','Keep position error bounded when a sensor is noisy and the actuator saturates.','circuits dynamics linear'],
    ['machine','Mechanical design','Integrate springs, joints, bearings and a drive in a design that tolerates variation and fatigue.','mechanisms manufacture measure']
  ],[
    ['fea','Finite element analysis','Test a model against a hand calculation and distinguish a stress concentration from a singularity.','numerical solids'],
    ['mechatronics','Mechatronics','Coordinate a sensor, actuator and sampled controller on a positioning stage.','controls measure'],
    ['energy','Energy conversion and thermal systems','Choose a power or refrigeration cycle by comparing component maps with the actual duty.','heat thermo'],
    ['practice','Engineering economics and professional practice','Compare designs over their service life and explain risks, public impacts and ethical obligations.','statistics manufacture'],
    ['capstone1','Senior design I · Definition and development','Turn interviews into measurable requirements, compare concepts and prepare a verification plan.','machine heat controls']
  ],[
    ['robotics','Robotics and motion planning','Plan an end-effector path that avoids singular poses and respects joint torque limits.','mechatronics dynamics'],
    ['aero','Applied aerodynamics','Estimate drag and lift, then test where a low-speed model stops predicting the data.','fluids numerical'],
    ['fracture','Failure analysis and reliability','Evaluate competing failure hypotheses from a fracture surface, a duty record and inspection limits.','machine statistics materials'],
    ['capstone2','Senior design II · Integration and verification','Defend a prototype against its requirements, account for failed tests and deliver the engineering record.','capstone1 practice mechatronics']
  ]
]
export const courses:Course[]=plan.flatMap((rows,i)=>rows.map(([id,title,question,requires])=>({
  id,title,question,term:i+1,prerequisites:requires?.split(' ')??[]
})))
export const findCourse=(slug:string)=>courses.find(c=>c.id===slug)
export const href=(id:string,week?:string)=>'/courses/'+id+(week?'/'+week:'')
export const openingWeeks:Record<string,string[]>={
  vibrations:["Build a model about equilibrium","Free motion and damping regimes","Identify inertia, stiffness and damping","Harmonic force and frequency response","Base motion and isolation","Rotating unbalance and balancing","Impulse, step and shock response","Periodic forcing and measured spectra","Coupled coordinates and normal modes","Modal forcing and sensor placement","Dynamic vibration absorbers","Distributed systems and Rayleigh estimates","Transient integration and experimental checks","Diagnose a drive across its speed range"],
  physics2:["Charge, electric fields and superposition","Electric flux, Gauss’s law and shielding","Electric potential, work and field gradients","Capacitive sensing, dielectrics and stored energy","Current, resistance and Joule heating","Loop balances, meter loading and RC transients","Magnetic force, torque and Hall sensing","Magnetic fields from currents","Flux change, moving coils and back emf","Inductance, oscillation and AC response","Maxwell’s equations and electromagnetic waves","Refraction, lenses and imaging","Polarization, interference and displacement","Diffraction and optical encoder resolution"],
  mechanisms:["Joints, mobility and assembly modes","Four-bar synthesis and transmission angles","Slider-crank motion and force transmission","Cam motion, pressure angle and contact","Involute gears and tooth forces","Compound and planetary trains","Gear tooth bending and contact screens","Belts, friction drives and screws","Shaft reactions, deflection and twist","Rotating fatigue and shoulder effects","Keys, couplings and interference fits","Bearing arrangements and equivalent loads","Bearing life under changing duty","Select and defend a reducer assembly"],
  dynamics:["Coordinates and path constraints","Curvature, speed and contact forces","Polar motion and central forces","Work, power and variable resistance","Impulse, impact and changing mass","Planar rigid-body velocities","Accelerations and moving frames","Mass distribution and inertia","Planar force and moment equations","Rolling and impending slip","Rigid-body energy and angular impulse","Spatial rotation and gyroscopic reactions","Generalized coordinates and small motions","Drive torque and bearing loads through a cycle"],
  diffeq:["Initial data, slope fields and Euler steps","Separation, equilibria and phase lines","Linear first-order balances and exact equations","Second-order systems and free vibration","Forced response, resonance and superposition","Laplace transforms and switched inputs","Impulse response and convolution","Linear systems and the matrix exponential","Nonlinear systems and local stability","Series solutions and singular points","Boundary conditions and Sturm–Liouville modes","Fourier coefficients and half-range expansions","Diffusion and heat balance","Traveling waves, standing waves and initial velocity"],
  linear:["Linear systems and row reduction","Span and linear independence","Linear maps and matrix products","Matrix inverses and pivoted LU","Subspaces, rank and nullity","Coordinates and the four subspaces","Determinants and oriented volume","Orthogonality and projections","Least squares and QR","Eigenvalues and eigenvectors","Diagonalization, powers and stability","Symmetric matrices and quadratic forms","Singular values and pseudoinverses","Coupled modes and mechanism constraints"],
  solids:["Section loads and stress","Strain and elastic response","Axial deformation and thermal strain","Compatibility and indeterminate bars","Circular shafts in torsion","Flexure and composite sections","Transverse shear and shear flow","Beam curvature, slope and deflection","Energy methods and redundant supports","Stress transformation and principal planes","Strain transformation and rosettes","Combined loads and thin pressure vessels","Yielding, fracture and repeated loads","Elastic buckling and column limits"],
  graphics:["The design brief and the load path","Orthographic views and projection","Section views and internal features","Dimensions, limits and tolerance chains","Choosing functional datums","Shaft and hole fits","Form tolerances","Orientation and position","Parametric sketch constraints","Solid features and design intent","Assemblies and motion","Drawing review and revision control","Planning an inspection","Release a camera fixture"],
  chemistry:["Moles, formulas and dimensional reasoning","Atomic structure and periodic trends","Bonding, geometry and polarity","Reaction balances and limiting reactants","Gases and partial pressures","Heat, enthalpy and calorimetry","Intermolecular forces and phase changes","Solutions and concentration","Rate laws and temperature","Chemical equilibrium","Acids, bases and solubility","Entropy and free energy","Electrochemistry and corrosion","From bonding to a material choice"],
  calc3:["Vectors and projections in space","Cross products, lines and planes","Space curves, velocity and curvature","Surfaces, limits and partial derivatives","Tangent planes, gradients and the chain rule","Optimization and Lagrange multipliers","Double integrals and polar regions","Triple integrals and coordinate choices","Changes of variables and Jacobians","Mass, centroids and inertia","Vector fields, line integrals and potentials","Green’s theorem, divergence and curl","Surface integrals and flux","Stokes’ and divergence theorems"],
  computing:['Quantities, units and expressions','Samples, indices and intervals','Decisions at a tolerance limit','Iteration and residuals','Functions with a contract','Tables and interpolation','Missing sensor readings','Floating-point arithmetic and tests','Vectors, matrices and reactions','Bracketing a root','Derivatives and integrals from data','Time steps and threshold events','Fitting a model and reading its residuals','A reproducible drive study'],
  statics:['Force vectors and lines of action','Particle equilibrium and cable networks','Moments, couples and equivalent loads','Planar supports and rigid-body equilibrium','Spatial supports and three-dimensional equilibrium','Centroids and distributed loading','Trusses by joints and sections','Frames, internal hinges and machines','Internal force and moment at a cut','Shear and bending along a span','Friction, impending slip and tipping','Wedges, screws and belt drives','Area moments and principal axes','Virtual work and stability'],
  calc2:['Integration by parts','Trigonometric integrals','Trigonometric substitution','Partial fractions and method selection','Improper integrals and numerical error','Volumes and arc length','Work, fluid force and centers of mass','Parametric curves and motion','Polar coordinates and area','Sequences and infinite sums','Convergence tests for positive series','Alternating series and absolute convergence','Power series and endpoints','Taylor polynomials and error bounds'],
  physics1:['Reading motion from a time record','Projectiles and moving observers','Forces and constraints','Contact, drag and curved paths','Work, energy and power','Potential energy and stability','Systems, impulse and collisions','Torque, inertia and fixed-axis motion','Rolling and angular momentum','Rigid-body equilibrium and elasticity','Gravity, orbits and escape','Oscillations and resonance','Traveling waves and energy transport','Standing waves, sound and interference']
}
export const weekId=(i:number)=>String(i+1).padStart(2,'0')
export const weeksInTerm=14
