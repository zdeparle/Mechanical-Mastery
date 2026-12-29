import type {Guide} from './teaching'
import {close,parseQuantity} from '../bank/units'

/** A numerically plausible intermediate result is a reason to offer a check.
 * It does not identify a student's method. Never persist a misconception here.
 * Each number is expressed in the last step's requested unit. */
type Check = [value:number,question:string]
const comparisons:Record<string,Check[]>={
  '01-01':[[2240,'That is the distance in millimeters. Try writing the unit after the number. How many meters would a thousand counts cover?']],
  '01-02':[[.45,'That is the distance the package covers north in one second. How long does the diverter run?'],[.45/3.2,'Follow the units. What must you do with seconds to turn meters per second into meters?']],
  '01-03':[[.2,'The magnitude of the average velocity is right. Which sign does west have on this axis?'],[-1.2,'That is the signed change in position. Spread it over the full interval.']],
  '01-04':[[3.5+.6,'If the gate opened then, would the parcel arrive before or after the required crossing?'],[3.5,'The gate has to open while the target is still on its way. Allow time for the fall.']],
  '02-01':[[.3,'The camera ends at the smaller mark. Which sign belongs on the change in position?'],[.65-1.4,'That is the change in position. How long was this edit?'],[(.65-1.4)/3.75,'The first frame is already 1.25 seconds into the take. Measure time between the two frames.']],
  '02-02':[[.018/2.04,'The clock started long before the shutter opened. Which two timestamps bracket the motion you measured?'],[.018/40,'Keep both readings in the same system. If the distance is in meters, how long is 40 ms in seconds?']],
  '02-03':[[1.28-.43,'That is the displacement. Where was the lens before this move?'],[-.6+1.28+.43,'Trace the second leg on a number line. Which way do the coordinates run as the lens moves left?']],
  '02-04':[[1.8/4,'That is the average speed for the whole take. The two end ramps spend time below that speed. What area must the middle marker make up?'],[.9,'That is the speed limit. Add the areas under the four segments to see where the camera would stop.']],
  '03-01':[[1.5,'Think of the instrument alone. It is moving right and slowing. Which way must the mount push it?'],[-.75,'That is the acceleration. Would a heavier instrument require the same force?']],
  '03-02':[[2.4*1.5/2,'The brake brings the cart to rest before the recorder stops. Find the base of the velocity triangle from the deceleration.'],[2.4*1.5-1.5**2,'A constant negative acceleration for all 1.50 seconds would reverse the cart. When does braking end?']],
  '03-03':[[54/1.2,'That is the brake force in newtons. Which speed would make the brake absorb energy fastest?'],[54/1.2*3/2,'That is the average power for the stop. Compare the speed at first contact with the average speed.']],
  '03-04':[[10*2.2-15,'That is the remaining momentum. What does one kilogram of this cart carry?'],[-15/10,'That is the velocity change. Include the initial motion.']],
  '04-01':[[-36*.2,'The pull accounts for that moment. What else is turning the handle?'],[36*.2+2,'Follow the end of the handle downward. Does this rotation agree with the sense of the positive couple?']],
  '04-02':[[750/2,'Equal reactions would require a centered load. Compare that value with the measured roller reaction.'],[750+450,'Both supports carry the lamp. Count which forces point up before writing the vertical balance.']],
  '04-03':[[750,'The tie is horizontal. How much of the sloping force acts along it?'],[750*.6,'That is the vertical component. Look along the tie from the roller.']],
  '04-04':[[630,'That is a moment in newton meters. How many newton meters does each newton of push supply?'],[630*2.5,'Would a higher push point make the stand easier or harder to tip?']],
  '05-01':[[8.1/120,'One megapascal is one newton per square millimeter. What load acts in newtons?']],
  '05-02':[[240*.0029,'That extension includes the part the tie recovers. Follow the unloading line back to zero load.'],[240*.0017,'That length springs back. How much extension stays after unloading?']],
  '05-03':[[28*75,'The dial shows a gap in millimeters. Keep the same length unit as the stiffness, or include a force unit with your answer.'],[0,'The backup has just started to touch. What force is the first tie carrying at that instant?']],
  '05-04':[[2.609,'The stress at a given section can stay the same while the total twist changes. How many meters now contribute?'],[2.609*.95/.70,'The new shaft is shorter. Would two equal lengths end to end twist more or less than one?']],
  '06-01':[[27,'The load is bigger than the starting shear. Track the jump through zero as the cut passes the wheel.'],[48+75,'A downward load steps this diagram down. Compare the size of the step with the starting value.']],
  '06-02':[[60*5**2,'That is the change caused by moving the reference axis. What does the patch contribute about its own center?'],[80+60*5,'Check the powers of length. What power of the offset puts the result in millimeters to the fourth power?'],[80-60*5**2,'The patch lies below the axis. Does the sign of the offset survive squaring?']],
  '06-03':[[.1953125,'That was the drop with the heavier package. Keep the section fixed and change the force.'],[.1953125*100/64,'The rail is carrying less weight. Which way should the deflection change?'],[3.125*64/100,'Compare the orientation of the section with the one in the question. Which dimension stands upright?']],
  '06-04':[[6.580/2,'The effective length doubles. Check the exponent on that length in Euler’s load.'],[6.580,'The column is the same height, but the end restraints changed. Compare the possible buckled shapes.']],
  '07-01':[[.45*18*Math.PI,'That is where the head turns around. The motor keeps accelerating after the angular velocity reaches zero.'],[.4*9,'The command gives turns. How far does the belt travel in one complete turn?']],
  '07-02':[[24/.16,'Divide inertia by mass and check the remaining unit. The answer needs a length.'],[12,'That is a possible dial setting. What radius would balance both inertia terms on a continuously adjustable drive?'],[12.5,'Keep the radius continuous for now. The best dial setting and the peak of the smooth curve can differ.']],
  '07-03':[[.012582,'That is a time in seconds. How far does the head advance during one oscillation?'],[96*.012582,'That spacing would fit the original traverse speed. What changed about the distance covered during one period?']],
  '07-04':[[.01638675,'The filter timing stayed fixed. What happened to the amplitude of the force that keeps driving the head?'],[.02,'That is the allowed amplitude. Use the measured response to the smaller force to predict the actual amplitude.']],
  '08-01':[[4*2.5,'That is the torque from an ideal train. Trace the power through both contacts.'],[4*2.5*.95,'That accounts for one mesh. How much of the remaining power reaches the output?']],
  '08-02':[[10/232,'That is the extension in millimeters. You can include mm after your number or convert to micrometers.']],
  '08-03':[[16+.3*10,'That is the bolt tension. Draw a cut through the faces to find what is still squeezing them together.'],[16-.3*10,'The factor C gives the share that stretches the bolt. Which share relieves compression?'],[16-10,'The bolt takes some of the extra pull. How much is left to unload the joint?']],
  '08-04':[[24/100,'That accounts for the alternating part. Where does the steady tensile load enter the interaction?'],[208/800,'That accounts for the mean stress. What changes as the force cycles?']],
  '09-01':[[.05*1.5*300/375,'That is the final inventory. Which molecules were already in the cylinder?'],[.05*(1.5-1),'That change would fit a constant temperature. Here the gas also warms.']],
  '09-02':[[0,'Insulation blocks heat. Can the moving piston still transfer energy?'],[-16.8,'That is the change in stored energy. Which way did energy travel through the piston?']],
  '09-03':[[64-49,'That magnitude would be right for heat leaving the gas. Which direction counts as positive?'],[64+49,'Both the supplied work and a rise in stored energy appear in the balance. Put them on their respective sides.']],
  '09-04':[[126/300,'That is the sink’s entropy gain. What happened to the source?'],[0,'The working gas returns to its initial state. Do the reservoirs return to theirs?']],
  '10-01':[[.93*9.81*2.15,'That is the contribution of the liquid. What pressure acts on its free surface?'],[.93*9.81*.50,'That is the increase from lowering the tap. What did the tap read before you moved it?']],
  '10-02':[[100*12/(12+18),'Those are the bore diameters. Compare the two cross-sectional areas at equal velocity.'],[100*9/13,'That is the share through the larger bore. Check which line is labeled A.']],
  '10-03':[[.24525*.4,'That is the extra power for the lift change. What was the pump already supplying?'],[.24525*1.2,'This covers the lift alone. Flow through the fittings and pipe still dissipates energy.']],
  '10-04':[[10.1574*1.09,'The change is nine percentage points of rated speed. What fraction of the old speed is that?'],[10.1574*1.1**2,'Head varies as the square of the speed ratio. Which power of speed applies to the flow rate?']],
  '11-01':[[28*.275,'That is a temperature rise. Where does the rise begin?'],[39+28*.35,'Check both changes. What resistance remains in the pad, and what remains at the joint?']],
  '11-02':[[31+26/(21*.085),'The fins cool toward their tips. How much of their geometric area is effective?'],[26/(21*.06225),'That is the rise above the air. The question asks for a thermometer reading.']],
  '11-03':[[4.484903,'The surroundings are hotter than the surface. Which way does the net radiation go?'],[-11.2123,'That exchange rate belongs to the original finish. Which fraction of it remains at the lower emissivity?']],
  '11-04':[[24+48*Math.exp(-3),'That decay would approach room temperature. The electronics keep supplying heat. Where does the temperature settle?'],[32,'That is the eventual temperature. How much of the initial excess remains after three time constants?']],
  '12-01':[[.16-.092,'That allows the insert to grow. Does the surrounding opening also change?'],[.16-.035+.092,'Imagine expanding the insert while holding the opening fixed. Which way would the clearance change?']],
  '12-02':[[.147-.007,'That is the bias-corrected center. Which end of the uncertainty interval gives the smallest gap?'],[.147-.012,'Before using the uncertainty bound, account for the known high reading.']],
  '12-03':[[(39.62-36.18)/4,'That divides all the remaining material among four pitches. How many walls are there?'],[(39.62-36.18)/2,'That is the available thickness of one wall. How many path pitches have to fit in it?']],
  '12-04':[[-.007,'This check uses prediction minus observation. Put the measured change in parentheses before subtracting.'],[-.173,'The two changes have the same sign. How far apart are they on the number line?']]
}

export const stepChecks=(id:string):readonly Check[]=>comparisons[id]??[]
export function checkStep(g:Pick<Guide,'finish'|'id'>,input:string) {
  const {unit,answer,tolerance}=g.finish
  const parsed=parseQuantity(input,unit)
  if('error' in parsed)return {status:'invalid',message:parsed.error} as const
  const matches=(expected:number)=>close(parsed.value,expected,{abs:tolerance,rel:0})
  if(matches(answer))return {status:'correct',message:'That result is within tolerance.'} as const
  const found=stepChecks(g.id).filter(([candidate])=>matches(candidate))
  if(found.length===1)return {status:'check',message:found[0][1]} as const
  if(answer!==0&&matches(-answer))return {status:'sign',message:'The magnitude fits. Check the sign against the definition of the requested quantity.'} as const
  return {status:'retry',message:'That result falls outside the tolerance. Try another calculation or open the hint for this step.'} as const
}
