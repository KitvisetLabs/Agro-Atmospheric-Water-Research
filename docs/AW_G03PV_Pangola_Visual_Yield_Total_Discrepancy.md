# AW-G03PV — Pangola Visual Yield Total Discrepancy

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** special_applied_agriculture, not double counted.

**Primary evidence:** Cláudio Sanzonowicz, Franz Jaster (1981), [Pesquisa Agropecuária Brasileira16(2):159–163 Table1 p160 and Table3 p162 visually verified](https://ainfo.cnptia.embrapa.br/digital/bitstream/item/198389/1/Niveis-de-NPK-em-capim-pangola.pdf#page=2). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Visual Table1 N0 annual values2960.7+2623.9=5584.6 vs printed5548.6kg/ha; visual Table3 middle K row6302.7+4848.2=11150.9 vs printed11130.9. Preserve printed and recomputed values, residual36 and20kg/ha, no silent correction. Four versus three harvests; site climatology1677.9mm≈16.779 million gross L/ha/year, not crop-level rainfall or applied water. Nutrient treatment confounds biomass response; no field irrigation recommendation.

**Reproduce:** [record](aw_g03pv_pangola_visual_yield_total_discrepancy.json), [test](../scripts/aw_g03pv_pangola_visual_yield_total_discrepancy.test.mjs). `node --test scripts/aw_g03pv_pangola_visual_yield_total_discrepancy.test.mjs`.

**Handoff:** Keep original machine and applied crop tracks independent. Seek matched meter logs, declared quality and use case, missing data and denominator before local acceptance. Maintain R163, R226, G03EK, owner ethical links and all discrepancy holds, including R276 Chou/Rivera, R279 Rahman, R281 Hsinhua CP, R282 Dhoje Danda, R283 Taiwan N scope, R284 Pathivara/Arthauli, R285 Khan straw sign, R286 Mejia visual OCR and Suau lab. No station substituted for a generator.
