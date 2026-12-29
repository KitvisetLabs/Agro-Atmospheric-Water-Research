# AW-M02K — hybrid dew/sorption inventory and period audit

L2/L3/L5/L6/L7/L8. [Yurui Liu et al., JCIS 724,141171 (2026)](https://doi.org/10.1016/j.jcis.2026.141171), abstract and introduction. [Chang Liu et al., Nature Water 3,714–722 (2025)](https://doi.org/10.1038/s44221-025-00447-2), [HKU record](https://hub.hku.hk/handle/10722/366438), [MIT source report](https://news.mit.edu/2025/window-sized-device-taps-air-safe-drinking-water-0611), [advertised Figshare v2 data](https://doi.org/10.6084/m9.figshare.28730096.v2) unavailable on access attempt. No raw data imported.

- Hybrid paper reports material vapor uptake 3.84 kg/m² in 8 h and outdoor daily 2.12 kg/m², with average 1.74 kg/m²/day. Ratios 0.5521 and 0.8208 are arithmetic across **different metrics**; the first is not established recovery and second not necessarily annual capacity factor. Material and field area/time correspondence unknown; nighttime dew and daytime desorbed contributions not available in abstract. Full article gated.
- Vertical panel tested in Death Valley, reports 57–161.5 ml/day across 21–88% RH, source lifespan claim ≥1 year and Li below 0.06 ppm, not comprehensive locally potable result. Institutional report says seven days. If there are seven daily observations within this range that each attained one endpoint, sum lies 503.5–1026 ml, mean between 71.93 and 146.57 ml/day. No exact observed sum, energy, footprint or one-year continuous test established from these reports. Do not equate metre-scale with exactly 1 m².

## Original non-identifiability test

For a hybrid unit over one defined interval, gross out = fresh sorption input + fresh dew input − retained inventory change − other loss. In three artificial cases same 2.12 kg gross can arise from (1.8,.4,+.08,0), (.8,.4,−.92,0), or (2.2,.2,+.18,.1) kg respectively. They have different current atmospheric input and storage, so total gross alone does not identify origin or independent stage productivity; adding uptake and gross output double-counts intermediate water. Inventory drawdown in example requires initial stored water. Real original study inputs not reconstructed.

## Philosophical method and next work

[Paṭṭhāna 1.1 §§27.1,34.1](https://github.com/suttacentral/bilara-data/blob/995417f177901d74fd036aca3903cb9f1deff02b/root/pli/ms/abhidhamma/patthana/patthana1/patthana1.1_root-pli-ms.json) prompts tracking dependencies and falsification of overly simple assumptions, not proof of hydrology. Compare stage boundaries, day/season distributions, and test alternative inventory explanations. Acquire time-resolved paired inflow/outflow and stored mass, collector/land area, independently measured water quality and actual cost. No safe water, local design or LCOW winner implied.

[Selected facts and original hypothetical cases](aw_m02k_hybrid_inventory.json); run `node --test scripts/aw_m02_hybrid_inventory.test.mjs`.
