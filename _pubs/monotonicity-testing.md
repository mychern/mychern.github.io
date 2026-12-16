---
title: 'Boolean Function Monotonicity Testing Requires (Almost) \(n^{1/2}\) Queries'
status: publication
date: 2026-06-01
authors: "Mark Chen, Xi Chen, Hao Cui, William Pires, and Jonah Stockwell"
link: "https://arxiv.org/abs/2511.04558"
venue: "STOC '26"
award: "Best Paper Award"
award_url: "https://www.sigact.org/prizes/best_paper.html"
extra_venues:
  - "Invited to the Journal of ACM"
fun_facts:
  - 'Mentioned in <a href="https://www.wisdom.weizmann.ac.il/~oded/MC/421.html" target="_blank">Professor Oded Goldreich''s selection</a> of property testing papers.'
---
We prove a nearly tight \\(\Omega(n^{1/2-c})\\) lower bound for adaptive monotonicity testing of Boolean functions, which moved the lower bound that's been stuck for 10 years, solving an open problem standing for 30 years. We did so based on successfully breaking the barrier of the last construction into a constant number of levels (previous attempts fail to change the lower bound due to trivial attacks).

I contributed by proving most of the intermediate claims in the good case, as well as the good-outcome induction that bounds layer-by-layer information leakage in the new construction. I also took the initiative to prove a first version of the adaptivity hierarchy lower bound, where the construction gives tight bounds for any constant round of adaptivity.

The same construction and similar proofs also settle, up to a sub-polynomial gap, the complexity of testing both monotonicity and unateness in the relative-error model.
