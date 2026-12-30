# AW-M03CR: Hami simulated daily volume and frontal-area denominator
Research owner: Kanutsanan Pongpanna; status IN_PROGRESS, 2026-12-30.

## Source and scope
Zecheng Luo, Tao Li, Chunbo Zhou, Jie Wu, Jiwu Wu & Yijian He (2026), [primary source](https://doi.org/10.1016/j.rineng.2026.112912). Publisher open-access article https://www.sciencedirect.com/science/article/pii/S2590123026039253, Creative Commons label; exact subtype not confirmed; factual excerpts and original arithmetic only.

Section4 projects110g/day per two-wheel unit using modeled weather, effective wheel frontal area0.01198m². Derived9.18kg/m²/day and916.67g/h for invented independent200-unit linear extrapolation agree source's scenario estimates, not field system performance or footprint. Source states low-temp linear extension of nonlinear process indicative only.

## Method and handoff
[JSON](aw_m03cr_luo_frontal_area_scaling_scope.json); run `node --test scripts/aw_m03cr_luo_frontal_area_scaling_scope.test.mjs`. Arithmetic and adverse controls are original, not local observations. Abhidhamma condition-specific distinction is methodological only. Actual accepted water remains unknown.

Next: Independent measured array duty, wall-plug energy, ground area and collected quality.
