// The decision variable d and the numerical inequalities are in integer nm.
// The counterexample is a typed number in the original display unit.
type Row={tier:1|2|3,key:string,limitNm:number,wrong:string,ok:(d:number)=>boolean,reason:string}
const stack:Row[]=[]
function add(tier:1|2|3,key:string,limitNm:number,wrong:string,ok:Row['ok'],reason:string){
 stack.push({tier,key,limitNm,wrong,ok,reason})
}
add(1,'exam/graphics/mid-a/4',1_480_000,'1.481',
 d=>119_900_000-116_460_000-2*(d+40_000)>=400_000,
 'At 1.481 mm per liner the adverse stack leaves 0.398 mm, below the required 0.400 mm.')
add(1,'exam/graphics/mid-b/4',35_580_000,'35.575',
 d=>d-200_000-(16_100_000+8_080_000+2*1_550_000+6_100_000)>=2_000_000,
 'A 35.575 mm nominal bolt projects just 1.995 mm beyond the largest stack and nut, short of 2.000 mm.')
add(1,'exam/graphics/final-a/11',4_400_000,'4.404',
 d=>3_080_000-(6_980_000-d-20_000)<=520_000&&3_000_000-(7_040_000-d+20_000)>=300_000,
 'The seal would compress by 0.524 mm against a 0.520 mm ceiling. The exact key also gives 0.340 mm at the other extreme.')
add(1,'exam/graphics/final-b/20',18_000_000,'18.0001',
 d=>18_060_000-(d+10_000+20_000)>=30_000&&18_120_000-(d-10_000)<=140_000,
 'The largest key at operating temperature leaves 0.0299 mm against a 0.0300 mm minimum. At the exact key the other gap extreme is 0.130 mm.')
add(1,'exam/manufacture/mid-a/1',66_600_000,'66.598',
 d=>d-64_100_000-2*450_000>=2*800_000,
 'The thin side of the forging retains 0.799 mm of radial stock, short of the 0.800 mm allowance.')
add(1,'exam/manufacture/final-b/20',150_000,'0.151',
 d=>42_000_000-40_700_000-2*d>=2*500_000,
 'A 0.151 mm offset leaves 0.499 mm radial cleanup stock at the near wall, short of 0.500 mm.')
add(1,'exam/machine/mid-b/11',4_000_000,'4.003',
 d=>61_000_000-d-14_000_000-39_000_000>=4_000_000&&6*(75_000_000-(61_000_000+d))>=60_000_000,
 'The acceptable installed length is 57 to 65 mm, centered at 61 mm. A half-tolerance of 4.003 mm gives 3.997 mm of solid clearance at one end and 59.982 N at the other.')
add(1,'exam/capstone1/mid-a/9',860_000,'0.859',
 d=>d-60_000>=800_000&&d+60_000<=1_200_000,
 'An indicated 0.859 mm allows a true width of 0.799 mm. The acceptance interval cannot extend below 0.800 mm.')
add(3,'exam/graphics/final-a/19',9_000,'9.012',
 d=>[194_000,231_000].every(m=>m-d>=180_000&&m+d<=240_000),
 'The second inspection interval would reach 240.012 µm against a 240 µm ceiling.')
add(3,'exam/graphics/final-b/11',70_000,'70.08',
 d=>100_040_000+35_000+55_000+d<=100_200_000&&100_040_000-35_000-55_000-d>=99_800_000,
 'The nominal sum is high by 40 µm. Allowing 70.08 µm on the third length can put the assembly 0.08 µm above its upper limit.')
add(3,'exam/machine/final-a/6',35_000,'35.02',
 d=>400_000-(50_000+2*d+30_000)>=250_000&&400_000+(50_000+2*d+30_000)<=550_000,
 'The common dimension enters twice. Increasing its half-width by 0.02 µm spends an extra 0.04 µm at both gap limits.')
add(3,'exam/machine/final-b/16',10_000,'9.99',
 d=>30_000+30_000+2*(30_000-d)<=100_000&&d<=30_000,
 'Cutting 9.99 µm from the original half-width leaves 100.02 µm of gap variation, above the 100 µm budget.')
export const drawingProofs=stack
