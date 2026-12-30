# AW-M02CG: Direct Table6 corrects unmatched TEC maximum yield and SEC
Research owner: Kanutsanan Pongpanna; IN_PROGRESS 2026-12-30.

Mohammad Hosienzade, Alimohammad Shirzadifar, Seyed Mehdi Nassiri, Mohammad Eslami & Mohammad Amin Nematollahi (2026), [primary source](https://doi.org/10.1016/j.rineng.2026.111846). Primary Table6 self-contained https://www.sciencedirect.com/science/article/pii/S2590123026028689; source facts only, exact reuse terms unverified.

AW-M02BW was explicitly conditional on abstract pairing. Direct Table6 now shows 5.95 kWh/L and21.96% at10.5V, 13mL/h; 15mL/h at12V has25.32%,6.41,96Wh in one-hour scope. Prior 89.25W inferred from unmatched abstract values is not supported, retain history and correct. Direct ratios5.9369 and6.4 differ slightly from displayed SEC due to rounding/mean scope; no actual field performance or build guidance.

Method: [JSON](aw_m02cg_hosenzade_table6_row_correction.json), run `node --test scripts/aw_m02cg_hosenzade_table6_row_correction.test.mjs`. Original calculations and adverse controls; Abhidhamma condition-specific method not proof. No actual local accepted water or approval.

Next: Raw paired data, measurement and mean-versus-ratio uncertainty, not extrapolation.
