export const books={
  shigley:['Shigley’s Mechanical Engineering Design','Budynas and Nisbett','11th'],
  stewart:['Calculus: Early Transcendentals','Stewart, Clegg and Watson','9th'],
  colley:['Vector Calculus','Colley','4th'],
  strang:['Introduction to Linear Algebra','Strang','5th'],
  kreyszig:['Advanced Engineering Mathematics','Kreyszig','10th'],
  giancoli:['Physics: Principles with Applications','Giancoli','7th'],
  callister:['Fundamentals of Materials Science and Engineering','Callister and Rethwisch','5th'],
  hibbeler:['Mechanics of Materials','Hibbeler','9th'],
  white:['Fluid Mechanics','White','7th'],
  moran:['Fundamentals of Engineering Thermodynamics','Moran, Shapiro, Boettner and Bailey','9th'],
  bergman:['Fundamentals of Heat and Mass Transfer','Bergman, Lavine, Incropera and DeWitt','7th'],
  nise:['Control Systems Engineering','Nise','7th'],
  anderson:['Modern Compressible Flow','Anderson','3rd'],
  bickford:['Introduction to the Design and Behavior of Bolted Joints','Bickford','4th'],
  dowling:['Mechanical Behavior of Materials','Dowling','4th'],
  ugural:['Mechanical Engineering Design','Ugural','3rd, SI']
} as const
export type Book=keyof typeof books
export type Passage={book:Book,section:string,page:number,end:number,viewer:number,focus:string}
export type ReadingCheck=Passage&{week:string,ask:string,explain:string}
export type DriveReading=Passage&{week:string,title:string,record:string}
export type Companion=ReadingCheck|DriveReading
export const pages=({page,end}:Pick<Passage,'page'|'end'>)=>end===page?'p. '+page:'pp. '+page+'–'+end
