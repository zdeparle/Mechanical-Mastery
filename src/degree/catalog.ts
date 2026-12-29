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
  calc3:["Vectors and projections in space","Cross products, lines and planes","Space curves, velocity and curvature","Surfaces, limits and partial derivatives","Tangent planes, gradients and the chain rule","Optimization and Lagrange multipliers","Double integrals and polar regions","Triple integrals and coordinate choices","Changes of variables and Jacobians","Mass, centroids and inertia","Vector fields, line integrals and potentials","Green’s theorem, divergence and curl","Surface integrals and flux","Stokes’ and divergence theorems"],
  computing:['Quantities, units and expressions','Samples, indices and intervals','Decisions at a tolerance limit','Iteration and residuals','Functions with a contract','Tables and interpolation','Missing sensor readings','Floating-point arithmetic and tests','Vectors, matrices and reactions','Bracketing a root','Derivatives and integrals from data','Time steps and threshold events','Fitting a model and reading its residuals','A reproducible drive study'],
  statics:['Force vectors and lines of action','Particle equilibrium and cable networks','Moments, couples and equivalent loads','Planar supports and rigid-body equilibrium','Spatial supports and three-dimensional equilibrium','Centroids and distributed loading','Trusses by joints and sections','Frames, internal hinges and machines','Internal force and moment at a cut','Shear and bending along a span','Friction, impending slip and tipping','Wedges, screws and belt drives','Area moments and principal axes','Virtual work and stability'],
  calc2:['Integration by parts','Trigonometric integrals','Trigonometric substitution','Partial fractions and method selection','Improper integrals and numerical error','Volumes and arc length','Work, fluid force and centers of mass','Parametric curves and motion','Polar coordinates and area','Sequences and infinite sums','Convergence tests for positive series','Alternating series and absolute convergence','Power series and endpoints','Taylor polynomials and error bounds'],
  physics1:['Reading motion from a time record','Projectiles and moving observers','Forces and constraints','Contact, drag and curved paths','Work, energy and power','Potential energy and stability','Systems, impulse and collisions','Torque, inertia and fixed-axis motion','Rolling and angular momentum','Rigid-body equilibrium and elasticity','Gravity, orbits and escape','Oscillations and resonance','Traveling waves and energy transport','Standing waves, sound and interference']
}
export const weekId=(i:number)=>String(i+1).padStart(2,'0')
export const weeksInTerm=14
