// The decision variable d and the numerical inequalities are in integer nm.
// The counterexample is a typed number in the original display unit.
type Row={tier:2|3,key:string,limitNm:number,wrong:string,ok:(d:number)=>boolean,reason:string}
const stack:Row[]=[]
function add(tier:2|3,key:string,limitNm:number,wrong:string,ok:Row['ok'],reason:string){
 stack.push({tier,key,limitNm,wrong,ok,reason})
}
add(2,'weekly/graphics/01/4',8_500_000,'8.499',
 d=>2*d-14_000_000>=2*1_500_000,
 'A wall 8.499 mm from the tool axis leaves 1.499 mm beside the barrel, short of 1.500 mm.')
add(2,'weekly/graphics/08/1',260_000,'0.25999',
 d=>d*d>=4*(50_000**2+120_000**2),
 'A 0.25999 mm zone allows 0.129995 mm radially. The parallel axis is 0.130 mm from its target.')
add(2,'weekly/graphics/08/2',102_000,'0.10201',
 d=>d-(8_032_000-8_000_000)<=70_000,
 'The 0.032 mm of bonus diameter cannot raise the zone above 0.102 mm. An answer of 0.10201 mm enlarges it.')
add(2,'weekly/graphics/08/4',11_970_000,'11.97001',
 d=>d+45_000<=12_015_000,
 'The virtual mating boundary and the position allowance must fit the smallest hole. A diameter of 11.97001 mm would need 12.01501 mm at the extreme.')
add(2,'weekly/graphics/13/1',9_978_000,'9.97799',
 d=>d-8_000>=9_970_000&&d+8_000<=10_030_000,
 'At 9.97799 mm the inspection interval reaches 9.96999 mm, outside the inclusive lower limit.')
add(2,'weekly/graphics/14/2',80_000,'0.08001',
 d=>2*65_000-d>=2*25_000,
 'The oversized diametral zone would leave 0.024995 mm of radial gap. The minimum is 0.025 mm.')
add(2,'weekly/graphics/14/4',60_000,'0.06001',
 d=>d+45_000+35_000<=140_000,
 'Spending 0.06001 mm on rotation would permit 0.14001 mm total motion. The full displacement budget is 0.140 mm.')
add(2,'weekly/manufacture/11/4',12_016_000,'12.0161',
 d=>d-4_000>=11_990_000&&d+4_000<=12_020_000,
 'An indicated 12.0161 mm permits 12.0201 mm true size, beyond the inclusive upper limit.')
add(2,'weekly/machine/04/4',6_500_000,'6.505',
 d=>18_000_000-d-500_000-8_000_000>=3_000_000,
 'An extra 0.005 mm of initial compression leaves 2.995 mm of reserve, short of 3.000 mm.')
add(2,'weekly/machine/12/4',35_000,'0.0355',
 d=>300_000+50_000+2*d<=420_000&&300_000-50_000-2*d>=180_000,
 'The oversized spacer tolerance gives an interval from 0.179 to 0.421 mm. Both ends breach the specification.')
add(2,'paired/capstone2/from-capstone1/1',10_030_000,'10.0305',
 d=>d+2*10_000<=10_050_000&&d-2*10_000>=9_950_000,
 'The shared zero cancels. Opposite reading errors could still put the true spacing at 10.0505 mm, above 10.050 mm.')
add(2,'extended/graphics/07-transfer/1',24_050_000,'24.04995',
 d=>{
   const wMin=d-50_000,wMax=d+50_000
   const twiceShift=24_680_000-wMin+2*90_000
   return wMin-22_240_000-twiceShift>=2*450_000&&24_520_000-wMax>=420_000
 },
 'The feasible nominal width is a single point. A foot at 24.04995 mm can leave just 0.44995 mm of lip overlap. A foot at 24.05005 mm can leave just 0.41995 mm of pocket clearance.')
add(2,'recall/graphics/08/1',55_000,'0.05505',
 d=>2*d<=60_000+(14_050_000-14_000_000),
 'The allowed diameter after bonus is 0.110 mm. An offset of 0.05505 mm requires 0.1101 mm.')
add(2,'recall/measure/03/1',12_040_000,'12.04005',
 d=>d+2*Math.hypot(3_000,4_000)<=12_050_000,
 'With the stipulated coverage factor, the decision interval would reach 12.05005 mm. The upper limit is 12.050 mm.')
add(2,'recall/capstone1/05/1',30_000_000,'30.02',
 d=>4*175_000_000-3*d>=610_000_000,
 'A 30.02 mm overlap at each join covers only 609.94 mm of the required 610 mm.')
add(3,'weekly/machine/13/3',72_000,'72.02',
 d=>d+8_000<=80_000,
 'The displayed 72.02 µm could conceal 80.02 µm of true error. The decision requires at most 80 µm.')
add(3,'weekly/mechatronics/01/4',12_000,'12.05',
 d=>13_000+18_000+7_000+10_000+d<=60_000,
 'The four committed terms use 48 µm. Allowing 12.05 µm for the reading takes the total over 60 µm.')
add(3,'weekly/capstone1/02/3',71_000,'71.01',
 d=>d+9_000<=80_000,
 'An indicated 71.01 µm may hide 80.01 µm of true error. The maximum is 80 µm.')
add(3,'weekly/capstone1/04/4',15_000,'15.001',
 d=>d+20_000+15_000+10_000+20_000<=80_000,
 'The four other allocations already take 65 µm. Spending 15.001 µm exceeds the worst-case budget of 80 µm.')
add(3,'weekly/capstone2/02/2',6_000,'6.001',
 d=>d+2_000<=8_000,
 'The largest true deviation at an indicated 6.001 µm is 8.001 µm, above the 8 µm limit.')
add(3,'weekly/capstone2/04/4',67_000,'67.001',
 d=>d+5_000+8_000<=80_000,
 'The two adverse comparison errors can bring 67.001 µm to 80.001 µm, outside the allowed interval.')
add(3,'data/graphics/06/2',2_000,'2.01',
 d=>d+2*(1_500+1_500)<=20_000-12_000,
 'Independent diameter errors remove 3 µm at each end. No indicated interval 2.01 µm wide can stay inside the eight-micrometer band after both guard bands.')
add(3,'paired/manufacture/from-graphics/2',34_000,'34.01',
 d=>2*d+10_000+3*10_000+2*6_000<=2*60_000,
 'At the guide the two pad coefficients are −0.5 and 1.5. Their combined 20 µm plus 6 µm from the probe can turn 34.01 µm into 60.01 µm.')
add(3,'recall/machine/12/2',40_000,'40.01',
 d=>2*340_000+2*40_000+3*d<=2*440_000&&2*340_000-2*40_000-3*d>=2*200_000,
 'The larger half-width can put the gap at 440.015 µm when the maximum is 440 µm.')
add(3,'recall/capstone1/12/2',31_000,'31.01',
 d=>d+4_000<=35_000&&d-7_000>=-25_000,
 'A low indication by 4 µm would put the true deviation at 35.01 µm. The limit is +35 µm.')

// Additional exact geometric decisions found by scanning widths and center distances.
const drawingExtra:Row[]=[
 {tier:2,key:'weekly/graphics/09/4',limitNm:69_000_000,wrong:'68.999',
  ok:d=>d-(55_000_000+6_000_000)>=2*4_000_000,
  reason:'The centered pattern leaves (68.999 − 55 − 6)/2 = 3.9995 mm on each side. The specified minimum is 4 mm.'},
 {tier:2,key:'weekly/mechanisms/01/4',limitNm:25_000_000,wrong:'24.99',
  ok:d=>70_000_000+d>=95_000_000&&d<=95_000_000+70_000_000,
  reason:'A spacing of 24.99 mm cannot close the triangle. The 70 mm link plus the spacing would fall 0.01 mm short of the 95 mm link.'},
 {tier:2,key:'weekly/robotics/11/1',limitNm:52_000_000,wrong:'51.98',
  ok:d=>d-12_000_000-35_000_000-2_000_000>=3_000_000,
  reason:'A separation of 51.98 mm leaves only 2.98 mm of clearance with the tool center 2 mm nearer than planned. The required minimum is 3 mm.'},
]


export const constraints=[...stack,...drawingExtra]
