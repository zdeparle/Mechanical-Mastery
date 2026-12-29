import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  title:'Should the spare come from the same batch?',
  weeks:['08','10','12','13'],
  setup:'A two-channel optical reader needs only one working channel to finish a job. Sketch a failure tree and name one event that cannot be counted independently for the two channels.',
  main:{
    brief:'For a simulated reader, classify each production batch as ordinary or porous. Before inspection, 12% of batches are porous. One sample check per channel flags 60% of porous batches and 2.5% of ordinary batches. A negative result means no flag. During a fixed run, if the shared clock works, the chance of losing a channel is 75% for a porous batch and 2% for an ordinary batch. Given batch classes and a working clock, channel losses are independent of checks and each other. A common clock loss disables both channels with probability 1%, independently of other events. Either channel alone can finish. First choose channels from two independent batches, with independent check errors. Both checks come back negative. Use the stated probabilities as known. A classroom target permits at most 1.8% total chance of losing the job.',
    tasks:[
      num('After the two negative results, what is the probability that the first channel came from a porous batch?','Conditional probability','%',5.298013245,.0006,'For the first channel, form the fraction of all negatives contributed by porous batches. Ask if the second check changes that fraction.',[
        t('Out of 1,000 representative candidates the expected negative counts are 120(0.40) = 48 porous and 880(0.975) = 858 ordinary.'),
        t('The first result therefore gives 48/906 = 5.29801%. The other independent batch supplies no additional evidence about the first.')],
        'A negative reduces the prior 12% but cannot clear the batch with certainty.',[[40,'This is the chance of a negative given porosity. The requested conditioning runs the other way.'],[4.8,'That is the joint share of porous and negative in the original population. Divide by the negative share.']]),
      num('For a working clock, what percentage of such negative first channels are expected to fail during the run?','Channel loss','%',5.867549669,.0006,'Average the two failure probabilities using the batch mix remaining after screening.',[
        t('Among the 906 expected negatives, 48(0.75) + 858(0.02) = 53.16 expected losses give 5.86755%.')],
        'The result lies between 2% and 75%.',[[10.76,'That mixture still uses the batch proportions before inspection.']]),
      num('Include the shared clock. What is the total job-loss probability for this inspected pair?','Job loss','%',1.340838577,.00006,'Partition by whether the clock works. Only the working-clock branch requires two channel failures.',[
        t('The two inspected channels remain independent conditional on a working clock because their batches were chosen independently.'),
        t('Use 0.01 + 0.99(53.16/906)² = 0.01340839. In percent this is about 1.34084%.')],
        'A common clock failure alone contributes one percentage point.',[[.463607675,'Squaring a loss probability that already contains clock failure counts two independent clocks.'],[100*(53.16/906)**2,'That accounts for the two channels conditional on clock success.']]),
      decide('What can a reviewer conclude about redundancy for this run?',[
        ['An extra identical channel would remove the one percent floor.','Every channel still depends on the same clock.'],
        ['The calculated pair meets the target, with clock loss dominating the remaining risk.','Clock loss contributes 1.00 percentage point out of roughly 1.34.'],
        ['A negative check proves an ordinary batch.','Some porous batches pass the check.']],1,'Compare the two disjoint paths to job loss with the allowed total.',[
          t('About 0.341 percentage point of loss remains in the working-clock branch. The clock alone would exceed a target below 1%.')],
        'A different run duration requires appropriate channel and clock data.')
    ],
    defend:'Draw the conditional failure tree. Identify where independence enters the calculation and describe an observation that could contradict it.',
    review:[
      t('First update each batch class using its own check. Conditioning on a separate batch’s result leaves the first distribution unchanged.'),
      t('The shared clock is a single event above the channel split. In its success branch multiply the two conditional loss probabilities.',String.raw`P(\mathrm{loss}\mid -,-)=p_c+(1-p_c)P(F_1\mid -,C)P(F_2\mid -,C)`),
      t('Here C denotes a working clock. Excess paired losses under a known working clock could point to a shared environment or a dependence between batches. Counting such failures as independent could overstate redundancy.')
    ]},
  transfer:{
    brief:'The two channels now come from the very same batch. The two sample checks still have independent errors conditional on the batch class, and both results are negative. Given that common class and a working clock, the channel failures remain independent. Keep all probabilities and the job target unchanged.',
    tasks:[
      num('What is the revised chance that their common batch is porous?','Shared batch probability','%',2.243645925,.00006,'Both negatives now update one hidden class. Square the likelihoods before normalizing.',[
        t('Use porous weight 0.12(0.40)² and ordinary weight 0.88(0.975)². Their normalized porous share is 2.24365%.')],
        'Two checks of one batch give stronger evidence about that batch than one check.',[[5.298013245,'The second observation now supplies information about the same batch.']]),
      num('Recalculate the probability of losing the job with this sourcing change.','Same-batch loss','%',2.28814184,.00006,'Calculate the chance of two losses inside each batch class, then average over the two classes.',[
        t('With posterior porous share r, conditional double loss is r(0.75)² + (1 − r)(0.02)² = 0.0130115.'),
        t('Adding the common clock branch gives 0.01 + 0.99(0.0130115) = 0.0228814, or 2.28814%.')],
        'This exceeds the target even though the porous posterior fell.',[[1.13101696,'This first averages the failure probabilities and then squares. A common batch requires squaring inside each class.']]),
      decide('With the two specified sourcing options, which recommendation is supported by this model?',[
        ['Use the independent batches for the stated target.','Their calculated job risk falls below 1.8% while the same-batch result exceeds it.'],
        ['Use the shared batch because it is less likely to be porous.','The remaining batch uncertainty affects both channels together.'],
        ['The choices are equivalent because the same number of samples was checked.','The checks condition different latent batch structures.']],0,'Compare the total job probabilities with the same threshold.',[
          t('The target concerns the entire job. A lower marginal channel risk cannot alone settle it.')],
        'Traceability of batch identity matters to this decision.')
    ],
    defend:'Reconcile the improved evidence about one batch with the higher job loss. What data would you collect to check the remaining conditional independence assumption?',
    review:[
      t('Within a common class both channels see the same failure probability p. The conditional pair loss averaged across batches is the mean of p². It exceeds the square of the mean by the variance of p.'),
      t('Measure paired outcomes by batch class and separately record clock state. Compare the observed joint loss frequency with the product of marginal losses within each class before trusting the conditional model.')
    ]},
  rubric:['Did I normalize the negative results using the appropriate batch population?','Did I count clock loss exactly once?','Did I explain why the order of averaging and multiplying changes for the paired batch?']
} satisfies StudyCase
