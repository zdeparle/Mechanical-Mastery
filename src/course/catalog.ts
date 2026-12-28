/** The sequence is a suggested route. Edges encode *specific* useful repairs. */
export const courseVersion = '2.0.0'
export const chapters = [
  ['Measuring motion','Parcel line','Catch a parcel on a reversing conveyor and find the sensor with the wrong label.',
   ['Units and estimation','Vectors and components','Position, speed and velocity','Acceleration and free fall'],['','01-01','01-01 01-02','01-03']],
  ['Calculus you can see','Motion controller','Program a camera move that stops at its mark without breaking a speed limit.',
   ['Graphs and rates','Derivatives as local slope','Integrals as accumulation','Optimization under constraints'],['01-03','02-01','02-01 01-04','02-02 02-03']],
  ['Forces and energy','Impact sled','Choose a stopping history that protects a fragile instrument.',
   ['Free-body diagrams','Newton’s laws','Work, energy and power','Impulse and momentum'],['01-02','03-01 01-04','03-02 02-03','03-02 02-03']],
  ['Statics','Stage truss','Move a load across a lighting truss and decide if the base slides or tips.',
   ['Moments and couples','Supports and equilibrium','Two-force members and trusses','Friction and tipping'],['01-02 03-01','04-01','04-02','04-02']],
  ['Material behavior','Drive shaft','Size a shaft for both allowable stress and angular twist.',
   ['Stress and strain','Elastic deformation and yield','Axial stiffness and compatibility','Shear and torsion'],['03-01 01-01','05-01','05-02 04-02','05-02 04-01']],
  ['Beams and stability','Camera rail','Steady a moving shot, then turn the rail into a camera mast.',
   ['Shear and moment','Centroids and second moment of area','Bending stress and deflection','Column buckling'],['04-02 02-03','02-03 04-01','06-01 06-02 05-02','06-03 05-03']],
  ['Motion and vibration','Printer toolhead','Fit a simulated trace and remove ghosting without slowing every move.',
   ['Angular kinematics','Torque and inertia','Natural frequency','Damping and forced response'],['01-04 02-02','07-01 04-01 03-02','05-03 03-02','07-03']],
  ['Machine design','Gearbox mount','Keep a gearbox clamped through an uncertain tightening process.',
   ['Gears and efficiency','Bolt stretch and torque scatter','Preload and joint separation','Cyclic loading and fatigue'],['07-02 03-03','05-03 04-01','08-02','08-03 05-01']],
  ['Thermodynamics','Transparent engine','Close a piston cycle and balance work, heat and stored energy.',
   ['Systems and state','Ideal gas processes','First law and sign conventions','Entropy and cycle limits'],['01-01 03-03','09-01 02-03','09-02','09-03']],
  ['Fluids','Coolant loop','Meet two branch demands with a pump and diagnose the bypass.',
   ['Pressure and head','Continuity','Bernoulli and energy losses','Pipe networks and pump curves'],['03-01 01-01','01-03 10-01','10-02 03-03','10-03 02-01']],
  ['Heat transfer','Electronics enclosure','Combine a heat spreader, airflow and a surface finish to cool a camera.',
   ['Conduction and contact resistance','Convection','Thermal radiation','Transient cooling'],['09-03','11-01 10-02','09-01 11-01','11-02 02-02 09-03']],
  ['Engineering judgment','Carriage fixture','Fit a printed slide to a machined frame, then test a suspicious prediction.',
   ['Fits and tolerances','Tolerance stacks and measurement','Manufacturing constraints','Model validation and uncertainty'],['01-01','12-01','12-02 05-02','12-02 02-01']]
].map((row,index)=>{
  const [name,machine,build,titles,needs] = row as [string,string,string,string[],string[]]
  const id = String(index+1).padStart(2,'0')
  return {id,name,machine,build,lessons:titles.map((title,ix)=>({
    id:id+'-0'+(ix+1),title,chapter:id,prerequisites:needs[ix].split(' ').filter(Boolean)
  }))}
})
export const skills = chapters.flatMap(c=>c.lessons)
export const skillFor = (id:string)=>skills.find(s=>s.id===id)
export const chapterFor = (id:string)=>chapters.find(c=>c.id===id.slice(0,2))!
export const titleFor = (id:string)=>skillFor(id)?.title ?? id
export const prerequisites = (id:string):string[] => skillFor(id)?.prerequisites.slice() ?? []
export const nextSkill = (id:string)=> skills[skills.findIndex(s=>s.id===id)+1]
