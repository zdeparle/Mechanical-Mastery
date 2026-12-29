import type {Pair} from '../types'

export default {
  from:'statistics', before:'02', to:'practice', after:'09',
  title:'A pellet dryer weighs a second reading',
  setup:'A dryer handles batches that are either damp or dry. A moisture probe reports a high or a low signal. The batch state stays fixed during sensing. The calibration run and the production run use different batches and different probe settings.',
  compare:'Why does knowing how often the scanner signals still leave the value of scanning uncertain?',
  reason:'Finishing saves time on average when the chance of dampness exceeds 6/18. That chance is 2/3 after a high signal and 2/11 after a low one. A low result changes the decision to skipping, saving 1.50 minutes per batch on average before charging for the scan.',
  recall:{
    kind:'number',
    prompt:'In calibration, 25% of batches are damp. Each scan returns high with probability 0.80 for a damp batch and 0.20 for a dry one. Two scans are independent given the batch state. If the first scan is high, what is the probability of another high on the same batch? Enter a decimal probability between 0 and 1.',
    label:'Conditional probability', unit:'', value:0.5428571428571428, abs:0.0006,
    slips:[
      {value:0.35, feedback:'This is the chance of a high before seeing any scan. A first high changes the likely composition of the selected batches.'},
      {value:0.19, feedback:'This is the joint probability of two highs. Normalize by the chance of seeing the first high.'},
    ],
    hint:'Calculate the frequency of two highs within each state, then condition on the batches that gave a first high.',
    solution:[
      {text:'Let H₁ and H₂ denote high readings. Add the two possible batch states for each event.', math:'P(H_1)=0.25(0.80)+0.75(0.20)=0.35,\\quad P(H_1H_2)=0.25(0.80)^2+0.75(0.20)^2=0.19'},
      {text:'Restrict the denominator to the batches with a first high.', math:'P(H_2\\mid H_1)=0.19/0.35\\simeq0.543'},
    ],
    check:'The result lies above the unconditional 0.35 but below the 0.80 for a known damp batch.',
  },
  apply:{
    kind:'number',
    prompt:'In production, 40% of batches are damp. One scan gives high with probability 0.75 if damp and 0.25 if dry. A finishing pass always takes 6 min and eliminates rework. Skipping it incurs 18 min of rework if damp and no time if dry. Minimize expected time with or without a scan. What is the greatest fixed scan time per batch that makes scanning no slower on average?',
    label:'Break-even scan time', unit:'min', value:1.5, abs:0, discrete:'seconds',
    slips:[
      {value:3.6, feedback:'This is the saving from perfect knowledge. A real scan misses some damp batches and signals high on some dry ones.'},
      {value:2.7, feedback:'Always skipping costs 7.2 minutes on average. Compare scanning with the better of both actions available without information.'},
    ],
    hint:'First choose the best fixed action. For each signal, compare the expected time contributions of passing and skipping over all arriving batches.',
    solution:[
      {text:'Without a scan, finishing takes 6 minutes versus 7.2 expected minutes if skipped. High occurs on 0.30 damp and 0.15 dry fractions of all batches. Low occurs on 0.10 damp and 0.45 dry fractions.', math:'P(H)=0.45,\\qquad P(L)=0.55'},
      {text:'Finish after a high signal and skip after a low one. Their combined expected time leaves the rest of the six minutes available for sensing.', math:'6-\\min(6\\cdot0.45,18\\cdot0.30)-\\min(6\\cdot0.55,18\\cdot0.10)=1.50\\ \\mathrm{min}'},
    ],
    check:'At 1.50 minutes per scan the best policies tie. Scanning saves time below that boundary and costs time above it. Perfect information would be worth 3.60 minutes per batch.',
  },
} satisfies Pair
