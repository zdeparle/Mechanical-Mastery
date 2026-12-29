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
  /** Derivative of downward deflection, in mm/m. The two cubic
   * segments have a common slope through the load point. */
  const slope=(x:number)=>{
    if(!(x>=0&&x<=L))throw new RangeError('Position is outside the span.')
    const [u,v,k,sign]=x<=a ? [x,c,a,1] : [L-x,a,c,-1]
    return sign*1000*P*v*(k*(L+v)-3*u*u)/(6*L*E*i)
  }
  const sag = deflection(a)
  const stress = M*(h/2000)/i/1e6
  if (!(i>0) || ![i,stress,sag,M,left,right].every(Number.isFinite)) throw new RangeError('Check magnitude and units.')
  /** The peak lies where slope vanishes on the longer segment.
   * Measure u from the far support. A load applied directly through a
   * support leaves the full span straight, so there is no unique station. */
  const maximumStation=()=>{
    if(P===0||a===0||a===L)return null
    if(a===L/2)return a
    const near=Math.min(a,c)
    const u=Math.sqrt((L-near)*(L+near)/3)
    return a<L/2?L-u:u
  }
  return {I:i*1e12,left,right,M,stress,sag,deflection,slope,maximumStation}
}
/** For fixed A, I=A h²/12. Return height in mm for the opening case. */
export function minimumHeight(area:number, allowedSag:number){
  if(![area,allowedSag].every(Number.isFinite)||!(area>0 && allowedSag>0)) throw new RangeError('Use positive area and target sag.')
  return 10*Math.sqrt(beam(area/10,10).sag/allowedSag)
}

/** Symmetrically separate equal laminae. mm and mm^4. Illustrates geometry only. */
export function stripMoment(b:number,h:number,count:number,gap:number){
  if(![b,h,gap].every(Number.isFinite)||!Number.isInteger(count)||count<2||count>1000||!(gap>=0)||!(b>0&&h>0)) throw new RangeError('Invalid strip geometry')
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
  if(![h,tf,tw,area].every(Number.isFinite)||!(tf>0 && tw>0 && h>2*tf && area>=h*tw)) throw new RangeError('Incompatible web or flanges')
  const web=h-2*tf,b=(area-tw*web)/(2*tf)
  // Sum the web and the two positive flange contributions. Subtracting
  // two wide rectangles loses precision for very thin, broad flanges.
  const I=tw*web**3/12+2*b*tf*(tf**2/12+((h-tf)/2)**2)
  if(![b,I].every(x=>Number.isFinite(x)&&x>0)) throw RangeError('Check the units and size of the section.')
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
