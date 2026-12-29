import type { Values } from './types'

/** Pure engineering relationships in SI unless explicitly documented. */
export const gravity = 9.81
export const gasConstant = 8.31446261815324
export const stefanBoltzmann = 5.670374419e-8
export const radians = (degrees: number) => finite(degrees) * Math.PI / 180
export function finite(value: number) {
  if (!Number.isFinite(value)) throw new RangeError('Enter a finite number.')
  return value
}
export function positive(value: number) {
  if (finite(value) <= 0) throw new RangeError('This quantity must be positive.')
  return value
}
export function range(value: number, min = 0, max = 1) {
  if (finite(value) < min || value > max) throw new RangeError(`Expected a value between ${min} and ${max}.`)
  return value
}
/** Zero-based selector index. A fractional or missing choice is never a physical state. */
export function choiceIndex(value:number,last:number) {
  if(!Number.isInteger(value))throw new RangeError('Choose one of the listed options.')
  return range(value,0,last)
}
export const nonnegative = (value: number) => range(value, 0, Infinity)

/** Signed difference at a physical transition after a few arithmetic operations.
 * Suppress only cancellation at machine precision, relative to the operands'
 * own scale. Display digits and the learner's grading tolerance are unrelated.
 */
export function transitionGap(value:number,threshold:number,operandScale=0){
  const difference=finite(value)-finite(threshold)
  // For a difference of nearly cancelling waves or temperatures, include
  // the scale of the original terms in the same units as the result.
  const noise=8*Number.EPSILON*Math.max(Math.abs(value),Math.abs(threshold),Math.abs(finite(operandScale)))
  return Math.abs(difference)<=noise?0:difference
}

/** Signed out-of-plane moment, angle counterclockwise from the handle in degrees. */
export function torque(length: number, force: number, angleDegrees: number) {
  const theta = finite(angleDegrees)
  return nonnegative(length) * finite(force) * (theta % 180 === 0 ? 0 : Math.sin(radians(theta)))
}
/** Simply supported member, positive downward load, upward reactions, position from left. */
export function reactions(load: number, span: number, position: number) {
  const right = finite(load) * finite(position) / positive(span)
  if (position === span) return { left: 0, right: load }
  return { left: load - right, right }
}
export const ix = (b: number, h: number) => positive(b) * positive(h)**3 / 12
export const euler = (E: number, I: number, L: number, K: number) =>
  Math.PI**2 * positive(E) * positive(I) / (positive(K) * positive(L))**2
/** Height relative to a datum, with upward velocity positive and g a magnitude. */
export const projectileY = (h: number, v0: number, t: number, g = gravity) =>
  finite(h) + finite(v0) * nonnegative(t) - nonnegative(g) * t**2 / 2
export const angular = (k: number, m: number) => Math.sqrt(positive(k) / positive(m))
export const axial = (E: number, A: number, L: number) => positive(E) * positive(A) / positive(L)
/** Solid circular shaft. Signed shear at the outer radius, angle in radians. */
export function shaft(T: number, L: number, G: number, d: number) {
  const J = positive(Math.PI * positive(d)**4 / 32)
  return { J, twist: finite(T) * nonnegative(L) / (positive(G) * J), stress: T * d / (2 * J) }
}
/** Concentric, elastic joint. Once the interface opens, the bolt takes all the load. */
export function joint(preload: number, C: number, F: number) {
  range(C)
  if (C === 1) throw new RangeError('The clamped members must have positive stiffness.')
  const threshold = finite(nonnegative(preload) / (1 - C))
  const remaining = transitionGap(preload,(1-C)*nonnegative(F))
  const separated = remaining <= 0
  const clamp = Math.max(0,remaining)
  return {
    separated, threshold, clamp,
    bolt: F + clamp,
  }
}
/** Hydrostatic gauge contribution. Depth is positive below the datum. */
export const pressure = (rho: number, g: number, h: number) => positive(rho) * nonnegative(g) * finite(h)
export const ideal = (n: number, T: number, V: number) => positive(n) * gasConstant * positive(T) / positive(V)
/** Outward net heat rate. Temperatures can both be in K or both in °C. */
export const convection = (h: number, A: number, Ts: number, Tinf: number) =>
  nonnegative(h) * nonnegative(A) * (finite(Ts) - finite(Tinf))
/** Diffuse gray object in large isothermal black surroundings. Temperatures in kelvins. */
export const radiation = (epsilon: number, A: number, Ts: number, Tsur: number) =>
  range(epsilon) * stefanBoltzmann * nonnegative(A) * (nonnegative(Ts)**4 - nonnegative(Tsur)**4)
/** Lumped response to a step. Same temperature scale for both arguments and result. */
export const cooling = (T0: number, Tamb: number, t: number, tau: number) =>
  finite(Tamb) + (finite(T0) - Tamb) * Math.exp(-nonnegative(t) / positive(tau))

/** External gears with either one mesh or an idler and two meshes. */
export function gearPair(v:Values,t=1) {
  choiceIndex(v.idler,1)
  if(!Number.isInteger(v.driver)||!Number.isInteger(v.driven))throw new RangeError('Gear teeth must be whole.')
  const ratio=positive(v.driven)/positive(v.driver),eta=range(v.efficiency)**(1+v.idler)
  const input=positive(v.speed)*Math.PI/30,T=nonnegative(v.torque)*range(t)
  const out=(v.idler?1:-1)*input/ratio,outputTorque=T*ratio*eta
  const inPower=T*input,outPower=inPower*eta
  return {ratio,eta,input,out,outputTorque,inPower,outPower,loss:inPower-outPower}
}

/** Prescribed torque, diameter and nut-factor interval. No randomness and no
 * implied reliability distribution. Clamp force bounds follow the reciprocal.
 */
export function preloadBounds(torque:number,K:number,spread:number,d=.010) {
  const nominal=nonnegative(torque)/(positive(d)*positive(K))
  const s=range(spread)
  if(s===1)throw new RangeError('The minimum nut factor must be positive.')
  return {nominal,low:nominal/(1+s),high:nominal/(1-s),Klow:K*(1-s),Khigh:K*(1+s)}
}

/** Darcy factor from Colebrook's implicit turbulent law. Solve for
 * 1/sqrt(f), which gives a strictly increasing residual.
 */
export function colebrook(Re:number,relativeRoughness:number) {
  if(positive(Re)<4000)throw new RangeError('Use a turbulent Reynolds number of at least 4,000.')
  const e=range(relativeRoughness,0,.05)
  const fn=(x:number)=>x+2*Math.log10(e/3.7+2.51*x/Re)
  let lower=.01,upper=40
  if(fn(lower)>0||fn(upper)<0)throw new RangeError('Roughness or Reynolds number is outside the solver bracket.')
  for(let i=0;i<52;i++){
    const middle=(lower+upper)/2
    if(fn(middle)>0)upper=middle
    else lower=middle
  }
  const z=.5*(lower+upper)
  if(Math.abs(fn(z))>1e-10)throw new RangeError('The Darcy friction factor did not converge.')
  return 1/z**2
}

/** Fully developed circular pipe, Darcy convention. A stopped flow has
 * zero wall loss but no defined factor. Interpolation in the uncertain
 * transition band is only an illustration. Both callers flag this band.
 */
export function darcyFactor(Re:number,relativeRoughness:number) {
  const computed=nonnegative(Re),e=range(relativeRoughness,0,.05)
  const reynolds=transitionGap(computed,2300)===0?2300:transitionGap(computed,4000)===0?4000:computed
  const transitional=reynolds>2300&&reynolds<4000
  let f:number|null
  if(reynolds===0)f=null
  else if(reynolds<=2300)f=finite(64/reynolds)
  else if(transitional)f=64/2300+(colebrook(4000,e)-64/2300)*(reynolds-2300)/1700
  else f=colebrook(reynolds,e)
  return {reynolds,transitional,f}
}

/** Pump head H₀−aQ² intersects a rising z+bQ² system. Use a single unit of
 * head and the same flow unit for the two coefficients. Only forward flow.
 * The upper bracket is selected using the steeper of the two curves.
 */
export function pumpIntersection(shutoff:number,fall:number,lift:number,rise:number) {
  const available=nonnegative(shutoff)-nonnegative(lift)
  const slope=positive(Math.max(nonnegative(fall),nonnegative(rise)))
  if(available<0)throw new RangeError('The pump cannot reach the static lift. No forward operating point exists.')
  let lo=0,hi=finite(Math.sqrt(available/slope))
  const error=(Q:number)=>available-(fall+rise)*Q**2
  for(let i=0;i<56;i++){
    const mid=(lo+hi)/2
    if(error(mid)>0)lo=mid
    else hi=mid
  }
  const flow=(lo+hi)/2,head=finite(lift+rise*flow**2)
  const residual=finite(shutoff-fall*flow**2-head)
  if(Math.abs(residual)>1e-10*Math.max(1,shutoff))throw new RangeError('The pump and system curves did not converge.')
  return {flow,head,residual}
}

/** Rectangular opening and external tongue. Free linear expansion with
 * constant coefficients. Intervals are deterministic dimensional limits.
 */
export function fitLimits(slot:number,slotBound:number,tongue:number,tongueBound:number,temperature:number,alpha=80e-6){
  positive(temperature+273.15)
  const dT=temperature-20
  const S=positive(1+23e-6*dT),D=positive(1+positive(alpha)*dT)
  if(nonnegative(slotBound)>=positive(slot)||nonnegative(tongueBound)>=positive(tongue))
    throw new RangeError('A size tolerance cannot consume the full part dimension.')
  const nominal=slot*S-tongue*D
  const allowance=slotBound*S+tongueBound*D
  return {nominal,min:nominal-allowance,max:nominal+allowance,opening:slot*S,width:tongue*D}
}
