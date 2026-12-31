import type {Pair} from '../types'

export default {
  from:'manufacture', before:'13', to:'practice', after:'04',
  title:'An embossing die saves bronze blanks',
  setup:'A badge shop buys bronze blanks, one per press start. Each blank becomes either an accepted badge or scrap with no recovery. Treat yields as exact long-run fractions, assume ample capacity and ignore taxes. All prices are illustrative.',
  compare:'Why must the two dies deliver the same accepted output before you compare costs?',
  reason:'The order buys 990 accepted badges each year. Changing the yield reduces the required starts from 1320 to 1100. Those 220 avoided starts are genuine savings. Comparing equal numbers of starts instead would compare different numbers of saleable badges.',
  recall:{
    kind:'choice',
    prompt:'During a trial the raw blank costs 4 credits. Each start incurs another 2 credits at the press. Accepted badges alone receive a backing costing 1 credit each. The yield is 75%. What is the variable cost per accepted badge?',
    options:[
      {text:'9.00 credits', feedback:'The shop pays for all press starts, then one backing per accepted badge.'},
      {text:'7.00 credits', feedback:'This counts one start per accepted badge and leaves the cost of rejected blanks and press work unassigned.'},
      {text:'9.33 credits', feedback:'This charges a backing to rejected badges as well as to accepted ones.'},
      {text:'8.33 credits', feedback:'This charges all the raw material but only the press work on accepted badges.'},
    ],
    correct:0,
    hint:'Follow a group of four starts through both charging points.',
    solution:[
      {text:'Four starts cost 24 credits in blanks and pressing. Three accepted badges receive backings.', math:'C=4(4+2)+3(1)=27'},
      {text:'Divide the entire cost by the three accepted badges.', math:'C/3=9\\ \\text{credits per badge}'},
    ],
    check:'Rejects consume raw stock and press time. Only accepted badges consume backing stock.',
  },
  apply:{
    kind:'number',
    prompt:'A two-year order needs 990 accepted badges each year. A new die raises yield from 75% to 90%. The avoidable cost is USD 5 per start, paid at each year-end. Other operating costs are identical. The new die returns USD 110 at the end of year two, the old die has no resale value, and the effective annual rate is 10%. What purchase price today exactly equals the discounted savings and resale proceeds?',
    label:'Maximum price', unit:'USD', value:2000, abs:0,
    slips:[
      {value:2310, feedback:'This adds future savings and sale proceeds without discounting.'},
      {value:1909.090909090909, feedback:'Only the annual savings are included here. The end-of-order sale is an additional recovery.'},
    ],
    hint:'Find the difference in annual starts at fixed output, then discount the savings and the sale to the purchase date.',
    solution:[
      {text:'The two dies require 1320 and 1100 starts per year. The difference saves USD 1100 per year.', math:'5(990/0.75-990/0.90)=1100'},
      {text:'The second year closes with both operating savings and the extra sale proceeds.', math:'P_{\\max}=\\frac{1100}{1.10}+\\frac{1100+110}{1.10^2}=2000\\ \\mathrm{USD}'},
    ],
    check:'At USD 2000, financing the balance at 10% leaves USD 1100 after the first saving. It grows to exactly USD 1210 by the last payment. A higher price would exceed the discounted benefit.',
    context:'specified limit',
    limitFeedback:{
      below:'A lower purchase price would leave a surplus after the sale. Check the cash flows that make the two alternatives tie today.',
      above:'The purchase price exceeds the discounted benefit. Recheck when each annual saving and the final resale receipt occur.',
    },
  },
} satisfies Pair
