# AW-G03PM — Rice Arsenic Load Unit Conversion

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** special_applied_agriculture, not double counted.

**Primary evidence:** S. M. Imamul Huq, J. C. Joardar, S. Parvin, Ray Correll, Ravi Naidu (2006), [J Health Popul Nutr24(3):305–316 results](https://pmc.ncbi.nlm.nih.gov/articles/PMC3013251/). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Water concentration range .136–.55 mg/L and historical Boro rice irrigation assumption 1000mm/season imply 10 million L/ha, estimated arsenic load 1.36–5.5 kg/ha per assumed crop season. Author labels annual; multiple-season annualization not inferred. Unlike prior soil-concentration ratio, this is input load, not retained soil mass or grain concentration. No local irrigation demand, water quality or fertilization guidance.

**Reproduce:** [record](aw_g03pm_rice_arsenic_load_unit_conversion.json), [test](../scripts/aw_g03pm_rice_arsenic_load_unit_conversion.test.mjs). `node --test scripts/aw_g03pm_rice_arsenic_load_unit_conversion.test.mjs`.

**Handoff:** Keep original machine and applied crop tracks independent. Seek matched meter logs, declared quality and use case, missing data and denominator before local acceptance. Maintain R163, R226, G03EK, owner ethical links and all discrepancy holds, including R276 Chou/Rivera, R279 Rahman, R281 Hsinhua CP, R282 Dhoje Danda, R283 Taiwan N scope and Suau lab. No station substituted for a generator.
