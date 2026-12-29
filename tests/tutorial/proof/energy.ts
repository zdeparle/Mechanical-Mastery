import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: "01", start: 1, pause: 2,
    why: "The marginal input advantage of A at peak is positive. At low service it is negative. The energy-weighted mean with inputs as weights reproduces the overall ratio.",
    quantities: [[100/.35-100/.4,35.7142857143],[20/.3-20/.2,-33.3333333333],[(250*.4+900*.2)/1150,280/1150]],
  },
  {
    week: "02", start: 0, pause: 1,
    why: "Fix fuel flow and the output meter. Dividing by HHV reduces the ratio. Uncondensed vapor at the reference state removes the heating-value difference from the gross ceiling.",
    quantities: [[.01*(50-45)*1000,50],[500-50,450],[460/500,.92]],
  },
  {
    week: "03", start: 2, pause: 0,
    why: "The local conversion fractions decrease from inlet to outlet. Integrating the difference between the two environmental temperatures against heat capacity rate divided by temperature gives the added availability.",
    quantities: [[1-300/450,1/3],[1-300/350,1/7],[40*Math.log(450/350),10.05258,.00001]],
  },
  {
    week: "04", start: 0, pause: 2,
    why: "Reversing inlet swirl adds twice the original inlet angular-momentum term times rotor speed. Fixed velocity triangles preserve work per mass, so power follows mass flow.",
    quantities: [[160*110-80*(-20),19200],[3*(1-1/3)*(17600-1600)/1000,32]],
  },
  {
    week: "05", start: 2, pause: 1,
    why: "At fixed pressure, mass throughput scales as inverse absolute temperature. The saved mass flow multiplied by the hot net work gives recovered power.",
    quantities: [[20*300/320,18.75],[500-320*1.2,116],[(20-18.75)*116,145],[1.25*140,175],[20*(384-360),480]],
  },
  {
    week: "06", start: 1, pause: 0,
    why: "At constant target the steam-to-condensate ratio equals the cold enthalpy gap divided by the hot gap. A warmer cold inlet shrinks the numerator. The inlet ratio exceeds the outlet fraction.",
    quantities: [[(720-200)/(2800-720),.25],[(720-300)/(2800-300),.168]],
  },
  {
    week: "07", start: 0, pause: 2,
    why: "Cold-end sensible preheat accounts for the difference in specific duties. The new stack limit leaves the gas hotter than required at the evaporator outlet.",
    quantities: [[2500-2000,500],[4.8*2500,12000],[600-4.8*2000/30,280]],
  },
  {
    week: "08", start: 2, pause: 1,
    why: "A fixed electrical service moves the lost generation to the reference plant. For 40 kWh useful heat the boiler and replacement generator have equal primary inputs, leaving the plant increment.",
    quantities: [[20/.4,50],[40/.8-20/.4-10,-10]],
  },
  {
    week: "09", start: 1, pause: 2,
    why: "With the line outside, only the first enthalpy rise is useful. With the line inside, energy balance gives useful heat as condenser duty less compressor power.",
    quantities: [[.2*(375-235),28],[.2*(430-385),9],[(.2*(430-235)-9)/9,30/9]],
  },
  {
    week: "10", start: 0, pause: 1,
    why: "Shifting one thermal unit cuts input by the difference between reciprocal COPs. With controls embedded only the two bin inputs remain.",
    quantities: [[1/1.5-1/3,1/3],[600/3+900/1.5,800],[820-800,20]],
  },
  {
    week: "11", start: 2, pause: 0,
    why: "Energy and vapor rates separately sum on the common dry basis. The water mole fraction times total pressure gives the partial pressure to compare with saturation.",
    quantities: [[(.4*.018+1.2*.008)/1.6,.0105],[(.4*80+1.2*44)/1.6,53],[100*.0105/(.622+.0105),1.66008,.00001]],
  },
  {
    week: "12", start: 1, pause: 2,
    why: "The short peak needs 20 kWh and only 12.5 kWh can cross the exchanger. Each hour draws 50/0.90 kWh from storage, so the stated inventory lasts 2.7 hours.",
    quantities: [[.25*80,20],[.25*50,12.5],[150/(50/.9),2.7]],
  },
  {
    week: "13", start: 0, pause: 1,
    why: "Source electricity and pump readings have the same primary meter basis here. A lower bound on B is the source alone, which exceeds A even with its pump included.",
    quantities: [[(500+40)/3.6,150],[(500+20)/4,130],[150-(130+12),8]],
  },
  {
    week: "14", start: 2, pause: 0,
    why: "Only avoided fuel changes with the fuel price. A lower fixed premium shifts the cost line down without changing its positive slope. The negative of the new intercept divided by the slope gives the revised crossing.",
    quantities: [[-700*(41-40),-700],[(700*40-5000)/200,115],[1000/200,5]],
  },
] satisfies Evidence[]
