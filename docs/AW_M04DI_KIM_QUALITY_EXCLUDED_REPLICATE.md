# AW-M04DI — KIM QUALITY EXCLUDED REPLICATE
Research-owner: Kanutsanan Pongpanna
Status: source-scope evidence, not accepted field outcome.

Source: Jae Soon Kim, Sung Min Jung, Woo Young Kim, Hyeong-Seok Lee, Dong Joo Kim, You Kyung Chung, Eun Hye Kim, Seung Won Han and Han Na Chu (2026-11-03), Sustainability 18(21):11185, [primary DOI](https://doi.org/10.3390/su182111185); [publisher](https://www.mdpi.com/2071-1050/18/21/11185), CC BY; accessed 2026-12-30 ICT.

Table1 one widely discrepant observation omitted for TOC/K (2/3 retained); lower mean EC .02 vs .12 dS/m does not establish broad chemical/microbial safety. K nondetect in retained two is not three zeros. Separate 2018 coliform check not evidence for 2019; no long-term or potable clearance.

Machine-readable: [record](../docs/aw_m04di_kim_quality_excluded_replicate.json); [test](../scripts/aw_m04di_kim_quality_excluded_replicate.test.mjs). Reproduce: `node --test scripts/aw_m04di_kim_quality_excluded_replicate.test.mjs`. Arithmetic and null-boundary checks only. No original experiment, no water safety or device installation claim.

Next: obtain matched-period gross/net/qualified water, demand, full energy and lifecycle cost; retain missing values as null. Crosswalk to Pangola/KC only as methodology, not outcome transfer.

CI correction: first run 52789048441 revealed binary floating-point difference 0.16666666666666669 vs 0.16666666666666666. Exact integer hundredths check plus tight numerical comparison verifies the same source relationship; no evidence relaxation, accepted remains null.
