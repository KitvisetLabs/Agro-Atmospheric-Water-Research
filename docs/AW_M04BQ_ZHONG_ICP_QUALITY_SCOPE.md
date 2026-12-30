# AW-M04BQ: Inorganic elemental test and untested quality domains
Research owner: Kanutsanan Pongpanna; status IN_PROGRESS, 2026-12-30.

## Source and scope
Fu-Yao Zhong, Chao-Yang Guo, Zai-Dong Shao, Lu-Bing Zhong, George Zheng Chen, Yaoyao Zheng, John L. Zhou, Yu-Ming Zheng & Jun He (2026), [primary source](https://doi.org/10.1002/advs.78196). Primary publisher full text https://advanced.onlinelibrary.wiley.com/doi/10.1002/advs.78196 section on quality; open access, exact license not verified; facts only.

Authors explicitly limit Figure S19 ICP-OES to tested elements; no dedicated microbial challenge or sterility, anions/organics incomplete. 3.47 L/m² over eight hours at 25°C90%RH is separate gross performance, 0.43375 L/m²/h; not accepted liters. A pass for one domain cannot imply others. No treatment or use recommendation.

## Method and handoff
Source register [JSON](aw_m04bq_zhong_icp_quality_scope.json); run `node --test scripts/aw_m04bq_zhong_icp_quality_scope.test.mjs`. Calculations and adverse controls are original, not local observations. Abhidhamma condition-specific method: separate input, condition, inference, unknown and consequence, not scientific proof. No actual accepted water or approval.

Next: Check Figure S19 actual sample-level values, qualified testing across intended-use domains and downstream storage.
