/**
 * Simply supported prismatic Euler–Bernoulli beam, one quasi-static point load.
 * Boundary inputs: mm for section, m for span and position, N for force and Pa for E.
 * Internally SI. Downward displacement is positive. Reactions are positive upward.
 */
export function beam(b = 40, h = 10, a = 0.5, P = 100, L = 1, E = 200e9) {
  if (![b,h,a,P,L,E].every(Number.isFinite) || Math.min(b,h,L,E)<=0 || a<0 || a>L || P<0)
    throw new RangeError('Use positive dimensions and modulus, a load on the span and a nonnegative force.')
  const i = (b/1000)*(h/1000)**3/12
  const c = L-a, left = P*c/L, right = P*a/L, M = left*a
  const deflection = (x: number) => {
    if (!(x>=0 && x<=L)) throw new RangeError('Position is outside the span.')
    const [u, v, k] = x<=a ? [x,c,a] : [L-x,a,c]
    // k+v=L and 0≤u≤k. This factors L²−v²−u² into nonnegative
    // terms, retaining the small displacement next to either support.
    const shape=(k-u)*(k+u)+2*k*v
    return 1000 * P * v * u * shape / (6*L*E*i)
  }
  const sag = deflection(a)
  const stress = M*(h/2000)/i/1e6
  if (!(i>0) || ![i,stress,sag,M,left,right].every(Number.isFinite)) throw new RangeError('Check magnitude and units.')
  return {I:i*1e12,left,right,M,stress,sag,deflection}
}
/** For fixed A, I=A h²/12. Return height in mm for the opening case. */
export function minimumHeight(area:number, allowedSag:number){
  if(!(area>0 && allowedSag>0)) throw new RangeError('Use positive area and target sag.')
  return 10*Math.sqrt(beam(area/10,10).sag/allowedSag)
}

/** Symmetrically separate equal laminae. mm and mm^4. Illustrates geometry only. */
export function stripMoment(b:number,h:number,count:number,gap:number){
  if(!Number.isInteger(count)||count<2||count>1000||!(gap>=0)||!(b>0&&h>0)) throw new RangeError('Invalid strip geometry')
  const dy=h/count
  const strips=Array.from({length:count},(_,i)=>{
    const y=(i-(count-1)/2)*(dy+gap)
    const local=b*dy**3/12,offset=b*dy*y*y
    return {y,area:b*dy,local,offset,contribution:local+offset}
  })
  return {strips,total:strips.reduce((sum,r)=>sum+r.contribution,0)}
}

/** Ideal symmetric I-section with equal flanges. Ignores shear and instabilities. */
export function flanged(h:number,tf:number,tw:number,area=400){
  if(!(tf>0 && tw>0 && h>2*tf && area>=h*tw)) throw new RangeError('Incompatible web or flanges')
  const web=h-2*tf,b=(area-tw*web)/(2*tf)
  const I=(b*h**3-(b-tw)*web**3)/12
  const ref=beam()
  return {b,I,area:2*tf*b+tw*web,sag:ref.sag*ref.I/I,stress:ref.M*1000*h/(2*I)}
}

/**
 * Level pinhole camera. World y positive up, canvas y positive down.
 * The near target at 300 mm spans 100 mm in the default optical crop.
 * A far backdrop has 1/100 of its vertical parallax. No angular motion.
 */
export function projection(dropMm:number,pixels:number,fieldMm=100,depthMm=300){
  if(![dropMm,pixels,fieldMm,depthMm].every(Number.isFinite)||Math.min(fieldMm,depthMm,pixels)<=0)
    throw new RangeError('Use a positive field width and positive subject distance.')
  return -dropMm*pixels/fieldMm*(300/depthMm)
}

/** Positive y measured upwards from the neutral axis. Positive σ means tension. */
export function bendingAt(model:ReturnType<typeof beam>, sectionX:number,loadX:number,yMm:number) {
  if(!(sectionX>=0&&sectionX<=1&&loadX>=0&&loadX<=1&&Number.isFinite(yMm)))throw new RangeError('Choose a point on the rail.')
  const moment=sectionX<=loadX ? model.left*sectionX : model.right*(1-sectionX)
  return -moment*1000*yMm/model.I
}
