import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 1, pause: 2,
    why: 'The powered interval has a sign-changing velocity zero after one third of a second. The coast contributes either −0.40 or +0.80 m, accounting for the complete position difference.',
    quantities: [[.40/1.20,1/3],[.80-(-.40),1.20]],
  },
  {
    week: '02', start: 0, pause: 1,
    why: 'The nozzle frame subtracts 1.50 m/s² horizontally. At zero relative velocity the accumulated lead is still positive, so the separation reaches its maximum.',
    quantities: [[.60/1.50,.4],[.6*.4-.75*.4**2,.12]],
  },
  {
    week: '03', start: 2, pause: 0,
    why: 'The two free vertical lengths each grow with pulley motion. The cart thus moves at double speed and its kinetic energy reflects a factor of four into the load coordinate.',
    quantities: [[2*1,2],[3*2**2,12]],
  },
  {
    week: '04', start: 1, pause: 0,
    why: 'The surface normal on an inside bead at the top points down. When the required centripetal acceleration is below g, the mathematical reaction is tensile and violates unilateral contact.',
    quantities: [[4**2/2-9.8,-1.8],[5**2/2-9.8,2.7]],
  },
  {
    week: '05', start: 2, pause: 1,
    why: 'Mechanical transfer is positive when F and v are both negative. The two equal mechanical areas must be mapped separately through motoring and recovery efficiencies.',
    quantities: [[(-30)*(-2),60],[.5*1.5*60,45],[45/.75-.50*45,37.5]],
  },
  {
    week: '06', start: 0, pause: 2,
    why: 'Conservation makes zero kinetic energy the turn condition. For a gap obeying dg/dt = −kg the time between any two successive halvings is ln 2 divided by k.',
    quantities: [[.5*.50*.96**2,.2304],[Math.log(.5/.25)/Math.log(1/.5),1]],
  },
  {
    week: '07', start: 1, pause: 2,
    why: 'Vertical discharge leaves the horizontal ground velocity unchanged at release. With no external force or horizontal exhaust speed the escaped and retained momenta add to the initial value.',
    quantities: [[(10-4)*3+4*3,30]],
  },
  {
    week: '08', start: 2, pause: 0,
    why: 'The net drive moment after resistance exceeds the weight moment. Acceleration therefore affects tension, and the no-slip energy relation gives the reflected load inertia mR².',
    quantities: [[3.60-.240-2*9.8*.1,1.4],[2*.1**2,.020]],
  },
  {
    week: '09', start: 0, pause: 1,
    why: 'The bottom contact lies at negative y, giving positive torque from rightward friction. Relative slip vanishes when V + Rω matches the belt speed.',
    quantities: [[.25*2*10*.10,.5],[3/(2.50+.1*50),.4]],
  },
  {
    week: '10', start: 2, pause: 1,
    why: 'The top contact is smooth and horizontal, so the floor balances it. Moving the mass upward increases the gravitational moment at fixed total normal load.',
    quantities: [[.3*(100+80),54],[80*.10*Math.cos(Math.PI/3),4]],
  },
  {
    week: '11', start: 1, pause: 0,
    why: 'A radial increase raises −μ/r. Gravity decreases strictly over this path, so the surface value integrated over height exceeds the exact potential change per mass.',
    quantities: [[4e14*(1/6.4e6-1/8e6)/1e6,12.5],[4e14/(6.4e6)**2*1.6e6/1e6,15.625]],
  },
  {
    week: '12', start: 0, pause: 2,
    why: 'At the crest the damper force is zero, leaving (k − mΩ²)X equal to instantaneous force. Every allowed delay exceeds π/20 s and is below π/10 s, making this force negative.',
    quantities: [[Math.PI/20,.15707963267949],[Math.cos(10*.25),-.80114361555]],
  },
  {
    week: '13', start: 2, pause: 0,
    why: 'The measured vertical velocity gives a sum. Differentiating a right-traveling profile yields yₜ = −cyₓ while the left-traveling profile gives the opposite sign.',
    quantities: [[Math.sqrt(50/.020),50],[50*.002,.1]],
  },
  {
    week: '14', start: 1, pause: 2,
    why: 'The two waves can interfere in pressure even when each traveling intensity is constant. For the same impedance, the reflected fraction is B²/A².',
    quantities: [[((3-1)/(3+1))**2,.25],[340/(4*.200),425]],
  },
] satisfies Evidence[]
