# AW-M03AK — Folded fog mesh projected area versus material-budget output

**Workstream:** AW-M03 L1/L5 and G-04, KitvisetLabs IN_PROGRESS. Sina Nikbakht and Mohammad Mahdi Heyhat (2025), [Experimental study of folded metal mesh for efficient fog harvesting](https://doi.org/10.1038/s41598-025-04345-1), Scientific Reports 15:19367, Eq.8–10, Fig.8 and conclusion. Publisher CC BY-NC-ND 4.0; accessed 2026-12-29. Limited facts and original scenario only.

At the paper's 1 m/s laboratory matched fog conditions, three flat meshes report 5.25%, 2.90%, 3.36% collection efficiency, and 60° folded counterparts 10.77%, 5.08%, 6.00%. Source defines entering water using projected area and assumed generated fog flux 37.8 g/(s·m²). It measures steady collection during 30 min with three repetitions. Relative efficiency on the projected basis therefore grows 2.051×, 1.752×, 1.786×.

## Negative control for equal material investment

For an ideal symmetric fold with 60° vertex, projected/material area factor is sin(30°)=0.5. This is our ideal geometry assumption, not evidence of the exact source sample area ratio. With equal actual mesh area, matched incoming flux and no extra frame/cost/loss, the collection-per-material ratio becomes 1.0257, 0.8759, 0.8929. Thus projected gains may disappear under equal material spending: mesh #1 only +2.57%, #2 −12.41%, #3 −10.71%. Same footprint scenario differs; true cost needs frame, replacement, cleaning and life. Also fixed generated flux divided by velocity gives 37.8 g/m³ at 1 m/s versus 9.45 at 4 m/s, so velocity and liquid water content are not separately varied here. No extrapolation to Thailand or lifetime field liters.

## Continue

[Machine record](aw_m03ak_folded_mesh_material_denominator.json); `node --test scripts/aw_m03ak_folded_mesh_material_denominator.test.mjs`. Compare AW-M01AG tubular braid actual/projected basis and [R02 asset-lifetime group](https://github.com/KitvisetLabs/Love-Money-AI-GPTs/blob/b18c2a99bfc42c6c5e5e06304de4d1bc46ef13d4/research/integration/CROSS_PROJECT_INTEGRATION_R02.md), not cross-study ranking. Paṭṭhāna-inspired conditions: material area, wind, liquid concentration, drainage and quality independently tracked. Obtain exact sample area and matched field data, end-use quality and independent cost/life evidence. No field safety or procurement conclusion.
