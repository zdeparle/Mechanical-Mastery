import {one} from '../author'
import type {Checks} from './attach'

export default {
  '07-01-concept':({b})=>one(
    'A winding drum rotates '+(b?'clockwise':'counterclockwise')+' through two full turns and a further quarter turn. What signed angle belongs in the continuous rotation log?',
    b?'−9π/2 rad':'+9π/2 rad',
    [[b?'−π/2 rad':'+π/2 rad','That records only the visible change in orientation. The counter retains both complete turns.','path'],
     [b?'+9π/2 rad':'−9π/2 rad','The amount is right. Check whether the stated direction is positive or negative from the front.','sign'],
     [b?'−9π/4 rad':'+9π/4 rad','Each complete turn sweeps 2π radians. A half turn alone sweeps π.','angle']],
    'Count the number of full revolutions before the last quarter turn.',
    'Multiply 2.25 revolutions by 2π radians per revolution. Then apply the sign.',
    'The path covers 4π + π/2 = 9π/2 radians. The signed total is '+(b?'−9π/2':'positive 9π/2')+' rad because the drum turns '+(b?'clockwise.':'counterclockwise.')),
  '07-01-mixed':({b})=>one(
    'A wire winder runs without slip at 1.2 m/s when the contact radius is 60 mm. The radius changes to '+(b?'90':'40')+' mm. Which check sets the required shaft speed at this new instant?',
    b?'Divide 1.2 by 0.090 to obtain about 13.3 rad/s.':'Divide 1.2 by 0.040 to obtain 30 rad/s.',
    [['Keep 20 rad/s from the initial radius.','The current contact point sweeps a different arc per radian. Use its present distance from the shaft.','radius'],
     [b?'Multiply 20 by 90/60 to obtain 30 rad/s.':'Multiply 20 by 40/60 to obtain about 13.3 rad/s.','At a fixed wire speed, a larger contact radius needs a smaller angular speed. Reverse the radius ratio.','inversion'],
     ['Use only the measured motor torque.','Torque also depends on tension and losses. It cannot determine whether the two surface speeds agree.','state-force'],
     ['Divide the length already wound by total elapsed time and the original radius.','A run average at the initial radius cannot verify the current contact velocity.','integration']],
    'Write the distance passing the contact point in one radian of rotation.',
    'Use v = ωr with the current radius in meters.',
    'At the original radius the shaft ran at 1.2/0.060 = 20 rad/s. The new command is '+(b?'1.2/0.090 ≈ 13.3 rad/s.':'1.2/0.040 = 30 rad/s.')+' Compare the resulting rim speed with the moving wire.',
    {assumptions:'The wire speed stays fixed. Treat the reel as rigid at each instant. The wire leaves tangentially. Use angular speed magnitudes.'}),
  '07-02-debug':({b})=>one(
    'Rotor A gains '+(b?'8':'25')+' rad/s and rotor B gains '+(b?'32':'5')+' rad/s during 2 s trials at the same constant net torque. Which inertia comparison fits?',
    b?'A has four times the inertia of B.':'B has five times the inertia of A.',
    [[b?'B has four times the inertia of A.':'A has five times the inertia of B.','At equal torque it is the smaller acceleration that signals the larger inertia.','inversion'],
     ['Equal torque means equal inertia.','Equal torque can act on rotors with different angular accelerations. Compare the measured responses.','net-force'],
     ['The starting speeds must be known.','The changes in angular speed and elapsed time already give both accelerations.','axis']],
    'Compute the average angular acceleration in each trial.',
    'In τ = Iα, cancel the equal torques to form a ratio of inertias.',
    b?'A gains 4 rad/s each second and B gains 16. The same torque therefore acts on four times as much inertia in A.':'A gains 12.5 rad/s each second and B gains 2.5. The same torque therefore acts on five times as much inertia in B.'),
  '07-03-concept':({b})=>one(
    'An instrument is released from rest with its drive disconnected. Over 2 s it makes '+(b?'18':'14')+' complete oscillations. Which interpretation of the free trace is correct?',
    b?'Natural frequency 9 Hz and period about 0.111 s.':'Natural frequency 7 Hz and period about 0.143 s.',
    [[b?'The drive forces the instrument at 9 Hz.':'The drive forces the instrument at 7 Hz.','The drive is disconnected. The initial release starts a free motion.','forcing'],
     [b?'The damping ratio is 9 Hz.':'The damping ratio is 7 Hz.','Damping ratio is dimensionless. Hertz counts cycles per second.','dimension'],
     [b?'The carriage speed is 9 m/s.':'The carriage speed is 7 m/s.','A cycle count gives no travel distance. Speed also needs a length scale.','dimension'],
     [b?'The period is 9 s.':'The period is 7 s.','That number counts cycles each second. A period is seconds per cycle.','reciprocal'],
     [b?'The period is about 0.22 s.':'The period is about 0.29 s.','The logger has counted whole cycles, not half cycles. Divide by the full count.','cycle-count']],
    'Identify the source of motion, then compute cycles per second.',
    'One period is the time record divided by the number of complete oscillations.',
    b?'Eighteen free cycles in 2 s give f = 9 Hz and T = 2/18 ≈ 0.111 s.':'Fourteen free cycles in 2 s give f = 7 Hz and T = 2/14 ≈ 0.143 s.',
    {assumptions:'One linear, undamped mode oscillates after a small initial displacement. No continuing drive or external forcing.'}),
} satisfies Checks
