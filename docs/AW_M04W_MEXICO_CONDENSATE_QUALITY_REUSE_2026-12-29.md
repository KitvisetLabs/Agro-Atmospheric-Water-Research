# AW-M04W — Institutional HVAC condensate: scope, dry residue, and delivered output

**Workstream:** AW-M04 L4/L8, G-03/G-04/G-05; KitvisetLabs IN_PROGRESS. Rosa M. Woo-García et al. (2026), [Sustainable Management of Air-Conditioning Systems Condensate Water Recovery](https://doi.org/10.3390/su18168427), Sustainability 18(16), 8427, §2.3, §4.1–4.5, Tables 1–2. CC BY 4.0, accessed 2026-12-29. This is a separately labeled recovery comparator, not a dedicated agricultural machine or free water source.

## Field observations

The Mexican university network recorded approximately 520 L/d across 26 existing air-conditioning units, each rated 2 refrigeration tons and operating about 14 h/day. The resulting 20 L/unit/day, 1.429 L/unit-hour, 0.714 L/rated TR-hour are recovery metrics, not L/kWh; electrical auxiliary and incremental compressor use are not reported. The 3,300 L primary storage nominally equals 6.35 days at the reported gross flow with no withdrawals. Actual residence time is unknown. The authors state roughly 400 L/week allocated for ornamental irrigation; assumed 5 or 7 identical operating days imply 15.38% or 10.99% of gross weekly recovery, respectively. The real weekly allocation denominator, overflow, withdrawal and displacement remain unmeasured.

## Quality and role gates

The liquid pH varied 5.38–7.50, TDS 23–120 mg/L and EC 48–178 µS/cm. A 20 L untreated batch yielded about 2 g recovered dry residue (nominal 0.1 g/L residue recovery, not standardized solids). The reported XRF iron relative fraction 9.654% is normalized among detected solid elements, not aqueous concentration; unknown residue recovery/matrix makes multiplication invalid for regulatory comparison. Paired treatment samples and microbiological safety were not measured. The abstract describes fertilizer proportion in mass units while §4.4 says actual fertilizer mass was not measured; do not implement the recipe or attribute plant effects. No controlled crop/soil performance or treatment-effect proof.

## Integration and handoff

[R01 water-site and cost](https://github.com/KitvisetLabs/Love-Money-AI-GPTs/blob/4993d27ce8cc7bf72de7588daff79083079498c1/research/integration/CROSS_PROJECT_INTEGRATION_R01.md) and [KC source-class gate](https://github.com/KitvisetLabs/Ketskaew-Chulamani-Research/commit/784bca59cd88d6ef61031bf2efde91148d2c7e3d) keep institutional water recovery, groundwater catalog selection and local farm water supply distinct. Think conditionally: raw quantity, stage identity, validated chemistry, microbial safety, usable delivery, incremental expense, and crop response are separate evidence roles. No recommendation for crop or drinking use, no site supply or construction assertion. Next use paired validated aqueous/microbial measurement and actual withdrawals, baseline cooling load and maintenance costs. [Machine record](aw_m04w_mexico_condensate_quality_reuse.json); `node --test scripts/aw_m04w_mexico_condensate_quality_reuse.test.mjs`.
