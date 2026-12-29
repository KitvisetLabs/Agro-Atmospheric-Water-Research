# AW-M01T — solar TEC denominator and quality gate

Imran, Shams, Barshan, Sattar, Azad & Imteaz (2025), [Applied Thermal Engineering 259,124887](https://doi.org/10.1016/j.applthermaleng.2024.124887), publisher abstract and highlights only; source labels open access, license variant not verified. Best reported six-hour 100 mL at mean 66% RH and 31°C, reported normalized 0.8333 mL/(h·W). Solar module rated 65 W; small piezo output supplied a separate appliance, not water. Full measurements and precise ratio boundary unavailable here.

**Independent reconstruction conditional on same interval:** 100/.8333 ≈120 Wh and ≈20 W average inferred from reported normalization, not independently measured whole-system energy. Numerically 0.8333 L/kWh or inverse 1.2000 kWh/L for that boundary. If one incorrectly substitutes nameplate × six hours, it gives 390 Wh, 3.9 kWh/L; this is merely a hypothetical constant-nameplate denominator, not actual generation, consumption or a contradiction. Need meter traces for panel, cooler and auxiliaries on the same interval. Gross rate 16.67 mL/h; no evidence for 24-hour continuous output.

Publisher highlights report indicator bacteria in most collected samples. Actual accepted volume remains unknown; if only half gross were accepted and energy stayed unchanged, boundary SEC doubles to about 2.4 kWh/accepted L, a synthetic case, not a treatment claim. Off-grid and quality remain independent. No drinking, crop or machine recommendation.

Practical cross-repo context: [Pangola primary solar-pump WTP denominator audit](https://github.com/KitvisetLabs/Pangola-Grass/blob/b307128537d73066afb953b3f3e997f24988626b/research/operations/PG_THAI_SWP_2025_WTP_DENOMINATOR_AUDIT_2026-12-29.md) complements [AW-G03D](AW_G03D_THAI_PUMP_COMPARATOR_2026-12-29.md). Stated interest is financing-dependent; do not use it as actual tariff, nor assume free solar.

Method: [Paṭṭhāna §§27–31](https://github.com/suttacentral/bilara-data/blob/995417f177901d74fd036aca3903cb9f1deff02b/root/pli/ms/abhidhamma/patthana/patthana1/patthana1.1_root-pli-ms.json) inspires tracking conditions, energy and health consequences; source observation and independent arithmetic decide the narrowed claim. Next verify the exact ratio denominator and sampled usable fraction, then full paid lifecycle cost.

[JSON](aw_m01t_solar_tec_input.json); `node --test scripts/aw_m01t.test.mjs`.
