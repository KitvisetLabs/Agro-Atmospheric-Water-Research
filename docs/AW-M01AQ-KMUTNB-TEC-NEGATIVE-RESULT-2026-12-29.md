# AW-M01AQ — Thai TEC prototype actual low yield and arithmetic audit

Research owner Kanutsanan Pongpanna. AW-M01 Thai primary negative result. ชานนท์ พิการัตน์, เวทิศ วงชารี, สุนิธิ ดอกพรมลา, adviser ดร.สว่างทิตย์ ศรีกิจสุวรรณ, [KMUTNB project AM-2567-005, academic 2024](https://mae.eng.kmutnb.ac.th/projects/cmoi2lo6s0010ncyrxlqtgt9l), [full university thesis](https://mae.eng.kmutnb.ac.th/api/files/projects/cmoi2lo6s0010ncyrxlqtgt9l/FINAL-AM-2568-005-2a59fd80.Final_file.043011.pdf#page=87), retrieved 29 Dec 2026. University copyright, factual analysis only, no original code or figures.

Table 4.3 printed p69 (PDF87) three final controlled-humidity runs (around 31°C and 79–81% RH, eight hours each representing a solar operation window), water volumes 112.6,127.9,117.1 mL. Mean 119.2 mL, 14.9 mL/h arithmetic. The earlier 71% RH run yielded 1 mL (printed p66), not a matched causal test. Daily target 20 L (printed p2): final eight-hour window delivers 0.596% of target. A 24h constant-rate extrapolation would be 357.6 mL, not measured. Do not imply 20L/day achieved. §4.3.10 procedure text says <70% versus stated ≥79% objective and table; preserve uncertainty.

§4.4.2–3 printed pp70–72: 119.2/138.7 is 85.94%, not stated 92.03%; 119.2/536.5=22.218% against distinct 15°C model. Source also calls a volume-like airflow product mass without explicit density in the displayed equation, and 21-minute air passage is not 8h full operation. Treat model denominator unresolved, don't silently correct. Table4.4 component power 274.6089 W; *if* constant for all eight hours, energy2.19687kWh and SEC18.4301 kWh/L; actual duty-integrated energy not measured here. Do not divide collected mL by watts as a rate per kWh without time.

## Handoff

`aw_m01aq_kmutnb_tec_negative_result.json`, `node --test scripts/check-aw-m01aq-kmutnb-tec-negative-result.mjs`. Seek full synchronized power, humidity input origin, flow/density, water balance/QA and intended-use safety. Retain negative prototype results, not proof of field suitability or LCOW. ไทย: ผลทดลองต่ำกว่าเป้าอย่างชัดเจน ควรแก้ระบบจากหลักฐานจริง ไม่ใช่เพิ่มจำนวนเครื่องตามตัวเลขเป้าหมาย.
