# AW-M03AP — Malaysian thermoelectric field volume versus modeled duty

**Research owner:** Kanutsanan Pongpanna. AW-M03 L4/G-04, IN_PROGRESS. Primary Ali Riahi et al. (Universiti Sains Malaysia and NAHRIM), [Sustainability 2021 13(3)1399](https://www.mdpi.com/2071-1050/13/3/1399), DOI 10.3390/su13031399, CC BY 4.0; accessed 2026-12-29. Sections 2.2, 3.2–3.4, conclusion, Tables1–6.

Actual two-day outdoors March 2020: first24h3.432L, cumulative48h6.997L ⇒ day2 3.565L and mean3.4985L/day. Cost model uses3.432 as daily, 350d/y×5y =6006L. Model fixed $291.01 and annual maintenance87.20, electricity415.17 yield$2802.86/6006=0.4667, matches reported0.466. Table4 RM1752 at RM.20/kWh and assumed1kW implies8760h (365d) vs modeled water8400h (350d). Could represent idle electricity; no matched meter record. Sum of listed component ratings1160.92W excludes converter losses and is not measured demand.

Conditional scenarios only: holding original expense and using actual 2-day mean as extrapolation gives $0.4578/L, prorating modeled electricity350/365 gives $0.4439/L, then hypothetical75% accepted water raises to $0.5918/qualified L. These are not validated lifetime cost or current Malaysian/Thai prices. Only six water properties reported and no microbial/metals panel in Table6. Actual lifetime, power and accepted volume unknown.

Next paired metered hourly energy and demand, costs from real logs and full use-specific testing. [Machine record](aw_m03ap_malaysia_field_duty_cost_audit.json); `node --test scripts/aw_m03ap_malaysia_field_duty_cost_audit.test.mjs`.
