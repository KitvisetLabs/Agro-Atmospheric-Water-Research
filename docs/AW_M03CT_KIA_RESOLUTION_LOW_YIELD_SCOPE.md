# AW-M03CT: Representative cylinder resolution is not uniform relative uncertainty
Research owner: Kanutsanan Pongpanna; status IN_PROGRESS, 2026-12-30.

## Source and scope
Seyedmahmood Kia, Ali Jahangiri & Mohammad Ameri (2026), [primary source](https://doi.org/10.1016/j.rineng.2026.110960). Primary publisher open-access full text https://www.sciencedirect.com/science/article/pii/S2590123026019924; Creative Commons label, exact subtype unverified; factual paraphrases and arithmetic.

§3.5 combines resolution0.5mL with representative19mL/h and assumed 1% vapor uncertainty to obtain ~2.8%. At selected8g/h, assuming one hour and density1g/mL, same resolution gives illustrative RSS~6.33%. No actual low-row uncertainty, repeated-life or field reliability; source representative high test not automatically lower-rate bound.

## Method and handoff
[JSON](aw_m03ct_kia_resolution_low_yield_scope.json); run `node --test scripts/aw_m03ct_kia_resolution_low_yield_scope.test.mjs`. Arithmetic and controls are original; not local observation. Abhidhamma conditional distinctions methodological only. Actual accepted water unknown.

Next: Report row-specific measured uncertainty, repetition and collection interval rather than universal relative precision.
