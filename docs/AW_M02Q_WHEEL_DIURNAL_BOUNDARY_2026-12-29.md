# AW-M02Q — measured 24-hour cold/dry wheel operation

Liu, Du, Zhang, Jiang & Wang (2026), [Device 101361](https://doi.org/10.1016/j.device.2026.101361), corrected proof online 19 Nov 2026; author publisher preview, full version/supplement not retrieved. Three representative seasonal outside tests and distinct 2h model calibration. Actual winter 24h run ~5°C, inlet water mass ratio 3.2 g/kg, collected 28.5 L at reported 2.6 kWh/L; thermal efficiency 26.2%. Peak parameter rate 2.15 L/h, minimum SEC 2.04 kWh/L, not verified simultaneously.

Actual mean 1.1875 L/h; hypothetical all-day peak 51.6 L, observed 55.23% thereof. Multiplying reported daily ratio and collection gives 74.1 kWh at reported scope; applying minimum SEC to same amount yields hypothetical 58.14 kWh, not actual. Loading 3.15 kg gives observed normalized 9.05 L/kg for that one day, not per full device mass, full year or lifespan.

Conditional conservation screen: with density 1 kg/L, constant inlet 3.2 g/kg dry air, complete capture, no other water source or starting inventory depletion, at least 8906.25 kg dry air over run (371.09 kg/h) would be needed for 28.5 kg. This is a lower mathematical bound given conditions, not a measured flow or equipment setting. Actual inventory and full-loop energy/acceptance unknown. No temperature or device selection instruction. 

Method: [Paṭṭhāna §§27–31](https://github.com/suttacentral/bilara-data/blob/995417f177901d74fd036aca3903cb9f1deff02b/root/pli/ms/abhidhamma/patthana/patthana1/patthana1.1_root-pli-ms.json) motivates examining supply, capture, heat recovery, inventory and collection jointly. Actual interval challenges peak-based scaling. Next validate full meter traces, accepted water, actual service life, operating cost; no free heat or 365-day performance claim.

[JSON](aw_m02q_wheel_diurnal.json); `node --test scripts/aw_m02q.test.mjs`.
