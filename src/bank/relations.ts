/**
 * Pure model extensions for the authored assessment cases. Inputs are SI unless
 * stated, with no display rounding in the governing equations. Common models
 * such as shafts, support reactions and radiation live in rigs/physics.ts.
 */
import { finite, positive, nonnegative } from '../rigs/physics'

export const slabR = (thickness: number, k: number, area: number) =>
  nonnegative(thickness)/(positive(k)*positive(area))
export const parallelR = (...resistance: number[]) =>
  1/positive(resistance.reduce((g,r)=>g+1/positive(r),0))
export const filmR = (h: number, area: number) => 1/(positive(h)*positive(area))
export const timeToFraction = (tau: number, fraction: number) =>
  -positive(tau)*Math.log(positive(fraction))
export const relativeRate = (initial: number, final: number) =>
  (finite(final)-finite(initial))/positive(initial)


export function stressCycle(lo: number, hi: number) {
  return {mean:(finite(hi)+finite(lo))/2, amplitude:nonnegative(hi-lo)/2}
}
// Linear Goodman exercise for a nonnegative mean stress.
export const goodman = (mean: number, amplitude: number, strength: number, ultimate: number) =>
  nonnegative(mean)/positive(ultimate)+nonnegative(amplitude)/positive(strength)


// Closed-system sign convention. Transfers of heat into the system and work
// done by the system on its surroundings are positive.
export const stored = (heat: number, work: number) => finite(heat)-finite(work)
export const linearWork = (p1: number, p2: number, V1: number, V2: number) =>
  (nonnegative(p1)+nonnegative(p2))*(positive(V2)-positive(V1))/2
export function carnot(hot: number, cold: number) {
  if (cold>=hot) throw new RangeError('Use distinct hot and cold reservoirs in descending order.')
  return 1-positive(cold)/positive(hot)
}
export const entropyGain = (energyReceived: number, temperature: number) => finite(energyReceived)/positive(temperature)


/** At the switch the second fit has its own clock, τ = 0. */
export function rateJump(initial:number,quadratic:number,switchTime:number,next:number){
  const before=finite(initial)+2*finite(quadratic)*nonnegative(switchTime)
  return {before,after:finite(next),jump:next-before}
}

/** Equal-phase crest readings delimit whole damped cycles. The two
 * positive command increments add to a unit step. */
export function splitStep(speed:number,pitch:number,first:number,last:number,cycles:number){
  if(last>first||!Number.isSafeInteger(cycles))throw RangeError('Use successive decaying crests.')
  const delay=positive(pitch)/(2*positive(speed))
  const residual=(positive(last)/positive(first))**(1/(2*positive(cycles)))
  return {delay,residual,initial:1/(1+residual)}
}

/** For H = S − aQ², infer the intercept from a duty point.
 * Supply a in units consistent with the head and volume rate. */
export const shutoffAt=(head:number,rate:number,fall:number)=>
  nonnegative(head)+nonnegative(fall)*nonnegative(rate)**2

export const boreArea = (d: number) => Math.PI*positive(d)**2/4
export const head = (p: number, rho: number, g: number, v=0, z=0) =>
  finite(p)/(positive(rho)*positive(g))+finite(v)**2/(2*g)+finite(z)
export const darcyLoss = (f: number, length: number, d: number, v: number, g: number) =>
  nonnegative(f)*(nonnegative(length)/positive(d))*finite(v)**2/(2*positive(g))
