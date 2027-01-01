import {reported} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case04'

export default withDrive({
  id:'04', title:'Partition functions and budget interfaces',
  question:'A camera delivers every line it is asked for. Why is a scale bar near the end of the drawing too short?',
  goals:['Map material, energy and information across subsystem boundaries.','Convert a motion specification into trigger and data rates.','Allocate an end-to-end spatial error without double counting.'],
  needs:['Position as the integral of velocity.','Worst-case addition of bounded errors.'],workshop:'02-03',
  sections:[
    s('Follow the event that creates a line',
      t('Begin with functions. Support the facsimile, establish its datum, illuminate a strip, locate that strip, integrate light, transport the line and bind a complete file to an identifier. Several parts may perform one function. One processor may serve several functions.'),
      t('For a candidate moving line sensor, write the interface from the carriage to acquisition in plain language. Which coordinate triggers a line, which edge counts, where is the optical center during exposure and how does a missed trigger appear in the record?'),
      t('Draw arrows in both directions. A camera can report busy, an image sink can report a full queue and a controller can mark a pass incomplete. An arrow labeled data needs a unit, timing assumption, allowed variation and failure response.')),
    s('Change domains without losing units',
      t('For a uniform spatial pitch p and constant speed v, a line is due every p/v seconds. A free-running clock produces a different spacing at a different speed. A position trigger keeps the nominal spacing but changes the time available to the sensor.',String.raw`f=\frac{v}{p},\qquad \dot B=fN_y k`),
      t('Here Ny is transverse samples per line and k is stored bytes per sample. The expression gives raw payload. Account separately for packet headers, encoding, callbacks and storage delays. Count an unpacked 12-bit signal stored in a 16-bit word as two bytes.'),
      t('If the receiver pauses while acquisition continues, integrate the excess rate over the pause. A buffer can bridge a temporary deficit only if later service can empty it before the next deficit.')),
    s('Assign the error once',
      t('Use a closed loop from the sheet datum through the guide and encoder to the optical center and back to the registered file. Write signed X contributions on that loop. Define positive X along the scan. For a small counterclockwise rotation θ, a point at transverse coordinate y moves by approximately −yθ along X. In the equation use signed lever arm h = −y. A positive timing error means the exposure midpoint is late.',String.raw`e_x\simeq e_{\mathrm{datum}}+e_{\mathrm{scale}}+h\theta+v\delta t+e_{\mathrm{map}}`),
      t('An 80 µm budget can reserve 20 for datum transfer, 15 for scale, 10 for timing and 20 for structural geometry. The remaining 15 must cover mapping and any design reserve. Verification uncertainty will also consume part of the demonstrated margin.'),
      t('If an end-to-end calibration has already absorbed repeatable scale error, include its residual after calibration. Charging the original scale error and the full end-to-end residual to the same sum can count the same effect twice.')),
    {title:'Will the queue be ready for the next pause?',steps:[
      {text:'In an interface trial, bytes arrive continuously at 4 MB/s. Each second the receiver waits 0.15 s, then serves up to 4.6 MB/s during the remaining 0.85 s. Start with the buffer empty. Use decimal megabytes.'},
      {text:'The first pause fills 0.60 MB. While the receiver works, the queue drains at just 0.60 MB/s because incoming traffic continues. After one full cycle 0.09 MB remains.',
        math:'4(1)-4.6(0.85)=0.09\\ \\mathrm{MB}'},
      {text:'The fifth pause starts with 0.36 MB waiting and ends with 0.96 MB. A 1 MB buffer survives that pause and overflows in the sixth. More memory buys time. To prevent a long-run increase at the quoted duty, the active service rate must reach at least 4/0.85 MB/s, with additional room for departures from the model.'}
    ]}
  ],
  worked:[
    ex('Translate latency','At 50 mm/s the optical exposure midpoint occurs 0.30 ms after a trigger. What fixed position advance accumulates?',[
      t('Multiply 50 mm/s by 0.00030 s to get 0.015 mm or 15 µm.'),
      t('A constant offset can enter the coordinate calibration. A changing offset remains after that correction.')],
      'Distinguish displacement to the midpoint from travel during exposure.'),
    ex('Absorb a pause','The sensor produces 4 MB/s. An initially empty queue receives every byte while the receiver stalls for 0.12 s. Service resumes at 6 MB/s while acquisition continues. Using decimal MB and continuous rates, find peak backlog and time to drain it.',[
      t('An initially empty queue accumulates 0.48 MB. The net clearing rate after restart is 2 MB/s.'),
      t('Draining the backlog takes 0.24 s after service resumes.')],
      'A second pause sooner than this starts with retained data.'),
    ex('Inspect the time base','A clock triggers at 500 Hz. The stage travels at 49 mm/s for one second while software assumes 50 mm/s. Compare actual and assigned pitches and calculate the signed file-coordinate error over 500 complete intervals.',[
      t('Actual pitch is 49/500 = 0.098 mm. The stored pitch is 0.100 mm.'),
      t('Over 500 intervals the coordinate record grows 1 mm ahead of the mechanism.')],
      'A complete line count can coexist with an incorrect image scale.')
  ],
  practice:[
    num('A head travels at 50 mm/s. One line is requested every 0.100 mm. Find the nominal trigger rate.','Line rate','Hz',500,.01,'Divide distance per second by distance per line.',[
      t('Successive triggers are 0.100/50 = 0.002 s apart. One trigger per line gives a rate of 500 Hz.')],'The corresponding period is 2 ms.'),
    num('In another run the camera delivers 400 lines per second. Each line holds 5,000 samples at two bytes per sample. Find the raw rate in millions of bytes per second.','Data rate','MB/s',4,.0001,'Count bytes per line first.',[
      t('Each line takes 5,000 × 2 = 10,000 bytes. The raw rate is 10,000 × 400/10⁶ = 4 MB/s.')],'Header and retry traffic remain additional.'),
    decide('A camera rejects a trigger while busy. The system still writes a full-sized file by repeating the previous line. Which interface change makes the defect detectable?',[
      ['Raise the nominal count of pixels in each recorded line.','More pixels alone cannot identify a repeated line.'],['Trace each trigger through exposure to the saved row.','Independent counts and associations expose the omission.'],['Compare the byte count of each file with its target size.','A repeated line can preserve the exact byte count.']],1,'Trace one request through all handoffs.',[
      t('Compare the expected position list with actual exposures and their stored rows before the file receives an accepted status.')],'A reference scale image can then test the spatial mapping.'),
    reported(num('Allocate an 80 µm worst-case X limit among datum 20, scale 15, timing 10 and structure 20 µm. What remains for all other terms?','Remaining allowance','μm',15,0,'Subtract the sum of the magnitudes.',[
      t('The four terms total 65 µm. The balance is 15 µm.')],'Correlated errors can all point in the same direction.'), 'length limit')
  ],
  assignment:assignment('Publish an interface drawing','A variant uses position triggers 0.100 mm apart up to 55 mm/s. Each of 4,000 transverse samples occupies two bytes. From an empty queue the receiver can pause for 0.20 s and then drain at 5.5 MB/s total. Count arrivals in the half-open pause interval, with the restart instant assigned to service. Use continuous rates for recovery. Take 1 MB as one million bytes. Timing variation after fixed-delay correction is bounded by 0.15 ms.',
    ['Draw the position, exposure, storage and fault paths.','Size the raw queue and compute the recovery interval at the fastest speed.','Test the 10 µm timing allocation and identify a missing service guarantee.'],[
      t('Peak trigger rate is 550 Hz. The stream reaches 4.4 MB/s. One such pause at full rate adds 110 lines, or 0.88 MB before overhead. Counting an arrival at both endpoints before a service event could require space for 111 lines.'),
      t('The net drain is 1.1 MB/s, so a further 0.80 s of uninterrupted service is needed. Ask how often pauses can recur and what earlier traffic shares the memory.'),
      t('Position variation from timing is 55 × 0.00015 = 0.00825 mm, or 8.25 µm. The timing allocation holds under the stated bound. Link encoder position and trigger ID to exposure time, line ID, queue status and saved row. A missing or repeated row must prevent acceptance of that file. Preserve the raw counters and mark the sheet for another attempt under the same identifier.')]),
  readings:[reading("NASA · System design processes","https://www.nasa.gov/reference/4-0-system-design-processes/",'Follow the allocation from a system function to its interfaces.'),reading("MIT · Errors in precision machines","https://ocw.mit.edu/courses/2-75-precision-machine-design-fall-2001/6587342c5f6ffe66f4da3e4e634891a2_topic4errorsinprecisionmachines.pdf",'Trace the geometry connecting a measured coordinate to the point of interest.')]
} satisfies Week,study)
