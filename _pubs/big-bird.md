---
title: "Big Bird: Resilient Privacy Budgeting Across Untrusted Web Domains"
status: publication
date: 2026-10-01
authors: "Pierre Tholoniat, Alison Caulfield&dagger;, Giorgio Cavicchioli&dagger;, Mark Chen&dagger;, Benjamin Case, Asaf Cidon, Roxana Geambasu, Mathias Lécuyer, and Martin Thomson"
link: "https://arxiv.org/abs/2506.05290"
venue: "SOSP '26"
fun_facts:
  - "Accepted to SOSP'26 with unanimous accepts, bypassing the PC discussion."
  - 'A follow-up to the SOSP ''24 paper <a href="https://arxiv.org/abs/2405.16719" target="_blank">Cookie Monster</a>, which won the Honorable Mention for Distinguished Artifact.'
  - 'At the <a href="https://cs3-erc.org/" target="_blank">CS3</a> NSF site visit day workshop, our work received unanimous top-band rating.'
  - '<a href="https://www.w3.org/2022/08/PROPOSED-PATWG-charter.html" target="_blank">PATWG</a> preliminarily approved adopting this work to their standardization, considered by major browsers including Firefox and Chrome.'
---
Big Bird extends on-device privacy budgeting for private ad measurement so that its differential privacy guarantee holds even when untrusted web domains mount Sybil attacks to deplete users' privacy budgets.

I contributed to formulating and proving the theory for Big Bird's global privacy budget management, including the data modeling, the sensitivity bounds, and the resilience-to-DoS-depletion theorem against Sybil attacks. Building on this analysis, I formalized the per-user-action quota counts that separate benign behaviors from Sybil ones and incorporated them into Big Bird's privacy and graceful-degradation analyses.

On the systems side, I implemented a third of the general DP budget API in Rust, by the time of first public release, that several parallel projects such as CityOS build on. I was also one of the two main contributors evaluating learning with labeled proportions across DP architectures, which helped convince the W3C Private Advertising Technology Working Group (PATWG) of our design.
