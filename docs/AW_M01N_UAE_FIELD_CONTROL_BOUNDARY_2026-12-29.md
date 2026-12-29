# AW-M01N — 2026 active condenser field result vs modeled improvement

L4/L6/L7/L8, AW-M01/M03. [Kharseh, Khan & Yousef, J. Water Process Engineering 93,110907 (2026)](https://doi.org/10.1016/j.jwpe.2026.110907), publisher abstract and section excerpts. Nine field runs over 17 days in Ras Al Khaimah, Oct 2024. Raw runs not acquired; quality and multi-season verification identified as future work. No machine modification procedure.

- Reported mean productivity 1.51 kg/kWh and SEC 0.676 kWh/L. At an illustrative density 1 kg/L, reciprocal of the first is 0.66225 kWh/L; the two reported numbers give product 1.02076. Preserve both. Unknown averaging weights, density, rounding and measurement scope prevent attributing this small mismatch to an error. Actual field evidence distinguishes +34% nighttime productivity and +10% output-productivity/-17% energy change for modified airflow, not a matched Thailand installation.
- Estimate 0.177 AED/L, P10–P90 0.17–0.22, not a transaction or current Thai price. Modeled operational carbon intensities 0.31 to 0.029 kgCO2eq/L, independent reduction 90.65%; does not establish full lifecycle emissions or free PV.
- The approximately 14% productivity/roughly half energy statement is model-based control applied to measured profiles, not a deployed intervention result. Even +14% per-energy productivity with 50% total energy implies total water 57% of baseline if linked; if per-hour productivity instead and duration equal, 114%; half duration gives 57%. The abstract does not establish which total-water ratio follows; no recommendation to switch machine operating conditions. Require a matched clock-time and service denominator.

## Original aggregation check

Two hypothetical equal-energy intervals (1 kWh each, 1 and 3 L) have mean per-interval SEC 2/3 but reciprocal mean productivity 1/2 and aggregate SEC 1/2 kWh/L; no real runs are reconstructed. This falsifies a naive demand for reciprocal means without aggregation details.

## Method and handoff

[Paṭṭhāna 1.1 §§27.1,34.1](https://github.com/suttacentral/bilara-data/blob/995417f177901d74fd036aca3903cb9f1deff02b/root/pli/ms/abhidhamma/patthana/patthana1/patthana1.1_root-pli-ms.json) inspires condition decomposition rather than evidence of performance. Trace denominator, epoch, intervention type and water requirement; use synthetic alternate definitions to challenge the apparent winner, narrow to source-supported results only. Next acquire actual matched raw yield/energy/quality/time data (including off periods), replicate local conditions under qualified supervision, and separately compare per usable litre LCOW. All actual local values null.

[Machine-readable evidence and invented cases](aw_m01n_uae_field_control.json); run `node --test scripts/aw_m04_uae_field_control.test.mjs`. No physical device test or safe water claim by this project.
