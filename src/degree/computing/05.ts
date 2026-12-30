import figures from '../figures/computing/05'
import type {Week} from '../types'
import {text as t,python as py,section as s,example as ex,numerical as num,decide,assignment,reading,pythonDoc,library,fnc} from '../instruction'

export default {
  figures,
  id:'05', title:'Functions with a contract',
  question:'A motor sizing function gives a plausible torque in two reports. Why does only one agree with the test stand?',
  goals:['Specify input units, admissible domains and an output before writing a function.','Use a return value in a second calculation and detect accidental dependence on outside state.','Build tests at a known point, a boundary and a forbidden input.'],
  needs:['Assignment, comparisons and arithmetic in Python','Power as a rate of doing work'],workshop:'03-03',
  sections:[
    s('Give the calculation a boundary',
      t('A function groups a calculation behind a name. Its parameters name the inputs supplied by the caller. A contract adds the facts the type alone cannot express. For example, shaft speed can be signed, but a contract for this motor calculation takes only positive rpm and nonnegative delivered power.'),
      t('The same power can appear in several forms. An ideal piston of area A moves a distance s against a constant pressure difference Δp. Its required force is Δp A and it pushes out a volume As. Divide the work by elapsed time to obtain the power delivered to the fluid at volume rate Q.',String.raw`W=(\Delta p\,A)s=\Delta p\,\Delta V,\qquad P=\Delta p\,Q`),
      t('At a pressure rise of 80 kPa, each liter requires 80 J in this ideal model. If a helper expects pascals and cubic meters, convert both inputs before calling it. The input power of a lossy drive must be higher than the useful output.'),
      t('Use the shaft’s mechanical output power. If the input is electrical, first account for motor loss. In steady rotation, the torque magnitude follows from power divided by angular speed.',String.raw`T=\frac{P_{\rm shaft}}{2\pi n/60}`),
      py('The body runs when the function is called. Python returns the numerical result to the calling expression, where another calculation can use it.',
`from math import isfinite, pi

def torque_nm(power_w, rpm):
    if not (isfinite(rpm) and isfinite(power_w)):
        raise ValueError("A finite speed and power are required")
    if rpm <= 0 or power_w < 0:
        raise ValueError("Outside the motoring model")
    return power_w * 60 / (2*pi*rpm)

torque = torque_nm(750, 900)
print(round(torque, 2))`,'7.96','The caller supplies real numeric inputs. The first guard rejects NaN and infinities before the sign checks. At 900 rpm the angular speed is about 94.25 rad/s. Zero speed would require a separate starting-torque model.')),
    s('Avoid a hidden setting',
      t('A code review finds that the function accepts speed as a parameter yet reads the variable test_rpm from the surrounding script. The first run passes because the names refer to the same number. A second motor exposes the error.'),
      py('The intentionally faulty function below always uses the test stand setting. Trace which names are used in the return statement.',
`test_rpm = 600
def turns_per_second(rpm):
    return test_rpm / 60

print(turns_per_second(1200))`,'10.0','The required conversion would give 20.0. Replace test_rpm inside the function with rpm. A change to a parameter should have the effect described by the contract.'),
      t('Suppose raw holds the list [6, 8] and a function starts with work = raw. Both names refer to one list. Executing work[0] = 0 leaves the caller with [0, 8]. Repeating the test from [6, 8] with work = raw[:] instead creates a new outer list and leaves the input unchanged. That copy suffices for these numbers. Nested lists would still share their inner rows.'),
      t('Prefer functions that depend only on their declared inputs and leave them unchanged. If a function intentionally updates a list of measurements, say so in its contract and test what happens to the caller’s copy.')),
    s('Test a relationship as well as a number',
      t('One known value can expose a missing unit conversion. A second test can check how the answer changes. For fixed shaft power, doubling shaft speed must halve the torque. A third test should exercise a boundary, such as zero power at positive speed.'),
      t('A failure test should detect an unexpected normal return. In a test function, put the one call expected to fail inside a try block. Catch ValueError with except ValueError and return from the test on that path. After the block, raise AssertionError if the call returned normally. A different exception should still stop the test, since it may signal another defect.'),
      t('Guard the invalid input explicitly. A zero-speed request cannot determine torque from P = Tω. Returning zero for that case would erase the distinction between an unloaded running motor and a stationary motor sustaining a load.'))
  ],
  worked:[
    ex('From wall power to the shaft','A drive draws 1000 W electrically and has a measured efficiency of 0.81 at 1800 rpm. Find delivered torque at that point.',[
      t('Keep the conversion outside the torque function. The shaft receives 810 W.'),
      t('At 30 rev/s, the angular speed is 60π rad/s. Divide 810 W by this angular speed to get 4.297 N·m.')],
      'Using electrical power directly predicts 5.305 N·m. Multiplying the smaller result by the angular speed recovers 810 W.'),
    ex('Confusing return with print','A helper prints the correct pressure but multiplying its result by area fails. What should change?',[
      t('Inspect what the helper returns. One common cause is a missing return statement. A function that reaches its end after printing returns None. The screen shows digits, but the caller receives no numerical pressure.'),
      t('Return the pressure in the stated unit. Use a separate print in the calling script to display that returned quantity. With pressure in Pa and area in m², multiplication returns force in N.')],
      'Check that 10,000 Pa acting uniformly over 0.02 m² returns 200 N.'),
    ex('An upper efficiency bound','A function scales input by efficiency. The input is a nonnegative power and the efficiency is a fraction. Which cases anchor the contract?',[
      t('At zero efficiency the delivered power must be zero. At one the model has no loss. An interior case such as 0.5 halves the input.'),
      t('An argument of 85 signals a likely percent-versus-fraction error. Reject it with a message naming the required range. Avoid silently guessing how the caller encoded the value.')],
      'For a passive drive in steady operation, the output must lie between zero and the input.')
  ],
  practice:[
    num('A shaft delivers 420 W at 1200 rpm. Under steady rotation, find torque magnitude.','Torque','N·m',420/(40*Math.PI),.002,'Convert the speed into rad/s first.',[t('The shaft makes 20 turns per second. Divide 420 by 40π to obtain 3.342 N·m.')],'Multiply by 40π to check the power.',[[.35,'The ratio used the speed in rpm. Convert revolutions per minute to radians per second.']]),
    decide('A helper accepts any finite nonnegative pressure and a strictly positive area. Which input belongs in its invalid-input tests?',[
      ['0 Pa and 20 mm²','The model permits zero differential pressure.'],['20 Pa and 0 mm²','An area of zero violates the stated input contract.'],['20 Pa and 20 mm²','Their different units allow identical displayed numbers.']],1,'Read the domain of each argument independently.',[t('Only the area excludes zero. Check that the function signals the domain error before proceeding.')],'A boundary test should cover both allowed and forbidden edges.'),
    num('An ideal gear stage doubles torque and halves speed. Its 2.2 N·m input turns at 600 rpm. Find output power.','Output power','W',44*Math.PI,.03,'Check conservation across an ideal stage.',[t('The output runs at 300 rpm, or 10π rad/s, with torque 4.4 N·m. Their product is 138.23 W.')],'Input power is 2.2 × 20π W.'),
    decide('A helper reads room_temp from a global variable. Two files contain different measured room temperatures. Which modification makes the dependence explicit?',[
      ['Round the output to one decimal place','The value used for the room still depends on outside state.'],['Rename the global variable room_temp_c','The unit is clearer but the caller still supplies no measurement.'],['Pass room_temp_c as a parameter','The caller identifies the measurement that belongs with its data.']],2,'Inspect the function call without reading the surrounding file.',[t('A parameter exposes the required input. A test can supply a second temperature directly.')],'Holding the other inputs fixed should isolate the effect of room temperature.')
  ],
  assignment:assignment('Audit two labels on one gearmotor','A constant-speed motor draws 720 W at 1500 rpm. At that operating point its efficiency is 0.85. Its 5 to 1 reduction has efficiency 0.92. A separate sheet labels 720 W as shaft output.',[
    'Write separate functions for delivered power, reduced speed and torque. State the accepted units and parameter ranges.',
    'Calculate output speed, delivered power and torque from the measured input. Repeat using the disputed label.',
    'Use a power balance to explain the disagreement. Include tests for zero speed, zero input power and efficiency greater than one.'
  ],[
    t('At the motor shaft the power is 612 W. After reduction it is 563.04 W at 300 rpm. The output torque is 563.04/(10π) = 17.922 N·m approximately.'),
    t('If the 720 W value were shaft output, the gearbox would deliver 662.4 W and about 21.085 N·m. The two interpretations differ by the omitted factor of 0.85.'),
    t('The measured-input model dissipates 108 W in the motor and 48.96 W in the gearbox. A zero-speed torque request needs a separate model, zero input gives zero steady output and an efficiency above one violates the passive-stage assumption.'),
    py('Here is one implementation for finite inputs in W and rpm. The reduction ratio means input speed divided by output speed. Test the power balance before trusting the torque.',
`from math import pi

def delivered(watts, eta):
    if watts < 0 or not 0 <= eta <= 1:
        raise ValueError("Check power and efficiency")
    return watts * eta

def reduced(rpm, ratio):
    if rpm <= 0 or ratio < 1:
        raise ValueError("Check speed and reduction ratio")
    return rpm / ratio

def torque(watts, rpm):
    if watts < 0 or rpm <= 0:
        raise ValueError("Check shaft power and speed")
    return watts / (2*pi*rpm/60)

output = delivered(delivered(720, 0.85), 0.92)
print(round(torque(output, reduced(1500, 5)), 3))`,'17.922','Change output to delivered(720, 0.92) to test the disputed label. For the original electrical input, output plus both losses must equal 720 W.')
  ]),
  readings:[pythonDoc('Defining functions','controlflow','Compare local parameters with names read from the surrounding scope.'),pythonDoc('Raising and handling exceptions','errors','Trace a ValueError from its source to the calling code.')]
} satisfies Week
