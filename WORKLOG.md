# Worklog

## 2026-11-27 — Repository foundation
- Confirmed repository: https://github.com/KitvisetLabs/Agro-Atmospheric-Water-Research
- Established mission: affordable, high-efficiency atmospheric water harvesting for agriculture.
- Defined eight parallel research lanes and shared evaluation metrics.
- Set Northeast Thailand seasonal field context; local measurements required before field claims.
- Added cross-repository integration with UQPU, Quantum Gravity, and Contactless Propulsion research projects.
- Explicitly separated research hypotheses from experimentally validated claims.
- Next: source register, local climate baseline, use-case water demand, and comparative feasibility matrix.

## 2026-12-29 — Governance maintenance / research handoff
- Restored the record-integrity guard to the already-adopted Apache-2.0 baseline and clarified historical license records without changing the grants. No scientific result is claimed.
- See [maintenance handoff](docs/OPEN_SOURCE_PROTECTION_SYSTEM.md#maintenance-handoff--2026-12-29) for input commit, validation and remaining provenance work.
- Next action (OPEN): G-02: station/source manifest baseline, hourly-variable units/coverage and reuse terms.

## 2026-12-29 — G-02A source / coverage audit
- [Northeast Thailand station manifest and availability screen](docs/G02A_LOCAL_STATION_AVAILABILITY_2026-12-29.md): source-verified regional station metadata, NOAA data route, separate airport summary and conditional calendar availability arithmetic. No hourly dataset, farm-site or performance claim yet. G-02 remains IN_PROGRESS; next resolve station IDs and rights-cleared hourly subset, record actual completeness before estimating water yield or cost.

## 2026-12-29 — owner scope re-audit / correction
- Reviewed founding README, task board, economics, safety, methods, test and research-network documents at input HEAD `77114e1e1b83f5375f0ad7b47a2668988af638ff`. Confirmed the owner targets lowest-cost atmospheric water production machines for agriculture across every credible method, not meteorological station research. Prior G-02A retained as supporting input only.
- Clarified README and task board; machine-first [owner scope and AW-M01–M04](docs/OWNER_SCOPE_MACHINE_FIRST.md) defines next work, metrics and boundaries. Scope alignment only; no new machine performance or field measurements claimed.
- Next: review prior art on each machine family, build normalized cost and mass/energy model and prioritize safe, affordable designs before physical testing. Cite every reused work at point of use.

## 2026-12-29 — AW-M01A machine literature seed
- Read primary published papers and fog review, recorded four source-attributed cases and explicit unit boundaries. Verified 55/0.550=100 g/kg; no peak-to-day extrapolation, net usable water or LCOW claimed.
- [Evidence register and interface](docs/AW_M01A_MACHINE_EVIDENCE_2026-12-29.md): separate actual new water, agricultural delivery and Chulamani water-feature recirculation; no site equivalence. AW-M01 partial; next: expand each technology family and comparable cost scaffold.

## 2026-12-29 — AW-M02A lifecycle water-cost scaffold
- [Original model with eight synthetic lane cases](docs/AW_M02A_LCOW_MODEL_2026-12-29.md), explicit net usable liters, energy costs, capital/O&M/discounting, null gates and matched comparison. Core JS functions exercised in memory with fixture and boundary checks before commit; dedicated CI executes stored tests. No performance or cost observations. Next: comparable, source-attributed inputs, actual device data and safe validation.

## 2026-12-29 — AW-M01B mechanism evidence and unit check
- Added four published source cases, correction metadata, solar/membrane energy-unit conversion and capture-vs-delivered-water distinction, without importing third-party data/figures. [Evidence packet](docs/AW_M01B_MACHINE_EVIDENCE_2026-12-29.md). All net usable water and LCOW values remain null; no field experiments or rank claimed. Next: full boundary and material/machine lifecycle evidence.

## 2026-12-29 — AW-M02B machine mass-balance controls
- [Mass-balance screen](docs/AW_M02B_MASS_BALANCE_2026-12-29.md) independently implements cited FAO psychrometric relations, checks 3 controlled RH cases, separate fog/sorbent, and shared vapor conservation. 16 in-memory assertions passed; 17 stored Node tests pending CI. No real usable water, energy or cost. Next: calibrated full-system measurements and cost scenarios.

## 2026-12-29 — AW-M01C field and paired-device evidence
- [Four more sources](docs/AW_M01C_MACHINE_EVIDENCE_2026-12-29.md) add actual field and controlled comparative results, separating precipitation sources and humidifier inputs. Recalculated two matched-condition TEC changes and partial supply energy (not whole-system). No local trials or cheapest claim; next full system evidence, first-flush quality and paired cost controls.

## 2026-12-29 — AW-M03A inverse cost threshold
- [Capital ceiling screen](docs/AW_M03A_CAPEX_CEILING_2026-12-29.md) evaluates 3 illustrative targets × 8 lanes, checks 18 feasible inversions (6 blocked), and 25 stored tests added to CI. No actual prices or measured performance; next real matched data and farmer thresholds.

## 2026-12-29 — AW-M04A Abhidhamma integration and evidence-readiness contract
- Owner requests all projects incorporate Abhidhamma. [Crosswalk and testable data gate](docs/AW_M04A_ABHIDHAMMA_EVIDENCE_GATE_2026-12-29.md): nine verified primary segment locations, eight lane-specific controls, 79 actual null slots, 24 synthetic checks. Doctrinal evidence cannot fulfill engineering measurement fields. Continue tests and independent field/quality review; no build authorization.

## 2026-12-29 — AW-M01D source-specific comparison
- [Thai direct cooling model and indoor sorbent observation](docs/AW_M01D_THAI_MODEL_VS_INDOOR_2026-12-29.md) separated; verified historical tariff, 71/77 modeled energy ceiling, and 20% fixed-condition COP sensitivity vs source 6% prose. Indoor measured yield/energy cited with DOC limit. No matched real field comparison, no current price or LCOW.

## 2026-12-29 — AW-G03A farmer demand and machine scope
- [Demand screen and cross-repo evidence handoff](docs/AW_G03A_FARMER_DEMAND_2026-12-29.md): cite actual historical Kalasin study without attributing combined-management yield to water, six synthetic scale cases and 16 checks. Actual water deficit, usable device yield and costs null; next paired use-case evidence.

## 2026-12-29 — AW-M01E passive dew source and denominator audit
- [Four primary passive dew studies](docs/AW_M01E_PASSIVE_DEW_2026-12-29.md) and normalized gross calendar values; mixed-origin, event-day denominator, unmatched scale controls. 12 in-memory checks; 13 CI tests specified. No usable-water or cost claim.

## 2026-12-29 — AW-M03C low-cost sorbent boundaries
- [Four published studies and material sensitivity](docs/AW_M03C_SORBENT_BOUNDARY_2026-12-29.md) separate material cost, uptake, collected mass, solar area, thermal input and usable water. Nine hypothetical scenarios, 10 in-memory checks; real lifetime, quality and LCOW unknown.

## 2026-12-29 — AW-M03D irrigation reserve timing
- [Six synthetic daily timing/capacity cases](docs/AW_M03D_IRRIGATION_RESERVE_2026-12-29.md), cross-repo KC R07 reference and distinct net field-inlet water. All conservation checks pass in memory; 11 stored tests; no actual capacity or safe-water claim.

## 2026-12-29 — AW-M04B quality uncertainty gate
- [Three newer source reports and 17 synthetic interval/schema tests](docs/AW_M04B_QUALITY_INTERVAL_2026-12-29.md): non-detect reporting bound not zero, straddle/unknown hold, point-of-use/lab/criterion classes distinct. No actual criteria, usable water or LCOW.

## 2026-12-29 — AW-M03E interval LCOW
- [All-lane interval comparisons](docs/AW_M03E_LCOW_BOUNDS_2026-12-29.md) from earlier synthetic fixture bounds; 28 pairs and 12 checks, fail-closed on zero/unknown and unmatched basis; no real technology ranking. Next measured uncertainty and comparable evidence.

## 2026-12-29 — AW-M02C vapor-separation exergy reference
- [Theoretical work and finite-removal verification](docs/AW_M02C_EXERGY_REFERENCE_2026-12-29.md) from Swanson Eq2.2/3.1 and independent midpoint integration; 20 numeric checks, 7 controls. Heat/exergy/device electricity separate, no real output or cost result.

## 2026-12-29 — AW-M02D revise E024 evidence scope through the Abhidhamma research method
- [Claim → alternative → source Methods → narrower conclusion → next check](docs/AW_M02D_ENERGY_BOUNDARY_REVISION_2026-12-29.md): grid draw during desorption when PV assistance is present; full device energy not established. Eight cases and 14 negative/positive checks; no measured actual energy, usable water, or cost.

## 2026-12-29 — AW-M03F counterexample to low-price guarantee
- [Claim → alternatives → negative tests → narrow conclusion](docs/AW_M03F_COUNTEREXAMPLE_COST_REVERSAL_2026-12-29.md) using prior LCOW model, hypothetical quality loss/replacement reversals and data-blocked cases; six in-memory scenario results and 12 stored tests. Actual ranking null; continue all 8 lanes and real evidence.

## 2026-12-29 — AW-M02E inexpensive biomass evidence condition linkage
- [Primary plant sorbent study and blocked scope transfer](docs/AW_M02E_BIOMASS_CONDITIONAL_LINK_2026-12-29.md): matched high-condition uptake arithmetic, distinct moderate/regen cases, avoid unsupported product; 14 synthetic/source checks. Conditional method yields narrowed evidence, real recovery/quality/lifetime unknown.

## 2026-12-29 — AW-M01F membrane energy and concentration boundary
- [Two source-attributed studies](docs/AW_M01F_MEMBRANES_2026-12-29.md): modeled energy-unit cross-check, conditional experimental productivity decline and reciprocal cost estimate; neither proves low delivered cost. 5 arithmetic assertions, no actual usable yield/price.

## 2026-12-29 — AW-M01G material-rate counterexample
- [Xu, Jin, Fang et al. source audit](docs/AW_M01G_HYDROGEL_SCALE_COST_2026-12-29.md); reported field 1.162 L/day and 6.43 kWh/gross L; record theoretical/field denominator separately; 8 checks, no actual local costs.

## 2026-12-29 — AW-M04C within-cycle quality counterexample
- [E023 primary source fraction audit](docs/AW_M04C_TIME_FRACTION_QUALITY_2026-12-29.md); first two fractions have unequal contaminant mass; conditional retained-cost example, unknown local quality, 16 arithmetic/gate checks.

## 2026-12-29 — AW-M01H fog mesh conditional reversal
- [Fernandez et al. 2018](docs/AW_M01H_FOG_MESH_CONTEXT_2026-12-29.md); real ranked reversal, synthetic two-bin ratio, 10 checks; not a site estimate. Also corrected E023 coauthor to Igal Gozlan from the publisher PDF, preserving its preceding fact audit.

## 2026-12-29 — AW-G03B source agricultural comparison
- [Albornoz et al. 2023](https://doi.org/10.3390/su152215720) [audit](docs/AW_G03B_FOG_AGRICULTURE_SOURCE_AUDIT_2026-12-29.md): source field gross yield vs modeled ET, annual/seasonal mismatch, reported doubling inconsistency; 11 checks.

## 2026-12-29 — AW-M04D cold-start source arithmetic regression
- [Four source packet regression groups](scripts/aw_m04_source_round50.test.mjs) compile and pass 53 assertions in V8 against exact remote JSON before push; workflow now monitors input JSON. Run `node --test scripts/aw_m04_source_round50.test.mjs` locally; hosted CI independent. E030/E023/E031/E032 source citation and rights in their respective linked documents; no new external data or testing of physical water machine.

## 2026-12-29 — AW-M01I active condensation field and controlled tests
- [Source audit](docs/AW_M01I_ACTIVE_COOLING_COMPARISON_2026-12-29.md) from Espino et al. (https://doi.org/10.48084/etasr.20234) and Kia et al. (https://doi.org/10.1016/j.rineng.2026.110960); six paired strict range separations, source inconsistencies preserved, 21 checks.

## 2026-12-29 — AW-M02F agriculture residue actual source limits
- [Primary source evidence and test](docs/AW_M02F_AGRICULTURAL_RESIDUE_EVIDENCE_2026-12-29.md) from Nguyen et al. (https://doi.org/10.1016/j.watres.2026.127184), Jin et al. (https://doi.org/10.1016/j.cej.2025.169134), Raveesh et al. (https://doi.org/10.1016/j.seppur.2024.129820); actual linked outdoor straw gross ratio .5589, unmatched output rejected, 15 checks.

## 2026-12-29 — AW-M04E quality interpretation counterexample
- [FAO and Thai RID reference scopes](docs/AW_M04E_IRRIGATION_REFERENCE_SCOPE_2026-12-29.md); low salinity does not imply no infiltration restriction, synthetic fixtures, 24 checks; actual criteria/quality unresolved.

## 2026-12-29 — AW-M02G source thermal storage counterexample
- [Ji, Shan, Zhou et al. source audit](docs/AW_M02G_PCM_ALL_WEATHER_BOUNDARY_2026-12-29.md) (https://doi.org/10.1038/s41467-026-72723-y); 42°C adverse source condition, five-day mean and modeled cost distinct; 8 checks.

## 2026-12-29 — AW-M01J biomimetic soil-interface boundary
- [Liu et al. original source](https://doi.org/10.1038/s44221-026-00664-3), [audit and tests](docs/AW_M01J_BIOMULCH_CAPTURE_RETENTION_2026-12-29.md): mass capture versus avoided evaporation, actual external crop irrigation, synthetic non-identifiability; 10 checks.

## 2026-12-29 — AW-M01K passive dew collection boundary
- [Huang et al. and Lin/Wu audit](docs/AW_M01K_DEW_CONDENSATION_COLLECTION_2026-12-29.md) (https://doi.org/10.1038/s43246-026-01318-3; https://doi.org/10.1016/j.applthermaleng.2025.127989): pinned droplets and colder-but-lower-output case, independent conversion and surface-context limits; 9 checks.

## 2026-12-29 — AW-M02H high-flux report contrast
- [Guo et al. and Ma et al. source audit](docs/AW_M02H_HIGH_FLUX_BOUNDARY_AUDIT_2026-12-29.md) (https://doi.org/10.1016/j.cej.2026.182597; https://doi.org/10.1021/acsami.5c07189): unlike field pairs and source/latent boundary; 13 checks, no local cost claim.

## 2026-12-29 — AW-M03G historical active device annual cost
- [Ahmad et al. 2022 source](https://doi.org/10.1016/j.cscee.2022.100270), [audit and original aggregation fixture](docs/AW_M03G_ANNUAL_ELECTRICITY_COST_2026-12-29.md); electricity-only cost reproduced, zero-output energy not imputed; 16 checks.

## 2026-12-29 — AW-M04F source microbial quality evidence
- [EPA 2018 report](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1012VQG.txt), [audit and guard](docs/AW_M04F_MICROBIAL_CENSORING_SOURCE_2026-12-29.md): actual 4/10 treated inhibited, comparator only; 14 checks. No local result.

## 2026-12-29 — AW-M02I solar-wind conditional area/energy
- [Yang et al. source and correction](docs/AW_M02I_SOLAR_WIND_AREA_ENERGY_2026-12-29.md) (https://doi.org/10.1038/s41467-024-52137-4; https://doi.org/10.1038/s41467-024-52879-1): fan denominator and receiver versus aperture, 9 checks.

## 2026-12-29 — AW-M01L low-RH field source contrast
- [Alawadhi et al. 2026 and Song et al. 2023 audit](docs/AW_M01L_MOF_EXTREME_DESERT_COMPARISON_2026-12-29.md) (https://doi.org/10.1021/jacs.6c14381; https://doi.org/10.1038/s44221-023-00103-7), report scope vs prior desert results, 11 checks.

## 2026-12-29 — AW-M04G particulate source quality counterexample
- [Russell et al. 2025](https://doi.org/10.1016/j.watres.2025.124213), [audit](docs/AW_M04G_PARTICULATE_QUALITY_MASS_2026-12-29.md): site-specific associations, regulatory scope clarification and mass vs concentration; 10 checks.

## 2026-12-29 — AW-M03H mass and material cost objective reversal
- [Harriman et al. 2025](https://doi.org/10.1021/acsengineeringau.5c00051), [source audit and original LP check](docs/AW_M03H_ROBUST_MASS_VS_COST_2026-12-29.md); source mixed/single examples, toy cost reversal and recovery, 19 assertions.

## 2026-12-29 — AW-M03I PV opportunity cost
- [Gayoso et al. 2024](https://doi.org/10.1021/acsestengg.4c00098), [source boundary and new test](docs/AW_M03I_EXISTING_SOLAR_OPPORTUNITY_COST_2026-12-29.md); owned PV $0/kWh assumption and hypothetical conditional cost reversal, 17 checks.

## 2026-12-29 — AW-M01M Fog brush field and laboratory boundary
- [Fog brush field and laboratory boundary](docs/AW_M01M_FOG_BRUSH_FIELD_BOUNDARY_2026-12-29.md): Kanooni and Kohan 2024 primary source, field vs laboratory comparison and conditional collector-only cost break-even.

## 2026-12-29 — AW-M04H Simultaneous fog treatment concentration boundary
- [Simultaneous fog treatment concentration boundary](docs/AW_M04H_FOG_TREATMENT_CONCENTRATION_2026-12-29.md): Ghosh et al. 2023 pp. 1667–1669, original arithmetic and adverse tests.

## 2026-12-29 — AW-M03J Concentrated field output and reliability nonidentifiability
- [Concentrated field output and reliability nonidentifiability](docs/AW_M03J_FOG_EVENT_CONCENTRATION_2026-12-29.md): Carvajal et al. 2022 abstract field observations, mathematically conservative concentration and original timing checks.

## 2026-12-29 — AW-M02J Sorption cycle scaling and supply boundary
- [Sorption cycle scaling and supply boundary](docs/AW_M02J_CYCLE_SCALE_BOUNDARY_2026-12-29.md): Bhattacharjee et al. and Jiang et al. 2025, measured observations and scale extrapolations tested independently.

## 2026-12-29 — AW-M03K Solar cogeneration energy accounting and source yield conflict
- [Solar cogeneration energy accounting and source yield conflict](docs/AW_M03K_COGENERATION_ENERGY_BOUNDARY_2026-12-29.md): Firuzjaei, Jahanian and Rahimi-Esboo 2025 abstract; independent energy arithmetic and omitted-cost counterexample.

## 2026-12-29 — CI action runtime maintenance
- The AW-M02 model CI emitted a Node20 action runtime deprecation warning at `529343a0d54255e56b4f0ef6453c7c5df36eb8ae`. Upgrade both existing checkout pins to v7.0.1 (`3d3c42e5aac5ba805825da76410c181273ba90b1`) and existing setup-python pin to v7.1.0 (`6d4fd22b20465ccc0f7354476588e8df7c9ca0e0`), verified official action manifests Node24, MIT licenses in THIRD_PARTY_NOTICES. Read-only jobs set checkout persist-credentials false. Triggers, permission scope, Python version selector, model tests, research artifacts unchanged. Re-run both existing GitHub Actions entry points and verify exact commit run outcome before treating runtime upgrade as validated. Future updates should verify official immutable pins, runner compatibility and job logs; no research or physical deployment conclusions.

## 2026-12-29 — AW-M01N Recent vapor-compression field evidence and smart-control scope
- [Recent vapor-compression field evidence and smart-control scope](docs/AW_M01N_UAE_FIELD_CONTROL_BOUNDARY_2026-12-29.md): Kharseh, Khan & Yousef 2026 field observations, model forecasts and independent aggregation arithmetic.

## 2026-12-29 — AW-M01O Biomimetic condenser gross-mass and field interval audit
- [Biomimetic condenser gross-mass and field interval audit](docs/AW_M01O_BIOMIMETIC_CONDENSER_SCOPE_2026-12-29.md): Xie et al. 2026 original in-press CC BY source, controlled and six-hour sampled outdoor scope, arithmetic and adverse comparison.

## 2026-12-29 — AW-M02K Hybrid dew-sorption capture and inventory identifiability
- [Hybrid dew-sorption capture and inventory identifiability](docs/AW_M02K_HYBRID_CAPTURE_INVENTORY_2026-12-29.md): Yurui Liu et al. 2026 hybrid and Chang Liu et al. 2025 panel source; distinguish gross and day/night mass attribution.

## 2026-12-29 — AW-M04I Hydrogel collected-water recovery and chemical retention boundary
- [Hydrogel collected-water recovery and chemical retention boundary](docs/AW_M04I_HYDROGEL_RECOVERY_QUALITY_2026-12-29.md): Park et al. 2026 original matched composition and three-day field data; independent mass balance and chemical retention crosschecks.

## 2026-12-29 — AW-M03L Fog mesh cost provenance and paid-labor break-even
- [Fog mesh cost provenance and paid-labor break-even](docs/AW_M03L_FOG_MESH_COST_BOUNDARY_2026-12-29.md): Ghiasi et al. 2025 pp4/6/7, model vs observed context and contingent cost boundary.

## 2026-12-29 — AW-M03M Original Morocco project cost source-chain audit
- [Original Morocco project cost source-chain audit](docs/AW_M03M_MOROCCO_COST_CHAIN_2026-12-29.md): Dodson & Bargach 2015 original project, Qadir et al. 2018 source chain, actual denominator contrast and cost revision.

## 2026-12-29 — AW-M04J Cross-site treated-water claims and source verification
- [Cross-site treated-water claims and source verification](docs/AW_M04J_INDIAN_SNAPSHOT_QUALITY_2026-12-29.md): Das et al. 2026 Tables 1–3 audited, metadata inconsistency, lab scope; Merlet et al. actual extreme raw-condensate context.

## 2026-12-29 — AW-M02L Three-bed event counts and sorption kinetics versus field rate
- [Three-bed event counts and sorption kinetics versus field rate](docs/AW_M02L_THREE_BED_EVENT_BOUNDARY_2026-12-29.md): Zhong et al. 2026 §3.4, conditional sorption amount and field rate contrasts.

## 2026-12-29 — AW-M03N Membrane storage long-run projection and cost boundary
- [Membrane storage long-run projection and cost boundary](docs/AW_M03N_MEMBRANE_PROJECTION_COST_2026-12-29.md): Chao et al. 2026 reported field and projections distinguished; independent conditional annual yield and cost.

## 2026-12-29 — AW-M01P Fog harp scaling plateau and field comparison scope
- [Fog harp scaling plateau and field comparison scope](docs/AW_M01P_FOG_HARP_SCALE_BOUNDARY_2026-12-29.md): Regalado et al. 2025 companion studies, source-reported laboratory and field results; original arithmetic.

## 2026-12-29 — AW-M01Q Dew versus rain collection rank reversal
- [Dew versus rain collection rank reversal](docs/AW_M01Q_DEW_RAIN_SEPARATION_2026-12-29.md): Kord et al. 2024 primary field observations and source-specific collection differences; rain not attributed to AWG.

## 2026-12-29 — AW-M02M Water-electricity cogeneration output credit boundary
- [Water-electricity cogeneration output credit boundary](docs/AW_M02M_WATER_ELECTRICITY_CREDIT_2026-12-29.md): An et al. 2026 field scale and laboratory thermoelectric power, independent unit screens.

## 2026-12-29 — Navigation handoff (not new empirical evidence)
- Added [research navigation manifest](docs/AW_RESEARCH_NAVIGATION_2026-12-29.json) for 54 explicit README-linked packets at `e6504ec47d12bffdb436ede15bc4b4ec44ff0a67`: 170 distinct document/record/script paths, 56 JSON records read and parsed. Verified exact cited paths against the pinned Git tree, including the four shared round-50 test imports; checked key shapes and duplicate/coverage guards with in-memory validator, plus intentional missing path negative. Re-run checkout validator with `node scripts/validate_aw_research_navigation.mjs`; Node filesystem wrapper not executed in this in-memory check. Snapshot index records exact blob IDs but validator checks present paths and JSON key shapes, not current blob hashes or scientific correctness. No new local performance, cost, quality or approval. Next contributor: append a packet by reading its actual cited paths and refreshing snapshot/coverage; follow machine-first charter and preserve attribution and uncertainty.

## 2026-12-29 — AW-G03C Thai DLD Pangola water-demand envelope and break-even provenance
- [Thai DLD Pangola water-demand envelope and break-even provenance](docs/AW_G03C_DLD_PANGOLA_WATER_REQUIREMENT_2026-12-29.md): DLD Career Menu April 2024 pp.77–79 and DLD forage guide 2003 pp20–21; independent rai-depth and historical margin thresholds.

## 2026-12-29 — AW-M03O PV water cogeneration actual-model NPV reproduction
- [PV water cogeneration actual-model NPV reproduction](docs/AW_M03O_PV_AWG_NPV_REPRODUCTION_2026-12-29.md): John et al. 2024 Fig5/Table1 NPV inputs and two adverse scenarios; no new physical test.

## 2026-12-29 — AW-M01R Radiative dew drainage duration and coating lifetime boundary
- [Radiative dew drainage duration and coating lifetime boundary](docs/AW_M01R_RADIATIVE_DRAINAGE_DURATION_2026-12-29.md): Ahmad et al. 2024 indoor/outdoor source results and independent rate/lifetime ratios.

## 2026-12-29 — AW-M03P Operational fog interannual variance and paid cost risk
- [Operational fog interannual variance and paid cost risk](docs/AW_M03P_OPERATIONAL_FOG_INTERANNUAL_2026-12-29.md): Ait el Kadi et al. 2024 original operational study, annual/monthly differences and independent cost sensitivity.

## 2026-12-29 — AW-M02N Capillary interfacial enthalpy and rate boundary
- [Capillary interfacial enthalpy and rate boundary](docs/AW_M02N_CAPILLARY_ENTHALPY_BOUNDARY_2026-12-29.md): Chen et al. 2026 primary article abstract and Results excerpt; units, theoretical day and energy-ledger tests.

## 2026-12-29 — AW-M04K Raw condensate barium mean and exceedance nonidentifiability
- [Raw condensate barium mean and exceedance nonidentifiability](docs/AW_M04K_BARIUM_MEAN_GUARD_2026-12-29.md): Stanley 2025 AFIT public civilian water-quality thesis abstract, EPA and WHO reference values, original nonidentification proof.

## 2026-12-29 — AW-G03D Thai irrigation adoption cost and conditional willingness audit
- [Thai irrigation adoption cost and conditional willingness audit](docs/AW_G03D_THAI_PUMP_COMPARATOR_2026-12-29.md): reproduced conditional WTP, acceptance/share denominator and distinct equipment scope from a primary study; added reciprocal Pangola budget link.

## 2026-12-29 — AW-M02O Evaporative augmentation and imported-water boundary
- [Evaporative augmentation and imported-water boundary](docs/AW_M02O_EVAPORATIVE_AUGMENTATION_BOUNDARY_2026-12-29.md): source Table 5 minimum price differs from narrative; groundwater balance counterexample and opposite device outcomes.

## 2026-12-29 — AW-M01S Steel fog mesh rate versus supplied fog fraction
- [Steel fog mesh rate versus supplied fog fraction](docs/AW_M01S_STEEL_MESH_FOG_FRACTION_2026-12-29.md): recomputed reported rate and laboratory daily normalization; no field extrapolation or chemical process.

## 2026-12-29 — AW-M03Q Continuous sorption global model screening and grid denominator
- [Continuous sorption global model screening and grid denominator](docs/AW_M03Q_GLOBAL_SORPTION_SCREEN_2026-12-29.md): source ambiguity and explicit synthetic truth table; land/district mismatch and conditional inclusion-exclusion.

## 2026-12-29 — AW-M04L Treated industrial AWG sample and irrigation denominator audit
- [Treated industrial AWG sample and irrigation denominator audit](docs/AW_M04L_TREATED_INDUSTRIAL_IRRIGATION_2026-12-29.md): actual treated sample pH/ammonia and raw comparator EC, bounded overlap and censoring; low salinity not sufficient for irrigation crosscheck.

## 2026-12-29 — AW-M01T Solar thermoelectric energy and accepted-water boundary
- [Solar thermoelectric energy and accepted-water boundary](docs/AW_M01T_SOLAR_TEC_INPUT_BOUNDARY_2026-12-29.md): source best six-hour result vs theoretical nameplate denominator and independent quality gate.

## 2026-12-29 — AW-G03E Thai orchard paid water-efficiency payback discrepancy
- [Thai orchard paid water-efficiency payback discrepancy](docs/AW_G03E_ORCHARD_PAYBACK_AUDIT_2026-12-29.md): two-year primary orchard comparator audited against printed cost and benefit; alternative payback and adverse ratio evidence retained.

## 2026-12-29 — AW-M03R Packed MOF theoretical hourly production and quoted-system costs
- [Packed MOF theoretical hourly production and quoted-system costs](docs/AW_M03R_MOF_PACKED_COST_AUDIT_2026-12-29.md): observed uptake/kinetics separated from modeled water and explicit cost omissions, arithmetic and conditional rank guard.

## 2026-12-29 — AW-M02P Single-bed sorption annual-output source conflict
- [Single-bed sorption annual-output source conflict](docs/AW_M02P_SINGLE_BED_ANNUAL_CONFLICT_2026-12-29.md): source conflict reproducibly bounded and adsorption-only rate not treated as a full cycle.

## 2026-12-29 — AW-M02Q Cold-dry desiccant wheel actual diurnal output
- [Cold-dry desiccant wheel actual diurnal output](docs/AW_M02Q_WHEEL_DIURNAL_BOUNDARY_2026-12-29.md): actual diurnal volume normalized against sorbent mass; computed implied energy and lower air mass under explicit inventory assumptions.

## 2026-12-29 — AW-M01U Hybrid fog fiber gross collection and mechanical tradeoff
- [Hybrid fog fiber gross collection and mechanical tradeoff](docs/AW_M01U_HYBRID_FIBER_COLLECTION_BOUNDARY_2026-12-29.md): source lab rates and mechanical comparison, retention cost reversal independent of doctrine.

## 2026-12-29 — AW-M04M Tropical fog versus rain chemistry censoring and exposure
- [Tropical fog versus rain chemistry censoring and exposure](docs/AW_M04M_TROPICAL_FOG_RAIN_CHEMISTRY_2026-12-29.md): primary tropical field chemistry reproduced, censoring and unequal collection time block direct mass inference.

## 2026-12-29 — 17:25 navigation refresh and snapshot integrity
- Expanded 54→72 packets, 170→224 distinct tree-backed document/JSON/test paths and 56→74 JSON records. New 18 record and test blobs read exactly at 1e3ee15242b4a17b034b77188f1010c8e37844f7; each new test directly imports its cited record. All former indexed paths unchanged. Validator now computes Git blob SHA-1 over checkout bytes, finding drift even where key shapes are unchanged. Full Node CI result pending; snapshot excludes this navigation commit itself. Index/handoff only, no field evidence. Future revisions should update hashes if any indexed file intentionally changes.

## 2026-12-29 — AW-G03F Khon Kaen metered water fee and sponsor-cost boundary
- [Khon Kaen metered water fee and sponsor-cost boundary](docs/AW_G03F_KHON_KAEN_FEE_COST_AUDIT_2026-12-29.md): primary Thai irrigation fee and contradictory income accounting independently checked without free-input assumptions.

## 2026-12-29 — AW-M02R Starch-derived sorbent rate, outdoor output and cost units
- [Starch-derived sorbent rate, outdoor output and cost units](docs/AW_M02R_STARCH_SORBENT_COST_BOUNDARY_2026-12-29.md): independent rate and equilibrium calculations, synthetic recovery and utilization cost sensitivity.

## 2026-12-29 — AW-M01V Passive coating peak versus dry-day dataset denominator
- [Passive coating peak versus dry-day dataset denominator](docs/AW_M01V_DEW_COATING_DENOMINATOR_2026-12-29.md): publisher figure-caption denominator vs institutional statement checked; bounded conditional yield and peak-only comparison.

## 2026-12-29 — AW-M04N Agricultural fog chemistry and tracer-correction guard
- [Agricultural fog chemistry and tracer-correction guard](docs/AW_M04N_TEA_FOG_CHEMISTRY_2026-12-29.md): actual agricultural fog/rain ion contrast, independent mass-load reversal and negative-source residual guard.

## 2026-12-29 — AW-M03S Silica-gel continuous system economic claim and energy threshold
- [Silica-gel continuous system economic claim and energy threshold](docs/AW_M03S_SILICA_CONTINUOUS_COST_THRESHOLD_2026-12-29.md): conditional electricity cost ceilings and two adverse tariff/acceptance scenarios derived from primary abstract.

## 2026-12-29 — AW-M01W Dew machine measurement-reference normalization audit
- [Dew machine measurement-reference normalization audit](docs/AW_M01W_DEW_REFERENCE_NORMALIZATION_2026-12-29.md): primary field reference and earlier conference proposal compared for tenfold depth resolution discrepancy.

## 2026-12-29 — AW-G03G Greenhouse tomato water recycling versus new atmospheric supply
- [Greenhouse tomato water recycling versus new atmospheric supply](docs/AW_G03G_TOMATO_RECYCLING_MASS_BALANCE_2026-12-29.md): actual reported pot volumes and preliminary cost separated from synthetic net-source and capital boundaries.

## 2026-12-29 — AW-M03T Membrane-microchannel seasonal yield and LCOW sensitivity
- [Membrane-microchannel seasonal yield and LCOW sensitivity](docs/AW_M03T_MEMBRANE_SEASONAL_COST_2026-12-29.md): measured rate contrast independent of scenario simulation, cost units, fixed-cost seasonal and denominator stress.

## 2026-12-29 — AW-M04O Aerogel microbial reduction and evidence endpoint separation
- [Aerogel microbial reduction and evidence endpoint separation](docs/AW_M04O_AEROGEL_BIOLOGICAL_SCOPE_2026-12-29.md): primary author abstract and metadata boundary, independent reduction-versus-residual nonidentifiability without experimental instructions.

## 2026-12-29 — AW-M03U Recyclable polymer sorbent laboratory material-cost boundary
- [Recyclable polymer sorbent laboratory material-cost boundary](docs/AW_M03U_POLYMER_LAB_COST_BOUNDARY_2026-12-29.md): source material cost and static humidity uptake normalized; distinct dynamic-cycle conditions and realistic cost prerequisites.

## 2026-12-29 — AW-M01X Roll-to-roll sorbent manufacturing versus water throughput
- [Roll-to-roll sorbent manufacturing versus water throughput](docs/AW_M01X_ROLL_TO_ROLL_SCOPE_2026-12-29.md): 220-hour capacity stability and manufacturing area/price cannot substitute water rate, conditional cost targets.

## 2026-12-29 — AW-G03H Direct soil hydration and heat mitigation source boundaries
- [Direct soil hydration and heat mitigation source boundaries](docs/AW_G03H_SOIL_HYDRATION_HEAT_BOUNDARY_2026-12-29.md): primary radish and hydrogel direct irrigation source checks; annualized and unequal observation interval limits.

## 2026-12-29 — AW-M03V Condenser comparison with net-water and paid auxiliary boundary
- [Condenser comparison with net-water and paid auxiliary boundary](docs/AW_M03V_CONDENSER_NET_WATER_COST_2026-12-29.md): publisher abstract paired values, original net-water/cost sensitivity and null local evidence.

## 2026-12-29 — AW-M02S Continuous passive sorption field scale and denominator discrepancy
- [Continuous passive sorption field scale and denominator discrepancy](docs/AW_M02S_CONTINUOUS_FIELD_SCALE_2026-12-29.md): paired source claims expose a greater than twofold summer denominator ambiguity; no site transfer.

## 2026-12-29 — AW-M01Y Fog-day economics versus calendar-day feasibility
- [Fog-day economics versus calendar-day feasibility](docs/AW_M01Y_FOG_DAY_COST_BOUNDARY_2026-12-29.md): seven-week occurrence with 6 fog days changes denominator by 8.17; unit-price scenario not measured.

## 2026-12-29 — AW-M04P Water-electricity co-product and lettuce quality evidence boundary
- [Water-electricity co-product and lettuce quality evidence boundary](docs/AW_M04P_WATER_ELECTRICITY_COPRODUCT_2026-12-29.md): primary 2026 crop-context result with hypothetical bounded co-product accounting.

## 2026-12-29 — AW-G03I Pangola paid supplemental water versus cost-displacement boundary
- [Pangola paid supplemental water versus cost-displacement boundary](docs/AW_G03I_PANGOLA_PAID_DISPLACEMENT_2026-12-29.md): conditional cross-repo comparison of simultaneous purchase plus machine versus machine substitution, no local market claim.

## 2026-12-29 — AW-M02T Six-day PV sorption desorption-energy table reconciliation
- [Six-day PV sorption desorption-energy table reconciliation](docs/AW_M02T_PV_SIX_DAY_ENERGY_AUDIT_2026-12-29.md): derived aggregate over 24 published cycles; retain actual zero rather than omitting failed event.

## 2026-12-29 — navigation snapshot 90
- [Machine-readable research navigation](docs/AW_RESEARCH_NAVIGATION_2026-12-29.json) indexes 90 README-linked research packets, 278 unique document/data/script paths and 92 JSON records at 601fd2ff7583bf8970999724dfa32dac61705d58. Checked prior 224 path blob IDs unchanged, exact new documents/scripts/JSON references, and each record field list against the non-truncated Git tree. Runtime validator independently checks blob bytes in CI. Navigation only; no new scientific claim.

## 2026-12-29 — AW-M03W Thai electricity surcharge and agricultural eligibility cost boundary
- [Thai electricity surcharge and agricultural eligibility cost boundary](docs/AW_M03W_THAI_FT_COST_BOUNDARY_2026-12-29.md): official Sept–Dec 2026 and Jan–Apr 2027 PEA notices, source OCR check and independent energy-only budget exclusion.

## 2026-12-29 — AW-M01Z Three-year fog collector cost and impact-area ranking reversal
- [Three-year fog collector cost and impact-area ranking reversal](docs/AW_M01Z_NIEBLAS_FOG_COST_RANKING_2026-12-29.md): Life Nieblas 2024/2025 manual facts and unit-cost rank under explicit lifetime assumptions.

## 2026-12-29 — AW-M02U Fog pilot arithmetic conflict changes reported efficiency rank
- [Fog pilot arithmetic conflict changes reported efficiency rank](docs/AW_M02U_NIEBLAS_PILOT_RANK_CONFLICT_2026-12-29.md): actual source reported interim meter totals, alternative arithmetic and unresolved rank; no field replication.

## 2026-12-29 — AW-M04Q Actual lettuce fog-water trial: feedwater versus harvested crop endpoints
- [Actual lettuce fog-water trial: feedwater versus harvested crop endpoints](docs/AW_M04Q_FOG_LETTUCE_QUALITY_ENDPOINTS_2026-12-29.md): primary CC BY crop experiment adverse evidence and independent endpoint ratios; no local or safety release.

## 2026-12-29 — AW-G03J Thai pepper field irrigation event versus monthly requirement
- [Thai pepper field irrigation event versus monthly requirement](docs/AW_G03J_THAI_PEPPER_WATER_DENOMINATOR_2026-12-29.md): primary Thai field plot source with visual Figure 3 event counts and independent weighted totals.

## 2026-12-29 — AW-G03K Pepper harvest count and value-of-water economic boundary
- [Pepper harvest count and value-of-water economic boundary](docs/AW_G03K_PEPPER_HARVEST_ECONOMICS_2026-12-29.md): primary Thai field study p89–90 actual observed rounds versus per-rai modeled payback, no annual income claim.

## 2026-12-29 — AW-M02V Outdoor dew material metric sensitivity to oxidation control
- [Outdoor dew material metric sensitivity to oxidation control](docs/AW_M02V_DEW_THERMAL_METRIC_2026-12-29.md): primary article and preprint-version distinction, field yield ratio and robust metric limitation.

## 2026-12-29 — AW-M03X Owner corpus R011 MOF claim: modeled daily versus actual cycle
- [Owner corpus R011 MOF claim: modeled daily versus actual cycle](docs/AW_M03X_LM002_MOF_SOURCE_CROSSWALK_2026-12-29.md): direct owner corpus source verified with public pinned exact records and original Science paper; evidence scope corrected.

## 2026-12-29 — AW-G03L Shared corpus fresh-hay margin gap and supplemental-water ceiling
- [Shared corpus fresh-hay margin gap and supplemental-water ceiling](docs/AW_G03L_LM025_PANGOLA_MARGIN_WATER_2026-12-29.md): public corpus p2-3 arithmetic and DLD time-bound irrigation scenario; no current sales or borrowing claims.

## 2026-12-29 — AW-M02W MOF laboratory-to-desert field yield and scale boundary
- [MOF laboratory-to-desert field yield and scale boundary](docs/AW_M02W_MOF_DESERT_FIELD_BOUNDARY_2026-12-29.md): primary desert field result and per-material normalization, linked owner corpus R011 predecessor.

## 2026-12-29 — AW-M03Y Phase-change continuous water gain and accelerated-aging cost boundary
- [Phase-change continuous water gain and accelerated-aging cost boundary](docs/AW_M03Y_PHASE_CHANGE_AGING_BOUNDARY_2026-12-29.md): actual outdoor reported rates, separate accelerated aging endpoints and conditional cost thresholds.

## 2026-12-29 — navigation snapshot 101 and source routing
- [Exact-blob index](docs/AW_RESEARCH_NAVIGATION_2026-12-29.json) 101 packets, 311 unique paths, 103 JSON records at c7cce65a30f004112c4edf0625fd89822d819b1a; checked prior 278 paths unchanged, 11 new packet references, exact record schemas and script links. Expanded ID grammar to support AW-M01AA and later IDs without removing existing program/duplicate/blob validation; six direct V8 grammar cases, runtime Node validator pending CI. [Owner corpus shared routing](https://github.com/KitvisetLabs/Love-Money-AI-GPTs/blob/c1e3f4e121d39ab66fe93091290ad785daf9537e/research/LM-COMMON-CORPUS-29-R01.md), AW-M03X and AW-G03L use actual sources; no duplicate corpus or new local field claim.

## 2026-12-29 — AW-M03Z Nanoporous membrane outdoor yield versus projected annual material cost
- [Nanoporous membrane outdoor yield versus projected annual material cost](docs/AW_M03Z_NANOPOROUS_STORAGE_COST_2026-12-29.md): actual outdoor average and projected global annual yield imply 4.72x denominator difference; independent lower-bound cost.

## 2026-12-29 — AW-M01AA Cold-region frost-dominant passive collector return versus dew transfer
- [Cold-region frost-dominant passive collector return versus dew transfer](docs/AW_M01AA_FROST_DEW_TRANSFER_2026-12-29.md): primary field panel conditions, active-night selection and frost/dew premium reversal.

## 2026-12-29 — AW-M01AB Bioinspired fog versus vapor collection rate and occurrence threshold
- [Bioinspired fog versus vapor collection rate and occurrence threshold](docs/AW_M01AB_BIOFABRIC_FOG_VAPOR_2026-12-29.md): 2026 primary source unit normalization and hypothetical event-share sensitivity.

## 2026-12-29 — AW-M04R Namib fog gross-yield and usable-quality reversal
- [Namib fog gross-yield and usable-quality reversal](docs/AW_M04R_NAMIB_FOG_QUALITY_2026-12-29.md): field direction comparisons, source EC units and historical projection discrepancy; original conditional recovery threshold.

## 2026-12-29 — AW-M04S Condensate contamination stress evidence and air-sensor nonidentification
- [Condensate contamination stress evidence and air-sensor nonidentification](docs/AW_M04S_POLLUTION_QUALITY_GATES_2026-12-29.md): 2026 source pollutant observations plus adverse analytical proxy and denominator controls.

## 2026-12-29 — AW-M02X Hybrid water supply reliability when shared failures are unknown
- [Hybrid water supply reliability when shared failures are unknown](docs/AW_M02X_HYBRID_JOINT_FAILURE_2026-12-29.md): new original synthetic reliability gate with Fréchet bounds and finite joint table enumeration, extends reserve model.

## 2026-12-29 — AW-M01AC corpus query
- [Original query and actual example](docs/AW_M01AC_CORPUS_QUERY_2026-12-29.md): 7 direct V8 checks, four exact indexed source values null. Actual full query tests CI pending; no new performance claim.

## 2026-12-29 — AW-M02Y Low-subcooling dew collector: drainage speed versus collected water
- [Low-subcooling dew collector: drainage speed versus collected water](docs/AW_M02Y_DEW_DRAINAGE_TRADEOFF_2026-12-29.md): Table 4 six measured means and one unquantified noncollection result; adverse earliest shedding and cost premium controls.

## 2026-12-29 — AW-M01AD Five fog cycles reverse the initial surface ranking
- [Five fog cycles reverse the initial surface ranking](docs/AW_M01AD_FOG_CYCLE_RETENTION_2026-12-29.md): five materials first and fifth mean, retention and rank reversal; intermediate means and chemical stability not inferred.

## 2026-12-29 — AW-M03AA Daytime radiative film versus winter dew output: matched service boundary
- [Daytime radiative film versus winter dew output: matched service boundary](docs/AW_M03AA_DAYTIME_FILM_DEW_BOUNDARY_2026-12-29.md): two original study summaries, separate day and event volume, bounded synthetic required area and acceptance crossover.

## 2026-12-29 — AW-M04T Storage service depends on production chronology, not annual total
- [Storage service depends on production chronology, not annual total](docs/AW_M04T_STORAGE_CHRONOLOGY_2026-12-29.md): six exact four-day permutations enumerated, served 20–40 L under same aggregate 40 L and nominal 10 L capacity; adverse empty-first and no-storage scenarios.

- AW-M01AC tooling regression now directly reads the query descriptor, validates sample null paths against indexed bytes, and uses corrected common-source pin (not a field result).

- Navigation refresh for 4f0c4de75f64cd09a7bf842bdd9e2cdecac4aa0c: 112 packets, 345 exact referenced blobs, 114 JSON records; prior indexed bytes unchanged; new query test verifies tooling descriptor. Re-run validator and query CI.

## 2026-12-29 — AW-M03AB Recovered-heat water harvest: daily advantage versus matched window
- [Recovered-heat water harvest: daily advantage versus matched window](docs/AW_M03AB_HEAT_RECOVERY_WINDOW_2026-12-29.md): recomputed physical collected 6.95g/5g and separate solar 3.2g/5g; matched 12h 9.375% vs daily 117%; hybrid sum not tested whole.

## 2026-12-29 — AW-M02Z MOF percentile projection versus cycling and collected-water evidence
- [MOF percentile projection versus cycling and collected-water evidence](docs/AW_M02Z_MOF_PERCENTILE_PROJECTION_2026-12-29.md): published 95th percentile material projection conversion, equal volumetric rates and distinct stability, synthetic acceptance reversal.

## 2026-12-29 — AW-G03M PV atmospheric water saffron field trial: crop benefit versus negative economics
- [PV atmospheric water saffron field trial: crop benefit versus negative economics](docs/AW_G03M_SAFFRON_PV_ECONOMIC_BOUNDARY_2026-12-29.md): source abstract qualitative crop outcomes and negative return; unit conversion counterexamples for water versus crop denominator, no local estimates.

## 2026-12-29 — AW-M02AA Thai durian fog-AWG field trial: paired statistics consistency gate
- [Thai durian fog-AWG field trial: paired statistics consistency gate](docs/AW_M02AA_DURIAN_PAIRED_STATS_2026-12-29.md): Table 2/text 1.5 vs .15 SD; variance triangle and paired t recomputation flag both readings; 1.9 L/day amount separate from 4.2 L/day optimal.

## 2026-12-29 — AW-G03N Thai durian AWG payback: purchased-water savings versus unspecified benefits
- [Thai durian AWG payback: purchased-water savings versus unspecified benefits](docs/AW_G03N_DURIAN_PAYBACK_BOUNDARY_2026-12-29.md): 4500 THB material vs 700L/year and .2–.5 THB/L water-only payback 12.86–32.14y; source 2.5–3y requires additional economic benefits.

## 2026-12-29 — AW-M03AC Maejo Thai vapor-compression trial: economic payback upper-bound audit
- [Maejo Thai vapor-compression trial: economic payback upper-bound audit](docs/AW_M03AC_MAEJO_PAYBACK_UPPER_BOUND_2026-12-29.md): 100k CAPEX max modeled 9000L * 4 THB = 36k gross; no-cost 2.78y exceeds 2.22y. Min SEC .56×4.2=2.352 THB/L, power and paid labor sensitivity.

## 2026-12-29 — AW-G03O Durian trial replication denominator and production scaling shortfall
- [Durian trial replication denominator and production scaling shortfall](docs/AW_G03O_DURIAN_REPLICATE_DENOMINATOR_2026-12-29.md): three units/15 seedlings, alternative denominator .38 or .127 L/plant/day, 3.78 modeled <4.2; public repository inaccessible in web and browser 29 Dec.

## 2026-12-29 — AW-M03AD Thai innovation register commercial AWG: storage versus production rating
- [Thai innovation register commercial AWG: storage versus production rating](docs/AW_M03AD_THAI_REGISTER_CAPACITY_2026-12-29.md): historical 53,000 THB including VAT delivery install, 17 L/day vs 13.5L tank, 280W nameplate; synthetic ten-year cost sensitivity.

## 2026-12-29 — AW-M04U Thai public pilot: ppm observation does not identify accepted water quality
- [Thai public pilot: ppm observation does not identify accepted water quality](docs/AW_M04U_YALA_PILOT_QUALITY_SCOPE_2026-12-29.md): public SBPAC observation, 19.33 ratio only of reported unnamed parameter, not purity or safety; Thai tap-water and WHO context separate.

## 2026-12-29 — AW-M02AB Suranaree thermoelectric water thesis: five-run measured-versus-modeled recovery
- [Suranaree thermoelectric water thesis: five-run measured-versus-modeled recovery](docs/AW_M02AB_SUT_PELTIER_RECOVERY_2026-12-29.md): actual measured 88.7mL vs calculated 138.28mL; assumed equal per-run historical electricity produces 91.27 THB/L pooled vs 65.02 best; daily extrapolation mismatch.

## 2026-12-29 — AW-M02AC Indonesian thermoelectric test and cross-study SEC comparability
- [Indonesian thermoelectric test and cross-study SEC comparability](docs/AW_M02AC_INDONESIA_TEC_SEC_2026-12-29.md): 10685.4 kWh/m3→10.6854 kWh/L, observed 3.3–9.3 mL/h, natural inputs and regression cannot justify unbounded extrapolation.

## 2026-12-29 — AW-M01AE Thai evidence families and machine-readable comparison readiness
- [Thai evidence families and machine-readable comparison readiness](docs/AW_M01AE_THAI_EVIDENCE_READINESS_2026-12-29.md): actual 7 exact linked blobs and 5 unique source families; all local outcome gates unknown, no doubled trial counts.

## 2026-12-29 — AW-M01AF Continuous industrial paper sorption: field hourly rate versus calendar service
- [Continuous industrial paper sorption: field hourly rate versus calendar service](docs/AW_M01AF_PAPER_FIELD_DUTY_2026-12-29.md): 13.3 g/m2 device/hour, synthetic 24h 0.3192 L/m2/day versus 8h 0.1064, 15d 4.788 vs 1.596; no automatic continuous energy proof.

## 2026-12-29 — AW-M03AE Revision-aware sorbent evidence: corrected public source-data notice
- [Revision-aware sorbent evidence: corrected public source-data notice](docs/AW_M03AE_CORRECTED_SORBENT_SOURCE_2026-12-29.md): current Crossmark update 2026-06-24 explicitly affects Extended Data Fig3c source data; abstract 3.77–5.20 L/kg/day device range with source revision hold.

- Navigation refresh for af44de17f69ea360c513b0a95ea5a0b0e378dd38: 126 packets, 387 exact referenced blobs, 128 JSON records; prior indexed bytes unchanged. Thai evidence-family matrix uses exact underlying records; seven packets are five families, not new field tests. Re-run validator and query CI.

## 2026-12-29 — AW-G03P Pangola historical silage economics and water displacement per saleable kg
- [Pangola historical silage economics and water displacement per saleable kg](docs/AW_G03P_PANGOLA_SILAGE_WATER_BOUNDARY_2026-12-29.md): DLD 2013–15 11980/26700 historical fresh input, and listed 1.25 silage cost, conditional loss and water cost 2THB/m3 distinct; no current price.

## 2026-12-29 — AW-M01AG Tubular textile fog capture: frame versus projected textile area
- [Tubular textile fog capture: frame versus projected textile area](docs/AW_M01AG_TUBULAR_BRAID_AREA_2026-12-29.md): 36.4mL/0.5h at 1.456 L/m2/h implies 0.05m2 frame, control ~27mL; 40% premium reverses conditional yield-only ranking.

## 2026-12-29 — AW-M03AF Membrane carbon-water co-production: cost allocation versus electricity floor
- [Membrane carbon-water co-production: cost allocation versus electricity floor](docs/AW_M03AF_CO_PRODUCT_ALLOCATION_2026-12-29.md): 5.4 MJ/kg→1.5 kWh/L; hypothetical $0.05/kWh implies $75/m3 electricity-only, 375× lower reported water allocation; scope conflict not claimed error.

## 2026-12-29 — AW-M02AD Moss sorbent humidity claim and release fraction energy denominator
- [Moss sorbent humidity claim and release fraction energy denominator](docs/AW_M02AD_MOSS_HUMIDITY_CONFLICT_2026-12-29.md): primary pre-proof explicit 1.40,2.43,6.42 at30/60/90%; 2h light levels and recovery fractions, conditional diminishing release per incident area energy.

## 2026-12-29 — AW-G03Q Greenhouse evaporative recycle: released mass versus net new atmospheric water
- [Greenhouse evaporative recycle: released mass versus net new atmospheric water](docs/AW_G03Q_GREENHOUSE_NEW_WATER_BOUNDARY_2026-12-29.md): source sunny daily release 3.03g/g material, conditional 0/50/100% outside fraction yields 0/1.515/3.03, no net new measurement; greenhouse outcome limited.

## 2026-12-29 — AW-M03AG Hybrid aero-sorption and desalination: field rate and life-cycle functional unit
- [Hybrid aero-sorption and desalination: field rate and life-cycle functional unit](docs/AW_M03AG_HYBRID_LCA_WATER_ORIGIN_2026-12-29.md): reported 2.7±.3L/day/0.25m2; modeled 10L/m2/day ten years gives 36.5m3 and 17.4/36.5=.477 kg/m3 conditional; half new-air share doubles normalized burden.

## 2026-12-29 — AW-G03R Chulamani regional water and rice source conflicts: AWG demand gate
- [Chulamani regional water and rice source conflicts: AWG demand gate](docs/AW_G03R_KC_DISTRICT_SOURCE_GATE_2026-12-29.md): KC-R49/R50 provisional extracts, three well count interpretations and 11.7% area denominator difference; no actual capacity or cross-site transfer.

## 2026-12-29 — AW-M03AH Ecuador fog towers: measured unit output versus system projection
- [Ecuador fog towers: measured unit output versus system projection](docs/AW_M03AH_ECUADOR_TOWER_PROJECTION_2026-12-29.md): Tables2/7 agree 26179.92m3, text29179.92; 48×80×365=1401.6m3 synthetic peak ceiling vs proposed26577.84; no guaranteed cost-benefit.

## 2026-12-29 — AW-M04V Ecuador fog tower sampled water: source versus finished-water criteria
- [Ecuador fog tower sampled water: source versus finished-water criteria](docs/AW_M04V_ECUADOR_RAW_QUALITY_GATE_2026-12-29.md): color26 vs source table 15/75, pH5.11 vs6–9 source range, fecal4.5 vs absence, COD<10 cannot prove<4 and EC units mismatch.

## 2026-12-29 — AW-M01AH Ecuador paired fog fibers: monthly totals and small cost margin
- [Ecuador paired fog fibers: monthly totals and small cost margin](docs/AW_M01AH_ECUADOR_FIBER_COST_2026-12-29.md): three months 43.5 vs45.9 L, ratio1.05517, p=.3015; hypothetical 6% premium reverses unit cost.

## 2026-12-29 — AW-M03AI Hydrogel long-cycle durability, desorbed mass and cost floor
- [Hydrogel long-cycle durability, desorbed mass and cost floor](docs/AW_M03AI_HYDROGEL_LIFE_COST_2026-12-29.md): ~500kg/m2 hydrogel over96days vs modeled2L/m2 device/day; 20yr hardware-only cost50–250 USD/m2 yields .00342–.01712USD/L, half yield doubles.

## 2026-12-29 — AW-M02AE Sorbent lifetime cycles: methodological correction and duty mismatch
- [Sorbent lifetime cycles: methodological correction and duty mismatch](docs/AW_M02AE_SORBENT_DUTY_KPI_2026-12-29.md): guideline 5–100 cycles/day 10y=18250–365000; observed hydrogel192 cycles/96 days not equivalent; hypothetical count at different duty covers only1.92–38.4 days.

- 2026-12-29 ICT: Refreshed machine-readable navigation at exact snapshot `3e6c5760d36d61e7db8abbda2611af1d055a4dc2`; 138 packets, 423 blob identities, 140 structured records. New evidence remains bounded by source, method, and test status.

## 2026-12-29 — AW-M01AI Field dew wiping: added water versus added energy and maintenance
- [Field dew wiping: added water versus added energy and maintenance](docs/AW_M01AI_DEW_WIPING_INCREMENTAL_COST_2026-12-29.md): 6.67 versus best unwiped 5.09 mm gives 1.536 L per panel extra, not 70% versus best alternative; modeled energy and cost may reverse adoption.

## 2026-12-29 — AW-M03AJ Membrane seasonal economics and volume-weighted cost
- [Membrane seasonal economics and volume-weighted cost](docs/AW_M03AJ_MEMBRANE_SEASONAL_WEIGHTING_2026-12-29.md): Source modeled 3.3–32.5 US cents/L; synthetic paired 2/20 m³ daily extremes give 5.95 cents/L pooled vs 17.9 unweighted; not annual field cost.

## 2026-12-29 — AW-G03S Capacity-normalized reliability versus farm service
- [Capacity-normalized reliability versus farm service](docs/AW_G03S_CAPACITY_RELIABILITY_SERVICE_2026-12-29.md): A high normalized 30% threshold can mean 1.8 vs 231.9 L/day; equal synthetic farm demand reverses ranking.

## 2026-12-29 — AW-M04W Mexico institutional condensate: residue and delivered-water boundary
- [Mexico institutional condensate: residue and delivered-water boundary](docs/AW_M04W_MEXICO_CONDENSATE_QUALITY_REUSE_2026-12-29.md): 26-unit measured network, 400 L/week assigned to ornamentals, 2 g recovered residue from 20 L not aqueous elemental concentration; source fertilizer unit conflict remains.

## 2026-12-29 — AW-G03T Cross-project utilization and usable-output break-even
- [Cross-project utilization and usable-output break-even](docs/AW_G03T_PG_UTILIZATION_USABLE_OUTPUT_2026-12-29.md): Ruzi container comparator break-even changes from 19 to 24 assumed uses when usable DM is 80%; dew roughened wiped raw gain disappears below 76.31% comparative usable recovery.

- 2026-12-29 ICT: Refreshed navigation at `a292fb522c6d8ef3ca2dbc08dda1bb5485477c0e`; 143 packets, 438 blob identities, 145 records. Corrected PLOS Water author full names against author metadata; unchanged experimental evidence.

## 2026-12-29 — AW-M01AJ Fog wire collection onset versus steady reservoir yield
- [Fog wire collection onset versus steady reservoir yield](docs/AW_M01AJ_HAIRY_WIRE_EVENT_DURATION_2026-12-29.md): 6.36 versus 2.45 g/h steady; 12 vs4 min hypothetical onset reverses advantage at 15 min, break-even ≈17.01 min.

## 2026-12-29 — AW-M03AK Folded mesh: projected efficiency versus same-material cost
- [Folded mesh: projected efficiency versus same-material cost](docs/AW_M03AK_FOLDED_MESH_MATERIAL_DENOMINATOR_2026-12-29.md): Three reported 60° gains 105/75/78% per projected area translate in ideal equal-material scenario to +2.57/−12.41/−10.71%; area and cost matter.

## 2026-12-29 — AW-M02AF Solar extractor: atmosphere capture, chamber inventory and crop delivery
- [Solar extractor: atmosphere capture, chamber inventory and crop delivery](docs/AW_M02AF_SAWE_CAPTURE_COLLECTION_IRRIGATION_2026-12-29.md): 1.8 mL produced versus 1.5 g contemporaneous atmospheric capture; field 95 generated/85 collected means 2.93 versus2.62 L/m²/day; trial 1.8L over20 days not measured independent field supply.

## 2026-12-29 — AW-M04X Air filtration: pollutant-specific tradeoff and residual hold
- [Air filtration: pollutant-specific tradeoff and residual hold](docs/AW_M04X_AIR_FILTER_ANALYTE_TRADEOFF_2026-12-29.md): Reported MERV12 greater turbidity and Mn removal but lower Al removal than MERV8; hypothetical equal baseline residual 90.5 versus79.4µg/L Al; hold quality.

## 2026-12-29 — AW-M02AG Matched hydrogel compositions: humidity and uptake-release interaction
- [Matched hydrogel compositions: humidity and uptake-release interaction](docs/AW_M02AG_HYDROGEL_FACTORIAL_HUMIDITY_2026-12-29.md): Four-cell uptake interaction +0.171 g/g at90% RH and +0.30 at30%; 12h/24h ratios ~74% vs97%, same half-release grouping does not identify field output.

## 2026-12-29 — AW-G03U Reciprocal KC condensate storage and Pangola acceptance gates
- [Reciprocal KC condensate storage and Pangola acceptance gates](docs/AW_G03U_KC_PG_STORAGE_AND_ACCEPTANCE_2026-12-29.md): KC gross fill 6.35/103.85 days not residence; synthetic isolated two-week 5-day versus7-day schedules overflow1500/3580L; PG both .8 quality fractions retain 19-use threshold.

- 2026-12-29 ICT: Refreshed navigation at `6e4066e936f99c7dd9118033e786d26deeec2d7b`; 149 packets, 456 blob identities, 151 records. Exact sources, quality and deployment boundaries retained.

## 2026-12-29 — AW-M02AH Hourly sorbent cycles: field duty versus laboratory total
- [Hourly sorbent cycles: field duty versus laboratory total](docs/AW_M02AH_PEC_CYCLE_DUTY_BOUNDARY_2026-12-29.md): 4.48 L/kg lab24 cycles versus1.37 field9; normalized cycle yield factor .8155 and duty .375 explain arithmetic daily factor .3058; field bottle 183mL from133g.

## 2026-12-29 — AW-M03AL Atacama and Cambridge: device cost versus realized useful output
- [Atacama and Cambridge: device cost versus realized useful output](docs/AW_M03AL_ATACAMA_FIELD_COST_BOUNDARY_2026-12-29.md): Field Cambridge1.7 vs Chile0.62 L/m²/day, reported cost56–166 USD/m²; hypothetical amortization .00451 to .09169 USD/L before other costs depending duty/quality.

## 2026-12-29 — AW-M03AM Subsurface condensation model: power saving and investment reconciliation
- [Subsurface condensation model: power saving and investment reconciliation](docs/AW_M03AM_SUBSURFACE_POWER_PAYBACK_AUDIT_2026-12-29.md): 50.2/345=14.55% consumed not saved; 85.45% complement; 64-case payback improvement33.3%, not stated86%; high capital sum11900 vs12400.

## 2026-12-29 — AW-M04Y Subsurface prototype: energy wording and coliform exception
- [Subsurface prototype: energy wording and coliform exception](docs/AW_M04Y_SUBSURFACE_EXPERIMENT_EVIDENCE_BOUNDARY_2026-12-29.md): 2025 source abstract says10–15% lower vs body10–15% of VCC; extrema .16/1.38=11.59%; nominal PV and max output cannot be combined as same observed day; total coliform1 vs source zero.

## 2026-12-29 — AW-G03V Reciprocal inventory timing: retained stock is not delivered benefit
- [Reciprocal inventory timing: retained stock is not delivered benefit](docs/AW_G03V_KC_PG_TIMING_STOCK_COST_BOUNDARY_2026-12-29.md): KC overflow falls320L, ending stock rises320L, served unchanged; PG same160 cost40 deliveries, recoverable stock hypothetical denominator80 vs60 yields2 vs2.667; no observed delivered benefit.

- 2026-12-29 ICT: Research owner Kanutsanan Pongpanna; refreshed navigation at `99a63bf4d012c79e135f3c51d97f3bc070de16f6`; 154 packets, 471 blob identities, 156 records. Exact sources, quality and deployment boundaries retained. New commit messages carry owner attribution rather than asserting a digital signature.

## 2026-12-29 — AW-M02AI Dynamic multistage sorption: vapor gains and condensate break-even
- [Dynamic multistage sorption: vapor gains and condensate break-even](docs/AW_M02AI_DYNAMIC_MULTISTAGE_VAPOR_GATE_2026-12-29.md): 3.95 kg/m² vapor over5h; static inferred2.904, single1.452; dynamic needs >73.53% relative collection if static fully recovered; 65% scenario loses.

## 2026-12-29 — AW-M03AN Heterogeneous organogel: first-day peak versus multi-day mass reconciliation
- [Heterogeneous organogel: first-day peak versus multi-day mass reconciliation](docs/AW_M03AN_ORGANOGEL_THREE_DAY_YIELD_AUDIT_2026-12-29.md): Daily5.215+2.173+.815=8.203g vs printed8.703; 2.86 first-day leads conditional mean1.50 vs1.59 L/kg/d, third day15.63% first; no lifetime claim.
- 2026-12-29 ICT: AW-M03AN license corrected to CC BY-NC-ND 4.0 from publisher version PDF p14, original fact-only arithmetic unchanged; research owner Kanutsanan Pongpanna.

## 2026-12-29 — AW-M02AJ Humidity-adaptable membrane: preloaded solution versus whole-cycle atmospheric intake
- [Humidity-adaptable membrane: preloaded solution versus whole-cycle atmospheric intake](docs/AW_M02AJ_MEMBRANE_EQUIVALENT_RH_ENERGY_SCOPE_2026-12-29.md): 6.27/2.41/.82 kg/m²/day equivalent outputs at69/35/19% RH; 9.9/10.4/8.9 kWh/m² incident imply1.58/4.32/10.85 kWh/kg; prepared solution, not demonstrated direct air net.

- 2026-12-29 ICT: Research owner Kanutsanan Pongpanna; refreshed navigation at `520495fff3491e4bd6dfbe2dd596bd4b58d35be6`; 157 packets, 480 blob identities, 159 records. Exact sources, quality and deployment boundaries retained.

## 2026-12-29 — AW-G03W Reciprocal future inventory quality can reverse timing advantage
- [Reciprocal future inventory quality can reverse timing advantage](docs/AW_G03W_KC_PG_DIFFERENTIAL_FUTURE_QUALIFICATION_2026-12-29.md): Synthetic with higher retained stock yet lower future acceptable resource, no delivered benefit or observed cost transfer.

## 2026-12-29 — AW-M01AK Solar-tracked hybrid seawater and dew: source attribution denominator
- [Solar-tracked hybrid seawater and dew: source attribution denominator](docs/AW_M01AK_SOLAR_TRACKING_HYBRID_ORIGIN_2026-12-29.md): Primary field totals 0.79 vs 0.64 with 0.1 kg/m² tracked night; total gain not atmospheric gain.

## 2026-12-29 — AW-M02AK Ultrasonic extraction: liquid recovery and overhead break-even against dew benchmark
- [Ultrasonic extraction: liquid recovery and overhead break-even against dew benchmark](docs/AW_M02AK_ULTRASONIC_RECOVERY_ENERGY_GATE_2026-12-29.md): 0.535 MJ/kg extraction vs 0.58 ideal dew; hypothetical 90% recovery reverses extraction-only advantage.

## 2026-12-29 — AW-M03AO Indoor plant TEC: complete-pair supplemental energy versus cultivation record
- [Indoor plant TEC: complete-pair supplemental energy versus cultivation record](docs/AW_M03AO_INDOOR_TEC_PAIRED_ENERGY_2026-12-29.md): 2019 yield 2.335L across 66 observations; separate 2026 paired SEC 23.27; unpaired denominator negative control.

## 2026-12-29 — AW-M04Z Indoor TEC irrigation: fresh versus dry roots and excluded quality samples
- [Indoor TEC irrigation: fresh versus dry roots and excluded quality samples](docs/AW_M04Z_TEC_IRRIGATION_ENDPOINT_QUALITY_2026-12-29.md): Independent aggregate endpoint decomposition and analyte-direction controls; no actual water approval.

- 2026-12-29 ICT: Research owner Kanutsanan Pongpanna; refreshed navigation at `cad5e02bee192af7aaa6b4bc92336005c6fd9c46`; 162 packets, 495 blob identities, 164 records. Exact sources, quality and deployment boundaries retained.

## 2026-12-29 — AW-M01AL TPMS condenser treatment: retained mass, drainage and blank correction
- [TPMS condenser treatment: retained mass, drainage and blank correction](docs/AW_M01AL_TPMS_COATING_DRAINAGE_BLANK_2026-12-29.md): Source range and directional coating outcomes plus synthetic drainage/blank rank reversals.

## 2026-12-29 — AW-M03AP Malaysia TEC field volume: cost-model day count and lifetime denominator
- [Malaysia TEC field volume: cost-model day count and lifetime denominator](docs/AW_M03AP_MALAYSIA_FIELD_DUTY_COST_AUDIT_2026-12-29.md): 6.997 L/48h vs model first3.432; historical cost 0.466 reconciled and conditional duty sensitivity.

## 2026-12-29 — AW-M03AQ Chile VCR model: monthly SEC definitions versus annual energy-volume ratio
- [Chile VCR model: monthly SEC definitions versus annual energy-volume ratio](docs/AW_M03AQ_CHILE_SEC_AGGREGATION_AUDIT_2026-12-29.md): Table2 37,946L and21,250kWh, ratio .560 vs .583 mean, monthly SEC role and cost discrepancy.

## 2026-12-29 — AW-M02AL Hybrid fog capture: peak-rate versus mean-rate energy denominator
- [Hybrid fog capture: peak-rate versus mean-rate energy denominator](docs/AW_M02AL_HYBRID_FOG_MEAN_PEAK_ENERGY_2026-12-29.md): Mean/peak output conditional SEC differ, published38.3 fits peak-range not mean-range using approximate stated area and power.

## 2026-12-29 — AW-M04AA Natural radiation fog microbiome: chemical disappearance is not microbiological safety
- [Natural radiation fog microbiome: chemical disappearance is not microbiological safety](docs/AW_M04AA_NATURAL_FOG_MICROBIOME_SCOPE_2026-12-29.md): Bulk reported formaldehyde removal unit conversion and microbiome compositional ratio, neither treatment nor safe-water proof.

- 2026-12-29 ICT: Research owner Kanutsanan Pongpanna; refreshed navigation at `5676a2b427b095234600c4b66f926cda45ccdf77`; 167 packets, 510 blob identities, 169 records. Exact sources, quality and deployment boundaries retained.

## 2026-12-29 — AW-M02AM Cellulose stabilized salt: mass-fraction retention versus absolute mass and cycle duty
- [Cellulose stabilized salt: mass-fraction retention versus absolute mass and cycle duty](docs/AW_M02AM_CELLULOSE_SALT_RETENTION_MASS_SCOPE_2026-12-29.md): CMC improves measured uptake retention, salt fraction ratio cannot directly mean mass retained.

## 2026-12-29 — AW-M02AN MXene alginate field beads: uptake-to-liquid losses and improvement headroom
- [MXene alginate field beads: uptake-to-liquid losses and improvement headroom](docs/AW_M02AN_MXENE_BEADS_FIELD_MASS_BALANCE_2026-12-29.md): 1.77 uptake,1.19 release,.97 liquid g/g, two derived losses; separate feasible ceiling scenarios not predictions.

## 2026-12-29 — AW-M04AB MXene bead water: differing analyte directions and mass-retention limits
- [MXene bead water: differing analyte directions and mass-retention limits](docs/AW_M04AB_MXENE_BEAD_ANALYTE_CYCLE_SCOPE_2026-12-29.md): Source paired concentration changes and different bead solid retention; no unknown analyte or missing volume promoted.

## 2026-12-29 — AW-M03AR Vibrating-fin VCR: efficiency versus instantaneous power and energy budget
- [Vibrating-fin VCR: efficiency versus instantaneous power and energy budget](docs/AW_M03AR_VCR_AIRFLOW_POWER_BUDGET_SCOPE_2026-12-29.md): 97→161g/h, SEC1.79→1.59; inferred mean .174→.256kW, cap/energy budget distinct.

## 2026-12-29 — AW-G03X Reciprocal robust ranking: independent versus shared acceptance dependency
- [Reciprocal robust ranking: independent versus shared acceptance dependency](docs/AW_G03X_KC_PG_ACCEPTANCE_DEPENDENCY_INTERVAL_2026-12-29.md): Synthetic KC independent −130…482 vs shared +160…192; PG independent cost crosses zero, common fraction preserves cost ordering.

- 2026-12-29 ICT: Research owner Kanutsanan Pongpanna; refreshed navigation at `fce23f61b4b94b09daa5507c932171255d05f96d`; 172 packets, 525 blob identities, 174 records. Exact sources, quality and deployment boundaries retained.

## 2026-12-29 — AW-M01AM Open-air hierarchical film: observed harvest window and artificial laboratory rate
- [Open-air hierarchical film: observed harvest window and artificial laboratory rate](docs/AW_M01AM_HIERARCHICAL_FILM_EVENT_DUTY_2026-12-29.md): 358g/m² net/24h vs event51.14g/m²/h, 24h extrapolation false; lab combined fog/dew separated.

## 2026-12-29 — AW-M03AS Continuous LiCl solar system: conflicting outdoor yield sections
- [Continuous LiCl solar system: conflicting outdoor yield sections](docs/AW_M03AS_CONTINUOUS_LICL_FIELD_SOURCE_CONFLICT_2026-12-29.md): Two source section pairs preserved; seasonal change 28.6% vs5.7%, no selected winner.

## 2026-12-29 — AW-M02AO Wood sponge cogeneration: actual loaded power density versus endpoint product
- [Wood sponge cogeneration: actual loaded power density versus endpoint product](docs/AW_M02AO_WOOD_SPONGE_COGENERATION_POWER_SCOPE_2026-12-29.md): Peak2.9mW/m² only .0696Wh/m² hypothetical 24h ceiling; no actual electric power offset.

- 2026-12-29 ICT: Research owner Kanutsanan Pongpanna; refreshed navigation at `bc96e5ce59e4c60967f87ee0c57632d9972bf0a2`; 175 packets, 534 blob identities, 177 records. Exact sources, quality and deployment boundaries retained.

## 2026-12-29 — AW-M01AN TEC humidity–dew point and battery boundary
- [TEC humidity–dew point and battery boundary](docs/AW-M01AN-TEC-DEWPOINT-BATTERY-2026-12-29.md): the source's low-humidity yield cannot be inferred from its stated typical depression alone; energy and water qualification remain open.

## 2026-12-29 — AW-M03AT Desiccant heat-recovery savings and boundary reversal
- [Desiccant heat-recovery savings and boundary reversal](docs/AW-M03AT-DESICCANT-HEAT-RECOVERY-2026-12-29.md): two modeled savings margins differ; unaccounted auxiliary and quality losses can overturn apparent savings.

## 2026-12-29 — AW-M04AC Condensate quality proxy false-pass stress
- [Condensate quality proxy false-pass stress](docs/AW-M04AC-CONDENSATE-QUALITY-PROXY-2026-12-29.md): source pooled stress pH and conductivity give different quality outcomes, prevent proxy-only acceptance.

## 2026-12-29 — AW-M02AP Multistage passive sorbent paired versus outdoor yield
- [Multistage passive sorbent paired versus outdoor yield](docs/AW-M02AP-MULTISTAGE-LATENT-RECOVERY-2026-12-29.md): indoor relative gain is not a field comparison; incremental annual cost must be justified by qualified yield.

- 2026-12-29 ICT: Research owner Kanutsanan Pongpanna; refreshed navigation at `517241a1a9ed5cda63c57505837c60c25af3d347`; 179 packets, 546 blob identities, 181 records. Exact sources, quality and deployment boundaries retained.

## 2026-12-29 — AW-G03Y Na Phu proposed public supply and residual AWG service
- [Na Phu proposed public supply and residual AWG service](docs/AW-G03Y-NA-PHU-PROPOSED-SUPPLY-2026-12-29.md): dated separate local proposal, no public liters counted; supplemental AWG sizing requires actual residual gap.

- 2026-12-29 ICT: Research owner Kanutsanan Pongpanna; refreshed navigation at `1bf7a11fd726504ed197780383c43c6ee6808e19`; 180 packets, 549 blob identities, 182 records. Exact sources, quality and deployment boundaries retained.

## 2026-12-29 — AW-M01AO Frost-melt capture versus full-cycle energy and drainage
- [Frost-melt capture versus full-cycle energy and drainage](docs/AW-M01AO-FROST-MELT-DRAINAGE-2026-12-29.md): reported specific liquid collection is promising but drainage seconds do not measure full-cycle time or cost.

## 2026-12-29 — AW-M02AQ Foamed hydrogel fan-assisted yield and electricity break-even
- [Foamed hydrogel fan-assisted yield and electricity break-even](docs/AW-M02AQ-FOAMED-HYDROGEL-FAN-BUDGET-2026-12-29.md): forced circulation gain 30.5% provides an explicit upper relative energy budget, not a passive or field efficiency claim.

## 2026-12-29 — AW-M04AD Disinfection claim vs organism-specific verification
- [Disinfection claim vs organism-specific verification](docs/AW-M04AD-COLONY-COUNT-QUALITY-BOUNDARY-2026-12-29.md): 75% reported count reduction is 0.602 log, not a verified fecal indicator or actual drinking-water qualification; peak energy boundary unresolved.

## 2026-12-29 — AW-M03AU PCM collector cost and multi-metric confounding
- [PCM collector cost and multi-metric confounding](docs/AW-M03AU-PCM-COLLECTOR-COST-2026-12-29.md): thermal and exergy favor one configuration, overall efficiency and reported cost another, acceptance/duty could reverse rank.

- 2026-12-29 ICT: Research owner Kanutsanan Pongpanna; refreshed navigation at `5cbbe4ec214455714fb4766690a63b518b69f706`; 184 packets, 561 blob identities, 186 records. Exact sources, quality and deployment boundaries retained.

## 2026-12-29 — AW-M03AV Solar AWG and direct-air-carbon co-product boundary
- [Solar AWG and direct-air-carbon co-product boundary](docs/AW-M03AV-DAC-WATER-CO-PRODUCT-2026-12-29.md): 5.77 kWh/L solar input not zero energy; adsorption/release not permanent carbon removal or revenue.

## 2026-12-29 — AW-M02AR CAU-10 mixed-linker humidity tradeoff and membrane scope
- [CAU-10 mixed-linker humidity tradeoff and membrane scope](docs/AW-M02AR-CAU10-MEMBRANE-SCOPE-2026-12-29.md): higher low-pressure uptake coexists with lower illustrative span; abstract and body material scope conflict preserved.

## 2026-12-29 — AW-M01AP Cactus fog crop delivery and incoming-flux boundary
- [Cactus fog crop delivery and incoming-flux boundary](docs/AW-M01AP-CACTUS-FOG-IRRIGATION-2026-12-29.md): reported collection flux and capture fraction imply a conditional inlet flux; soil-temperature condensation is distinct and not additive without paired provenance.

## 2026-12-29 — AW-M04AE Building sorbent film durability and economic quality gate
- [Building sorbent film durability and economic quality gate](docs/AW-M04AE-BUILDING-FILM-SAFETY-COST-2026-12-29.md): 48-day payback cannot be inferred from material price alone; 60/200-cycle and polluted uptake checks do not establish total water quality.

- 2026-12-29 ICT: Research owner Kanutsanan Pongpanna; refreshed navigation at `1986c5891b046dc3de8659599e321ae62e0a4fb5`; 188 packets, 573 blob identities, 190 records. Exact sources, quality and deployment boundaries retained.

## 2026-12-29 — AW-M01AQ Thai TEC prototype actual low yield and arithmetic audit
- [Thai TEC prototype actual low yield and arithmetic audit](docs/AW-M01AQ-KMUTNB-TEC-NEGATIVE-RESULT-2026-12-29.md): three eight-hour mean119.2 mL, actual versus computed 85.94% not printed92.03%, no 20L/day success.

## 2026-12-29 — AW-M03AW Thai TEC prototype budget versus accepted water cost sensitivity
- [Thai TEC prototype budget versus accepted water cost sensitivity](docs/AW-M03AW-KMUTNB-TEC-BUDGET-BOUNDARY-2026-12-29.md): source itemized 17,107 baht vs 10,000 budget; hypothetical capex per liter differs by factor168 when target is substituted for measured eight-hour yield.

## 2026-12-29 — AW-M02AS Thermoresponsive gel release to collected-water mass balance
- [Thermoresponsive gel release to collected-water mass balance](docs/AW-M02AS-THERMORESPONSIVE-GEL-MASS-2026-12-29.md): field total 0.82g not g/g; minimum sorbent mass conditional on no stored inventory, ten cycles not lifetime.

## 2026-12-29 — AW-M04AF Satun island AWG adoption versus delivered quality evidence
- [Satun island AWG adoption versus delivered quality evidence](docs/AW-M04AF-SATUN-ISLAND-DEPLOYMENT-GATE-2026-12-29.md): two reported pilot installations are distinct from proven operation, and Yala output or ppm cannot transfer across sites.

- 2026-12-29 ICT: Research owner Kanutsanan Pongpanna; refreshed navigation at `17f851e7f2024150d89e82ae57cef96bba42a949`; 192 packets, 585 blob identities, 194 records. Exact sources, quality and deployment boundaries retained.

## 2026-12-29 — AW-M02AT Photothermal interpenetrating hydrogel field yield and durability scope
- [Photothermal interpenetrating hydrogel field yield and durability scope](docs/AW-M02AT-ADPP-LI-FIELD-DURABILITY-2026-12-29.md): field daily 1.76 L/kg is distinct from 4.1 g/g uptake and 89.5% release; voltage is not electrical credit.

## 2026-12-29 — AW-M01AR KMUTT low-output Thai educational prototype benchmark
- [KMUTT low-output Thai educational prototype benchmark](docs/AW-M01AR-KMUTT-14ML-PROTOTYPE-2026-12-29.md): a small measured result is retained, independent of KMUTNB eight-hour tests; hypothetical replication count exposes scale gap.

## 2026-12-29 — AW-M03AX Thermal-storage silica gel cost conflict and comparator guard
- [Thermal-storage silica gel cost conflict and comparator guard](docs/AW-M03AX-TES-SILICA-COST-CONFLICT-2026-12-29.md): silica gel cost $0.15/L in highlight versus $0.13/L abstract; cost rank may not be robust.

## 2026-12-29 — AW-M04AG Recyclable gel recoverable-material and net-water boundary
- [Recyclable gel recoverable-material and net-water boundary](docs/AW-M04AG-DYNAMIC-GEL-RECYCLE-BOUNDARY-2026-12-29.md): recycling ability not complete material recovery, clean water or zero lifetime cost; new conditional makeup and water withdrawal controls.

## 2026-12-29 — AW-M01AS Fog harp onset versus integrated short-event efficiency
- [Fog harp onset versus integrated short-event efficiency](docs/AW-M01AS-FOG-HARP-ONSET-EVENT-2026-12-29.md): 23% same harp and35% overall are not multiplicative, earlier onset benefits short events more under explicit toy assumptions.

- 2026-12-29 ICT: Research owner Kanutsanan Pongpanna; refreshed navigation at `9b34c2b21a590d6abde2f5ea9a7957af71d4279f`; 197 packets, 600 blob identities, 199 records. Exact sources, quality and deployment boundaries retained.

## 2026-12-29 — AW-M02AU Ionic foams reverse lab uptake and outdoor water ranking
- [Ionic foams reverse lab uptake and outdoor water ranking](docs/AW-M02AU-IONIC-FOAM-RANK-2026-12-29.md): opposite ranking; conditional normalized cost threshold without claiming recovery.

## 2026-12-29 — AW-M01AT Large dew ridge denominator audit and scale penalty
- [Large dew ridge denominator audit and scale penalty](docs/AW-M01AT-KUTCH-RIDGE-SCALE-2026-12-29.md): annual-like total cannot be daily; trough exclusion changes denominator, not observed volume.

## 2026-12-29 — AW-M03AY Kutch dew-only versus combined rain cost denominator
- [Kutch dew-only versus combined rain cost denominator](docs/AW-M03AY-KUTCH-DEW-RAIN-COST-2026-12-29.md): combined price cannot be transferred to atmospheric dew-only.

## 2026-12-29 — AW-M04AH Kutch dew water quality and acceptance gates
- [Kutch dew water quality and acceptance gates](docs/AW-M04AH-KUTCH-DEW-QUALITY-2026-12-29.md): pH and TDS independent; no sterility from single historical sample.

## 2026-12-29 — AW-M01AU Scallop origami fog array rate versus small-sample peak
- [Scallop origami fog array rate versus small-sample peak](docs/AW-M01AU-ORIGAMI-FOG-ARRAY-SCALE-2026-12-29.md): unit conversion and conditional array ratio expose scale gap.

## 2026-12-29 — AW-M02AV HPC hydrogel saturation and desorption time asymmetry
- [HPC hydrogel saturation and desorption time asymmetry](docs/AW-M02AV-HPC-HYDROGEL-TIME-2026-12-29.md): conditional first-order time models with non-transfer guard.

## 2026-12-29 — AW-G03Z Kothara commissioned dew-and-rain plant stage and filtration capacity
- [Kothara commissioned dew-and-rain plant stage and filtration capacity](docs/AW-G03Z-KOTHARA-COMMISSIONING-SCOPE-2026-12-29.md): commissioned collection not evidence of commissioned bottling or measured accepted capacity.

## 2026-12-29 — AW-M02AW Salt-confined biomass carbon humidity response and irradiance boundary
- [Salt-confined biomass carbon humidity response and irradiance boundary](docs/AW-M02AW-SALT-CARBON-HUMIDITY-2026-12-29.md): humidity response not universal linear and 2-sun heater not ambient solar.

## 2026-12-29 — AW-M03AZ Kothara rated processing versus source-specific annual budget
- [Kothara rated processing versus source-specific annual budget](docs/AW-M03AZ-KOTHARA-MIXED-SOURCE-BUDGET-2026-12-29.md): rain dominates hypothetical mixed annual input; rate is not annual yield.

## 2026-12-29 — AW-M04AI Vietnam aquaponics condensate trial equivalence and makeup demand
- [Vietnam aquaponics condensate trial equivalence and makeup demand](docs/AW-M04AI-VIETNAM-AQUAPONICS-CONDENSATE-2026-12-29.md): hot vs rainy supply variability and crop-specific acceptance scope.

## 2026-12-29 — AW-G03AA Thai BAAC recovered building condensate versus annual reused volume
- [Thai BAAC recovered building condensate versus annual reused volume](docs/AW-G03AA-BAAC-CONDENSATE-REUSE-2026-12-29.md): equivalent generation days cannot establish annual utilization.

## 2026-12-29 — AW-M01AV TEC airflow maximum yield and best SEC are different rows
- [TEC airflow maximum yield and best SEC are different rows](docs/AW-M01AV-TEC-AIRFLOW-ROW-SCOPE-2026-12-29.md): 15 mL/h row differs from 21.96% WRR and 5.95 SEC benchmark.

## 2026-12-29 — AW-M02AX Carbonized pollen hydrogel release-rate interpretation
- [Carbonized pollen hydrogel release-rate interpretation](docs/AW-M02AX-POLLEN-HYDROGEL-RELEASE-2026-12-29.md): 1.4 points/min aggregate is not fixed fractional rate or field yield.

## 2026-12-29 — AW-M04AJ Industrial AWG contaminant overlap and conditional acceptance bounds
- [Industrial AWG contaminant overlap and conditional acceptance bounds](docs/AW-M04AJ-INDUSTRIAL-CONTAMINANT-OVERLAP-2026-12-29.md): conditional union and complements, no universal compliance.

## 2026-12-29 — AW-M03BA TEC paid time-cost crossover between measured output rows
- [TEC paid time-cost crossover between measured output rows](docs/AW-M03BA-TEC-PAID-TIME-COST-CROSSOVER-2026-12-29.md): energy-only and per-hour cost ranking can differ without conflicting data.

## 2026-12-29 — AW-M02AY COF salt gel multicycle field average and laboratory peak scope
- [COF salt gel multicycle field average and laboratory peak scope](docs/AW-M02AY-COF-GEL-MULTICYCLE-2026-12-29.md): mean per cycle not peak capacity or demonstrated recovery.

## 2026-12-29 — AW-G03AB Pattani library condensate reuse and meter-row discrepancy
- [Pattani library condensate reuse and meter-row discrepancy](docs/AW-G03AB-PATTANI-LIBRARY-CONDENSATE-2026-12-29.md): sequential comparison and shared water use cannot establish savings per delivered liter.

## 2026-12-29 — AW-M01AW Five Peltier temperature-humidity rows and rank reversal controls
- [Five Peltier temperature-humidity rows and rank reversal controls](docs/AW-M01AW-PELTIER-CONDITION-ROWS-2026-12-29.md): rank by RH or temperature alone does not explain observed five-case yield.

## 2026-12-29 — AW-M04AK Thai condensate mixing-water concrete test boundary
- [Thai condensate mixing-water concrete test boundary](docs/AW-M04AK-THAI-CONDENSATE-CONCRETE-SCOPE-2026-12-29.md): conditional numerical differences do not establish real building structural approval.

## 2026-12-29 — AW-G03AC Suranaree hospital modeled water withdrawal versus consumption
- [Suranaree hospital modeled water withdrawal versus consumption](docs/AW-G03AC-SUT-HOSPITAL-HVAC-WATER-SCOPE-2026-12-29.md): exact modeled ratio5/6 and recycling energy denominator distinct AWG.

## 2026-12-29 — AW-M03BB Thai split HVAC condensate energy efficiency rounding audit
- [Thai split HVAC condensate energy efficiency rounding audit](docs/AW-M03BB-RMUTR-HVAC-COP-EER-ROUNDING-2026-12-29.md): COP rounding compatible, EER percentage outside simple rounding interval.

## 2026-12-29 — AW-M04AL Saveh condensate joint microbial indicators and acidity scope
- [Saveh condensate joint microbial indicators and acidity scope](docs/AW-M04AL-SAVEH-CONDENSATE-JOINT-QUALITY-2026-12-29.md): 40% each and 30% joint imply 50% either only under matched denominator; acidity source mismatch.

## 2026-12-29 — AW-M03BC Horus campus condensate extrapolation and HVAC energy allocation
- [Horus campus condensate extrapolation and HVAC energy allocation](docs/AW-M03BC-HORUS-HVAC-ENERGY-ALLOCATION-2026-12-29.md): full HVAC input versus allocated recovery share kept separate.

## 2026-12-29 — AW-M01AX Saveh condensate sampling-event outlier denominator
- [Saveh condensate sampling-event outlier denominator](docs/AW-M01AX-SAVEH-OUTLIER-DENOMINATOR-2026-12-29.md): conditional removal calculation differs from prose and does not justify correction.

## 2026-12-29 — AW-M02AZ River-sand calcium chloride still capture-release-collection scope
- [River-sand calcium chloride still capture-release-collection scope](docs/AW-M02AZ-SAND-CACL2-STILL-MASS-SCOPE-2026-12-29.md): unpaired reported stage maxima not measured closed-cycle mass balance.

## 2026-12-29 — AW-M01AY Alto Hospicio fog field and modeled potential are distinct
- [Alto Hospicio fog field and modeled potential are distinct](docs/AW-M01AY-ALTO-HOSPICIO-FOG-FIELD-MODEL-2026-12-29.md): field month peak not daily peak; model annual ranges not field observed.

## 2026-12-29 — AW-M03BD MOF-assisted compressor water gain does not offset active energy
- [MOF-assisted compressor water gain does not offset active energy](docs/AW-M03BD-MOF-VCR-ENERGY-PENALTY-2026-12-29.md): 16.7% power increment exceeds 1.8–7.2% water gain.

## 2026-12-29 — AW-G03AD Alto Hospicio fog seasonal supply and demand distinction
- [Alto Hospicio fog seasonal supply and demand distinction](docs/AW-G03AD-ALTO-HOSPICIO-FOG-STORAGE-SCOPE-2026-12-29.md): annual mean cannot guarantee weekly delivery, illustrative winter buffer only.

## 2026-12-29 — AW-M04AM Hybrid MOF humidified test water-origin and acceptance boundary
- [Hybrid MOF humidified test water-origin and acceptance boundary](docs/AW-M04AM-MOF-VCR-HUMIDIFIER-ORIGIN-2026-12-29.md): sensor artifact control cannot prove atmospheric origin or incremental usable water.

## 2026-12-29 — AW-M03BE Sand solar still reported payback and accepted-volume economics
- [Sand solar still reported payback and accepted-volume economics](docs/AW-M03BE-SAND-STILL-ACCEPTED-COST-SCOPE-2026-12-29.md): conditional acceptance changes cost and simple payback without assuming free water.

## 2026-12-29 — AW-M03BF Three measured self-regulating condensation windows
- [Three measured self-regulating condensation windows](docs/AW_M03BF_SELF_REGULATING_WINDOWS.md): recomputed duration and energy pooling with negative inference controls.

## 2026-12-29 — AW-M02BA MIL-100 Fe first-to-third cycle capacity versus release
- [MIL-100 Fe first-to-third cycle capacity versus release](docs/AW_M02BA_MIL100_CYCLE_CAPACITY.md): three paired plateaus and exact loss/relative premium controls.

## 2026-12-29 — AW-M01AZ Morocco fog mesh field ranking and mixed rain scope
- [Morocco fog mesh field ranking and mixed rain scope](docs/AW_M01AZ_MOROCCO_MESH_SCOPE.md): source event denominators and conditional material cost hurdle.

## 2026-12-29 — AW-M04AN First-flush nitrate sampling is not accepted volume
- [First-flush nitrate sampling is not accepted volume](docs/AW_M04AN_MOROCCO_FIRST_FLUSH.md): recomputed nitrate-only sample counts and held unknown accepted volume.

## 2026-12-29 — AW-G03AE Mixed-source event and farm accepted-volume uncertainty
- [Mixed-source event and farm accepted-volume uncertainty](docs/AW_G03AE_FARM_SOURCE_ACCEPTANCE.md): exact marginal counterexample and interval for eligible agricultural supply.

## 2026-12-29 — AW-M01BA Directional radiative cooling and day/night yield scope
- [Directional radiative cooling and day/night yield scope](docs/AW_M01BA_DIRECTIONAL_COOLING_YIELD.md): derived conditional area and output differences without claiming collection efficiency.

## 2026-12-29 — AW-M02BB Bifunctional film chamber moisture inventory comparison
- [Bifunctional film chamber moisture inventory comparison](docs/AW_M02BB_FILM_SEALED_CHAMBER.md): source chamber moisture stock and conditional matched comparator mass.

## 2026-12-29 — AW-M03BG Humidifier-assisted net water and added power boundary
- [Humidifier-assisted net water and added power boundary](docs/AW_M03BG_HUMIDIFIER_NET_POWER.md): source added power and conditional SEC break-even.

## 2026-12-29 — AW-M04AO Indoor plant endpoint scope and evidence gate
- [Indoor plant endpoint scope and evidence gate](docs/AW_M04AO_FILM_PLANT_ENDPOINTS.md): non-inferiority and plant evidence alternatives, no quality certification.

## 2026-12-29 — AW-M03BH Sweihan autonomous sorption farm field energy and water
- [Sweihan autonomous sorption farm field energy and water](docs/AW_M03BH_SWEIHAN_FIELD_AUTONOMOUS.md): field range, conditional area and PV system loss bounds.

## 2026-12-29 — AW-M02BC Raw succulent biomass sorption compared with silica gel
- [Raw succulent biomass sorption compared with silica gel](docs/AW_M02BC_RAW_SUCCULENT_BIOMASS.md): matched high RH uptake ratios and conditional release/cost counterexample.

## 2026-12-29 — AW-M01BB Sorption prototype design versus autonomous field stage
- [Sorption prototype design versus autonomous field stage](docs/AW_M01BB_DESERT_PROTOTYPE_STAGE.md): conditional duty and gross-to-accepted comparisons with numeric negative gate.

## 2026-12-29 — AW-M04AP Greenhouse sorbent quality acute and aging endpoints
- [Greenhouse sorbent quality acute and aging endpoints](docs/AW_M04AP_GREENHOUSE_ACUTE_AGING_SCOPE.md): quantified scope distinctions and artificial same acute endpoint counterexample.

## 2026-12-29 — AW-G03AF Greenhouse cycle schedule throughput and storage
- [Greenhouse cycle schedule throughput and storage](docs/AW_G03AF_GREENHOUSE_CYCLE_TIMING.md): original 24h phase ledger and hypothetical equal-output throughput condition.

## 2026-12-29 — AW-M03BI Wood ionogel all-day yield denominator and night energy
- [Wood ionogel all-day yield denominator and night energy](docs/AW_M03BI_WOOD_IONOGEL_ENERGY_SCOPE.md): conditional implied area and auxiliary energy cost reversal.

## 2026-12-29 — AW-M01BC Scaled passive solar field system absolute and normalized yield
- [Scaled passive solar field system absolute and normalized yield](docs/AW_M01BC_SCALED_SOLAR_FIELD_YIELD.md): field total vs normalized area and humidity ratio negative inference.

## 2026-12-29 — AW-M02BD Biomass sorbent paired collection versus material-only crossover
- [Biomass sorbent paired collection versus material-only crossover](docs/AW_M02BD_BIOMASS_COLLECTION_CROSSOVER.md): derived conditional recovery thresholds and explicit non-comparability.

## 2026-12-29 — AW-M04AQ Dew gravity collection and manual residual recovery boundary
- [Dew gravity collection and manual residual recovery boundary](docs/AW_M04AQ_KENYA_GRAVITY_MANUAL_SCOPE.md): source procedure and original ranking inversion example.

## 2026-12-29 — AW-G03AG Two passive dew collectors nightly availability bound
- [Two passive dew collectors nightly availability bound](docs/AW_G03AG_KENYA_EVENT_OVERLAP.md): original exact overlap/union bounds and missing joint storage.

## 2026-12-29 — AW-M03BJ Conical TEC water yield uncertainty by operating point
- [Conical TEC water yield uncertainty by operating point](docs/AW_M03BJ_TEC_ENDPOINT_UNCERTAINTY.md): recompute four condensation fractions and per-point conditional resolution intervals.

## 2026-12-29 — AW-M04AR Particulate transfer statistical display consistency audit
- [Particulate transfer statistical display consistency audit](docs/AW_M04AR_PM_STATISTICAL_DISPLAY.md): flags incompatible displayed intervals and p-values without claiming study invalid.

## 2026-12-29 — AW-M02BE HF-free MIL-100 Fe pressure-unit and washing scope
- [HF-free MIL-100 Fe pressure-unit and washing scope](docs/AW_M02BE_MIL100_PRESSURE_UNIT.md): 1000x pressure discrepancy flag and paired washing texture ratios.

## 2026-12-29 — AW-M01BD Steel fog mesh wetting versus drainage metric scope
- [Steel fog mesh wetting versus drainage metric scope](docs/AW_M01BD_FOG_WETTING_DRAINAGE_SCOPE.md): recomputed hysteresis and tested nonidentity of drainage speed and water yield.

## 2026-12-29 — AW-M01BE Dual-mode dew and sorption peak reconciliation
- [Dual-mode dew and sorption peak reconciliation](docs/AW_M01BE_DUAL_MODE_DAILY_PEAK_SCOPE.md): derived source peak sum and rounding interval nonidentification.

## 2026-12-29 — AW-M02BF Monolithic hydrogel sorption kinetics and cycle duration
- [Monolithic hydrogel sorption kinetics and cycle duration](docs/AW_M02BF_MONOLITHIC_KINETICS_SCOPE.md): derived conditional half times and finite window fractions.

## 2026-12-29 — AW-M04AS Fungal sorbent collected variability and quality boundary
- [Fungal sorbent collected variability and quality boundary](docs/AW_M04AS_FUNGUS_FILM_COLLECTION_SCOPE.md): derived conditional cost range and matched-stage negative gate.

## 2026-12-29 — AW-M03BK Bacterial cellulose aerogel field and chamber endpoint distinction
- [Bacterial cellulose aerogel field and chamber endpoint distinction](docs/AW_M03BK_CELLULOSE_AEROGEL_FIELD_SCOPE.md): conditional material-to-field ratio and scaled chamber inventory negative.

## 2026-12-29 — AW-G03AH Area-dependent condenser cost threshold
- [Area-dependent condenser cost threshold](docs/AW_G03AH_TEC_AREA_COST_THRESHOLD.md): derived exact fixed-to-area cost threshold and negative examples.

## 2026-12-29 — AW-M04AT Nanocomposite uptake versus microbiological acceptance
- [Nanocomposite uptake versus microbiological acceptance](docs/AW_M04AT_NANOCOMPOSITE_ACCEPTANCE.md): tested conditional acceptance denominator, not drinking-water compliance.

## 2026-12-29 — AW-M03BL Dynamic polymer cyclic uptake versus recovered output
- [Dynamic polymer cyclic uptake versus recovered output](docs/AW_M03BL_DYNAMIC_POLYMER_UPTAKE.md): quantified conditional capacity and throughput hurdle.

## 2026-12-29 — AW-M02BG Dual-utility water and space cooling pooled energy
- [Dual-utility water and space cooling pooled energy](docs/AW_M02BG_DUAL_UTILITY_POOLING.md): derived pooled SEC and cost allocation caveat.

## 2026-12-29 — AW-M01BF Fog braid projected-solid cost crossover
- [Fog braid projected-solid cost crossover](docs/AW_M01BF_BRAID_COVER_COST.md): source table 2/3 matched cover and volumes, actual crossover unresolved.

## 2026-12-29 — AW-G03AI Dual utility acceptance and avoided cooling cost gate
- [Dual utility acceptance and avoided cooling cost gate](docs/AW_G03AI_DUAL_UTILITY_ACCEPTED_COST.md): tested accepted-volume energy sensitivity and no free credit.

## 2026-12-29 — AW-M03BM Early hydrogel prototype field scaling boundary
- [Early hydrogel prototype field scaling boundary](docs/AW_M03BM_EARLY_HYDROGEL_FIELD_SCALE.md): derived proportional 5.25 kg sorbent requirement for single 3kg release.

## 2026-12-29 — AW-M02BH Passive solar device measured water recovery and area scope
- [Passive solar device measured water recovery and area scope](docs/AW_M02BH_PASSIVE_DEVICE_RECOVERY.md): source p8–9 measured 147.73g gain and 89mL liquid; gross field range distinct from normalized claims.

## 2026-12-29 — AW-G03AJ Sorbent capital amortization source-scope ambiguity
- [Sorbent capital amortization source-scope ambiguity](docs/AW_G03AJ_SORBENT_AMORTIZATION_SCOPE.md): conditional ten-cycle $3.985/kg versus source $2.65; no correction.

## 2026-12-29 — AW-M01BG Peru seasonal fog collector observed interval
- [Peru seasonal fog collector observed interval](docs/AW_M01BG_PERU_SEASONAL_FOG_SCOPE.md): observed dry/rainy collection ratio .526; no annual extrapolation.

## 2026-12-29 — AW-M04AU Indoor zeolite water unidentified organic carbon scope
- [Indoor zeolite water unidentified organic carbon scope](docs/AW_M04AU_INDOOR_DOC_COMPONENT_SCOPE.md): source parallel five-day samples had 43%/60% unidentified organic carbon.

## 2026-12-29 — AW-M01BH Fakfak fog observed days versus excluded rain
- [Fakfak fog observed days versus excluded rain](docs/AW_M01BH_FAKFAK_RAIN_EXCLUSION.md): visible 36 dated rows,25 nonrain and 11 excluded; printed duration39.

## 2026-12-29 — AW-M02BI Internal cooling thermal versus electric work boundary
- [Internal cooling thermal versus electric work boundary](docs/AW_M02BI_INTERNAL_COOLING_THERMAL_SCOPE.md): 2.139–8.444 kWh thermal/kg not electrical SEC.

## 2026-12-29 — AW-M03BN Cellulose composite mass-loss leakage boundary
- [Cellulose composite mass-loss leakage boundary](docs/AW_M03BN_CELLULOSE_MASS_LOSS_SCOPE.md): CaCl2 apparent dry mass reduction 152.6% and184.8% of uptake; source observes leakage.

## 2026-12-29 — AW-G03AK Fakfak historical water purchase comparator
- [Fakfak historical water purchase comparator](docs/AW_G03AK_FAKFAK_PAID_WATER_BOUND.md): historical cited 100–200k IDR per500L, distinct observed fog litres.

## 2026-12-29 — AW-M01BI Fakfak nonrain weather-stratified collection
- [Fakfak nonrain weather-stratified collection](docs/AW_M01BI_FAKFAK_STRATIFIED_COLLECTION.md): both mesh contrasts preserved under visible weather strata, missing rain remains excluded.

## 2026-12-29 — AW-M03BO Surface-charge hydrogel uptake and cycle timing
- [Surface-charge hydrogel uptake and cycle timing](docs/AW_M03BO_SURFACE_CHARGE_CYCLE_SCOPE.md): 44% kinetics increase not 44% daily water gain.

## 2026-12-29 — AW-M02BJ Solar thermoelectric generator RH throughput boundary
- [Solar thermoelectric generator RH throughput boundary](docs/AW_M02BJ_ISLAMABAD_TEC_RH_SCOPE.md): gross rate ratio51/23 with conditional fixed input sensitivity.

## 2026-12-29 — AW-M04AV Indoor yield validation interval versus quality acceptance
- [Indoor yield validation interval versus quality acceptance](docs/AW_M04AV_INDOOR_PREDICTION_INTERVAL_SCOPE.md): conditional iid coverage diagnostic, no empirical calibration claim.

## 2026-12-29 — AW-G03AL Fog collector weather mixture cost reversal
- [Fog collector weather mixture cost reversal](docs/AW_G03AL_FAKFAK_WEATHER_MIX_COST.md): same absolute winner can reverse conditional cost rank under different weather mixes.

## 2026-12-30 — AW-M03BP Drum biomass gel material versus device mass productivity
- [Drum biomass gel material versus device mass productivity](docs/AW_M03BP_DRUM_GEL_DEVICE_MASS_SCOPE.md): conditional implied gel mass fraction .211% under same yield window.

## 2026-12-30 — AW-M01BJ Atok equal-area fog field increment and downtime scope
- [Atok equal-area fog field increment and downtime scope](docs/AW_M01BJ_ATOK_MESH_DOWNTIME.md): headline one month differs from visible17 rows; Raschel damage and gross output not daily certainty.

## 2026-12-30 — AW-M02BK Kirkuk solar still simulated versus collected water
- [Kirkuk solar still simulated versus collected water](docs/AW_M02BK_KIRKUK_COLLECTION_SCOPE.md): November silica112 vs composite73g/m², September table maxima25/29g not directly comparable.

## 2026-12-30 — AW-M04AW Microbead device collected fraction and ion-panel limits
- [Microbead device collected fraction and ion-panel limits](docs/AW_M04AW_MICROBEAD_ACTUAL_ION_SCOPE.md): 10-cycle mean collection .50/.69, outdoor6.82g over five cycles.

## 2026-12-30 — AW-G03AM Kirkuk capital recovery and annual yield denominator audit
- [Kirkuk capital recovery and annual yield denominator audit](docs/AW_G03AM_KIRKUK_ANNUAL_COST_SCOPE.md): reported costs imply ~22kg/year each from stated annual factor; November-area extrap distinct.

## 2026-12-30 — AW-M04AX VOC transfer versus gross water generation gate
- [VOC transfer versus gross water generation gate](docs/AW_M04AX_VOC_TRANSFER_SCOPE.md): source controlled and ambient comparisons; illustrative pollutant load not equivalent to concentration.

## 2026-12-30 — AW-M02BL Evaporatively cooled sorption water resource boundary
- [Evaporatively cooled sorption water resource boundary](docs/AW_M02BL_EVAPORATIVE_COOLER_WATER_BOUND.md): 7.8 L/day peak and annual modeled5.21, saline cooling water amount absent preview.

## 2026-12-30 — AW-M01BK Galapagos fog model partition and time denominator
- [Galapagos fog model partition and time denominator](docs/AW_M01BK_GALAPAGOS_FOG_TIME_SCOPE.md): 50-SFC 352/48 ≠7.9, other two match display rounding; keep source unchanged.

## 2026-12-30 — AW-M03BQ Microbead wash-induced uptake and retention scope
- [Microbead wash-induced uptake and retention scope](docs/AW_M03BQ_MICROBEAD_WASH_UPTAKE.md): paired first-hour uptake drop varies by formulation; water immersion uptake not salt mass.

## 2026-12-30 — AW-G03AN Peak and annual cost display intervals
- [Peak and annual cost display intervals](docs/AW_G03AN_COST_DISPLAY_INTERVAL_SCOPE.md): Agrawal/Kumar (2025) peak cost highlight and abstract imply different conditional daily cost intervals..

- AW-G03AN navigation CI caught out-of-scope `data/` path (run 52572576492); retain original commit, register equivalent JSON in `docs/` and update links/tests. No scientific result changed.

## 2026-12-30 — AW-M01BL Tenerife fog gauge, calendar and wet-hour scope
- [Tenerife fog gauge, calendar and wet-hour scope](docs/AW_M01BL_TENERIFE_GAUGE_TIME_SCOPE.md): Tenerife fog gauge, calendar and wet-hour scope; reported observations and conditional checks, not a local result.

## 2026-12-30 — AW-M02BM Abu Dhabi active cooling seasonal energy and bypass boundary
- [Abu Dhabi active cooling seasonal energy and bypass boundary](docs/AW_M02BM_ABUDHABI_PAIRED_ENERGY_SCOPE.md): Abu Dhabi active cooling seasonal energy and bypass boundary; reported observations and conditional checks, not a local result.

## 2026-12-30 — AW-M03BR Portable silica-LiCl batch versus installed sorbent denominator
- [Portable silica-LiCl batch versus installed sorbent denominator](docs/AW_M03BR_PORTABLE_BATCH_DENOMINATOR.md): Portable silica-LiCl batch versus installed sorbent denominator; reported observations and conditional checks, not a local result.

## 2026-12-30 — AW-M04AY Falda Verde transport changes independent water quality endpoints
- [Falda Verde transport changes independent water quality endpoints](docs/AW_M04AY_FALDA_VERDE_TRANSPORT_QUALITY.md): Falda Verde transport changes independent water quality endpoints; reported observations and conditional checks, not a local result.

## 2026-12-30 — AW-G03AO Seasonal dual-unit conditional accepted-cost crossover
- [Seasonal dual-unit conditional accepted-cost crossover](docs/AW_G03AO_DUAL_ACCEPTED_COST_CROSSOVER.md): Seasonal dual-unit conditional accepted-cost crossover; reported observations and conditional checks, not a local result.

## 2026-12-30 — AW-M01BM South African cloud-water actual site totals versus fog attribution
- [South African cloud-water actual site totals versus fog attribution](docs/AW_M01BM_SOUTH_AFRICA_FOG_PARTITION.md): South African cloud-water actual site totals versus fog attribution; source-scoped checks only.

## 2026-12-30 — AW-M02BN Hybrid solar still includes non-atmospheric basin water
- [Hybrid solar still includes non-atmospheric basin water](docs/AW_M02BN_BABOL_MIXED_STILL_RESOURCE.md): Hybrid solar still includes non-atmospheric basin water; source-scoped checks only.

## 2026-12-30 — AW-M03BS Fluorophenyl MOF actual field condensate versus sorption cycle
- [Fluorophenyl MOF actual field condensate versus sorption cycle](docs/AW_M03BS_HKUST_FIELD_CYCLE_SCOPE.md): Fluorophenyl MOF actual field condensate versus sorption cycle; source-scoped checks only.

## 2026-12-30 — AW-M04AZ Dedicated versus permanently exposed fog samples
- [Dedicated versus permanently exposed fog samples](docs/AW_M04AZ_MONDUVER_DRY_DEPOSITION_SCOPE.md): Dedicated versus permanently exposed fog samples; source-scoped checks only.

## 2026-12-30 — AW-G03AP Hybrid reported CPL versus air-derived accepted fraction
- [Hybrid reported CPL versus air-derived accepted fraction](docs/AW_G03AP_BABOL_AIR_ONLY_COST_BOUND.md): Hybrid reported CPL versus air-derived accepted fraction; source-scoped checks only.

## 2026-12-30 — AW-M01BN Mirleft year-round measured dew versus rain and fog event denominators
- [Mirleft year-round measured dew versus rain and fog event denominators](docs/AW_M01BN_MIRLEFT_DEW_EVENT_SCOPE.md): Mirleft year-round measured dew versus rain and fog event denominators; source-scoped checks, no local evidence.

## 2026-12-30 — AW-M02BO Field HVAC condensate per rated cooling capacity is not electric SEC
- [Field HVAC condensate per rated cooling capacity is not electric SEC](docs/AW_M02BO_FAHU_RATED_CAPACITY_ENERGY.md): Field HVAC condensate per rated cooling capacity is not electric SEC; source-scoped checks, no local evidence.

## 2026-12-30 — AW-M03BT LiCl cellulose field capture, release and liquid collection discrepancy
- [LiCl cellulose field capture, release and liquid collection discrepancy](docs/AW_M03BT_ZHU_RELEASE_COLLECTION_SCOPE.md): LiCl cellulose field capture, release and liquid collection discrepancy; source-scoped checks, no local evidence.

## 2026-12-30 — AW-M04BA Nanjing pH and ionic burden are independent quality observations
- [Nanjing pH and ionic burden are independent quality observations](docs/AW_M04BA_NANJING_PH_ION_SCOPE.md): Nanjing pH and ionic burden are independent quality observations; source-scoped checks, no local evidence.

## 2026-12-30 — AW-G03AQ Sorbent material-only lifetime sensitivity versus field day
- [Sorbent material-only lifetime sensitivity versus field day](docs/AW_G03AQ_ZHU_MATERIAL_LIFETIME_SCOPE.md): Sorbent material-only lifetime sensitivity versus field day; source-scoped checks, no local evidence.

## 2026-12-30 — AW-M01BO Dalmatia dew measured scraping versus passive drainage
- [Dalmatia dew measured scraping versus passive drainage](docs/AW_M01BO_DALMATIA_SCRAPING_SCOPE.md): Dalmatia dew measured scraping versus passive drainage; source-scoped checks, no local evidence.

## 2026-12-30 — AW-M02BP SAHU measured hour versus modeled campus throughput
- [SAHU measured hour versus modeled campus throughput](docs/AW_M02BP_SAHU_OPERATING_TIME_SCOPE.md): SAHU measured hour versus modeled campus throughput; source-scoped checks, no local evidence.

## 2026-12-30 — AW-M03BU Alginate hydrogel lab prolonged uptake versus field collection
- [Alginate hydrogel lab prolonged uptake versus field collection](docs/AW_M03BU_ALGINATE_UPTAKE_FIELD_SCOPE.md): Alginate hydrogel lab prolonged uptake versus field collection; source-scoped checks, no local evidence.

## 2026-12-30 — AW-M04BB Jeddah condensate abstract and independent chemical/microbial results
- [Jeddah condensate abstract and independent chemical/microbial results](docs/AW_M04BB_JEDDAH_ABSTRACT_RESULTS_QUALITY.md): Jeddah condensate abstract and independent chemical/microbial results; source-scoped checks, no local evidence.

## 2026-12-30 — AW-G03AR PAN-PDMS membrane model annual denominator and duty sensitivity
- [PAN-PDMS membrane model annual denominator and duty sensitivity](docs/AW_G03AR_MEMBRANE_MODEL_COST_DUTY.md): PAN-PDMS membrane model annual denominator and duty sensitivity; source-scoped checks, no local evidence.

- AW-G03AR corrected two displayed arithmetic approximations in prose (underlying JSON/test unchanged): 8793.04 h and 0.77792 USD/L under the stated toy assumptions.

## 2026-12-30 — AW-M01BP Namibia SFC wet-day and all-day rates differ
- [Namibia SFC wet-day and all-day rates differ](docs/AW_M01BP_NAMIBIA_WET_DAY_SCOPE.md): Namibia SFC wet-day and all-day rates differ; source-scoped checks, no local evidence.

## 2026-12-30 — AW-M02BQ Active refrigeration climate yield and implied power contrast
- [Active refrigeration climate yield and implied power contrast](docs/AW_M02BQ_PATEL_CLIMATE_POWER_SCOPE.md): Active refrigeration climate yield and implied power contrast; source-scoped checks, no local evidence.

## 2026-12-30 — AW-M03BV Pollen shell sorbent paired outdoor capture and liquid
- [Pollen shell sorbent paired outdoor capture and liquid](docs/AW_M03BV_POLLEN_PAIRED_CAPTURE_RELEASE.md): Pollen shell sorbent paired outdoor capture and liquid; source-scoped checks, no local evidence.

## 2026-12-30 — AW-M04BC Namibia fog TDS measured range and unmeasured fluoride
- [Namibia fog TDS measured range and unmeasured fluoride](docs/AW_M04BC_NAMIBIA_TDS_FLUORIDE_SCOPE.md): Namibia fog TDS measured range and unmeasured fluoride; source-scoped checks, no local evidence.

## 2026-12-30 — AW-G03AS Commercial AWG warm-dry modeled fixed-cost crossover
- [Commercial AWG warm-dry modeled fixed-cost crossover](docs/AW_G03AS_BAGHERI_FIXED_ENERGY_CROSSOVER.md): Commercial AWG warm-dry modeled fixed-cost crossover; source-scoped checks, no local evidence.

## 2026-12-30 — AW-M01BQ Dhofar 76-day collector totals and rainfall attribution
- [Dhofar 76-day collector totals and rainfall attribution](docs/AW_M01BQ_DHOFAR_FILTER_SEASON_SCOPE.md): Dhofar 76-day collector totals and rainfall attribution; source-scoped checks, no local evidence.

## 2026-12-30 — AW-M02BR Kuwait thermoelectric chamber, field and model collection contrast
- [Kuwait thermoelectric chamber, field and model collection contrast](docs/AW_M02BR_KUWAIT_TEC_FIELD_MODEL_SCOPE.md): Kuwait thermoelectric chamber, field and model collection contrast; source-scoped checks, no local evidence.

## 2026-12-30 — AW-M03BW SHCP polymer short-cycle capture versus textural stability
- [SHCP polymer short-cycle capture versus textural stability](docs/AW_M03BW_SHCP_CYCLE_TEXTURAL_SCOPE.md): SHCP polymer short-cycle capture versus textural stability; source-scoped checks, no local evidence.

## 2026-12-30 — AW-M04BD Atacama event chemistry, pH and dependent source scope
- [Atacama event chemistry, pH and dependent source scope](docs/AW_M04BD_ATACAMA_FIRST_FLUSH_ACIDITY_SCOPE.md): Atacama event chemistry, pH and dependent source scope; source-scoped checks, no local evidence.

## 2026-12-30 — AW-G03AT Kuwait prototype capital-only denominator sensitivity
- [Kuwait prototype capital-only denominator sensitivity](docs/AW_G03AT_KUWAIT_PROTOTYPE_CAPITAL_SCOPE.md): Kuwait prototype capital-only denominator sensitivity; source-scoped checks, no local evidence.

## 2026-12-30 — AW-M01BR La Chimba fog event concentration and storage boundary
- [La Chimba fog event concentration and storage boundary](docs/AW_M01BR_LA_CHIMBA_EVENT_CONCENTRATION.md): four collectors; more than half volume in under 8% days, event mean >6.25× period mean.

## 2026-12-30 — AW-M02BS TEC separate throughput and efficiency optima with abstract discrepancy
- [TEC separate throughput and efficiency optima with abstract discrepancy](docs/AW_M02BS_CASALLAS_TEC_OPTIMA.md): 3.3mL/h at 29.88W versus 2.7mL/h at 12.51W; SEC 9.055 vs 4.633 kWh/L.

## 2026-12-30 — AW-M03BX Bilayer hydrogel uptake and desorption variant mismatch
- [Bilayer hydrogel uptake and desorption variant mismatch](docs/AW_M03BX_BILAYER_VARIANT_SEPARATION.md): fully carbonized 3.96g/g, half carbonized 98% desorption, no cross-variant yield.

## 2026-12-30 — AW-M04BE El Tofo historical stage-specific quality and storage
- [El Tofo historical stage-specific quality and storage](docs/AW_M04BE_EL_TOFO_STAGE_QUALITY.md): 48m² collector first-flush exceedances; 2000L tank historically acceptable; 25000L tank low pH.

## 2026-12-30 — AW-G03AU Equal accepted output TEC energy-only budget sensitivity
- [Equal accepted output TEC energy-only budget sensitivity](docs/AW_G03AU_TEC_EQUAL_ACCEPTED_ENERGY_BUDGET.md): test8 and11 implied 378.8/463.0h per accepted L, energy 11.318/5.792kWh at hypothetical80% acceptance.

## 2026-12-30 — AW-M01BS Silauti field yield and maintenance scope
- [Silauti field yield and maintenance scope](docs/AW_M01BS_SILAUTI_SEASON_MAINTENANCE.md): Silauti test location at ~2800m logged for one year with few interruptions. Initial seasonal means 1.8–5 L/m²/day; peak May–September mixes monsoon rain and fog, colder O.

## 2026-12-30 — AW-M02BT Two-TEC measured peak and input denominator
- [Two-TEC measured peak and input denominator](docs/AW_M02BT_LIU_TEC_POWER_SCOPE.md): Reported maximum 25.1g/h at 58.2W, 0.216m² condensation surface, 7kg prototype and two TECs. At density 1 kg/L approximation, derived 2.3187 kWh/L, 0.4313 L/kWh, 116.20g/.

## 2026-12-30 — AW-M03BY NCHH material capacity, kinetics and day output
- [NCHH material capacity, kinetics and day output](docs/AW_M03BY_NCHH_RATE_CAPACITY_SCOPE.md): NCHH reported 0.94g/g at30% RH and 4.11g/g at80%, rate approximately .47 and .41g/g/h. Capacity ratio4.372 while rate ratio .8723. Dividing capacity by respective mean ra.

## 2026-12-30 — AW-M04BF Kashan condensate metals and source discrepancies
- [Kashan condensate metals and source discrepancies](docs/AW_M04BF_KASHAN_METAL_DECIMAL_SCOPE.md): 72 samples, 0.6–1.2 L/h mean .83; abstract dates summer2021 while methods mid-July–early Sep2020; retain conflict. Table4 Cd group means .0050–.0052 mg/L, but body mean ..

## 2026-12-30 — AW-G03AV Kashan reported mean vs rounded recovery economics
- [Kashan reported mean vs rounded recovery economics](docs/AW_G03AV_KASHAN_RECOVERY_DENOMINATOR.md): Observed mean .83 L/h, paper rounds to about1 L/h and 8 L/d at 8 hours. At 8h hypothetical use, .83 implies6.64 L/d vs8, relative overstatement 20.48%; observed range .6–.

## 2026-12-30 — AW-M01BT Eritrea project operator yield denominator ambiguity
- [Eritrea project operator yield denominator ambiguity](docs/AW_M01BT_ERITREA_OPERATOR_DENOMINATOR.md): Operator records twenty 36m² screens, approximately 800,000 L across an eight-month rain/fog period, and 3,400 L/day with wording that could mean per screen. Collective r.

## 2026-12-30 — AW-M02BU Membrane model energy and air co-product boundary
- [Membrane model energy and air co-product boundary](docs/AW_M02BU_MEMBRANE_COPRODUCT_SCOPE.md): PAN/PDMS module experiments measured pressure/flow; abstract labels system energy estimates calculations. Air co-product energy 8.0 vs10.55 kJ/m³; calculated water energy.

## 2026-12-30 — AW-M03BZ ASLI continuous sorption reported hourly versus daily
- [ASLI continuous sorption reported hourly versus daily](docs/AW_M03BZ_ASLI_CONTINUOUS_DENOMINATOR.md): Two bed ASLI system reports 8.3kg/day, .67kg/h, 90°C regeneration, thermal efficiency32.6%. Highlight separately reports .67 g water/g sorbent/h at31°C 66–93% RH, abstrac.

## 2026-12-30 — AW-M04BG UV GAC MF NF condensate recovery and criterion scope
- [UV GAC MF NF condensate recovery and criterion scope](docs/AW_M04BG_CONDENSATE_TREATMENT_STAGE_CUT.md): Laboratory HVAC condensate treatment: highlights up to89% recovery for BOD5≤5mg/L, 95% for≤10; abstract >97% recovery at different stage cuts while product BOD5 2.62mg/L,.

## 2026-12-30 — AW-G03AW Eritrea whole-program budget versus usable seasonal output
- [Eritrea whole-program budget versus usable seasonal output](docs/AW_G03AW_ERITREA_PROGRAM_BUDGET_SCOPE.md): Reported total program budget EUR77,000, January2005–December2008; reported 800,000L across eight-month rain/fog season. Quotient .09625 EUR/reported raw L is not capital.

## 2026-12-30 — AW-M01BU Bolivia flow-meter month versus daily denominator
- [Bolivia flow-meter month versus daily denominator](docs/AW_M01BU_BOLIVIA_FLOWMETER_CALENDAR_SCOPE.md): Veladero School flowmeter 35704L October2022 over102.6m² and128 users; report1190L/day corresponds 30 days, whereas calendar October31 gives1151.742 L/day, 11.2255L/m²/da.

## 2026-12-30 — AW-M02BV Internally cooled sorbent thermal energy and net-water boundary
- [Internally cooled sorbent thermal energy and net-water boundary](docs/AW_M02BV_INTERNAL_COOLING_HEAT_SCOPE.md): Coated adsorber internal cooling reported productivity gain1.75–9.96×, 45–62°C desorption; system range0.77–3.98 L/kg sorbent/day and thermal7.7–30.4 MJ/kg over20–80%RH. .

## 2026-12-30 — AW-M03CA Macroporous aerogel capture-release versus estimated yield
- [Macroporous aerogel capture-release versus estimated yield](docs/AW_M03CA_AEROGEL_CYCLE_DAY_ESTIMATE.md): Reported 1.229g/g after4h at45%RH/25°C, 97.7% release in2h one sun. Ideal repeated capture/release upper bookkeeping 1.229×.977=1.200733g/g/cycle, four sequential 6h cycl.

## 2026-12-30 — AW-M04BH Bolivia report water-quality narrative versus table
- [Bolivia report water-quality narrative versus table](docs/AW_M04BH_BOLIVIA_TABLE_QUALITY_CONTRADICTION.md): Narrative says all within maximums, but Table6 listed historical NB512:2016 pH6.5–9.0; four sites pH6.21–6.49 all below lower bound, total coliforms6–9 CFU/100mL and faec.

## 2026-12-30 — AW-G03AX Heat recovery cycle energy versus accepted delivery
- [Heat recovery cycle energy versus accepted delivery](docs/AW_G03AX_HEAT_RECOVERY_ACCEPTED_BREAK_EVEN.md): Three-bed harvester reported 8.07kg/day at15°C/25% RH; .21kg/kg-sorbent/day. Separate 4h desorption cycle energy12.17→10.65kWh, savings1.52 and12.49%. Do not divide cycle.

## 2026-12-30 — Owner cross-disciplinary research foundation
- [Research continuity](RESEARCH_CONTINUITY.md): all disciplines mapped to water mechanism, net usable yield, actual cost and farm rights. Candidate model intake only, no model execution or claim of potable water.

## 2026-12-30 — AW-M01BV Fiber morphology and projected-area denominator
- [Fiber morphology and projected-area denominator](docs/AW_M01BV_FOG_FIBER_GEOMETRY_CONFOUND.md): Azeem et al. Reproduce with dedicated test; unknown accepted output held.

## 2026-12-30 — AW-M02BW TEC recovery optimum versus yield optimum
- [TEC recovery optimum versus yield optimum](docs/AW_M02BW_TEC_RECIRCULATION_RECOVERY_SCOPE.md): Hoseinzade et al. Reproduce with dedicated test; unknown accepted output held.

## 2026-12-30 — AW-M03CB December aerogel field area-hour identifiability
- [December aerogel field area-hour identifiability](docs/AW_M03CB_CELLULOSE_AEROGEL_AREA_HOURS.md): Yang et al. Reproduce with dedicated test; unknown accepted output held.

## 2026-12-30 — AW-M04BI Fog event clusters are not quality-approved volume
- [Fog event clusters are not quality-approved volume](docs/AW_M04BI_ATACAMA_FOG_EVENT_WEIGHT_SCOPE.md): Vargas et al. Reproduce with dedicated test; unknown accepted output held.

## 2026-12-30 — AW-G03AY Recirculating TEC electricity-only accepted litre floor
- [Recirculating TEC electricity-only accepted litre floor](docs/AW_G03AY_TEC_ACCEPTED_ELECTRICITY_FLOOR.md): Hoseinzade et al.'s 5.95 kWh/L gross SEC is an experimental comparator, not farm-ready cost. Reproduce with dedicated test; unknown accepted output held.

## 2026-12-30 — AW-M01BW Colombia fog-only dry-day versus all-day denominator
- [Colombia fog-only dry-day versus all-day denominator](docs/AW_M01BW_COLOMBIA_DRY_DAY_RAIN_DECOMPOSITION.md): Molina and Escobar report SFC10 June mixed all-days mean 5.3 L/m²/day versus 5.0 on days without rain. Reproduce with dedicated test; actual accepted output remains unknown.

## 2026-12-30 — AW-M02BX Surrogate one-day consistency versus model-year validation
- [Surrogate one-day consistency versus model-year validation](docs/AW_M02BX_VCR_SURROGATE_DAY_VS_YEAR.md): Ashour et al. Reproduce with dedicated test; actual accepted output remains unknown.

## 2026-12-30 — AW-M03CC Liquid eutectic sorbent net working capacity gate
- [Liquid eutectic sorbent net working capacity gate](docs/AW_M03CC_DEEP_EUTECTIC_WORKING_CAPACITY.md): Gebrekidan et al. Reproduce with dedicated test; actual accepted output remains unknown.

## 2026-12-30 — AW-M04BJ Quality literature denominator and missing turbidity evidence
- [Quality literature denominator and missing turbidity evidence](docs/AW_M04BJ_QUALITY_REVIEW_MISSINGNESS_SCOPE.md): Wartalska et al. Reproduce with dedicated test; actual accepted output remains unknown.

## 2026-12-30 — AW-G03AZ Modeled schedule electricity savings versus fixed cost crossover
- [Modeled schedule electricity savings versus fixed cost crossover](docs/AW_G03AZ_VCR_SCHEDULE_FIXED_COST_CROSSOVER.md): Ashour et al. Reproduce with dedicated test; actual accepted output remains unknown.

## 2026-12-30 — AW-M01BX San Antonio field day-count and sample moments
- [San Antonio field day-count and sample moments](docs/AW_M01BX_COLOMBIA_DAILY_RECORD_COUNT_MISMATCH.md): Primary Table 1 lists March19–May9 inclusive (52 dates, split 17+17+18); text says 53 consecutive days. Reproduce with dedicated test; actual accepted output remains unknown.

## 2026-12-30 — AW-M02BY Raw versus normalized compressor-cycle optimum
- [Raw versus normalized compressor-cycle optimum](docs/AW_M02BY_VCR_RAW_NORMALIZED_OPTIMUM_SCOPE.md): Heydari et al. Reproduce with dedicated test; actual accepted output remains unknown.

## 2026-12-30 — AW-M03CD Salt-locking gel peak desorption versus field collected mass
- [Salt-locking gel peak desorption versus field collected mass](docs/AW_M03CD_SALT_LOCKING_AREA_ENERGY_BOUNDARY.md): Wang et al. Reproduce with dedicated test; actual accepted output remains unknown.

## 2026-12-30 — AW-M04BK Choachí quality table coverage and flag inconsistency
- [Choachí quality table coverage and flag inconsistency](docs/AW_M04BK_CHOACHI_MISSING_CHLORIDE_FLAG.md): Baquero Palacios et al. Reproduce with dedicated test; actual accepted output remains unknown.

## 2026-12-30 — AW-G03BA Published annual cost decimal and maximum-hour assumption
- [Published annual cost decimal and maximum-hour assumption](docs/AW_G03BA_SOLAR_GRID_ANNUAL_COST_DECIMAL.md): Heydari et al. Reproduce with dedicated test; actual accepted output remains unknown.

## 2026-12-30 — AW-M01BY Valencia corrected fog yield with winter coverage gap
- [Valencia corrected fog yield with winter coverage gap](docs/AW_M01BY_VALENCIA_MISSING_WINTER_SCOPE.md): Estrela et al. Reproduce with dedicated test; actual accepted output remains unknown.

## 2026-12-30 — AW-M02BZ TEC desiccant captured moisture versus recovered liquid
- [TEC desiccant captured moisture versus recovered liquid](docs/AW_M02BZ_TEC_DESICCANT_MOISTURE_RECOVERY.md): Shrivastava et al. Reproduce with dedicated test; actual accepted output remains unknown.

## 2026-12-30 — AW-M03CE Hierarchical hydrogel initial-cycle share and field time
- [Hierarchical hydrogel initial-cycle share and field time](docs/AW_M03CE_DUAL_TEMPLATE_FIELD_CYCLE_DENOMINATOR.md): Huang et al. Reproduce with dedicated test; actual accepted output remains unknown.

## 2026-12-30 — AW-M04BL Egypt fog/rain sample count and separate campaign
- [Egypt fog/rain sample count and separate campaign](docs/AW_M04BL_DELTA_BARRAGE_SAMPLE_AND_CAMPAIGN_SCOPE.md): Salem et al. Reproduce with dedicated test; actual accepted output remains unknown.

## 2026-12-30 — AW-G03BB Installed-capacity index versus lifetime accepted cost
- [Installed-capacity index versus lifetime accepted cost](docs/AW_G03BB_TE_REVIEW_CAPACITY_COST_UNIT.md): Webber et al. Reproduce with dedicated test; actual accepted output remains unknown.

## 2026-12-30 — AW-M01BZ Estimated fog-day yield versus campaign calendar
- [Estimated fog-day yield versus campaign calendar](docs/AW_M01BZ_AL_BAHA_FOG_DAY_DENOMINATOR.md): Abdulaziz S. Alzahrani & Ahmed M. Abdelbaki (2025 online, 2026 issue). Conditional source arithmetic only; accepted output unknown. Reproduce with dedicated test.

## 2026-12-30 — AW-M02CA Sorbent hourly versus annual projection and condensation
- [Sorbent hourly versus annual projection and condensation](docs/AW_M02CA_PALOMBA_HOUR_YEAR_CONDENSATION_SCOPE.md): Valeria Palomba, Antonio Fotia, Roberta De Salvo, Mohamed Chairi, Vincenza Brancato & Andrea Frazzica (2026). Conditional source arithmetic only; accepted output unknown. Reproduce with dedicated test.

## 2026-12-30 — AW-M03CF Three-bed hybrid yield and SEC joint comparison
- [Three-bed hybrid yield and SEC joint comparison](docs/AW_M03CF_FENG_HYBRID_YIELD_ENERGY_DENOMINATOR.md): Yaohui Feng, Zichun Weng, Quanwen Pan, Larisa G. Gordeeva & Tianshu Ge (2026). Conditional source arithmetic only; accepted output unknown. Reproduce with dedicated test.

## 2026-12-30 — AW-M04BM Hydrogel water quality and power density evidence boundaries
- [Hydrogel water quality and power density evidence boundaries](docs/AW_M04BM_PADCL_QUALITY_AND_POWER_SCOPE.md): Ning An, Wenxuan Zhang, Hengtong Liu, Yuzhao Cui, Zhining Wang, Jieshan Qiu & Qian Li (2026). Conditional source arithmetic only; accepted output unknown. Reproduce with dedicated test.

## 2026-12-30 — AW-G03BC Fog estimated cost denominator and sensitivity to uptime
- [Fog estimated cost denominator and sensitivity to uptime](docs/AW_G03BC_AL_BAHA_COST_FOG_DUTY_SCOPE.md): Abdulaziz S. Alzahrani & Ahmed M. Abdelbaki (2025 online, 2026 issue). Conditional source arithmetic only; accepted output unknown. Reproduce with dedicated test.

## 2026-12-30 — AW-M01CA Braided fog collector frame versus projected-area rank
- [Braided fog collector frame versus projected-area rank](docs/AW_M01CA_BRAID_FRAME_COVER_RANK_SCOPE.md): Ali Shakersoureh, Seyed Abolfazl Mirdehghan, Majid Safarjohari & Hooshang Nosraty (2026); original conditional calculations, accepted water unknown. Reproduce dedicated test.

## 2026-12-30 — AW-M02CB Conical TEC peak yield and input power boundary
- [Conical TEC peak yield and input power boundary](docs/AW_M02CB_KIA_CONICAL_TEC_POWER_SCOPE.md): Seyedmahmood Kia, Ali Jahangiri & Mohammad Ameri (2026); original conditional calculations, accepted water unknown. Reproduce dedicated test.

## 2026-12-30 — AW-M03CG Modeled radiative cooling relative gain versus absolute water
- [Modeled radiative cooling relative gain versus absolute water](docs/AW_M03CG_XIAO_RADIATIVE_GAIN_ABSOLUTE_SCOPE.md): Fei Xiao, Zixin Cheng, Xiaonan Wang, Wenfang Wang, Junming Zhou & Kai Zhang (2026); original conditional calculations, accepted water unknown. Reproduce dedicated test.

## 2026-12-30 — AW-M04BN Purification removal versus residual and drinking safety
- [Purification removal versus residual and drinking safety](docs/AW_M04BN_FENTON_INHIBITION_REMOVAL_SCOPE.md): Lan Wang, Boran Xu, Die Jia, Qingping Yang, Lingyi Zhao, Qiangqiang Sun & Shaobing Zhou (2026); original conditional calculations, accepted water unknown. Reproduce dedicated test.

## 2026-12-30 — AW-G03BD Braided collector conditional cost crossover with acceptance
- [Braided collector conditional cost crossover with acceptance](docs/AW_G03BD_BRAID_ACCEPTED_LIFECYCLE_CROSSOVER.md): Ali Shakersoureh, Seyed Abolfazl Mirdehghan, Majid Safarjohari & Hooshang Nosraty (2026); original conditional calculations, accepted water unknown. Reproduce dedicated test.

## 2026-12-30 — AW-M01CB Multilayer laboratory fog mass rate and source boundary
- [Multilayer laboratory fog mass rate and source boundary](docs/AW_M01CB_YEPTHO_MULTILAYER_LAB_FOG_SOURCE_SCOPE.md): Kiyekali H. Yeptho, Imsongti Imsong & Debarun Dhar Purkayastha (2026); conditional calculations, accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M02CC VCR airflow gain versus absolute inferred input
- [VCR airflow gain versus absolute inferred input](docs/AW_M02CC_RASHAD_VCR_AIRFLOW_ABSOLUTE_POWER.md): Muhammad I. Rashad, Anas M. Shishiny, Maya O. Mostafa, Youssef Mohab, Shehab Ahmed & Mohamed A. Farahat (2026); conditional calculations, accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M03CH Hybrid AWG reported reciprocal efficiency mismatch
- [Hybrid AWG reported reciprocal efficiency mismatch](docs/AW_M03CH_BAKRI_HYBRID_RECIPROCAL_SCOPE.md): Jamiu Ayodeji Bakri, Ismaila Badmus, Ridwan Abiola Oyetunde & Arowolo Modupe (2026); conditional calculations, accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M04BO Untreated condensate acidification and unmeasured microbial scope
- [Untreated condensate acidification and unmeasured microbial scope](docs/AW_M04BO_MERLET_DIESEL_STRESS_ENDPOINT_SCOPE.md): Thomas Merlet, Amira Doggaz, Yan Ulanowski, Stéphane Laporte, Mohamed Ali Abid & Bérengère Lebental (2026); conditional calculations, accepted water unknown. Dedicated test.

## 2026-12-30 — AW-G03BE Reported gross bottle comparison versus accepted water cost
- [Reported gross bottle comparison versus accepted water cost](docs/AW_G03BE_BAKRI_COST_VOLUME_COMPARATOR_SCOPE.md): Jamiu Ayodeji Bakri, Ismaila Badmus, Ridwan Abiola Oyetunde & Arowolo Modupe (2026); conditional calculations, accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M01CC Passive slippery dew device actual volume and area-time scope
- [Passive slippery dew device actual volume and area-time scope](docs/AW_M01CC_HUANG_SLIPPERY_DEW_AREA_TIME_SCOPE.md): Xin Huang, Shuwang Wu, Jyotirmoy Mandal, Aryan Zaveri, Pengju Shi, Ximin He & Aaswath P. Raman (2026); conditional original calculations, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M02CD Dew first-drop sliding time versus collected volume
- [Dew first-drop sliding time versus collected volume](docs/AW_M02CD_PARRA_DEW_SLIDE_VS_TOTAL_SCOPE.md): Sergio Parra-Vicente, Miguel Cabreizo-Vílchez, Miguel Ángel Rodríguez-Valverde & Francisco Javier Montes Ruiz-Cabello (2026); conditional original calculations, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M03CI Radiative film 24h net water versus active collection window
- [Radiative film 24h net water versus active collection window](docs/AW_M03CI_CHENG_OPEN_AIR_NET_DAY_SCOPE.md): Zhizhong Cheng, Yaerim Lee, A. Alperen Günay, Jiang Guo, Sivasankaran Harish & Junichiro Shiomi (2026); conditional original calculations, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M04BP Untreated water bacterial range and barium guidance scope
- [Untreated water bacterial range and barium guidance scope](docs/AW_M04BP_STANLEY_THESIS_GUIDANCE_DENOMINATOR.md): Garrett E. Stanley (2025), Air Force Institute of Technology MSc thesis; conditional original calculations, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-G03BF Operator indicative fog cost and paid labor sensitivity
- [Operator indicative fog cost and paid labor sensitivity](docs/AW_G03BF_FOGQUEST_PAID_LABOR_COST_SCOPE.md): FogQuest (organization), official FAQ, undated; conditional original calculations, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M01CD Community fog mesh paired precipitation sensitivity
- [Community fog mesh paired precipitation sensitivity](docs/AW_M01CD_CEPEDA_PAIRED_FOG_DRY_MONTH_SCOPE.md): Marilyn Cepeda-Velastegui & Nicolás Schneider (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M02CE Simultaneous active field prototype yield and SEC range
- [Simultaneous active field prototype yield and SEC range](docs/AW_M02CE_ESPINO_SIMULTANEOUS_FIELD_SEC_RANGE_SCOPE.md): Rafael Espino, Aaron Llanos, Mario Aylas, Harold Castro, Franz Carrasco & Mauricio Matos (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M03CJ Aerogel actual cumulative water versus normalized rate
- [Aerogel actual cumulative water versus normalized rate](docs/AW_M03CJ_YANG_AEROGEL_OUTDOOR_AREA_TIME_SCOPE.md): Hongbin Yang, Wei Li, Liyu Zhu, Yinjiao Tang, Xiaomin Li, Xinmeng An, Ting Xu, Lin Dai, Chuanling Si & Kai Zhang (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M04BQ Inorganic elemental test and untested quality domains
- [Inorganic elemental test and untested quality domains](docs/AW_M04BQ_ZHONG_ICP_QUALITY_SCOPE.md): Fu-Yao Zhong, Chao-Yang Guo, Zai-Dong Shao, Lu-Bing Zhong, George Zheng Chen, Yaoyao Zheng, John L. Zhou, Yu-Ming Zheng & Jun He (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-G03BG Measured VCR energy-only cost and acceptance reversal
- [Measured VCR energy-only cost and acceptance reversal](docs/AW_G03BG_KUTLU_ENERGY_ONLY_ACCEPTANCE_CROSSOVER.md): Cagri Kutlu, Mehmet Tahir Erdinc & Emmanuel Tapia-Brito (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M01CE Community fog installed area and upper annual output versus expected expansion
- [Community fog installed area and upper annual output versus expected expansion](docs/AW_M01CE_FAO_FOG_INSTALLED_AREA_OUTPUT_BOUNDARY.md): Food and Agriculture Organization (FAO), FAO-GEF project operator (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M02CF Field-derived simulation energy and productivity denominator
- [Field-derived simulation energy and productivity denominator](docs/AW_M02CF_KHARSEH_CONTROL_PROJECTION_SCOPE.md): Mohamad Kharseh, Basit Khan & Basem Yousef (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M03CK Three-bed sorbent independent outdoor demonstration yield scopes
- [Three-bed sorbent independent outdoor demonstration yield scopes](docs/AW_M03CK_ZHONG_OUTDOOR_INDEPENDENT_DEMONSTRATION.md): Fu-Yao Zhong, Chao-Yang Guo, Zai-Dong Shao, Lu-Bing Zhong, George Zheng Chen, Yaoyao Zheng, John L. Zhou, Yu-Ming Zheng & Jun He (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M04BR Prototype condensate screening upper detection bound versus guideline
- [Prototype condensate screening upper detection bound versus guideline](docs/AW_M04BR_ZHENG_SCREENING_LEAD_CENSOR_BOUNDARY.md): J. Zheng, Z. Qiang & A. Griffin (2026); WHO (2022/2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-G03BH Modeled absorption-desorption cost and accepted water break-even
- [Modeled absorption-desorption cost and accepted water break-even](docs/AW_G03BH_POTYKA_ABSORPTION_COST_UNIT_SCOPE.md): Julius Potyka, Antoine Dalibard & Günter E.M. Tovar (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M01CF Fog fiber total capture includes retained liquid
- [Fog fiber total capture includes retained liquid](docs/AW_M01CF_KNAPCZYK_TOTAL_MESH_CAPTURE_SCOPE.md): Joanna Knapczyk-Korczak, Katarzyna Marszalik, Marcin Gajek & Urszula Stachewicz (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M02CG Direct Table6 corrects unmatched TEC maximum yield and SEC
- [Direct Table6 corrects unmatched TEC maximum yield and SEC](docs/AW_M02CG_HOSENZADE_TABLE6_ROW_CORRECTION.md): Mohammad Hosienzade, Alimohammad Shirzadifar, Seyed Mehdi Nassiri, Mohammad Eslami & Mohammad Amin Nematollahi (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M03CL Hydrogel capture and reported collection percentage unmatched rows
- [Hydrogel capture and reported collection percentage unmatched rows](docs/AW_M03CL_XU_CYCLE_RECOVERY_DENOMINATOR_CONFLICT.md): Wan-Chuan Xu, Rui Jin, Wei-Wei Fang et al. (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M04BS Lithium reported measurement relative to two nonregulatory screens
- [Lithium reported measurement relative to two nonregulatory screens](docs/AW_M04BS_XU_LITHIUM_SCREENING_REFERENCE_SCOPE.md): Wan-Chuan Xu, Rui Jin, Wei-Wei Fang et al. (2026); US EPA; USGS; source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-G03BI Modeled yuan-per-volume reciprocal and seasonal cost boundary
- [Modeled yuan-per-volume reciprocal and seasonal cost boundary](docs/AW_G03BI_XU_MICROCHANNEL_RECIPROCAL_COST_SEASON_SCOPE.md): Mengjie Xu, Qianqian Jin, Yeben Gong, Yahui Sun, Wei Wu & Chong Zhai (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M01CG Harp fog collection incremental and combined efficiency
- [Harp fog collection incremental and combined efficiency](docs/AW_M01CG_GHORBANI_NESTED_EFFICIENCY_BASELINE.md): Hamid Reza Ghorbani, Mohammad Reza Afghari, Aliyar Javadi, Junfei Ou & Seyed Farshid Chini (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M02CH Measured compressor AWG three-window energy ratio
- [Measured compressor AWG three-window energy ratio](docs/AW_M02CH_KUTLU_POOLED_SEC_WEIGHTING.md): Cagri Kutlu, Mehmet Tahir Erdinc & Emmanuel Tapia-Brito (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M03CM MOF characteristic time is not adsorption completion
- [MOF characteristic time is not adsorption completion](docs/AW_M03CM_FOTIA_CHARACTERISTIC_TIME_ENDPOINT.md): Antonio Fotia, Roberto Di Pietro, Roberta De Salvo, Davide La Rosa, Vincenza Brancato, Elpida Piperopoulos & Valeria Palomba (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M04BT Membrane saturation leakage distinct from sampled condensate
- [Membrane saturation leakage distinct from sampled condensate](docs/AW_M04BT_ZHONG_SATURATION_LEAKAGE_GATE.md): Fu-Yao Zhong, Chao-Yang Guo, Zai-Dong Shao, Lu-Bing Zhong, George Zheng Chen, Yaoyao Zheng, John L Zhou, Yu-Ming Zheng & Jun He (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-G03BJ Preliminary MOF system cost excludes heat and lifecycle
- [Preliminary MOF system cost excludes heat and lifecycle](docs/AW_G03BJ_FOTIA_PRELIMINARY_COST_BOUNDARY.md): Antonio Fotia, Roberto Di Pietro, Roberta De Salvo, Davide La Rosa, Vincenza Brancato, Elpida Piperopoulos & Valeria Palomba (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M01CH Short natural fog event drainage depends on prior wetness
- [Short natural fog event drainage depends on prior wetness](docs/AW_M01CH_MONTECINOS_PREWET_EVENT_BOUNDARY.md): Sonia Montecinos, Danilo Carvajal, Pilar Cereceda & Miguel Concha (2018); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M02CI Internal-circulation gross yield versus comparator and season
- [Internal-circulation gross yield versus comparator and season](docs/AW_M02CI_WEI_FORCED_NATURAL_SEASON_SCOPE.md): Guangchao Wei, Longkun Zhou, Wenjun Ying & Jiayun Wang (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M03CN Foamed hydrogel equilibrium uptake and short cycling
- [Foamed hydrogel equilibrium uptake and short cycling](docs/AW_M03CN_WEI_UPTAKE_CYCLE_DURABILITY_SCOPE.md): Guangchao Wei, Longkun Zhou, Wenjun Ying & Jiayun Wang (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M04BU Mineralization prototype surrogate matrix and microbial observation
- [Mineralization prototype surrogate matrix and microbial observation](docs/AW_M04BU_SANCHEZ_UNMATCHED_MICROBIAL_CAUSE_SCOPE.md): Andres Felipe Sanchez Rendon (2025), Polytechnique Montréal; Zeng, Mojiri, Ananpattarachaij, Farsad & Westerhoff (2024); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-G03BK Estimated MOF capital recovery under hypothetical duration
- [Estimated MOF capital recovery under hypothetical duration](docs/AW_G03BK_FOTIA_CAPEX_HEAT_SCOPE_SENSITIVITY.md): Antonio Fotia, Roberto Di Pietro, Roberta De Salvo, Davide La Rosa, Vincenza Brancato, Elpida Piperopoulos & Valeria Palomba (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M01CI Natural fog threshold conditions do not ensure gutter water
- [Natural fog threshold conditions do not ensure gutter water](docs/AW_M01CI_MONTECINOS_THRESHOLD_NOT_SUFFICIENT.md): Sonia Montecinos, Danilo Carvajal, Pilar Cereceda & Miguel Concha (2018); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M02CJ Solar irradiance and released fraction are not usable output
- [Solar irradiance and released fraction are not usable output](docs/AW_M02CJ_PARK_IRRADIANCE_RELEASE_RATIO.md): Tae Hui Park, In Beom Heo, Jin Man Kim et al. (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M03CO Hydrogel abstract lithium retention and detailed assay differ
- [Hydrogel abstract lithium retention and detailed assay differ](docs/AW_M03CO_PARK_RETENTION_LABEL_DISCREPANCY.md): Tae Hui Park, In Beom Heo, Jin Man Kim et al. (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M04BV Analyte values and nonregulatory lithium screening references
- [Analyte values and nonregulatory lithium screening references](docs/AW_M04BV_PARK_LITHIUM_NONREGULATORY_SCREEN_SCOPE.md): Tae Hui Park, In Beom Heo, Jin Man Kim et al. (2026); US EPA; USGS; source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-G03BL Historical fog mesh expense versus condition-specific yield
- [Historical fog mesh expense versus condition-specific yield](docs/AW_G03BL_FERNANDEZ_MESH_MATERIAL_COST_SCOPE.md): Daniel M. Fernandez, Alicia Torregrosa, Peter S. Weiss-Penzias et al. (2018); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

R55 overlap note: AW-M02CI in R54 repeated the forced/natural comparator arithmetic already present in AW-M02AQ; treat it as a source-scope revisit, not independent new evidence. Preserve both, use prior energy crossover for next source check.

## 2026-12-30 — AW-M01CJ Morocco mesh yield includes rain with no robust local separation
- [Morocco mesh yield includes rain with no robust local separation](docs/AW_M01CJ_SCHUNK_FOG_RAIN_EVENT_DENOMINATOR.md): Christian Schunk, Peter Trautwein, Herbert Hruschka, Ernst Frost, Leslie Dodson, Aissa Derhem, Jamila Bargach & Annette Menzel (2018); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M02CK Solar regeneration efficiency changes with energy boundary
- [Solar regeneration efficiency changes with energy boundary](docs/AW_M02CK_PARK_INCIDENT_ABSORBED_ENERGY_SCOPE.md): Tae Hui Park, In Beom Heo, Jin Man Kim et al. (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M03CP High-humidity five-cycle series distinct from twenty-cycle retention test
- [High-humidity five-cycle series distinct from twenty-cycle retention test](docs/AW_M03CP_PARK_SEPARATE_HIGH_RH_SERIES_SCOPE.md): Tae Hui Park, In Beom Heo, Jin Man Kim et al. (2026); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M04BW First flush nitrate and steady-state samples from different fog events
- [First flush nitrate and steady-state samples from different fog events](docs/AW_M04BW_SCHUNK_FIRST_FLUSH_EVENT_SCOPE.md): Christian Schunk, Peter Trautwein, Herbert Hruschka, Ernst Frost, Leslie Dodson, Aissa Derhem, Jamila Bargach & Annette Menzel (2018); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-G03BM Dual mesh quantity multipliers vs total installed cost
- [Dual mesh quantity multipliers vs total installed cost](docs/AW_G03BM_SCHUNK_DUAL_MESH_FULL_COST_SENSITIVITY.md): Christian Schunk, Peter Trautwein, Herbert Hruschka, Ernst Frost, Leslie Dodson, Aissa Derhem, Jamila Bargach & Annette Menzel (2018); source and original conditional arithmetic, actual acceptance unknown. Dedicated test.

## 2026-12-30 — AW-M01CK Mesh position model selection does not establish universal position independence
- [Mesh position model selection does not establish universal position independence](docs/AW_M01CK_SCHUNK_POSITION_MODEL_SELECTION_SCOPE.md): Christian Schunk, Peter Trautwein, Herbert Hruschka, Ernst Frost, Leslie Dodson, Aissa Derhem, Jamila Bargach & Annette Menzel (2018); source and original conditional arithmetic, no actual accepted water. Dedicated test.

## 2026-12-30 — AW-M02CL Water inventory range versus half-release time range
- [Water inventory range versus half-release time range](docs/AW_M02CL_PARK_PREHUMIDITY_RELEASE_TIME_SCOPE.md): Tae Hui Park, In Beom Heo, Jin Man Kim et al. (2026); source and original conditional arithmetic, no actual accepted water. Dedicated test.

## 2026-12-30 — AW-M03CQ Zeolite membrane electric prototype: sorbent versus system mass
- [Zeolite membrane electric prototype: sorbent versus system mass](docs/AW_M03CQ_BAI_EMM8_SORBENT_MASS_DENOMINATOR.md): Zhaoyuan Bai, Ziteng An, Han Han, Dingyu Wang, Jiaxing Xu & Tingxian Li (2026); source and original conditional arithmetic, no actual accepted water. Dedicated test.

## 2026-12-30 — AW-M04BX Aluminum source narrative and tabular guideline mismatch
- [Aluminum source narrative and tabular guideline mismatch](docs/AW_M04BX_SCHUNK_ALUMINUM_SOURCE_SCOPE.md): Christian Schunk, Peter Trautwein, Herbert Hruschka, Ernst Frost, Leslie Dodson, Aissa Derhem, Jamila Bargach & Annette Menzel (2018); source and original conditional arithmetic, no actual accepted water. Dedicated test.

## 2026-12-30 — AW-G03BN Donated analytical testing is not zero lifecycle cost
- [Donated analytical testing is not zero lifecycle cost](docs/AW_G03BN_SCHUNK_DONATED_TEST_COST_SCOPE.md): Christian Schunk, Peter Trautwein, Herbert Hruschka, Ernst Frost, Leslie Dodson, Aissa Derhem, Jamila Bargach & Annette Menzel (2018); source and original conditional arithmetic, no actual accepted water. Dedicated test.

## 2026-12-30 — AW-M01CL Condensation-boundary measured output and rounded endpoint ratio
- [Condensation-boundary measured output and rounded endpoint ratio](docs/AW_M01CL_LUO_CONDENSER_ENDPOINT_RATIO_SCOPE.md): Zecheng Luo, Tao Li, Chunbo Zhou, Jie Wu, Jiwu Wu & Yijian He (2026); original arithmetic and source scope; actual accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M02CM Distinct extrema for regeneration water, thermal and exergy objectives
- [Distinct extrema for regeneration water, thermal and exergy objectives](docs/AW_M02CM_LUO_REGENERATION_OBJECTIVE_SCOPE.md): Zecheng Luo, Tao Li, Chunbo Zhou, Jie Wu, Jiwu Wu & Yijian He (2026); original arithmetic and source scope; actual accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M03CR Hami simulated daily volume and frontal-area denominator
- [Hami simulated daily volume and frontal-area denominator](docs/AW_M03CR_LUO_FRONTAL_AREA_SCALING_SCOPE.md): Zecheng Luo, Tao Li, Chunbo Zhou, Jie Wu, Jiwu Wu & Yijian He (2026); original arithmetic and source scope; actual accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M04BY Separate mesh and well uranium records do not establish safety
- [Separate mesh and well uranium records do not establish safety](docs/AW_M04BY_SCHUNK_URANIUM_WELL_RANGE_SCOPE.md): Christian Schunk, Peter Trautwein, Herbert Hruschka, Ernst Frost, Leslie Dodson, Aissa Derhem, Jamila Bargach & Annette Menzel (2018); original arithmetic and source scope; actual accepted water unknown. Dedicated test.

## 2026-12-30 — AW-G03BO Modeled process-specific energy reduction and omitted overhead sensitivity
- [Modeled process-specific energy reduction and omitted overhead sensitivity](docs/AW_G03BO_LUO_PROCESS_SEC_OVERHEAD_SENSITIVITY.md): Zecheng Luo, Tao Li, Chunbo Zhou, Jie Wu, Jiwu Wu & Yijian He (2026); original arithmetic and source scope; actual accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M01CM Hybrid radiative daily yield versus reported daily mean
- [Hybrid radiative daily yield versus reported daily mean](docs/AW_M01CM_LIU_RADIATIVE_HYBRID_DAILY_ENDPOINT_SCOPE.md): Yurui Liu, Jiepin Wang, Qing Li & Meijie Chen (2026); original arithmetic/source scope; actual accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M02CN Radiant heat utilization change is not whole-machine energy efficiency
- [Radiant heat utilization change is not whole-machine energy efficiency](docs/AW_M02CN_GUO_RADIANT_UTILIZATION_RELATIVE_SCOPE.md): Leyang Guo, Jingsong Feng, Shengda Xu, Yanpeng Cui, Junjie Zhang, Yang Yang, Zichuang Wang, Ming Yang & Daolun Feng (2026); original arithmetic/source scope; actual accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M03CS Chamber hourly rates versus seasonal reported daily field output
- [Chamber hourly rates versus seasonal reported daily field output](docs/AW_M03CS_GUO_HOURLY_FIELD_TRANSFER_SCOPE.md): Leyang Guo, Jingsong Feng, Shengda Xu, Yanpeng Cui, Junjie Zhang, Yang Yang, Zichuang Wang, Ming Yang & Daolun Feng (2026); original arithmetic/source scope; actual accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M04BZ Collected condensate explicitly not characterized for water quality
- [Collected condensate explicitly not characterized for water quality](docs/AW_M04BZ_LUO_UNTESTED_CONDENSATE_ANALYTE_SCOPE.md): Zecheng Luo, Tao Li, Chunbo Zhou, Jie Wu, Jiwu Wu & Yijian He (2026); original arithmetic/source scope; actual accepted water unknown. Dedicated test.

## 2026-12-30 — AW-G03BP Seasonal raw yield ratio and conditional accepted-water cost tie
- [Seasonal raw yield ratio and conditional accepted-water cost tie](docs/AW_G03BP_GUO_SEASONAL_COST_TIE_SCOPE.md): Leyang Guo, Jingsong Feng, Shengda Xu, Yanpeng Cui, Junjie Zhang, Yang Yang, Zichuang Wang, Ming Yang & Daolun Feng (2026); original arithmetic/source scope; actual accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M01CN Controlled runs and reduced ANOVA degrees of freedom
- [Controlled runs and reduced ANOVA degrees of freedom](docs/AW_M01CN_KIA_FACTORIAL_ANOVA_SCOPE.md): Seyedmahmood Kia, Ali Jahangiri & Mohammad Ameri (2026); source facts and arithmetic, accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M02CO Table 4 vapor mass versus collected one-hour water
- [Table 4 vapor mass versus collected one-hour water](docs/AW_M02CO_KIA_CONDENSATION_MASS_DENOMINATOR.md): Seyedmahmood Kia, Ali Jahangiri & Mohammad Ameri (2026); source facts and arithmetic, accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M03CT Representative cylinder resolution is not uniform relative uncertainty
- [Representative cylinder resolution is not uniform relative uncertainty](docs/AW_M03CT_KIA_RESOLUTION_LOW_YIELD_SCOPE.md): Seyedmahmood Kia, Ali Jahangiri & Mohammad Ameri (2026); source facts and arithmetic, accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M04CA Filtered fog element concentration changes with water-versus-air basis
- [Filtered fog element concentration changes with water-versus-air basis](docs/AW_M04CA_NAPOLITANO_DISSOLVED_ELEMENT_DENOMINATOR.md): Denise C. Napolitano, Dani Khoury, Alexandra J. Boris, Andrea L. Clements, Jeffrey L. Collett & Pierre Herckes (2026); source facts and arithmetic, accepted water unknown. Dedicated test.

## 2026-12-30 — AW-G03BQ Standalone measured power and projected off-grid system boundary
- [Standalone measured power and projected off-grid system boundary](docs/AW_G03BQ_KIA_STANDALONE_OFFGRID_COST_BOUNDARY.md): Seyedmahmood Kia, Ali Jahangiri & Mohammad Ameri (2026); source facts and arithmetic, accepted water unknown. Dedicated test.

## 2026-12-30 — AW-M01CO Outdoor gravimetric uptake and equilibrium laboratory basis
- [Outdoor gravimetric uptake and equilibrium laboratory basis](docs/AW_M01CO_ZHENG_FIELD_UPTAKE_SCOPE.md): Jian Zheng, Zhe Qiang & Anthony Griffin (2026); source facts and independent arithmetic; no actual accepted water. Dedicated test.

## 2026-12-30 — AW-M02CP Photothermal release versus integral collected-water energy
- [Photothermal release versus integral collected-water energy](docs/AW_M02CP_ZHENG_DESORPTION_ENERGY_SCOPE.md): Jian Zheng, Zhe Qiang & Anthony Griffin (2026); source facts and independent arithmetic; no actual accepted water. Dedicated test.

## 2026-12-30 — AW-M03CU Sub-equilibrium cycle test is not lifetime or equilibrium retention
- [Sub-equilibrium cycle test is not lifetime or equilibrium retention](docs/AW_M03CU_ZHENG_CYCLE_EQUILIBRIUM_DURATION_SCOPE.md): Jian Zheng, Zhe Qiang & Anthony Griffin (2026); source facts and independent arithmetic; no actual accepted water. Dedicated test.

## 2026-12-30 — AW-M04CB Fog isotope sample coverage changes with available volume
- [Fog isotope sample coverage changes with available volume](docs/AW_M04CB_NAPOLITANO_ISOTOPE_VOLUME_MISSINGNESS.md): Denise C. Napolitano, Dani Khoury, Alexandra J. Boris, Andrea L. Clements, Jeffrey L. Collett Jr. & Pierre Herckes (2026); source facts and independent arithmetic; no actual accepted water. Dedicated test.

## 2026-12-30 — AW-G03BR Low-cost waste feedstock cannot certify lowest cost per accepted litre
- [Low-cost waste feedstock cannot certify lowest cost per accepted litre](docs/AW_G03BR_ZHENG_WASTE_FEEDSTOCK_FULL_COST_BOUNDARY.md): Jian Zheng, Zhe Qiang & Anthony Griffin (2026); source facts and independent arithmetic; no actual accepted water. Dedicated test.

## 2026-12-30 — AW-M01CP Generated-fog multilayer rate is not outdoor area yield
- [Generated-fog multilayer rate is not outdoor area yield](docs/AW_M01CP_YEPTHO_LAB_MESH_AREA_RATE_SCOPE.md): Kiyekali H. Yeptho, Imsongti Imsong & Debarun Dhar Purkayastha (2026); source and original arithmetic, no actual accepted water. Dedicated test.

## 2026-12-30 — AW-M02CQ Interpolated comparator versus nearest single measurement
- [Interpolated comparator versus nearest single measurement](docs/AW_M02CQ_HEYDARI_MOISTURE_NORMALIZATION_SCOPE.md): Ali Heydari, Masoud Goharimanesh, Hossein Sahabi & Hassan Feizi (2026); source and original arithmetic, no actual accepted water. Dedicated test.

## 2026-12-30 — AW-M03CV Annual volume assumptions numerically equal continuous raw peak
- [Annual volume assumptions numerically equal continuous raw peak](docs/AW_M03CV_HEYDARI_PEAK_ANNUAL_DENOMINATOR.md): Ali Heydari, Masoud Goharimanesh, Hossein Sahabi & Hassan Feizi (2026); source and original arithmetic, no actual accepted water. Dedicated test.

## 2026-12-30 — AW-M04CC Chemical cluster event counts are not water-volume or safety shares
- [Chemical cluster event counts are not water-volume or safety shares](docs/AW_M04CC_VARGAS_PREPRINT_EVENT_CLUSTER_SCOPE.md): Constanza Vargas, Fernando D. Alfaro, Diego Rivera, Nathalie Verbrugghe, María del Pilar Fernández Murillo, Pablo Osses & Camilo del Rio (2026); source and original arithmetic, no actual accepted water. Dedicated test.

## 2026-12-30 — AW-G03BS Reported annual cost factors and totals require reconciliation
- [Reported annual cost factors and totals require reconciliation](docs/AW_G03BS_HEYDARI_ANNUALIZATION_TABLE_DISCREPANCY.md): Ali Heydari, Masoud Goharimanesh, Hossein Sahabi & Hassan Feizi (2026); source and original arithmetic, no actual accepted water. Dedicated test.

## 2026-12-30 R70 evidence, next actions
- [AW-M01CX: li fog transfer scope](docs/AW_M01CX_LI_FOG_TRANSFER_SCOPE.md) — Dingchen Li, Enhao Wei, Chuan Li, Yong Yang, Menghan Xiao, Xiangen Zhao & Yaping Du (2026); [primary](https://doi.org/10.1038/s41545-026-00680-6); scope-only, accepted null.
- [AW-M02CY: aloraini capacity delta conflict](docs/AW_M02CY_ALORAINI_CAPACITY_DELTA_CONFLICT.md) — Saleh A. Aloraini (2026); [primary](https://doi.org/10.1016/j.dwt.2026.101957); scope-only, accepted null.
- [AW-M03DD: palomba sorbent annual scope conflict](docs/AW_M03DD_PALOMBA_SORBENT_ANNUAL_SCOPE_CONFLICT.md) — Valeria Palomba, Antonio Fotia, Roberta De Salvo, Mohamed Chairi, Vincenza Brancato & Andrea Frazzica (2026); [primary](https://doi.org/10.1016/j.jwpe.2026.110566); scope-only, accepted null.
- [AW-M04CK: hoseinzadeh microbial joint scope](docs/AW_M04CK_HOSEINZADEH_MICROBIAL_JOINT_SCOPE.md) — Edris Hoseinzadeh, Aida Zendeh-Nam & Ahmad Parchekani (2026); [primary](https://doi.org/10.1016/j.dwt.2026.101712); scope-only, accepted null.
- [AW-G03CA: aloraini fixed baseline scope](docs/AW_G03CA_ALORAINI_FIXED_BASELINE_SCOPE.md) — Saleh A. Aloraini (2026); [primary](https://doi.org/10.1016/j.dwt.2026.101957); scope-only, accepted null.

## 2026-12-30 R71 evidence, next actions
- [AW-M01CY: guo field denominator conflict](docs/AW_M01CY_GUO_FIELD_DENOMINATOR_CONFLICT.md) — Leyang Guo, Jingsong Feng, Shengda Xu, Yanpeng Cui, Junjie Zhang, Yang Yang, Zichuang Wang, Ming Yang & Daolun Feng (2026); [primary](https://doi.org/10.1016/j.cej.2026.182597); scope-only, accepted null.
- [AW-M02CZ: hoseinzadeh event weight scope](docs/AW_M02CZ_HOSEINZADEH_EVENT_WEIGHT_SCOPE.md) — Edris Hoseinzadeh, Aida Zendeh-Nam & Ahmad Parchekani (2026); [primary](https://doi.org/10.1016/j.dwt.2026.101712); scope-only, accepted null.
- [AW-M03DE: xu hphm material energy scope](docs/AW_M03DE_XU_HPHM_MATERIAL_ENERGY_SCOPE.md) — Wan-Chuan Xu, Rui Jin, Wei-Wei Fang et al. (2026); [primary](https://doi.org/10.1038/s41467-026-79345-4); scope-only, accepted null.
- [AW-M04CL: hoseinzadeh turbidity scope](docs/AW_M04CL_HOSEINZADEH_TURBIDITY_SCOPE.md) — Edris Hoseinzadeh, Aida Zendeh-Nam & Ahmad Parchekani (2026); [primary](https://doi.org/10.1016/j.dwt.2026.101712); scope-only, accepted null.
- [AW-G03CB: aloraini dcf replay scope](docs/AW_G03CB_ALORAINI_DCF_REPLAY_SCOPE.md) — Saleh A. Aloraini (2026); [primary](https://doi.org/10.1016/j.dwt.2026.101957); scope-only, accepted null.

## 2026-12-30 R72 evidence, next actions
- [AW-M01CZ: nie dual mode baseline scope](docs/AW_M01CZ_NIE_DUAL_MODE_BASELINE_SCOPE.md) — Shijin Nie, Chongting Xia, Kang Yuan, Lizhan Bai & Yonglong Zhang (2026); [primary](https://doi.org/10.1016/j.jcis.2026.141241); scope-only, accepted null.
- [AW-M02DA: matzen electric cycle scope](docs/AW_M02DA_MATZEN_ELECTRIC_CYCLE_SCOPE.md) — Johannes Max Matzen & Paul Kohlenbach (2026 preprint); [primary](https://doi.org/10.2139/ssrn.7583158); scope-only, accepted null.
- [AW-M03DF: zhong film lag scope](docs/AW_M03DF_ZHONG_FILM_LAG_SCOPE.md) — Fu-Yao Zhong, Chao-Yang Guo, Zai-Dong Shao, Lu-Bing Zhong, George Zheng Chen, Yaoyao Zheng, John L. Zhou, Yu-Ming Zheng & Jun He (2026); [primary](https://doi.org/10.1002/advs.78196); scope-only, accepted null.
- [AW-M04CM: han organic censor scope](docs/AW_M04CM_HAN_ORGANIC_CENSOR_SCOPE.md) — Ruiheng Han, Xianzhang Wu, Yuan Zhu, Weiqing Yang, Jianshan Chen, Yan Qing, Peng Xiao & Tao Chen (2026); [primary](https://doi.org/10.1038/s41467-026-71259-5); scope-only, accepted null.
- [AW-G03CC: aloraini dcf naive solar scope](docs/AW_G03CC_ALORAINI_DCF_NAIVE_SOLAR_SCOPE.md) — Saleh A. Aloraini (2026); [primary](https://doi.org/10.1016/j.dwt.2026.101957); scope-only, accepted null.

## 2026-12-30 R73 evidence, next actions
- [AW-M01DA: espino field rank scope](docs/AW_M01DA_ESPINO_FIELD_RANK_SCOPE.md) — Rafael Espino, Aaron Llanos, Mario Aylas, Harold Castro, Franz Carrasco & Mauricio Matos (2026); [primary](https://doi.org/10.48084/etasr.20234); scope-only, accepted null.
- [AW-M02DB: espino weighted campaign scope](docs/AW_M02DB_ESPINO_WEIGHTED_CAMPAIGN_SCOPE.md) — Rafael Espino, Aaron Llanos, Mario Aylas, Harold Castro, Franz Carrasco & Mauricio Matos (2026); [primary](https://doi.org/10.48084/etasr.20234); scope-only, accepted null.
- [AW-M03DG: an padcl release and area scope](docs/AW_M03DG_AN_PADCL_RELEASE_AND_AREA_SCOPE.md) — Ning An, Wenxuan Zhang, Hengtong Liu, Yuzhao Cui, Zhining Wang, Jieshan Qiu & Qian Li (2026); [primary](https://doi.org/10.1016/j.watres.2026.126293); scope-only, accepted null.
- [AW-M04CN: merlet rank pvalue scope](docs/AW_M04CN_MERLET_RANK_PVALUE_SCOPE.md) — Thomas Merlet, Amira Doggaz, Yan Ulanowski, Stéphane Laporte, Mohamed Ali Abid & Bérengère Lebental (2026); [primary](https://doi.org/10.1016/j.hazadv.2026.101521); scope-only, accepted null.
- [AW-G03CD: ban du administrative baseline scope](docs/AW_G03CD_BAN_DU_ADMINISTRATIVE_BASELINE_SCOPE.md) — กรมพัฒนาที่ดิน (LDD), 2564 Agri-Map / RID appendix 2; [primary](https://e-library.ldd.go.th/library/Ebook/bib10580.pdf#page=66); scope-only, accepted null.

## 2026-12-30 R74 evidence, next actions
- [AW-M01DB: wu seasonal evaporation scope](docs/AW_M01DB_WU_SEASONAL_EVAPORATION_SCOPE.md) — Zhixi Wu, Honglin Tao, Xueping Zhang, Zhenlin Li, Wei Wang, Hongxiang Chen, Yuanchao Li & Yang Zhou (2026); [primary](https://doi.org/10.1016/j.desal.2026.120771); scope-only, accepted null.
- [AW-M02DC: fotia hourly source scope conflict](docs/AW_M02DC_FOTIA_HOURLY_SOURCE_SCOPE_CONFLICT.md) — Antonio Fotia, Roberto Di Pietro, Roberta De Salvo, Davide La Rosa, Vincenza Brancato, Elpida Piperopoulos & Valeria Palomba (2026); [primary](https://doi.org/10.3390/en19184302); scope-only, accepted null.
- [AW-M03DH: zheng pe cycle projection scope](docs/AW_M03DH_ZHENG_PE_CYCLE_PROJECTION_SCOPE.md) — Jian Zheng, Chen Wang, Jin Qian, Youhong Guo & Zhe Qiang (2026); [primary](https://doi.org/10.1002/marc.70356); scope-only, accepted null.
- [AW-M04CO: stanley outdoor bacterial scope](docs/AW_M04CO_STANLEY_OUTDOOR_BACTERIAL_SCOPE.md) — Garrett E. Stanley (2025 master's thesis); [primary](https://scholar.afit.edu/etd/8265/); scope-only, accepted null.
- [AW-G03CE: fotia itemized capex scope](docs/AW_G03CE_FOTIA_ITEMIZED_CAPEX_SCOPE.md) — Antonio Fotia, Roberto Di Pietro, Roberta De Salvo, Davide La Rosa, Vincenza Brancato, Elpida Piperopoulos & Valeria Palomba (2026); [primary](https://doi.org/10.3390/en19184302); scope-only, accepted null.

- [AW-M02DD Chulamani public POI machine input comparator](docs/AW_M02DD_CHULAMANI_POI_MACHINE_INPUT_SCOPE.md) — source-specific historical input difference; no measured machine/site output, see exact reproducible record.

## R76 source-scope continuation
- [AW-M01DC KHALIFA_ANOVA_TABLE_SCOPE](docs/AW_M01DC_KHALIFA_ANOVA_TABLE_SCOPE.md) — Table 5 summaries imply conditional between-group SS 3.58756, not displayed 3.978; within SS 0.0446 agrees. Rounded-input recomputation F 193.05 vs printed 214.06, no replicate-derived significance or rank. Original data needed.
- [AW-M02DE KHALIFA_TEMPERATURE_PEAK_SCOPE](docs/AW_M02DE_KHALIFA_TEMPERATURE_PEAK_SCOPE.md) — At 60%RH the observed numerical 70°C maximum 1.56 L/kg and 90°C 1.55 differ by .01; 80°C .712 is 45.64% of 70°C. Fig8 modeled peak80 distinct from measured; no inference of statistically significant best or energy-optimal operating point.
- [AW-M03DI KHALIFA_TWO_BATCH_DENOMINATOR](docs/AW_M03DI_KHALIFA_TWO_BATCH_DENOMINATOR.md) — Sect3.7 2.05 L/kg cumulative across two batches, not each; 2.05/(2×1.41)=72.695%, conditional on both reaching equilibrium, not measured recovery. Per-batch mean1.025 is arithmetic not measured paired data. No actual useful water.
- [AW-M04CP KHALIFA_RETENTION_LEACHAGE_SCOPE](docs/AW_M04CP_KHALIFA_RETENTION_LEACHAGE_SCOPE.md) — Sect3.9/Table10 mean moisture-retention 0.946/0.982=96.334% after 50 cycles. Constant SD0.012 expressly provisional; neither retention nor estimated variability proves salt retention, calcium/chloride transfer, safety or lifetime.
- [AW-G03CF KHALIFA_CONCEPTUAL_LCA_BOUNDARY](docs/AW_G03CF_KHALIFA_CONCEPTUAL_LCA_BOUNDARY.md) — Fig10 normalizes illustrative environmental categories against grid=1, not independently performed comparative LCA; proposed AI/IoT not experimental. Freeze-drying and salt replacement/energy/quality costs require measured inventory. Even an invented normalized indicator .5 can hide absolute costs: 0.5×100 vs 0.5×1, neither actual.

## R77 machine-first building-system comparison
- [AW-M01DD LI_BUILDING_SIMULATED_YIELD_BOUNDARY](docs/AW_M01DD_LI_BUILDING_SIMULATED_YIELD_BOUNDARY.md) — Section 3.3 simulation 50→80°C gives 1.29→1.989 kg/m²/day, ratio1.542, not 2× despite prose approx doubling. Component model validation below8.5% does not independently validate building-scale field output; 80°C is outside stated experiment range. No local yield.
- [AW-M02DF LI_AUXILIARY_ENERGY_DENOMINATOR](docs/AW_M02DF_LI_AUXILIARY_ENERGY_DENOMINATOR.md) — Auxiliary electricity modeled per m³, so6.36 kWh/m³=.00636kWh/L if same volume. 80:50 ratio16.737; 60 vs70 aux57.673% lower, modeled yield12.099% lower. Auxiliary electricity is not total heat/electric input, recovered useful L or site operating optimum.
- [AW-M03DJ LI_MODULE_CYCLE_COUNT_SCOPE](docs/AW_M03DJ_LI_MODULE_CYCLE_COUNT_SCOPE.md) — Section3.3 8/9 completed cycles per module over 48h implies 4/4.5 per module per day; across 2 modules 8/9 daily events, consistent only if Table comparison refers to aggregate events. >20 partial cycles not a yield rank; no measured field duty or accepted water.
- [AW-M04CQ LI_CHROMIUM_WATER_QUALITY_HOLD](docs/AW_M04CQ_LI_CHROMIUM_WATER_QUALITY_HOLD.md) — Section3.3 proposed roof 35–40 kg/day, potable language beside nonpotable use; conclusion expressly identifies chromium containment and future field durability. No actual chromium assay, speciation, microbial result or verified treatment. Do not infer drinking or irrigation safety from a simulated quantity.
- [AW-G03CG LI_BUILDING_PRELIMINARY_LCOW_SCOPE](docs/AW_G03CG_LI_BUILDING_PRELIMINARY_LCOW_SCOPE.md) — Preliminary LCOW assumes10 years, 1m² PV/T, 20% capacity factor. Unit conversion $1.85–3.2/m³→.00185–.0032/L; 20m²×1.989=39.78 kg/day only with identical area basis and linear scaling. 0.2×365=73 full-day equivalents is conditional not operating log. No actual full lifetime cost, qualified water or site feasibility.

## R78 machine-first endpoint and energy comparison
- [AW-M01DE SANGLE_TEST_WINDOW_ENDPOINT_SCOPE](docs/AW_M01DE_SANGLE_TEST_WINDOW_ENDPOINT_SCOPE.md) — Methods and Results report separate 60-min trials; end values imply 2.2× over 25–35°C at 60% RH and 3× over 40–80% RH at 30°C. They are different input ranges, not normalized comparative causality. 24mL/h×24=.576L is a constant-peak counterfactual, not measured daily yield.
- [AW-M02DG SANGLE_DEWPOINT_COOLING_SCOPE](docs/AW_M02DG_SANGLE_DEWPOINT_COOLING_SCOPE.md) — Paper's Magnus–Tetens coefficients applied to 30°C RH40/80 yield dewpoints14.906 and26.160°C. Applying separately reported cooling delta10–12°C gives18–20°C, above RH40 dewpoint (but below RH80 dewpoint). The reported 8mL/h at RH40 therefore needs matched surface temperature and humidity, not a claim of impossibility or error; summary delta is not matched to that trial.
- [AW-M03DK KUTLU_CUMULATIVE_VALIDATION_SCOPE](docs/AW_M03DK_KUTLU_CUMULATIVE_VALIDATION_SCOPE.md) — Kutlu et al. §3.1 actual reported model cumulative discrepancy −6%, not a confidence interval or hourly guarantee. Synthetic actual1+1 vs model.2+1.68 gives aggregate .94 but individual errors −80%/+68%; no reconstruction of real hourly data. Independent full energy closure not measured.
- [AW-M04CR SANGLE_TDS_ONLY_QUALITY_SCOPE](docs/AW_M04CR_SANGLE_TDS_ONLY_QUALITY_SCOPE.md) — Source reports below150ppm TDS after trials and claims potable after minimal filtration; TDS alone cannot establish microbial, ion-specific, organics or regulatory compliance. No actual raw TDS series, pathogens or validated intended-use test. Food-grade tray does not independently prove water safety.
- [AW-G03CH SANGLE_NOMINAL_BATTERY_COST_SCOPE](docs/AW_G03CH_SANGLE_NOMINAL_BATTERY_COST_SCOPE.md) — Estimated average 0.38L/kWh implies2.6316kWh/L; pairing distinct peak24mL/h would imply63.16W, not measured (source computes TEC input, total auxiliary scope unknown). Nominal 12V×8Ah=96Wh; idealized1.52 h is not actual runtime, reserve, overnight delivery or rated solar. Cost Table4 INR exists but item rows inaccessible; no quoted/paid or full LCOW.

## R79 machine-first upcycled sorbent source gates
- [AW-M01DF ZHENG_PP_FIELD_UPTAKE_SCOPE](docs/AW_M01DF_ZHENG_PP_FIELD_UPTAKE_SCOPE.md) — Fig6 outdoor 36h record includes 12h overnight moisture uptake about0.38g/g near RH80%; separate lab equilibrium0.58 at RH78. Conditional ratio0.6552 and endpoint/time0.03167g/g/h are not capture recovery or linear actual daily output; no paired collected volume or qualifying quality.
- [AW-M02DH ZHENG_PP_RADIANT_RELEASE_SCOPE](docs/AW_M02DH_ZHENG_PP_RADIANT_RELEASE_SCOPE.md) — Fig5 normalized stored water release >90% after20min at ≥400W/m²; conditional incident energy at exactly400 and20min 0.13333kWh/m², not absorbed energy or useful L/kWh. Field peak500W/m² is not daily integrated input. No measured paired device collection in this comparison.
- [AW-M03DL ZHENG_PP_CAPACITY_SCOPE_CONFLICT](docs/AW_M03DL_ZHENG_PP_CAPACITY_SCOPE_CONFLICT.md) — Fig4 kinetic equilibrium at57% RH0.26g/g vs Fig7 comparative0.32; 100% RH24h static1.07 vs kinetic equilibrium1.14. Distinct source scopes, gaps0.06/0.07 not corrections. Intro<1% working loss and Results<2% after45 cycles are nested upper descriptions, not exact degradation or contradiction. No lifetime inference.
- [AW-M04CS ZHENG_PP_KIT_CENSORED_QUALITY](docs/AW_M04CS_ZHENG_PP_KIT_CENSORED_QUALITY.md) — Fig6 commercial screening kit reports bacteria not detected and concentrations censored, lead <15ppb, copper <0.5ppm, iron <0.1ppm; lead conditional conversion to <0.015mg/L under dilute-water convention, not exact concentration or clearance. No independent microbial assay sensitivity or sample size, organic panel or safety.
- [AW-G03CI ZHENG_PP_DRY_MASS_YIELD_DENOMINATOR](docs/AW_G03CI_ZHENG_PP_DRY_MASS_YIELD_DENOMINATOR.md) — FigS2 reported dry sample mass yield ~88% relative to initial textile, not bought-feedstock yield after complete system losses. Combining separate lab uptake0.58g/g gives conditional0.5104g/g initial dry feed only if matched material and scope, not measured liquid. Initial/final dry mass ratio1.136, no processing/handling cost or LCOW. Prior waste-feedstock cost gate retained; no chemical protocol.

## R80 source condition and denominator research
- [AW-M01DG JI_WINTER_WINDOW_DENOMINATOR](docs/AW_M01DG_JI_WINTER_WINDOW_DENOMINATOR.md) — Primary Fig5 describes four nominal Xiamen daily values totaling4.58 L/kg, with stated window Dec6 00:00–Dec9 17:00 =89h. Calendar-day mean1.145 versus conditional elapsed-day1.235 if these values partition exact window. Neither proves missing data or an actual measured 24h average without day-bin times; prior five-date pooled1.26 preserved.
- [AW-M02DI HAN_DIFFUSION_METRIC_SCOPE](docs/AW_M02DI_HAN_DIFFUSION_METRIC_SCOPE.md) — Han source Fig3 MD calculation ratio1.126; separate Fig4 fitted experimental material diffusion ratios2.04/1.5/1.463 at RH30/60/90 (scaled coefficients). Different model/type, not interchangeable or measured machine speed. No device collection, energy or field implication. Existing R04 three-day discrepancy remains held.
- [AW-M03DM JI_COLLECTION_EFFICIENCY_POOL_SCOPE](docs/AW_M03DM_JI_COLLECTION_EFFICIENCY_POOL_SCOPE.md) — Four reported daily fractions and yields imply 5.9499 L/kg sum of inferred release denominators if strictly paired, pooled76.976% versus unweighted76.91%. Initial overnight uptake1.82g/g is different stage from conditional first daily release1.760, do not label the gap actual loss. No raw release/pair mapping or accepted water.
- [AW-M04CT JI_METAL_ANALYTE_SCOPE](docs/AW_M04CT_JI_METAL_ANALYTE_SCOPE.md) — Harbin one-day result analyzed ions/metals using IC/ICP-MS; authors' comparison to drinking guidelines is not independent complete clearance. Supplementary Fig38 actual values unavailable; no lithium exact row, microbial panel or regulatory acceptance. Distinguish chemistry from intended-use safety.
- [AW-G03CJ JI_MODELED_MAP_COST_FILTER_SCOPE](docs/AW_G03CJ_JI_MODELED_MAP_COST_FILTER_SCOPE.md) — Fig6 modeled humid LCOW .14–.22USD/L and arid above .72, conditional threshold ratio≥3.27 vs humid upper bound, not actual payment. Model excluded insufficient irradiation or winter freezing; missing cells not measured zero, no local map value. Synthetic valid1,2 with third cell excluded yields valid mean1.5 vs zero-padded1, not actual map.

## R81 primary source scope — 2026-12-30 ICT
- [AW-M01DH SATTARAOLOUYBE_FOG_ANGLE_LABEL_SCOPE](docs/AW_M01DH_SATTARAOLOUYBE_FOG_ANGLE_LABEL_SCOPE.md) — Primary article-in-press PDF Fig7 and pp8–9 prose give star30=.1216 and star60=.1044 g/(cm² h). Exact control values imply 30° ratios 2.413/3.063 versus 60° 2.059/1.806; abstract labels 30° 2.06/1.82 and 60° 2.41/3.07 are reversed relative to body. Rounded 1.806 also differs from 1.82. Keep both scopes; final corrected edition/author clarification not observed. Three independent 2.5h device-sample runs are artificial fog, not daily field yield.
- [AW-M02DJ SATTARAOLOUYBE_STRIPE_REVERSAL](docs/AW_M02DJ_SATTARAOLOUYBE_STRIPE_REVERSAL.md) — PDF p11: comparison of hybrid striped versus eight-point pattern at 60° gives ratio 1.2284, at 30° 0.6660, direction reverses within the specific artificial-fog setup. Published uncertainty labels ±.0015/.0020 and ±.0018/.0017 respectively, both p<.01; no independent raw data. Do not transfer angle, mechanism or area scaling to actual field equipment.
- [AW-M03DN SATTARAOLOUYBE_CLOSED_MASS_SCOPE](docs/AW_M03DN_SATTARAOLOUYBE_CLOSED_MASS_SCOPE.md) — PDF p11/13: 5h closed desorption-driven condensation mass46.40g versus29.76g; relative +55.91%, theoretical available51.90g gives 89.40% versus57.34%, 5.50g gap (not measured leakage). Authors explicitly describe powered condenser cooling and heating, idealized scope. No new sorption-from-air amount, complete energy or field usable yield; no passive water claim.
- [AW-M04CU SATTARAOLOUYBE_STORAGE_WEAR_SCOPE](docs/AW_M04CU_SATTARAOLOUYBE_STORAGE_WEAR_SCOPE.md) — PDF stability section pp13–14: ambient storage >90d with <3° contact-angle change; consecutive artificial fog cycles report approximately −10°/+10° angle shifts, unlike 5h closed condensation trial. Conditional contrast 67.3→47.3° if initial and shifted values match, not measured paired history or wear lifetime. Raman surface characterization is not leachate or microbiological water quality; no accepted water safety.
- [AW-G03CK SATTARAOLOUYBE_COST_SCOPE](docs/AW_G03CK_SATTARAOLOUYBE_COST_SCOPE.md) — PDF pp11/13–15 gives closed condensation mass ratio 1.5591 and qualitative lower fabrication complexity, no matched installed cost, energy, lifetime or water acceptance. Conditional same-window equal quality unit-cost index .6414 if total cost same; total cost ratio 1.6 reverses apparent benefit. Illustrative only, not real LCOW or cheapest device. Next compare installed whole-device cost under matched venue, water quality and operating conditions.

## R82 primary source scope
- [AW-M01DI LIU_FOG_MESH_RATE_SCOPE](docs/AW_M01DI_LIU_FOG_MESH_RATE_SCOPE.md) — Fig2e 300mL/h artificial fog: Cu33.15, CuO40.31, patterned83.06 mg/(cm² h); ratios2.506/2.060, conversion .8306kg/m²/h. Not source-water efficiency because spray/tile inputs unpaired; no field yield.
- [AW-M02DK LIU_FOG_RH_INTERACTION_SCOPE](docs/AW_M02DK_LIU_FOG_RH_INTERACTION_SCOPE.md) — Fig3g/h reported uptake g/g at 22%/40% RH with no fog and artificial 300mL/h fog. Absolute RH increments .406 versus .400 g/g, interaction −.006 approximate. Not an independent vapor-only capture partition; no actual split for evaporative PV application.
- [AW-M03DO LIU_EVAPORATED_WATER_BALANCE_SCOPE](docs/AW_M03DO_LIU_EVAPORATED_WATER_BALANCE_SCOPE.md) — Section2.4 mass budget g/g: 3.58 uptake minus 2.8–3.2 evaporation gives .38–.78 residual close to rounded .4–.8. Water intentionally used in cooling not harvested as output; no recoverable qualified water or closed system mass validation.
- [AW-M04CV LIU_CYCLE_AND_NO_LEAKAGE_SCOPE](docs/AW_M04CV_LIU_CYCLE_AND_NO_LEAKAGE_SCOPE.md) — Fig2 mesh10 cycles stable; section2.4 hydrogel7 cycles reported uptake21.5% at22% RH with no leakage; 10-day field test measured cooling. These different durability scopes do not establish water chemistry clearance, measured salt detection limit or sterilization. No potable-water claim.
- [AW-G03CL LIU_AREA_MASS_COST_BOUNDARY](docs/AW_G03CL_LIU_AREA_MASS_COST_BOUNDARY.md) — Section2.4 lab 1:1 area basis, 6.6kg/m² predicted from 8h fog rate; recalculated 6.6448, cooling demand1.2–1.4kg/m² gives conditional ratio4.746–5.537 if matched. Fog generator not field source, no power/time/lifetime/installed cost or independent collected water. No cheapest-machine conclusion.

## R83 primary source scope
- [AW-M01DJ GAO_FOG_TILT_UNIT_CONFLICT](docs/AW_M01DJ_GAO_FOG_TILT_UNIT_CONFLICT.md) — Primary Fig4b prose uses 90°=7.72 g/(cm² h), 15°=10.142 mg/(cm² h), and +61.62%; literal ratio 761.19 versus 1.6162. Implied initial rate 4.7766g not printed value. Hold discrepant units and angle effect; no assumed repair or field extrapolation.
- [AW-M02DL GAO_BASELINE_LABEL_CONFLICT](docs/AW_M02DL_GAO_BASELINE_LABEL_CONFLICT.md) — Abstract assigns optimized9.7g/(cm² h) to 125% unprocessed and 430% non-UV comparators; conclusion 4.3× untreated. Conditional implied7.76 and2.2558 baseline values do not identify same comparator. Treat sample/baseline labels as unresolved, not direct validation.
- [AW-M03DP GAO_SYSTEM_TIME_WINDOW_CONFLICT](docs/AW_M03DP_GAO_SYSTEM_TIME_WINDOW_CONFLICT.md) — Fig6 caption names 3.0±0.2h dense fog, prose states 1600±50mL over10h simulated flow with 0.350±.005m². If paired, rates .4571 or1.5238L/m²/h; no confirmation same mass window, no actual nightly or annual prediction.
- [AW-M04CW GAO_FILTRATION_REQUIREMENT_SCOPE](docs/AW_M04CW_GAO_FILTRATION_REQUIREMENT_SCOPE.md) — PDF pp13–14: raw captured volume1.6L/1.93L reference=82.9%; lacks integrated filter and explicitly requires water quality/compliance testing before agricultural or drinking uses. Reference requirement not universal person need; no safe or accepted water.
- [AW-G03CM GAO_VOLTAGE_ENERGY_COST_SCOPE](docs/AW_G03CM_GAO_VOLTAGE_ENERGY_COST_SCOPE.md) — Fig5 single-impact transient output, Fig6 LED demonstration, conclusion5V. Voltage alone cannot quantify delivered energy or net cost: illustrative same 5V at .001/.01A would give .005/.05W under hypothetical simultaneous steady load, neither measured. Humidifier input and full cost not independently established; no free or cheapest water.

## R84 primary source scope
- [AW-M01DK CAMPOS_UPTAKE_WINDOW_SCOPE](docs/AW_M01DK_CAMPOS_UPTAKE_WINDOW_SCOPE.md) — Fig3 lab 42h sorption at80% RH .82g/g vs pilot79 observation days mean .43g/g at mean80.02% with daily 12h sorption. Conditional ratio .5244 is not matched material effectiveness or full collection, pilot day distribution and paired weather/time absent.
- [AW-M02DM CAMPOS_ENERGY_MEAN_PRODUCT_SCOPE](docs/AW_M02DM_CAMPOS_ENERGY_MEAN_PRODUCT_SCOPE.md) — Figs12–13 report mean yield5.6±1 L and separately .99±.27kWh/L desorption electricity. Product5.544kWh/day not actual mean daily energy absent covariance, solar/direct heat and ancillary boundary. Synthetic paired two-point controls same means but products5.814,5.274. No full energy estimate.
- [AW-M03DQ CAMPOS_CYCLE_RECOVERY_SCOPE](docs/AW_M03DQ_CAMPOS_CYCLE_RECOVERY_SCOPE.md) — 79 measurement days during June2024–Mar2025, five assemblies 25–50 plates, uptake mean.43 and desorption loss5.98% separate mean scopes. Conditional .404286g/g not collected product, daily 18h cycle not complete 24h downtime or 79 consecutive cycles. Need paired mass, condenser capture and source timing.
- [AW-M04CX CAMPOS_AMMONIA_MASS_TIME_SCOPE](docs/AW_M04CX_CAMPOS_AMMONIA_MASS_TIME_SCOPE.md) — Source reports .09mg/L ammonia, .00044g nitrogen loss over extended operation and theoretical >2500 cycles. Conditional nitrogen stoichiometry (14/17) implies5.9365L sample basis; hypothetical 5.6L/day×365 gives .1515g N, not measured year loss; unknown matched volume, turnover and test method. Conductivity/IC/ICP/HPLC/GC-MS not independently verified microbiology. Patent and author scope retained; no potable or life claim.
- [AW-G03CN CAMPOS_E_FACTOR_BOUNDARY](docs/AW_G03CN_CAMPOS_E_FACTOR_BOUNDARY.md) — Table2 scenario E-factors .9005 extraction+ammonia loss, .1549 all-acrylic loss, .0565 all-acrylic recovery. Conditional relative reductions93.73% and63.52%, separate feed/extraction/credit boundaries; not measured cost or life-cycle emissions. Patent and actual production rights unverified, no cheapest-machine claim.

## R85 primary source scope
- [AW-M01DL HUANG_SECOND_NIGHT_COLLECTION_SCOPE](docs/AW_M01DL_HUANG_SECOND_NIGHT_COLLECTION_SCOPE.md) — Fig3 additional outdoor tests 68–87% RH report1.5mL drained over6h compared with prior .5mL 62–74% RH; 3× conditional ratio, distinct nights. RH ranges overlap, radiation/cloud/wind and temperatures vary, no causal humidity slope or same-site daily annualization. Prior AW-M01CC low volume/area boundary retained.
- [AW-M02DN HUANG_CONTACT_HYSTERESIS_SCOPE](docs/AW_M02DN_HUANG_CONTACT_HYSTERESIS_SCOPE.md) — Fig2/Table1: static hydrophilic SRC65° vs cellulose acetate70°; hysteresis2.1 vs43.1° (~20.52×), hydrophobic SRC95°/2.5 vs porous105°/7.4. Similar static angles do not imply same hysteresis. Lab cooler test distinct from outdoor collection. No mapping to actual liters or optimum manufacturing.
- [AW-M03DR HUANG_CONVECTION_OPEN_CLOSED_SCOPE](docs/AW_M03DR_HUANG_CONVECTION_OPEN_CLOSED_SCOPE.md) — Fig4 one UCLA clear night 01/05/2022 (date as printed), partial cover 120g/m²/night, 50% above open implies80 conditionally, ±5% measurement uncertainty gives114–126 only for partial value. Fully closed coldest but collected little, exact value and actual optimum coefficient unavailable. No universally optimized apparatus or local yield.
- [AW-M04CY HUANG_LUBRICANT_WATER_QUALITY_SCOPE](docs/AW_M04CY_HUANG_LUBRICANT_WATER_QUALITY_SCOPE.md) — Fig1/2 material description includes oil-infused surface, paper reports droplets and water volume, no independently retrieved leachate or lubricant mass balance and no microbiology clearance. A passive process does not imply purity. Next chemical/microbial and material lifecycle testing, no safe-use or treatment prescription.
- [AW-G03CO HUANG_FOOTPRINT_COST_DENOMINATOR](docs/AW_G03CO_HUANG_FOOTPRINT_COST_DENOMINATOR.md) — Fig4 120g/m²/night uses surface area; Fig3 apparatus vertical with two mirrors, actual ground footprint and installed/lifetime costs unverified. Synthetic active-area/footprint ratios1 or0.5 imply120/60g per footprint m² at identical surface yield; same area-based cost over double footprint yield cost ratio2 if all else matched. Not actual cost, site yield or area estimate.

## R86 primary source scope
- [AW-M01DM WU_FOG_ARRAY_INPUT_SCOPE](docs/AW_M01DM_WU_FOG_ARRAY_INPUT_SCOPE.md) — Fig5g/h integrated 3D test artificial source 1500mL/h, >660g collected in500min; conditional minimum79.2mL/h and 5.28% of nominal generator flow, if same window, water density≈1. Not incident fog capture efficiency (droplet transport and fog losses unknown), not field yield.
- [AW-M02DO WU_LUBRICANT_DROPLET_RATIO_SCOPE](docs/AW_M02DO_WU_LUBRICANT_DROPLET_RATIO_SCOPE.md) — Fig2 reports +45.7% retained lubricant after spin comparator, +33.2% artificial fog collection and critical droplet diameters1.116/.642mm. Ratio1.738 and hypothetical sphere-volume5.25× not actual shape/flux or proof lubricant alone causes yield. Separate endurance >20 runs not field lifetime.
- [AW-M03DS WU_EFFICIENCY_THEORETICAL_DENOMINATOR](docs/AW_M03DS_WU_EFFICIENCY_THEORETICAL_DENOMINATOR.md) — Fig5/S7 WCR5081.25mg/(cm² h), η47.89% implies theoretical denominator10610.25 in same units only. Do not apply to high-flow61588 measurement or 3D unit; humidity, fog velocity, active and projected area and source basis differ. No actual field capacity.
- [AW-M04CZ WU_DYE_REMOVAL_NOT_POTABILITY](docs/AW_M04CZ_WU_DYE_REMOVAL_NOT_POTABILITY.md) — Fig5k/l simulated organic dye disappearance measured by color/UV-visible spectroscopy; authors report degradation and no loss of fog collection. Detection of parent dye is not comprehensive degradation-product, microbial or fluorinated lubricant safety testing. No actual drinking/irrigation clearance, no hazardous treatment recommendation.
- [AW-G03CP WU_SMALL_AREA_COST_DIMENSION_SCOPE](docs/AW_G03CP_WU_SMALL_AREA_COST_DIMENSION_SCOPE.md) — Source supplemental cost claim≈.006yuan per liter per square meter per hour; sample cost3.88yuan area.646cm² and rate61588mg/(cm² h) yield .039785848L/h conditional same specimen. Cost divided by hourly nominal capacity ≈97.52yuan per L/h, not cost per liter. Area linear material proxy ~60062yuan/m², not scale cost. Unknown lifetime, usable water, operation, generator and treatment costs; no actual LCOW/cheapest claim.

## R87 primary source scope
- [AW-M01DN XU_FIELD_SCALE_DENOMINATOR](docs/AW_M01DN_XU_FIELD_SCALE_DENOMINATOR.md) — Fig5–6 indoor 44.60mL/~2.21g and outdoor 1162mL/~110g over24h give ~20.18 and10.56 L/kg. Field average12.4°C70.4% RH, indoor different T/RH; no isolation of scale or arid climate transfer. Not measured matched capacity utilization or local yield.
- [AW-M02DP XU_THEORETICAL_CYCLE_ROUNDING_SCOPE](docs/AW_M02DP_XU_THEORETICAL_CYCLE_ROUNDING_SCOPE.md) — Fig3 body reports 27/37/61/48 theoretical cycles; literal printed rounded durations give floors27/37/62/48. 30% RH discrepancy one, likely rounded timing or missing overhead, not confirmed source error. 33.3L/kg/day is theoretical from cycle model, not collected measured.
- [AW-M03DT XU_SINGLE_CYCLE_VS_MEASURED_DAY](docs/AW_M03DT_XU_SINGLE_CYCLE_VS_MEASURED_DAY.md) — Fig5 prose single-cycle 0.24/0.41/0.65g and stated36/48/51 cycles imply 8.64/19.68/33.15g if repeated exactly. Separate continuous 24h measured 19.84/40.61/60.89g. Distinct protocol/sample windows or denominators remain unresolved, no fabricated harmonization. Need measured event series and mass balance.
- [AW-M04DA XU_LITHIUM_AND_WATER_SAFETY_SCOPE](docs/AW_M04DA_XU_LITHIUM_AND_WATER_SAFETY_SCOPE.md) — Fig5 indoor collected water reports Li+0.016ppm compared by authors with0.06ppm USGS/USEPA reference. This ratio .267 only to cited comparator; not independent legal limit or complete water safety proof. Supplementary tables not independently read, microbial and leachate clearance unknown. No potable or irrigation authorization.
- [AW-G03CQ XU_FIELD_ENERGY_MATERIAL_COST_SCOPE](docs/AW_G03CQ_XU_FIELD_ENERGY_MATERIAL_COST_SCOPE.md) — Fig6 source field SEC6.43kWh/L; conditional 1.162L×6.43=7.47166kWh in same window, not independently reconstructed consumption. Material3.46USD/kg×.110=.3806USD conditional sorbent alone. Pump, heater, condenser, substrate, service, patent, water quality and actual full cost separate; no cheapest-machine conclusion.

## R88 primary source scope
- [AW-M01DO KARIMI_FULL_HALF_RANK_SCOPE](docs/AW_M01DO_KARIMI_FULL_HALF_RANK_SCOPE.md) — Fig6 visual reported full efficiencies 39.33% and35.06% compared25.61% reference; at half output 17.20% and17.67%, difference direction reverses but source Tukey no significant difference among four harp configurations. Relative gains .536/.369 are comparator-specific, not actual field ranking or equivalence.
- [AW-M02DQ KARIMI_FLUX_DENOMINATOR_SCOPE](docs/AW_M02DQ_KARIMI_FLUX_DENOMINATOR_SCOPE.md) — Fig6 and Eq7–8 conversion of 32.35/7.37 mg/cm²/min to 5.3917/1.2283 g/m²/s, divided by 13.708/7.138 reference flux gives conditional39.33/17.21%. Authors assume entire outer channel area; local fog profile not confirmed. Full output rate4.39× half despite LWF1.92×; no ambient farm yield.
- [AW-M03DU KARIMI_ONSET_DRAINAGE_SCOPE](docs/AW_M03DU_KARIMI_ONSET_DRAINAGE_SCOPE.md) — Fig7 sample300/48 onset35 vs164s, ratio4.686; drainage95.95 vs90.03%, −5.92pp. Source reports ratio of means over three replicates, not average of individual drainage ratios; no actual event-time distribution or absolute net collected water.
- [AW-M04DB KARIMI_CAPILLARY_AND_QUALITY_SCOPE](docs/AW_M04DB_KARIMI_CAPILLARY_AND_QUALITY_SCOPE.md) — Source conclusion dynamic angle83.04–85.62°, capillary-rise/onset correlations R² .9487/.7725 different output, not causal or water-quality evidence. Textile chemical/fiber shedding and microbial panels not retrieved; collection and drainage tests cannot establish safe water. No real use clearance.
- [AW-G03CR KARIMI_MASS_THICKNESS_COST_SCOPE](docs/AW_G03CR_KARIMI_MASS_THICKNESS_COST_SCOPE.md) — Table2 varied harp thickness3.03mm vs Aqlo13.49mm; ratio .2246, areal mass526.1–596.8 vs595.3g/m² gives .884–1.003. Thinner cannot imply proportional material cost, and lab yield is not qualified lifetime volume. Frame, installation, local climate, replacement, operation unknown. No cheapest claim.

## R89 — cylindrical fog brush field, laboratory and lifecycle scope

- [AW-M01DP KANOONI_FIELD_VS_LAB_SCOPE](docs/AW_M01DP_KANOONI_FIELD_VS_LAB_SCOPE.md) — NW Iran field totals type1 315.7 vs Raschel288.9 L/m², +9.28%; aluminum301.2 +4.26%. Authors report p=.873, no significant difference. Type2 lab peak cannot substitute type1 field record; 81 plotted observation days, not annual.
- [AW-M02DR KANOONI_FOG_EFFICIENCY_DENOMINATOR](docs/AW_M02DR_KANOONI_FOG_EFFICIENCY_DENOMINATOR.md) — Table4 47% vs27% same laboratory 3.5m/s; peak about50% vs28% is a different statistic. Methods prose p8 reverses usual numerator/denominator description; do not infer corrected raw mass ratio without paired data. Ratio of reported percentages 1.74 only.
- [AW-M03DV KANOONI_DRAINAGE_VARIATION_SCOPE](docs/AW_M03DV_KANOONI_DRAINAGE_VARIATION_SCOPE.md) — Fig11 labels 1.12 and .23 g/min as fluctuation deltas, not average rates; 4.87× variability cannot mean 4.87× yield. Abstract says no clogging decline but detailed results/conclusion explicitly retain local clogging. Raschel 28→25.7 percentage points; no lifetime degradation estimate.
- [AW-M04DC KANOONI_WATER_QUALITY_BOUNDARY](docs/AW_M04DC_KANOONI_WATER_QUALITY_BOUNDARY.md) — Article discussion notes coating degradation and water-quality concerns; reduced coating reliance does not provide microbial/chemical measurement or acceptance. Raw data by reasonable request, not fetched. No contact authorized. Captured field water is not qualified usable or potable water.
- [AW-G03CS KANOONI_PLATE_ONLY_LIFETIME_TRADEOFF](docs/AW_G03CS_KANOONI_PLATE_ONLY_LIFETIME_TRADEOFF.md) — 2024 source Table4 plate-only price ratio 10, vs field total ratio 1.093; conditional plate cost per same-period collected volume 9.15×. Under constant repeated yields/equal acceptance/other costs omitted, break-even service-life multiple 9.15; not observed lifetime. Frame/storage/transfer and current Thai prices missing; no LCOW/ranking.

R89 correction/extension: AW-M01M already audited this source; 225 observed days include 81 fog days and 34 fog-only; the new dry/quality sensitivity and variability are scope extensions, not independent source evidence. See corrected AW-M01DP/AW-G03CS.

## R90 — cross-study fog prediction: source records, label split, transfer and qualification

- [AW-M01DQ LI_FOG_DATA_PROVENANCE_SCOPE](docs/AW_M01DQ_LI_FOG_DATA_PROVENANCE_SCOPE.md) — Li et al. accepted article, Methods: 829/856 retained, 4 direct and 825 digitized (99.52% of retained), no partially digitized interpolated points retained; 26 passive and one single observation excluded. Records are not distinct field experiments or actual farmer water output. Data rights not inferred from article access.
- [AW-M02DS LI_FOG_LABEL_GRANULARITY_SCOPE](docs/AW_M02DS_LI_FOG_LABEL_GRANULARITY_SCOPE.md) — S2 has 194 indexed records across 11 curves but efficiency reported at curve rather than record resolution; 17.64 records/curve on average does not create independent efficiency labels. Remaining 635 records have voltage-specific efficiency. Preserve label unit and grouped split; no conversion from collection mass to qualified litres.
- [AW-M03DW LI_FOG_TRANSFER_ERROR_SCOPE](docs/AW_M03DW_LI_FOG_TRANSFER_ERROR_SCOPE.md) — Source reports held-out curve error medians 1.98–7.24 pp, cross-study 17.85–52.95 pp. Minimum cross-study divided by maximum held-out curve is 2.47, a range-edge comparison not paired model error. Within-device 0.81–3.23 pp is not new-device validation. No model implementation or device test performed.
- [AW-M04DD LI_FOG_CALIBRATION_SPLIT_SCOPE](docs/AW_M04DD_LI_FOG_CALIBRATION_SPLIT_SCOPE.md) — At 50 target observations source abstract reports leakage-free curve-level median error 3.7–19.6 pp vs optimistic record split 2.8–4.6 pp. Upper-edge difference 15pp, not paired improvement; source data not consistently beneficial; reported predictive interval not independently coverage validated. Efficiency errors provide no intended-use water quality evidence.
- [AW-G03CT LI_FOG_VALIDATION_COST_BOUNDARY](docs/AW_G03CT_LI_FOG_VALIDATION_COST_BOUNDARY.md) — Four study curve counts 10+11+14+8 =43, excluding S2 gives32. Candidate 27→26 pool is not final fold model dimension. Calibration sample count is not measurement labor/time/cost; reported transfer performance cannot establish real farm output or LCOW. No high-voltage engineering recommendation, no real model training.

## R91 — Ghiasi source extension: modeled fog/day eligibility, comparator and cost boundaries

- [AW-M01DR](docs/AW_M01DR_GHIASI_FOG_DAY_MODEL_DENOMINATOR.md) — Table2–4 reconstruct normal annual modeled quantity from daily estimate times fog days. Not direct field capture.
- [AW-M02DT](docs/AW_M02DT_GHIASI_PREREQUISITE_SCOPE.md) — Prerequisite entries reconstruct as haze-day products, not observed additional water or conversion cost. Overlap and energy unknown.
- [AW-M03DX](docs/AW_M03DX_GHIASI_MONTHLY_MEAN_CONFLICT.md) — Table6 printed annual averages 6.5 both literature comparators; unweighted monthly means differ. Unknown weighting, retain printed values, not a corrected source.
- [AW-M04DE](docs/AW_M04DE_GHIASI_SITE_QUALITY_SCOPE.md) — Model annual normal zero and external reported June9.7 L/m²/day differ in study/units; no actual zero or quality inference. Gross collection distinct from qualified water.
- [AW-G03CU](docs/AW_G03CU_GHIASI_HAZE_CONVERSION_COST_SENSITIVITY.md) — Synthetic prerequisite sensitivity: 100% illustrative3660.8 vs 10%581.36 L/m²; no measured volume, energy or total cost. Prior AW-M03L mesh price audit not duplicated.

## R92 — PV rapid-cycling ACFF sorption evidence scope

- [AW-M01DS](docs/AW_M01DS_JIANG_ACFF_DAILY_SCOPE.md) — Publisher preview: 0.96 kg/kg ACFF/day under specified laboratory conditions and 0.50 in January arid-climate mode; conditional ratio 0.521, not same-condition efficiency, and six-day test not annual output.
- [AW-M02DU](docs/AW_M02DU_JIANG_SEC_RECIPROCAL_SCOPE.md) — Reported SEC 2.59 and 4.86 kWh/kg collected water; reciprocal .386 and .206 kg/kWh, 1.876× SEC contrast under different modes and environments. Does not establish complete system power or usable-volume yield.
- [AW-M03DY](docs/AW_M03DY_JIANG_ACFF_CYCLE_TIME_ENERGY_SCOPE.md) — Equal-time adsorption 4.5 h ×4 gives 18 h/day, conditional remaining 6h not confirmed desorption/cooling/idle duration. Products of reported DWP×SEC yield conditional 2.4864 and 2.43 kWh/kg sorbent/day if compatible denominators, not metered full-day energy.
- [AW-M04DF](docs/AW_M04DF_JIANG_PV_FIELD_QUALITY_BOUNDARY.md) — Six outdoor days and PV conversion efficiency exceeding15% reported. Those are window and energy supply evidence, not contaminant measurements or proof of repeatable seasonal water quality; full source and analyte panel not retrieved. No actual potable approval.
- [AW-G03CV](docs/AW_G03CV_JIANG_ENERGY_PAYBACK_LIFECYCLE_SCOPE.md) — Highlights report energy payback6.72 y and lifecycle CO2 reduction35.84 tonnes; energy payback not economic payback or net water cost. Synthetic 5-year life ends before energy payback, 10 years after, not actual service life or carbon model. No source cost ledger or Thai price.

## R93 — Tropical solar glazing actual two-day output and cost formula sensitivity

- [AW-M01DT](docs/AW_M01DT_AL_DUAIS_GLAZING_MEASURED_WINDOW.md) — Kuala Lumpur two field days: glass220/180g, acrylic160/125g. At .36m² plan area dry values .611/.444 kg/m²/day conditional density approximation; dry vs wet22.2% and28.0%, not annual or matched farm yield.
- [AW-M02DV](docs/AW_M02DV_AL_DUAIS_TRANSMISSION_OUTCOME_SCOPE.md) — Source Table2 reported glass82% vs acrylic91% total power transmission, yet glass dry output220 vs160g and inside max56 vs54°C. Transmission alone not net captured energy or causal attribution, no independent full energy balance.
- [AW-M03DZ](docs/AW_M03DZ_AL_DUAIS_RENDERED_FACTOR_CONFLICT.md) — HTML Eq3/5 rendered denominator appears (1+I)^(N−1), whereas conventional annuity denominator (1+I)^N−1 gives $.1798/.3996 per kg on 365 peak days, matching printed $.18/.40. Literal displayed exponent interpretation gives $.1365/.1936; PDF inaccessible, no claim author error resolved; record both.
- [AW-M04DG](docs/AW_M04DG_AL_DUAIS_CAPTURE_QUALITY_SCOPE.md) — 2 kg silica gel each, 5mL cylinder resolution, ratios 0.11/0.08 kg/kg collected dry day not adsorption capacity or net usable; collection measurements do not demonstrate chemistry/microbial acceptance. No quality panel retrieved.
- [AW-G03CW](docs/AW_G03CW_AL_DUAIS_TWO_DAY_COST_SENSITIVITY.md) — Source assumes daily operation and unequal proposed life 10/5 y. Conditional equal two observed days average annual extension yields $.1978/.4486 per kg versus peak-day $.1798/.3996; synthetic 50% qualifying doubles. Not observed annual cost, maintenance, lifetime or water safety; no cheapest claim.

## R94 — TEC portable gross collection, humidifier source and accepted volume sensitivity

- [AW-M01DU](docs/AW_M01DU_HE_TEC_HUMIDITY_GROSS_SCOPE.md) — Fig11 reported 10h gross A/B at60% 85.5/51.3g (+66.67%), at90%245.8/171.4g (+43.41%). Higher relative improvement at60% is lower absolute output, not higher absolute productivity; humidified chamber net ambient source unverified.
- [AW-M02DW](docs/AW_M02DW_HE_TEC_POWER_INPUT_BOUNDARY.md) — Source reported controlled input 52.3W; conditional 10h energy .523kWh, gross SEC6.12 vs2.13kWh/kg for 60/90% A. Humidifier and other auxiliary meter boundary not established; no full-system or net atmospheric SEC.
- [AW-M03EA](docs/AW_M03EA_HE_TEC_STEADY_VS_BATCH_SCOPE.md) — At90% source steady approximate31/25 g/h vs 10h totals245.8/171.4. Naive steady extrapolation 310/250 overstates 10h reported mass by ~26.1/45.9%, not possible daily operation claim. Note startup retention vs collected water.
- [AW-M04DH](docs/AW_M04DH_HE_TEC_HUMIDIFIER_QUALITY_SCOPE.md) — Humidifier added moisture before cooling; captured mass is not demonstrated net water from ambient air. Scale accuracy and RH accuracy are not chemical/microbial quality. No source-water inventory, qualified collection or potability panel retrieved.
- [AW-G03CX](docs/AW_G03CX_HE_TEC_CONDITIONAL_COST_REVERSAL.md) — If equal full cost and known net volume only hypothetically, A gross ratios1.667/1.434, but with synthetic 50% usable A vs100% B ratios .833/.717 reverse cost-per-usable-volume ordering. No actual fractions, paid costs, humidifier source balance or lifecycle LCOW; no cheapest claim.

## R95 — matched-use indoor TEC source (2026-12-30)
- [AW-M01DV](docs/AW_M01DV_KIM_INDOOR_OBSERVED_WINDOW.md) — 2019 paired-observation count 66, mean 35.38 mL/day and measured 2.335 L agree within rounding. The 155 calendar days span a longer interval; observation count/calendar days ≈42.6%, not a full-period recovery denominator. Mean×155 gives hypothetical 5.4839 L, not reported supply or new net water.
- [AW-M02DX](docs/AW_M02DX_KIM_SUPPLEMENTAL_MATCHED_ENERGY.md) — Table 5 supplemental 2026 Days2–4 rounded normalized means sum to 81.20 mL and 1.890 kWh per unit; ratio23.27586 kWh/L close to reported pooled23.27. Day1 electricity incomplete: including its water alone yields invalid16.54. Separate test cannot assign measured energy to cultivation in 2019.
- [AW-M03EB](docs/AW_M03EB_KIM_FRESH_DRY_GROWTH_SCOPE.md) — Tables2–3: root fresh differences +23.07 and +2.80g have adjusted p=.027/.014; dry differences +2.38 and −.11g adjusted p=1 both. Hedera root sample 8/arm vs 10 nominal. Fresh weight response is not established dry biomass gain, equivalence, field crop yield or water demand fulfilled.
- [AW-M04DI](docs/AW_M04DI_KIM_QUALITY_EXCLUDED_REPLICATE.md) — Table1 one widely discrepant observation omitted for TOC/K (2/3 retained); lower mean EC .02 vs .12 dS/m does not establish broad chemical/microbial safety. K nondetect in retained two is not three zeros. Separate 2018 coliform check not evidence for 2019; no long-term or potable clearance.
- [AW-G03CY](docs/AW_G03CY_KIM_MATCHED_COST_UTILIZATION_SCOPE.md) — At explicitly fictional unit tariff=1, 2026 gross SEC yields electricity-only 23.27 units/L; hypothetical half qualified volume doubles to46.54; zero qualified volume undefined. Incremental dehumidification recovery energy, actual paid tariff, plant demand, device lifetime, net intake and usable water not measured together. No actual LCOW.

## R96 — Matehuala modeled cost and evidence boundaries (2026-12-30)
- [AW-M01DW](docs/AW_M01DW_MENDOZA_MODELED_SEASON_YIELD.md) — Model tables4/6: January 25%-case min full/quarter 3.56/0.89 L/day. August 75%-case max full/quarter18.19/4.54, not 3.9 quarter peak; 3.90 appears September. Abstract narrative lower August endpoint 3.9 not reconciled to table. Ratios vary across simultaneously different scenario parameters, no measured season harvest.
- [AW-M02DY](docs/AW_M02DY_MENDOZA_PSH_COMPRESSOR_SCOPE.md) — Conditional compressor-only arithmetic, Table2 and modeled PSH Jan4.08/Aug7.29: 4.65528/8.31789 kWh; with selected modeled low/high yields gives SEC1.30766/.45728. Not measured energy, PV delivery, auxiliary load or full system. Power W is not energy kWh without time.
- [AW-M03EC](docs/AW_M03EC_MENDOZA_MODEL_LINEAR_SIZE_SCOPE.md) — The three modeled sizes use power ratios 4:2:1 and January min25 yields 4:2:1; their conditional SEC identical by construction. August selected 75% case differs only rounding. This is not experimentally measured economy of scale or real part-load/auxiliary efficiency.
- [AW-M04DJ](docs/AW_M04DJ_MENDOZA_MINING_WATER_QUALITY_SCOPE.md) — Source discusses mining-region background, no exact local airborne arsenic data, cites prior other-place condensate and rainwater numbers. Those are not local AWG condensate results, no direct chemistry/microbiology or use clearance. No present compliance assessment.
- [AW-G03CZ](docs/AW_G03CZ_MENDOZA_TARIFF_PERIOD_COST_SCOPE.md) — Historical paper gives grid tariff tiers .062/.077/.221 USD/kWh and quoted .0093–.038 USD/L, despite PV scenario and Section3.3 Jan/Feb wording vs abstract Jan/Aug. Conditional selected compressor-hours model yields August .02835/.03521/.10106 and January .08108/.10069/.28899 USD/L, not reproduction of Fig10. Exact billed energy/tier/time and LCOW missing; no current pricing.

## R97 — measured Dubai ten-day integrated AWG and separate annual model (2026-12-30)
- [AW-M01DX](docs/AW_M01DX_CATTANI_DUBAI_MEASURED_POOLED_SCOPE.md) — Ten December 2017 measured daily pairs (Table3) total13,965 L and8,231 kWh, pooled SEC .589402 versus unweighted mean daily .602870. Observed water delivered by meter in integrated plant, not demonstrated year or agricultural site output. Avoid averaging ratios as pooled service cost.
- [AW-M02DZ](docs/AW_M02DZ_CATTANI_TREATMENT_WET_BOUNDARY.md) — Source deducts average24 kWh/day treatment to calculate WET, not whole-system consumption. Conditional 10-day arithmetic .572216 vs full .589402 kWh/L; WET1.19419 vs1.15937 using 1kg/L and source2460kJ/kg. WET not economic efficiency or actual separate daily meter evidence.
- [AW-M03ED](docs/AW_M03ED_CATTANI_ANNUALIZATION_CONFLICT.md) — Section5.3 projects1585 L/day and 120h downtime; conditional 360d→570600L, close to later 570614.8 and Table4; earlier prose825543.5 L differs254928.7. Preserve both source values as unresolved scope conflict, not a measured full-year outcome; daily model tuned on ten days.
- [AW-M04DK](docs/AW_M04DK_CATTANI_TREATMENT_DELIVERY_SCOPE.md) — Article describes treatment, water meter and delivery to dispenser during trial; water-quality claims refer to earlier same-machine separate study. Table3 does not show paired microbial/chemical results or actual recipient consumption. No portable potability, farm suitability or site quality authorization.
- [AW-G03DA](docs/AW_G03DA_CATTANI_COPRODUCT_FINANCIAL_SCOPE.md) — Eq1 rendered division yields2058.17, but source result1008.5 matches multiplication; retain conflict and don't choose mechanism. Table4 net157748 includes co-product savings; Table5 replacement1461 yields156287; setting heating/cooling credits zero while holding fictional modeled water credit/cost gives46238 EUR/year, not actual price or savings. Whole service costs and qualified volume needed.

## R98 — Orangeburg commercial AWG limited-window source audit (2026-12-30)
- [AW-M01DY](docs/AW_M01DY_HAMIDI_AWG1_TIME_WINDOW.md) — Table1 reports 2510mL and 8.33 time label (July16), prose 8h33 (July10). If decimal hours,301.32mL/h; if 8h33,293.57; latter close slope295. Neither validates daily extrapolation7500, and date conflict retained. Measured limited window only.
- [AW-M02EA](docs/AW_M02EA_HAMIDI_BATTERY_STATE_ENERGY_SCOPE.md) — Table1 100→18% implies82-point SOC drop vs prose81%. If nominal2048 represents Wh (paper prints W), conditional battery-based SEC .66907 vs .66091 kWh/L. SOC×nominal capacity is not metered wall input; charger/conversion/storage losses and usable water unknown.
- [AW-M03EE](docs/AW_M03EE_HAMIDI_AWG2_TIME_AND_SLOPE_SCOPE.md) — Experiment5 date/time table14:13→16:55 and 2¾h notation vs prose3h45; conditional 209.09/153.33mL/h, neither printed178. Experiment7 748mL in3h34 or clock3h38 gives209.72/205.87 vs regression slope226; slope not endpoint/time. Retain unequal intervals; no inferred performance improvement.
- [AW-M04DL](docs/AW_M04DL_HAMIDI_PRETREATMENT_STAGE_SCOPE.md) — AWG2 experiment1 collected725mL upstream of filtration/sanitizing, while device features do not establish assay outcome. Compare metered stage, mass loss, chemistry and microbial result independently; no safe drinking, farm yield or matched accepted comparator.
- [AW-G03DB](docs/AW_G03DB_HAMIDI_COST_RATE_UNIT_CONFLICT.md) — If reported slopes 295/201 and226/555 share time and W→Wh accounting, yields1.46766/.40721 mL/Wh, hypothetical source price .12USD/kWh gives .08176/.29469 USD/L. Abstract1.56/.42 and .077/.29 are distinct reported aggregates; Exp7 .46 implies .26087 vs reported .34. No actual tariff, matched grid meter, capital or usable water LCOW.

## R99 — pilot-scale coastal/desert imputation and usable-cost boundaries (2026-12-30)
- [AW-M01DZ](docs/AW_M01DZ_ABDELWADOOD_IMPUTATION_DENOMINATOR.md) — §3.1 approximately26k timestamp entries, ~21.5k confident estimates and ~4k fallback. Conditional estimate-based share84.31% matches reported ~84%; dividing by entries gives82.69%, residual~500 not established missing or measured because entries and estimates differ. Preserve imputation flags; no measured-data fraction inferred.
- [AW-M02EB](docs/AW_M02EB_ABDELWADOOD_WINTER_PAIRED_SCOPE.md) — §3.2 winter average coastal80 L/h and desert95 L/h, both55kW average; conditional ratio .6875/.578947 kWh/L only if matched period and same weighting. Full skid includes treatment/auxiliaries, some performance channels site-imputed, raw paired records on request not retrieved; no actual annual ratio.
- [AW-M03EF](docs/AW_M03EF_ABDELWADOOD_NAMEPLATE_AVAILABILITY.md) — Two machines each nominal5000L/day; coastal seasonal75–100L/h and desert70–125 reported with reconstruction. Conditional continuous 24h1800–2400/1680–3000, not actual days. Hypothetical half availability cuts peak3000→1500. Source downtime remains in reliability accounting and non-operating segments excluded from yield/SEC; no actual capacity factor here.
- [AW-M04DM](docs/AW_M04DM_ABDELWADOOD_QUALITY_IMPUTATION_SCOPE.md) — §2.1–2.3 net product metric and whole-skid power declared; no separately instrumented gross condensate. Sampling pre/post treatment and metals/microbial indicators reported, some quality outputs reconstructed. Full quality results and independent acceptance not acquired; reconstructed quality cannot certify sampled lot or farm/potable use.
- [AW-G03DC](docs/AW_G03DC_ABDELWADOOD_QUALIFIED_COST_REVERSAL.md) — At explicitly synthetic equal tariff1 and full capture qualified, conditional desert .579 vs coastal .688 units/L from ratio of reported winter averages. If half desert volume qualified, 1.158 vs .688 reverses ranking. Real acceptance, lifetime, downtime, capital and paid costs unknown; no actual LCOW or transfer to Thai site.


### R100 — Kutlu et al. compact VCC (2026-12-31 ICT)
- [AW-M01EA KUTLU_PAIRED_WINDOW](docs/AW_M01EA_KUTLU_PAIRED_WINDOW.md) — Table1 three tests; pooled 24.84/23.4 L differs from unweighted average of row SEC. Distinct 36/24/24h profiles; not annual output.
- [AW-M02EC KUTLU_COMPONENT_BOUNDARY](docs/AW_M02EC_KUTLU_COMPONENT_BOUNDARY.md) — Table1 device energy differs from §3.2 compressor-only model. Synthetic additional loads can reverse a compressor-only ranking; no measured fan or auxiliary energy.
- [AW-M03EG KUTLU_VALIDATION_SCOPE](docs/AW_M03EG_KUTLU_VALIDATION_SCOPE.md) — §3.1 cumulative model result 6% lower; instantaneous condensation reconstructed, not directly measured; no formal uncertainty or heat-rate closure. Toy equal cumulative bias allows incompatible timing.
- [AW-M04DN KUTLU_COLLECTED_QUALITY_SCOPE](docs/AW_M04DN_KUTLU_COLLECTED_QUALITY_SCOPE.md) — No independent water-quality data established from Table1 or declarations. Collected volume is not qualified irrigation or drinking water; half-volume is synthetic only.
- [AW-G03DD KUTLU_COST_QUALIFIED_REVERSAL](docs/AW_G03DD_KUTLU_COST_QUALIFIED_REVERSAL.md) — §3.3 illustrative tariff, excludes equipment, maintenance, treatment, storage and distribution; using unrounded Table1 ratios. Synthetic qualification reverses outdoor/indoor energy-only ranking; no actual paid rates or LCOW.


### R101 — Li et al. model/component boundary (2026-12-31 ICT)
- [AW-M01EB LI_MOF_COMPONENT_SYSTEM_SCOPE](docs/AW_M01EB_LI_MOF_COMPONENT_SYSTEM_SCOPE.md) — §2.1 physical component not integrated system, 80°C simulation beyond tested 70°C; 1.989/1.29=1.542 not doubling. No system field yield.
- [AW-M02ED LI_MOF_AUXILIARY_BOUNDARY](docs/AW_M02ED_LI_MOF_AUXILIARY_BOUNDARY.md) — §3.3.2 auxiliary electricity only, not total energy of PV/T heat, fans, pumps and water treatment; 1.71/4.04 gives 57.67% rather than approximate 50%. Yield difference .2 modeled.
- [AW-M03EH LI_MOF_CYCLE_DENOMINATOR](docs/AW_M03EH_LI_MOF_CYCLE_DENOMINATOR.md) — §3.3 reports 8–9/module/48h; Table1 labels 8–9/day. Both modules per day could reconcile but table scope ambiguous. No independent actual cycle log.
- [AW-M04DO LI_MOF_CHROMIUM_QUALITY_SCOPE](docs/AW_M04DO_LI_MOF_CHROMIUM_QUALITY_SCOPE.md) — §3.4 roof projection 35–40 kg/day not safety clearance; conditional 20×1.653–1.989 =33.06–39.78, scope not necessarily roof area. §4 authors identify chromium contamination risk; no actual field water-quality evidence or material handling advice.
- [AW-G03DE LI_MOF_COST_ASSUMPTION_SCOPE](docs/AW_G03DE_LI_MOF_COST_ASSUMPTION_SCOPE.md) — §3.3.2 preliminary estimate assumes 10y lifetime, 1m² and 20% capacity; conditional half qualified doubles cost before treatment. No realized LCOW or actual paid costs.


### R102 — Lin et al. fog chamber (2026-12-31 ICT)
- [AW-M01EC LIN_FOG_CHAMBER_SOURCE_SCOPE](docs/AW_M01EC_LIN_FOG_CHAMBER_SOURCE_SCOPE.md) — §2.1/2.3 artificial fog from humidifier; conditional sample mass under footprint normalization only, not reported captured mass or measured fog stream fraction. Two-hour trial not ambient field yield.
- [AW-M02EE LIN_FOG_ENERGY_SYSTEM_SCOPE](docs/AW_M02EE_LIN_FOG_ENERGY_SYSTEM_SCOPE.md) — Fog source fed by a commercial humidifier; generation power/useful water not measured. Hypothetical 1Wh per .75mL ≈1.333kWh/L only demonstrates energy-boundary sensitivity; no actual power metric or protocol.
- [AW-M03EI LIN_FOG_RANKING_AREA_SCOPE](docs/AW_M03EI_LIN_FOG_RANKING_AREA_SCOPE.md) — Figures7/10/13 source rates best 364.5/341.6/366.2; conclusion says bump highest; five-point numerical 0.47% higher, no infer statistical superiority. Table1 total areas give alternative mass if used as rate basis, footprint vs total denominator held.
- [AW-M04DP LIN_FOG_QUALITY_AGING_SCOPE](docs/AW_M04DP_LIN_FOG_QUALITY_AGING_SCOPE.md) — §3.1 treated PC contact angle 3.2→18.4 at day1 and ~25 later, not same-period water rate/durability. Artificial fog and visual tests not full water chemistry or microbial assay. No drinking/irrigation qualification.
- [AW-G03DF LIN_FOG_CONDITIONAL_COST_REVERSAL](docs/AW_G03DF_LIN_FOG_CONDITIONAL_COST_REVERSAL.md) — No actual capital/lifetime/paid cost. Synthetic equal duration and qualified fraction with five-point cost +1% reverses tiny gross-rate advantage. Conditional one-index ratio only, not LCOW or recommendation.
- [Prior source correction](docs/AW_R102_LEE_MICROBEAD_CORRECTION_SCOPE.md): acknowledgment only, no numerical change.


### R103 — Rafat et al. material uptake vs integrated water (2026-12-31 ICT)
- [AW-M01ED RAFAT_COATING_UPTAKE_SCOPE](docs/AW_M01ED_RAFAT_COATING_UPTAKE_SCOPE.md) — Abstract reports doubling 1.12/.56 g/g but §3.3 coated .04–.18 g/g vs external commercial .25; these cannot be assumed same single-cycle endpoint. 2× abstract arithmetic does not imply liquid collection or uniform superiority; raw matched basis not established.
- [AW-M02EF RAFAT_REGENERATION_ENERGY_SCOPE](docs/AW_M02EF_RAFAT_REGENERATION_ENERGY_SCOPE.md) — §3.1 bead adsorption7h, desorption under1h; conditional no-overhead 8h bound not integrated duty or actual three cycles/day. Temperature proxy, not verified whole energy, water or SEC.
- [AW-M03EJ RAFAT_MASS_WINDOW_SCOPE](docs/AW_M03EJ_RAFAT_MASS_WINDOW_SCOPE.md) — §2 different loaded masses; §4 50–80% lower uptake per mass powder, conditional 10–25% total water uptake given 5g vs10g, not independent collected mass. §3.3 loaded ranges differ by scope; tests months apart under variable conditions not matched lifetime degradation.
- [AW-M04DQ RAFAT_QUALITY_COBALT_SCOPE](docs/AW_M04DQ_RAFAT_QUALITY_COBALT_SCOPE.md) — §2 manufacturer describes blue gel cobalt chloride indicator; material composition not measured leachate or liquid safety panel. Hold quality, no consumption advice or material procedures.
- [AW-G03DG RAFAT_CONDITIONAL_SYSTEM_COST_SCOPE](docs/AW_G03DG_RAFAT_CONDITIONAL_SYSTEM_COST_SCOPE.md) — Abstract mass uptake twice; synthetic capture/recovery .2 vs .8 reverses hypothetical usable-water ranking. Not measured recovery or cost. §4 lifecycle analysis future; no actual accepted output or paid LCOW.


### R104 — Zhou et al. calculated/observed source scope (2026-12-31 ICT)
- [AW-M01EE ZHOU_MEASURED_MODEL_MATCH_SCOPE](docs/AW_M01EE_ZHOU_MEASURED_MODEL_MATCH_SCOPE.md) — §2.3 measured mean61.5 kg/h vs computed62.1, conditional relative difference0.9756%, not independent model validation across environments. Heater and circulating airflow inferred from limited data. No annual yield.
- [AW-M02EG ZHOU_HEATER_COMPRESSOR_SCOPE](docs/AW_M02EG_ZHOU_HEATER_COMPRESSOR_SCOPE.md) — Eq6 and Appendix A example uses heater+compressor not cooling capacity; 0.27017 kg/kWh rounds .27, substituting cooling capacity gives .18592. Fan/aux not identified in Eq6; not measured entire device SEC.
- [AW-M03EK ZHOU_RENDERED_UNIT_SCOPE](docs/AW_M03EK_ZHOU_RENDERED_UNIT_SCOPE.md) — Eq2 rendered divisor3600 but definitions Q m³/h and d g/kg imply divisor1000 for kg/h; if alternative units apply, implementation unspecified. Conditional 3.6 factor, not claim reported model values wrong. No software/raw matched units.
- [AW-M04DR ZHOU_CONDENSATE_QUALITY_SCOPE](docs/AW_M04DR_ZHOU_CONDENSATE_QUALITY_SCOPE.md) — Measured condensate mass rate does not establish qualified irrigation or drinking water. Conditional unit density1kg/L only. No complete chemical or microbial panel established in source scope.
- [AW-G03DH ZHOU_ECONOMIC_MODE_QUALIFIED_COST_SCOPE](docs/AW_G03DH_ZHOU_ECONOMIC_MODE_QUALIFIED_COST_SCOPE.md) — Appendix B modeled powerful-vs-economic scope (reported rotation variable, no operational recommendation). Higher modeled gross production can rank lower under synthetic .9 vs1 qualification; no actual cost, acceptance or implementation.


### R105 — LaRocco et al. elastocaloric versus wheel short trials (2026-12-31 ICT)
- [AW-M01EF LAROCCO_VOLUME_EFFICIENCY_SCOPE](docs/AW_M01EF_LAROCCO_VOLUME_EFFICIENCY_SCOPE.md) — §3.2/3.3 reported 15.67 vs9mL in half hour, NiTi absolute smaller but per Wh higher 0.18/.1567≈1.149. Abstract more water refers energy-normalized not absolute. Three trials high RH, no annual output.
- [AW-M02EH LAROCCO_ENERGY_DENOMINATOR_SCOPE](docs/AW_M02EH_LAROCCO_ENERGY_DENOMINATOR_SCOPE.md) — Ratios of reported means imply100 and50Wh, not independently observed integrals; printed power184.8 highest and197.54 average wording, constant half-hour products92.4/98.77 differ. Raw matched timeseries and aggregation needed, no measured SEC reasserted.
- [AW-M03EL LAROCCO_SHORT_TRIAL_SCOPE](docs/AW_M03EL_LAROCCO_SHORT_TRIAL_SCOPE.md) — §4 high99.9% RH ideal, 3×30min≠continuous lifetime, raw data repository listed MIT at root but data folder unopened; no actual fatigue/lifetime or artifact-specific rights. No mechanical procedures.
- [AW-M04DS LAROCCO_QUALITY_CHAMBER_SCOPE](docs/AW_M04DS_LAROCCO_QUALITY_CHAMBER_SCOPE.md) — Chamber continuously humidified per linked authors repository; condensate collection neither independent atmospheric net yield nor potability. No chemical/microbial assay established in reported experiment.
- [AW-G03DI LAROCCO_QUALIFIED_ENERGY_COST_REVERSAL](docs/AW_G03DI_LAROCCO_QUALIFIED_ENERGY_COST_REVERSAL.md) — Unit identity mL/Wh=L/kWh; conditional inverse SEC6.38 vs5.56, hypothetical 80% qualification NiTi raises6.94 and reverses order. No paid costs, source energy or usable volume.


### R106 — Singh et al. Dhanbad dew, abstract scope (2026-12-31 ICT)
- [AW-M01EG SINGH_DHANBAD_DEW_SAMPLE_SCOPE](docs/AW_M01EG_SINGH_DHANBAD_DEW_SAMPLE_SCOPE.md) — Author abstract winter study 30 samples, mean0.13 L/m². A hypothetical sample-per-distinct-equal-area-event sum3.9L/m² is not measured total, duration or nights; full source held.
- [AW-M02EI SINGH_DHANBAD_ENERGY_SCOPE](docs/AW_M02EI_SINGH_DHANBAD_ENERGY_SCOPE.md) — Passive radiative mechanism described; pumping, cleaning/collection/treatment loads not quantified. Synthetic 0.01 kWh /0.13L only illustrates denominator, not source energy or field SEC.
- [AW-M03EM SINGH_DHANBAD_EXPOSURE_SCOPE](docs/AW_M03EM_SINGH_DHANBAD_EXPOSURE_SCOPE.md) — Sample count is not necessarily distinct exposure nights. Synthetic same collected per equal-area-event sum under 30 or 60 exposures differs by factor2; no annualization or geographic transfer.
- [AW-M04DT SINGH_DHANBAD_ION_SCOPE](docs/AW_M04DT_SINGH_DHANBAD_ION_SCOPE.md) — Author abstract pH7–8.7, mean sulfate0.55 and nitrate0.03 meq/L. Conditional equivalent mass conversion sulfate26.4165 mg/L, nitrate1.86 mg/L as ion, not nitrate-N. Dew ionic burden higher than rain reported; no matched rain concentrations or full chemical/microbial assay. pH/ion snapshots not drinking clearance.
- [AW-G03DJ SINGH_DHANBAD_QUALIFIED_COST_SCOPE](docs/AW_G03DJ_SINGH_DHANBAD_QUALIFIED_COST_SCOPE.md) — Abstract does not report paid lifecycle costs. Toy fixed cost per area/event with half accepted doubles per qualified-volume index; no actual USD/THB or LCOW.


### R107 — Malik et al. field dew versus chamber runoff (2026-12-31 ICT)
- [AW-M01EH MALIK_DEW_FIELD_REFERENCE_SCOPE](docs/AW_M01EH_MALIK_DEW_FIELD_REFERENCE_SCOPE.md) — 10 selected dewy nights, Fig12 formed/harvested surface water means stem+spine .174, spine .173, stem .171, flat .164 L/m²; relative combined vs flat6.10%, vs spine0.58%, not statistical significance or actual runoff/annual yield.
- [AW-M02EJ MALIK_DEW_ENERGY_BOUNDARY](docs/AW_M02EJ_MALIK_DEW_ENERGY_BOUNDARY.md) — Methods distinguish chamber ice-pack active cooling from outdoor night sky. Ice-pack recharge not measured in source; no passive zero-energy or chamber-to-field combined SEC claim. Synthetic energy only.
- [AW-M03EN MALIK_DEW_CONTROL_RATIO_CONFLICT](docs/AW_M03EN_MALIK_DEW_CONTROL_RATIO_CONFLICT.md) — Abstract stem ratio1.02 vs body stem1.054 (round1.05), body flat1.016 rounds1.02. Preserve wording difference; average ratio versus separate means not interchangeable. No silent emendation or raw paired rows.
- [AW-M04DU MALIK_DEW_RUNOFF_QUALITY_SCOPE](docs/AW_M04DU_MALIK_DEW_RUNOFF_QUALITY_SCOPE.md) — Table1 collection after horizontal harvesting 10/15min and reported run-off range46–59% represent distinct chamber collection methods, not paired field collection. No actual matched outdoor runoff or safety panel.
- [AW-G03DK MALIK_DEW_QUALIFICATION_RANKING_SCOPE](docs/AW_G03DK_MALIK_DEW_QUALIFICATION_RANKING_SCOPE.md) — Synthetic recovery fractions within reported chamber range applied only as counterexample, not matched field data. Higher surface dew .174 vs .164 can reverse delivered yield .08004 vs .09676. No measured accepted-water costs or suitability.


### R108 — Almasarani et al. CaCl2 simulation scope (2026-12-31 ICT)
- [AW-M01EI ALMASARANI_SORPTION_COLLECTION_SCOPE](docs/AW_M01EI_ALMASARANI_SORPTION_COLLECTION_SCOPE.md) — Section 7 fall simulation 370 mL/day per kg CaCl2 per m² assumes complete condensation; half recovery would yield 185 mL conditionally, not measured.
- [AW-M02EK ALMASARANI_ENERGY_BOUNDARY](docs/AW_M02EK_ALMASARANI_ENERGY_BOUNDARY.md) — Sections 5–6 distinguish empirical and PDE fit MAEs; desorption PDE/empirical ratio 7.32/3.56≈2.056. Fit error is not energy use or uncertainty for produced water.
- [AW-M03EO ALMASARANI_AREA_MASS_NORMALIZATION](docs/AW_M03EO_ALMASARANI_AREA_MASS_NORMALIZATION.md) — Section 7 Fig19 same salt mass modeled 2160 vs 630 mL with differing area. Total ratio24/7, per-area ratio8/7. Neither demonstrates real scale-up or observed productivity.
- [AW-M04DV ALMASARANI_QUALITY_SCOPE](docs/AW_M04DV_ALMASARANI_QUALITY_SCOPE.md) — Conclusion reports open-system water-mass experiments and ±3.5% measurement uncertainty, not a condensate quality panel. Salt carryover and microbial safety remain unknown.
- [AW-G03DL ALMASARANI_LCOW_RANKING_SCOPE](docs/AW_G03DL_ALMASARANI_LCOW_RANKING_SCOPE.md) — Adverse toy recovery scenario reverses the larger simulated sorption yield (432 < 504 mL), even before CAPEX/OPEX; not actual recovery, water quality or cost. Exact same source and different area remain scoped.


### R109 — Campos et al. hydrocell pilot scope (2026-12-31 ICT)
- [AW-M01EJ CAMPOS_HYDROCELL_PILOT_SCOPE](docs/AW_M01EJ_CAMPOS_HYDROCELL_PILOT_SCOPE.md) — Publisher indexed primary text reports 79 measurement days, 5.6±1.0 L/day mean, and lab uptake .64/.82 g/g at 50/80% RH after42h. Multiplication by79 gives442.4 L conditionally, not actual total or dry-climate performance.
- [AW-M02EL CAMPOS_HYDROCELL_DESORPTION_ENERGY_SCOPE](docs/AW_M02EL_CAMPOS_HYDROCELL_DESORPTION_ENERGY_SCOPE.md) — Reported desorption-only electrical SEC .99±.27 kWh/L; product of separate means 5.544 kWh is conditional, not a paired mean; zero grid during solar periods is not zero total energy. No whole-cycle boundary.
- [AW-M03EP CAMPOS_HYDROCELL_ASSEMBLY_SCOPE](docs/AW_M03EP_CAMPOS_HYDROCELL_ASSEMBLY_SCOPE.md) — Narrative five assemblies vs Fig12 groups A–G, no group roster or raw daily data retrieved; separate reported 12.5/15 kg sorbent mass ratio1.2, not comparative measured per-kg output. Do not infer seven independent assemblies.
- [AW-M04DW CAMPOS_HYDROCELL_QUALITY_SCOPE](docs/AW_M04DW_CAMPOS_HYDROCELL_QUALITY_SCOPE.md) — Source authors report condensate conductivity below 2 µS/cm and ion/metal analysis under Brazilian rules; full analyte rows, microbial panel and independent site safety not retrieved. The report is not portable potable clearance.
- [AW-G03DM CAMPOS_HYDROCELL_QUALIFIED_COST_SCOPE](docs/AW_G03DM_CAMPOS_HYDROCELL_QUALIFIED_COST_SCOPE.md) — Illustrative 75% accepted fraction increases desorption-only raw SEC .99 to1.32 kWh/qualified L, not observed fraction or full cost. Source long-term forecasts are not lifetime measurements; paid cost and actual whole-cycle LCOW held.


### R110 — Campos et al. article-in-press source and projections (2026-12-31 ICT)
- [AW-M01EK CAMPOS_HYDROCELL_PDF_ASSEMBLY_SCOPE](docs/AW_M01EK_CAMPOS_HYDROCELL_PDF_ASSEMBLY_SCOPE.md) — Article-in-press p1 confirms all four authors and CC BY4.0. Body separately states five pilot assemblies and seven parallel units in staggered configuration (1+6). This contextualizes A–G figure labels, but does not establish measurement roster or independent samples; no forced reconciliation.
- [AW-M02EM CAMPOS_HYDROCELL_TIME_POWER_SCOPE](docs/AW_M02EM_CAMPOS_HYDROCELL_TIME_POWER_SCOPE.md) — PDF confirms12h adsorption+6h desorption, leaving six hours in nominal 24h not assigned by that description. Four 580W nameplates total2.32kW, not energy; reported solar intervals not actual total kWh or whole-cycle measurement.
- [AW-M03EQ CAMPOS_HYDROCELL_LIFETIME_PROJECTION_SCOPE](docs/AW_M03EQ_CAMPOS_HYDROCELL_LIFETIME_PROJECTION_SCOPE.md) — PDF reports concentration measure0.09 mg/L NH3 after one year and estimated service beyond2500 cycles; at stipulated one cycle/day,2500 days conditional, not observed durability or total nitrogen mass. 79 pilot days cannot be equated to completed cycles.
- [AW-M04DX CAMPOS_HYDROCELL_PDF_QUALITY_SCOPE](docs/AW_M04DX_CAMPOS_HYDROCELL_PDF_QUALITY_SCOPE.md) — PDF authors report ammonia average0.09 mg/L; if expressed as NH3 mass, conditional nitrogen equivalent0.0741 mg/L, not verified NH3-N reporting. Other organics reported below detection, not confirmed zero. Full microbial panel and local safe-use clearance absent.
- [AW-G03DN CAMPOS_HYDROCELL_SCALING_COST_SCOPE](docs/AW_G03DN_CAMPOS_HYDROCELL_SCALING_COST_SCOPE.md) — PDF projects1000×6=6000 L/day, not observed plant output; E-factor0.056 conditional on ammonia recovery is a waste metric, not a cost. CAPEX/OPEX, actual shared energy/maintenance and qualified LCOW remain unresolved.


### R111 — Khalifa et al. alginate/gum arabic source and statistical scope (2026-12-31 ICT)
- [AW-M01EL KHALIFA_AEROGEL_TWO_BATCH_SCOPE](docs/AW_M01EL_KHALIFA_AEROGEL_TWO_BATCH_SCOPE.md) — Sections2.9/3.7 explicitly distinguish two-batch24h cycle and equilibrium adsorption. 2.05/(2×1.41)≈72.7% assumes both reached equilibrium; authors exclude it from demonstrated recovery. Single-batch division 145.4% is invalid. Missing paired masses, no actual recovery.
- [AW-M02EN KHALIFA_AEROGEL_TEMPERATURE_ENERGY_SCOPE](docs/AW_M02EN_KHALIFA_AEROGEL_TEMPERATURE_ENERGY_SCOPE.md) — Section3.6 Table5 70/80/90°C numerical means1.56/.712/1.55 L/kg; 80/70≈.4564, nonmonotonic, not optimum. Authors explicitly hold Tukey/ANOVA; actual paired energy and water mass absent, no energy ranking inferred.
- [AW-M03ER KHALIFA_AEROGEL_ANOVA_CONSISTENCY_SCOPE](docs/AW_M03ER_KHALIFA_AEROGEL_ANOVA_CONSISTENCY_SCOPE.md) — Tables3–6: printed RH summary reconstructs SS3.887657 and within .0168. Temperature summary reconstructs between3.58756 vs printed3.978, within .0446 matches, conditional F193.05 vs printed214.06. Rounded means not raw replicates; discrepancy held, no new inference, aligns author warning.
- [AW-M04DY KHALIFA_AEROGEL_SALT_RETENTION_SCOPE](docs/AW_M04DY_KHALIFA_AEROGEL_SALT_RETENTION_SCOPE.md) — Table10 cycle1 .982 and cycle50 .946 ratio96.334%; authors flag provisional constant SD; mass gain of n3 specimens does not chemically identify salt. Capacity retention does not prove no leakage or potable water; calcium/chloride and microbiology unknown.
- [AW-G03DO KHALIFA_AEROGEL_DESERTFOG_SCOPE](docs/AW_G03DO_KHALIFA_AEROGEL_DESERTFOG_SCOPE.md) — Paper explicitly says integrated solar/AI/IoT DesertFog is conceptual, not demonstrated. Toy half-qualified yield1.025 L/kg/cycle, not measured. No whole-cycle energy, material cost, actual qualified output or LCOW.


### R112 — Khalifa et al. rounding-robust variance and recovery scope (2026-12-31 ICT)
- [AW-M01EM KHALIFA_AEROGEL_MATRIX_SCOPE](docs/AW_M01EM_KHALIFA_AEROGEL_MATRIX_SCOPE.md) — Table5/Table8 observed summary and Table9 combined response matrix differ 60°C 1.19 vs1.17 and 70°C1.56 vs1.52 at60%RH. Ordinary ±.005 displayed-rounding intervals disjoint for both; matrix/model and observed summary not interchangeable. No raw independent matched data.
- [AW-M02EO KHALIFA_AEROGEL_CAPTION_ENERGY_SCOPE](docs/AW_M02EO_KHALIFA_AEROGEL_CAPTION_ENERGY_SCOPE.md) — Fig8 caption highlights model-predicted peak80°C (75–85°C), §3.11/Table8 observed numerical peak70°C at60%RH. Ratio2.19 observed means does not establish lower energy or field optimum; caption and observed results separately scoped.
- [AW-M03ES KHALIFA_AEROGEL_ROUNDING_SS_BOUND](docs/AW_M03ES_KHALIFA_AEROGEL_ROUNDING_SS_BOUND.md) — Table5 mean precision box: each 2-decimal value±.005, .712±.0005, n=3 equal groups. Between SS is convex, maximum over 64 vertices =29234285/8000000=3.654285625 < printed3.978. Thus rounding under this explicit model cannot close discrepancy; no guessed correction/raw p-value.
- [AW-M04DZ KHALIFA_AEROGEL_CYCLE_ROUNDING_SCOPE](docs/AW_M04DZ_KHALIFA_AEROGEL_CYCLE_ROUNDING_SCOPE.md) — Table10 cycle2/3 same rounded .983, labels100.1/100.0. With ±.0005 rounded means, both printed percentages can be compatible (lower ratio100%, upper~100.204%). Repeated provisional SD not verified, no chemical salt retention or safety inference.
- [AW-G03DP KHALIFA_AEROGEL_PAIRED_RECOVERY_COST_SCOPE](docs/AW_G03DP_KHALIFA_AEROGEL_PAIRED_RECOVERY_COST_SCOPE.md) — Alternative invented batches with uptake1/2 and recovered .8/.8 yield mean individual ratios .6 but pooled .5333. Source §3.7 requires paired summed masses, not mean ratio or equilibrium assumption. No real cost or qualified yield.


### R113 — Savchenko et al. short-cycle artificial fog collection and rank reversal (2026-12-31 ICT)
- [AW-M01EN SAVCHENKO_FOG_UNIT_SCOPE](docs/AW_M01EN_SAVCHENKO_FOG_UNIT_SCOPE.md) — Section2.4/3: artificial fog collected mass normalized by sample area/time, 423.3 mg/cm²h =4.233 kg/m²h; initial C18/raw mean ratio2.542 distinct from abstract broad1.6–2 group comparison. Rate is not fraction of incident fog captured, daily outdoor yield or observed local output.
- [AW-M02EP SAVCHENKO_ARTIFICIAL_FOG_ENERGY_SCOPE](docs/AW_M02EP_SAVCHENKO_ARTIFICIAL_FOG_ENERGY_SCOPE.md) — Three independently prepared specimens per surface, five repeated one-hour cycles per specimen. Fifteen specimen-hours is not fifteen independent specimens; artificial fog supply not equivalent to passive outdoor fog, whole-device energy boundary absent. No zero-energy or SEC claim.
- [AW-M03ET SAVCHENKO_CYCLE_RANK_RETENTION_SCOPE](docs/AW_M03ET_SAVCHENKO_CYCLE_RANK_RETENTION_SCOPE.md) — Fig10/§3 short-cycle means: C18 initially leads423.3, fifth262.7 below C10 279.6 and C14 265. Retention ratios .621/.833/.872. Non-independent repeated cycles; no significance inference or lifetime extrapolation from endpoints. Source reported uncertainties retained separately in original figures.
- [AW-M04EA SAVCHENKO_SURFACE_QUALITY_SCOPE](docs/AW_M04EA_SAVCHENKO_SURFACE_QUALITY_SCOPE.md) — Table2 pre-cycle apparent contact angle C18 156.7→147.8°; authors note roughness not identical and chemical desorption speculative. Wetting/adhesion is not chemical release assay nor water-quality clearance. No hazardous surface treatment proposed or performed.
- [AW-G03DQ SAVCHENKO_QUALIFIED_YIELD_COST_SCOPE](docs/AW_G03DQ_SAVCHENKO_QUALIFIED_YIELD_COST_SCOPE.md) — Fifth-cycle lab C18/raw ratio1.362; hypothetical qualification .6 versus1 reverses ranking157.62<192.9. No measured qualified fraction, cost, field durability or actual LCOW; supports comparing usable liters rather than raw lab rate.


### R114 — Savchenko et al. background/flow and raw dataset access hold (2026-12-31 ICT)
- [AW-M01EO SAVCHENKO_FOG_BACKGROUND_SCOPE](docs/AW_M01EO_SAVCHENKO_FOG_BACKGROUND_SCOPE.md) — Primary §2.4 no-plate maximum background .05g/h, 4×4cm nominal face yields conditional3.125mg/cm²h or0.738% of C18 initial rate; not a measured matched blank correction or evidence that authors did not already subtract. Actual normalized area and matched blank held.
- [AW-M02EQ SAVCHENKO_FOG_FLOW_EXPOSURE_SCOPE](docs/AW_M02EQ_SAVCHENKO_FOG_FLOW_EXPOSURE_SCOPE.md) — Primary reports volumetric gas/fog-stream flow .77m³/h and velocity .84m/s; 770 L/h is air-stream volume, not available liquid water or capture rate. Natural fog droplet distribution not reproduced, full energy/incident LWC and collection efficiency unavailable.
- [AW-M03EU SAVCHENKO_FOG_CUMULATIVE_ENDPOINT_SCOPE](docs/AW_M03EU_SAVCHENKO_FOG_CUMULATIVE_ENDPOINT_SCOPE.md) — Five same-specimen cycles and endpoint means only. In stipulated hypothetical monotone interpolation, cumulative rate-hour interval C18[1474.1,1955.9], C10[1454.2,1622.8] overlap; endpoint ranking does not identify cumulative winner. Actual intermediate paired rows unavailable.
- [AW-M04EB SAVCHENKO_FOG_ND_AND_SURFACE_SCOPE](docs/AW_M04EB_SAVCHENKO_FOG_ND_AND_SURFACE_SCOPE.md) — Table2 fifth C6 angle n/d is not numeric zero; endpoint mean collected-rate retention .7953. Surface change may represent several causes; authors do not establish chemical desorption. No chemical or microbial clearance.
- [AW-G03DR SAVCHENKO_FOG_DATA_ACCESS_HOLD](docs/AW_G03DR_SAVCHENKO_FOG_DATA_ACCESS_HOLD.md) — Authors cite open FigShare data DOI, but independent cloud browser DOI resolver returned 404 DOI NOT FOUND and FigShare official article API returned404 Entity not found: ArticleVersion (viewed 2026-12-31 ICT). PubMed/MDPI indexed paper accessible, separately cited supplement not retrieved; no raw file/revision/license or invented paired observations. Hold, no external error report submitted.


### R115 — Xu et al. article-in-press hydrogel field vs theoretical yield (2026-12-31 ICT)
- [AW-M01EP XU_POLYAMPHOLYTE_THEORY_FIELD_SCOPE](docs/AW_M01EP_XU_POLYAMPHOLYTE_THEORY_FIELD_SCOPE.md) — Article-in-press distinguishes theoretical cycle yield, separate gram-scale 24h tests, and field110g scale. At RH15/20 gram test8.97/18.37 exceeds theoretical8.46/16.65 from another protocol; at30%27.55<33.3. Field10.56/33.3≈.317 is different conditions, not recovery efficiency.
- [AW-M02ER XU_POLYAMPHOLYTE_FIELD_ENERGY_SCOPE](docs/AW_M02ER_XU_POLYAMPHOLYTE_FIELD_ENERGY_SCOPE.md) — PDF body reports field SEC6.43kWh/L and 4.98L/m³/day device-level productivity. Conditional total7.47166kWh for1.162L, device volume .2333m³ if same denominator; supplementary submeter rows not examined. Not low-cost or independent whole-lifetime performance.
- [AW-M03EV XU_POLYAMPHOLYTE_RH_VERSION_SCOPE](docs/AW_M03EV_XU_POLYAMPHOLYTE_RH_VERSION_SCOPE.md) — PDF abstract 70.1%RH vs body/indexed publisher 70.4%, same 12.4°C; preserve .3 percentage-point version/text difference rather than emend. 61 theoretical cycles/day means 23.61min/cycle on average, not field cycles observed. Raw weather/time logs unavailable.
- [AW-M04EC XU_POLYAMPHOLYTE_LITHIUM_QUALITY_SCOPE](docs/AW_M04EC_XU_POLYAMPHOLYTE_LITHIUM_QUALITY_SCOPE.md) — PDF gram-scale water authors report Li+0.016ppm and compare with stated0.06ppm reference; ratio .267 only source arithmetic, not regulatory clearance, actual consumed water or field microbiology. No independently verified criteria/full panel; lithium-bearing material and patent noted.
- [AW-G03DS XU_POLYAMPHOLYTE_COST_RIGHTS_SCOPE](docs/AW_G03DS_XU_POLYAMPHOLYTE_COST_RIGHTS_SCOPE.md) — Reported material production cost3.46USD/kg, conditional0.3806USD for110g, not equipment cost; illustrative tariff0.10 gives0.643USD/L electricity only, not actual price/LCOW. PDF article-in-press CC BY-NC-ND4.0; patent CN119633779B declared by authors, no rights to reuse implementation assumed. Only factual metadata and original calculations, no copied figures/methods.

### R116: source denominator checks
- [AW-M01EQ XU_CYCLE_COUNT_SCOPE](docs/AW_M01EQ_XU_CYCLE_COUNT_SCOPE.md) — Previously read AIP PDF lines 438–441: theoretical interval inputs yield floor(1440/23)=62 at the third column, versus printed 61; duration precision/overhead unknown. do not infer actual cycles.
- [AW-M02ES XU_THEORY_PRODUCT_SCOPE](docs/AW_M02ES_XU_THEORY_PRODUCT_SCOPE.md) — Prior AIP reading: independently multiplying rounded 0.91×0.8×0.8×61 yields 35.5264 rather than printed 33.3; this is a conditional mismatch of assumed denominator, not a correction or measured energy efficiency.
- [AW-M03EW XU_GRAM_NORMALIZATION_SCOPE](docs/AW_M03EW_XU_GRAM_NORMALIZATION_SCOPE.md) — Prior AIP gram-scale test: dividing independently reported masses by 2.21g reproduces approximate per-mass results. Reported rounded values differ slightly; no cross-scale recovery, and mass-volume conversion conditional on water density.
- [AW-M04ED XU_QUALITY_SAMPLE_SCOPE](docs/AW_M04ED_XU_QUALITY_SAMPLE_SCOPE.md) — The gram-scale lithium observation cannot be assigned to the separate 110g field protocol. No field matched source data or qualified water established.
- [AW-G03DT XU_FIELD_CYCLE_DENOMINATOR_SCOPE](docs/AW_G03DT_XU_FIELD_CYCLE_DENOMINATOR_SCOPE.md) — Field 30-minute setting is not an observed completed-cycle count. Conditional 48 cycles in continuous 24h and 24.21mL/cycle are arithmetic only, no actual specific yields or cost; no field logs.

### R117: copper foam composite source gates
- [AW-M01ER TAO_COPPER_FOAM_MASS_SCOPE](docs/AW_M01ER_TAO_COPPER_FOAM_MASS_SCOPE.md) — Author abstract gives outdoor per-kg composite yield 6.65 L/kg/day; a hypothetical 100 g of the exact same denominator yields 0.665 L/day only by linear arithmetic, not scale performance. Absolute composite load and collection volume not visible.
- [AW-M02ET TAO_COPPER_FOAM_ENERGY_SCOPE](docs/AW_M02ET_TAO_COPPER_FOAM_ENERGY_SCOPE.md) — Multiplying reported normalized yield by stated specific energy yields 20.1495 kWh/kg composite/day only if both refer to matched load and trial; reciprocal .3300 L/kWh. Abstract does not resolve wall power, regeneration energy, cycle or amount.
- [AW-M03EX TAO_COPPER_FOAM_WEATHER_SCOPE](docs/AW_M03EX_TAO_COPPER_FOAM_WEATHER_SCOPE.md) — The outdoor temperature and RH marginal extrema span 7.2°C and 56.2 percentage points. Pairing min/min, min/max, max/min or max/max is not justified by marginal intervals; no time-matched ambient data or Thailand performance.
- [AW-M04EE TAO_COPPER_FOAM_QUALITY_SCOPE](docs/AW_M04EE_TAO_COPPER_FOAM_QUALITY_SCOPE.md) — Copper-bearing composite and normalized collected yield do not specify exposure or contamination. No measured copper concentration, organics, microbiology or irrigation-specific quality panel from accessible abstract; do not infer safety or harm.
- [AW-G03DU TAO_COPPER_FOAM_COST_SCOPE](docs/AW_G03DU_TAO_COPPER_FOAM_COST_SCOPE.md) — At illustrative tariff USD0.1/kWh, electricity-only arithmetic USD0.303/L before fixed costs; assuming half qualifies would double to USD0.606/L. Hypothetical fractions/tariff not observed; energy type and system boundaries unresolved, no actual cost ranking.

### R118: direct PDF regional TEC source scope
- [AW-M01ES AJIWIGUNA_DIMENSION_WINDOW_SCOPE](docs/AW_M01ES_AJIWIGUNA_DIMENSION_WINDOW_SCOPE.md) — Reopened PDF p1 and Figure1 labels: abstract28×18×20 cm versus drawing28×17×19 cm. Conditional rectangular volumes10080 vs9044 cm³ (~11.45% difference relative to latter); no actual active condensation area or measured device volume, no source correction.
- [AW-M02EU AJIWIGUNA_MEAN_RATIO_SCOPE](docs/AW_M02EU_AJIWIGUNA_MEAN_RATIO_SCOPE.md) — PDF p4–5 wattmeter and average SEC10.6854 kWh/L; averaging run ratios can differ from pooled energy/water. Synthetic equal 0.1 kWh runs collecting .01/.02 L yield mean7.5 versus pooled6.6667 kWh/L. No actual paired raw runs or pooling convention known.
- [AW-M03EY AJIWIGUNA_REGRESSION_SCOPE](docs/AW_M03EY_AJIWIGUNA_REGRESSION_SCOPE.md) — PDF p4 regression coefficient units differ (per °C and per RH percentage-point); synthetic input (25°C,60%,5°C) gives 3.81mL/h; (25°C,30%,5°C) gives −5.19, physically inadmissible extrapolation. These are algebraic examples not observed trials; no universal variable ranking or forecast.
- [AW-M04EF AJIWIGUNA_WATER_QUALIFICATION_SCOPE](docs/AW_M04EF_AJIWIGUNA_WATER_QUALIFICATION_SCOPE.md) — PDF p3 reports at least25 three-hour trials, conditional cumulative exposure ≥75 hours, not continuous runtime or measured calendar coverage. Raw condensate measured but no matched chemical/microbial suitability panel located. No potable or irrigation clearance.
- [AW-G03DV AJIWIGUNA_CROSS_SOURCE_ENERGY_SCOPE](docs/AW_G03DV_AJIWIGUNA_CROSS_SOURCE_ENERGY_SCOPE.md) — At illustrative 0.10USD/kWh and source average SEC, electricity-only cost1.06854USD/L; 80% hypothetical acceptance gives1.335675USD/L. No actual paid energy, acceptance, capital or lifecycle cost. Earlier AW-M02AC used other hypothetical tariff and regional comparison; do not interpret this as independent experiment.

### R119: hybrid modeled water-origin and energy comparator
- [AW-M01ET HUO_HYBRID_ORIGIN_SCOPE](docs/AW_M01ET_HUO_HYBRID_ORIGIN_SCOPE.md) — Reference Table1 predicts 54.60 kg/h total (4.54+50.06) and 25.62 kg/h direct saline evaporation. In an ideal steady boundary without other water flows/inventory, gross minus saline input is conditional net air balance28.98kg/h (~53.1%); not molecular provenance, actual harvested water or a standalone AWG.
- [AW-M02EV HUO_HYBRID_POWER_SCOPE](docs/AW_M02EV_HUO_HYBRID_POWER_SCOPE.md) — Table1 source compressor-only 54.94 and with-fan82.41 kWh/m³ match independent arithmetic assuming 1kg≈1L. Fan adds50% to compressor numerator, not full system pumps, pretreatment or brine handling; modeled not measured.
- [AW-M03EZ HUO_HYBRID_RH_ENERGY_LABEL_SCOPE](docs/AW_M03EZ_HUO_HYBRID_RH_ENERGY_LABEL_SCOPE.md) — Fig3 prose labels compressor metric but displayed endpoint products imply 4.49595/4.49684kW, near reference compressor+fan4.5, not 3kW. Preserve printed values; possible boundary/label mismatch, no source correction or measured data.
- [AW-M04EG HUO_HYBRID_VALIDATION_QUALITY_SCOPE](docs/AW_M04EG_HUO_HYBRID_VALIDATION_QUALITY_SCOPE.md) — Abstract uses validation wording, but §3.2 explicitly distinguishes theoretical verification from not yet experimentally validated; conclusion calls for direct experimental comparison. No measured chemical/microbial product, brine handling or water-origin tracer; no potable/irrigation approval.
- [AW-G03DW HUO_HYBRID_NET_COST_SCOPE](docs/AW_G03DW_HUO_HYBRID_NET_COST_SCOPE.md) — If all modeled compressor/fan electricity is charged only to conditional net atmospheric balance, 0.15528kWh/L vs 0.08242 per total hybrid liter, before pumps/treatment/brine/capital. Illustrative USD0.10/kWh yields ~0.01553USD per net liter, not actual cost, no allocation or standalone AWG rank.

### R120: separate Malaysian six-module historical field evidence
- [AW-M01EU HASSAN_MINI_TEC_FIELD_WINDOW](docs/AW_M01EU_HASSAN_MINI_TEC_FIELD_WINDOW.md) — 2020 Feb25–27 distinct 12-hour field windows, Table4 352/353.8/355.8mL (3.8mL max-min). Conditional total1061.6mL/36h, mean353.867mL per tested window (~29.49mL/h). Abstract0.355L vs precise table0.3558; no continuous 24h extrapolation.
- [AW-M02EW HASSAN_MINI_TEC_RATING_SCOPE](docs/AW_M02EW_HASSAN_MINI_TEC_RATING_SCOPE.md) — Table1 named component maxima total423.64W excluding conversion losses; rated TEC voltage×current69.6W differs from printed max output60W, different labels. Hypothetical 12h all-max sum / max tested yield≈14.29kWh/L only a nameplate scenario, not measured wall power or true SEC.
- [AW-M03FA HASSAN_MINI_TEC_REGRESSION_SCOPE](docs/AW_M03FA_HASSAN_MINI_TEC_REGRESSION_SCOPE.md) — Printed equation uses RH as dependent variable and water rate as predictor. Algebraically inverting at 46/75% yields22.12/44.20mL/h, not observed endpoint20.6/42.7 or a refitted yield-on-RH model. Temperature and RH co-vary; no causal/transfer claim.
- [AW-M04EH HASSAN_MINI_TEC_QUALITY_DATE_SCOPE](docs/AW_M04EH_HASSAN_MINI_TEC_QUALITY_DATE_SCOPE.md) — Table5 six reported quality fields on Feb26, not maximum-volume Feb27. COD printed 0 without a detection limit; not proof absent contamination. No full microbiology, metals or use-specific approval; source comparison with guidelines not independent clearance.
- [AW-G03DX HASSAN_MINI_TEC_FABRICATION_CURRENCY_SCOPE](docs/AW_G03DX_HASSAN_MINI_TEC_FABRICATION_CURRENCY_SCOPE.md) — Table2 cost items sum RM457.60, printed USD108.43 with approximate conversion RM4/$; direct conversion $114.40 and implied4.2202, not matched exchange rates. Historical estimated fabrication only; no current component prices, full recurring costs, actual metered energy or qualified output.

### R121: silica-gel apparatus versus Pangola and rice irrigation constraints
- [AW-M01EV MATZEN_SILICA_GEL_FOOTPRINT_SCOPE](docs/AW_M01EV_MATZEN_SILICA_GEL_FOOTPRINT_SCOPE.md) — Silica-gel laboratory device, 0.7 m² footprint; selected observed area-normalized daily maxima 0.95/1.65/1.98 L/m²/day (arid/mild/humid), imply 0.665/1.155/1.386 L/device/day by stated footprint. Artificial sunlight, 25 cycles; no local outdoor yield.
- [AW-M02EX MATZEN_ELECTRIC_SOLAR_BOUNDARY](docs/AW_M02EX_MATZEN_ELECTRIC_SOLAR_BOUNDARY.md) — Electrical component 0.172–0.371 kWh/L, solar-input inverse 3.448–6.667 kWh/L; unpaired ranges and different energy grades, artificial source. No full-system purchased-energy SEC or LCOW.
- [AW-M03FB MATZEN_CYCLE_DAY_EDITION_SCOPE](docs/AW_M03FB_MATZEN_CYCLE_DAY_EDITION_SCOPE.md) — Preprint area yield 0.8–1.7 L/m²/cycle vs journal 0.9–2.0 L/m²/day, not independent samples or direct gain. Synthetic same unit yield spread 0.145–1.263 L/m²/day over reported 165–19 h span.
- [AW-M04EI MATZEN_CONDENSED_QUALIFICATION_SCOPE](docs/AW_M04EI_MATZEN_CONDENSED_QUALIFICATION_SCOPE.md) — Nominal 5.4 kg silica-gel aggregate, 51.6–235.1 g/kg condensed gives conditional 278.64–1269.54 g/device/cycle. Not same-paired endpoints with desorbed range; no qualified irrigation or potable output.
- [AW-G03DY PANGOLA_RICE_AWG_DEMAND_BOUNDARIES](docs/AW_G03DY_PANGOLA_RICE_AWG_DEMAND_BOUNDARIES.md) — DLD Pangola historical pumped event ~64 m³/rai; 3 such events in 45–50d conditionally 192,000 L/rai (3,840–4,267 L/day average). Separate Suphan Buri rice treatment-meter AWD means 4,073.45/4,200.75 m³/ha (651,752/672,120 L/rai per season), not independent plots or local demand; gross lab normalized 1.98 L/m²/day is scale comparator only.

**R121 provenance continuity:** The Matzen journal version advances the exact older [AW-M02DA preprint packet](docs/AW_M02DA_MATZEN_ELECTRIC_CYCLE_SCOPE.md) next action, not a new independent experiment. Compare the [AW-G03C historical 2024 upland case](docs/AW_G03C_DLD_PANGOLA_WATER_REQUIREMENT_2026-12-29.md): 250–300 m³/rai per 45-day cycle vs the separate 2010 pumped-event scenario at 192 m³/rai/45–50 days. These differ in method/context, not proof of water savings. Keep both source scopes; neither is metered local requirement. The Suksaroj rice treatment-inlet denominator is separately measured, with apportioned plot rows. Future work requires actual deficit and matched useful-water delivery; conditioning is a methodological lens, not causal proof from philosophy.

### R122: passive dew harvesting context and regional crop stage denominator
- [AW-M01EW TOMASZKIEWICZ_DEW_NIGHT_SCOPE](docs/AW_M01EW_TOMASZKIEWICZ_DEW_NIGHT_SCOPE.md) — Lebanon 2013/14 Table3: 263 study, 34 rain, 123 dew nights; conditional event fractions 46.77% all/53.71% nonrain vs abstract43%. Rounded event means × counts yield15.196 L/m² over table windows; event-only .12354 vs all-night .05778, not annual or Thai.
- [AW-M02EY TOMASZKIEWICZ_DEW_FILM_COST_SCOPE](docs/AW_M02EY_TOMASZKIEWICZ_DEW_FILM_COST_SCOPE.md) — Author scope 60m² per annual m³ and approx US$10/m² PETB at 18mo lifetime imply conditional film-only replacement stream $0.40/raw L (undiscounted)—not full cost; LDPE $0.4–0.6/m² longevity unverified.
- [AW-M03FC TOMASZKIEWICZ_DEW_WETTED_AREA_SCOPE](docs/AW_M03FC_TOMASZKIEWICZ_DEW_WETTED_AREA_SCOPE.md) — Same 0.129L raw dew over circular 60cm/10cm wetted diameters gives ~0.456/16.425mm (36× depth) mathematically, no extra water or demonstrated root-zone uptake.
- [AW-M04EJ TOMASZKIEWICZ_DEW_SOIL_ENDPOINT_SCOPE](docs/AW_M04EJ_TOMASZKIEWICZ_DEW_SOIL_ENDPOINT_SCOPE.md) — 2014 shallow VWC above modeled wilting threshold 87% vs 10% nights (77pp), 15cm effect negligible; bare soil and shade confound, no measured plant survival or chemistry clearance.
- [AW-G03DZ BAN_THUM_RICE_STAGE_DEW_SUPPLEMENT_SCOPE](docs/AW_G03DZ_BAN_THUM_RICE_STAGE_DEW_SUPPLEMENT_SCOPE.md) — Ban Thum Khon Kaen crop model Table9 24–31 Oct SSP585−245 values +3.26/−4.32/−0.77 m³/rai per modeled stage, not prose +5–8%; date overlap Oct24; drought supplemental 200/1298.5m³ different target/scope. Illustrative 1% of Pangola event/these rice scenarios uses 640/2000/12985 L; foreign dew arithmetic not field design.

### R123: indoor barley AWG collection versus Thai rice water denominator
- [AW-M01EX CASALLAS_BARLEY_FODDER_OUTPUT_SCOPE](docs/AW_M01EX_CASALLAS_BARLEY_FODDER_OUTPUT_SCOPE.md) — Two Colombian indoor hydroponic barley AWG states reported3.01/4.93mL/h, 20 total tests; if uninterrupted168h gives .50568/.82824L, hypothetical16.856/55.216% of assumed3/1.5L/kg fodder, not measured growth or outdoor Pangola water.
- [AW-M02EZ CASALLAS_BARLEY_FODDER_SEC_SCOPE](docs/AW_M02EZ_CASALLAS_BARLEY_FODDER_SEC_SCOPE.md) — Matched author abstract power/rate pairs34.7W/3.01mL/h and34.6W/4.93mL/h give11.528/7.018kWh/raw L; hypothetical electricity-only46.11/28.07THB/L at 4THB/kWh, not actual tariff, full wall SEC or LCOW.
- [AW-M03FD CASALLAS_HYDRO_CROP_WATER_ORIGIN_SCOPE](docs/AW_M03FD_CASALLAS_HYDRO_CROP_WATER_ORIGIN_SCOPE.md) — Enclosed hydroponics may recycle crop transpiration; synthetic equal .8L gross with .7L vs 0 internal recovery implies .1 vs .8 external residual (12.5% vs100%), not measured origin or replacement.
- [AW-M04EK CASALLAS_USE_QUALIFICATION_SCOPE](docs/AW_M04EK_CASALLAS_USE_QUALIFICATION_SCOPE.md) — 20 total barley-environment tests across two sites does not establish 10 per site; possible nonzero allocation1–19 given only count; quality and species-specific acceptance not observed.
- [AW-G03EA RD41_RICE_IRRIGATION_DENOMINATOR_FODDER_COMPARATOR](docs/AW_G03EA_RD41_RICE_IRRIGATION_DENOMINATOR_FODDER_COMPARATOR.md) — RD41 2022 author pre-proof Table3 irrigation/rain labels vs final abstract totals inconsistent: common conditional residual944/38m³/ha by crop season, implied47.6/258.7 mm vs printed142/262.5. Keep metered irrigation separate. Hypothetical 1% historical Pangola and two rice AWD table-irrigation values: 640/10,979.2/5,131.2 L, not local deficit.

### R124: greenhouse vapor recovery and historical Northeast rainfed water budget
- [AW-M01EY IKEURA_GREENHOUSE_ET_COLLECTION_SCOPE](docs/AW_M01EY_IKEURA_GREENHOUSE_ET_COLLECTION_SCOPE.md) — 2026 spinach/komatsuna greenhouse paper reports ~30% cold and ~20% warm recovery; 10pp/⅓ relative share decrease does not prove lower liters. Synthetic equal recovery if warm ET=1.5× cold; absolute source volume unknown.
- [AW-M02FA IKEURA_SOLAR_FAN_QUALIFIED_COST_SCOPE](docs/AW_M02FA_IKEURA_SOLAR_FAN_QUALIFIED_COST_SCOPE.md) — Solar-powered fans do not establish zero whole-system energy. Synthetic equal ET10L and cost6THB yields cold/warm raw cost2/3THB/L; acceptance .5/1 reverses qualified cost4/3. No actual tariff, acceptance, energy or LCOW.
- [AW-M03FE IKEURA_REPEATED_RECOVERY_ACCOUNT_SCOPE](docs/AW_M03FE_IKEURA_REPEATED_RECOVERY_ACCOUNT_SCOPE.md) — Recovery is not new withdrawal. Synthetic100L external initial inventory at fixed .3/.2 per pass: gross cumulative captures41.7/24.8L over three passes while retained3rd inventory2.7/.8L; no real loop loss or savings measured.
- [AW-M04EL IKEURA_PVC_CONTACT_DETECTION_SCOPE](docs/AW_M04EL_IKEURA_PVC_CONTACT_DETECTION_SCOPE.md) — Independent 2019 PVC-contact study—not greenhouse—reported benzyl chloride detection43% of58 (nearest-integer conditional25), max11.01 vs paper historical comparison20µg/L. Detection≠exceedance; greenhouse chemistry and irrigation clearance unknown.
- [AW-G03EB TSUBO_RAINFED_FIELD_WATER_BALANCE_SCOPE](docs/AW_G03EB_TSUBO_RAINFED_FIELD_WATER_BALANCE_SCOPE.md) — Historical NE KDML105 2000 rainfed budget Khon Kaen R−ET +175/−82mm, D+L322/239mm => storage−147/−321; Phimai A lateral inflow−98/−185mm gives +75/+173 stocks. L derived residual, closure not independent measurement. Prior Pangola64,000L/rai 40mm volume comparison only.

## R125 — actual fog irrigation boundary and regional soil-water source (2026-12-31 ICT)
- [AW-M01EZ](docs/AW_M01EZ_CUEVAS_FOG_COLLECTOR_APPLIED_WATER_SCOPE.md) — cuevas fog collector applied water scope; source-scope, acceptance held.
- [AW-M02FB](docs/AW_M02FB_CUEVAS_METER_VS_NAMEPLATE_COST_SCOPE.md) — cuevas meter vs nameplate cost scope; source-scope, acceptance held.
- [AW-M03FF](docs/AW_M03FF_CUEVAS_FOG_EFFECT_ZERO_CONTROL_SCOPE.md) — cuevas fog effect zero control scope; source-scope, acceptance held.
- [AW-M04EM](docs/AW_M04EM_CUEVAS_COLLECTION_VS_QUALITY_SAMPLE_SCOPE.md) — cuevas collection vs quality sample scope; source-scope, acceptance held.
- [AW-G03EC](docs/AW_G03EC_MOROIZUMI_SOIL_UPFLUX_CROP_COMPARATOR.md) — moroizumi soil upflux crop comparator; source-scope, acceptance held.

Next: independently meter raw collection, tank losses, delivered quality and crop-stage deficit before local design or LCOW; all five accepted null.

## R126 — fog-event denominators, wheat model and quality gate (2026-12-31 ICT)
- [AW-M01FA](docs/AW_M01FA_KANOONI_FOG_DAY_CALENDAR_DENOMINATOR_SCOPE.md) — kanooni fog day calendar denominator scope; source-scope, acceptance held.
- [AW-M02FC](docs/AW_M02FC_KANOONI_MESH_SCALING_COST_SCOPE.md) — kanooni mesh scaling cost scope; source-scope, acceptance held.
- [AW-M03FG](docs/AW_M03FG_CASTELLI_ANNUAL_FOG_VS_EVENT_SCOPE.md) — castelli annual fog vs event scope; source-scope, acceptance held.
- [AW-M04EN](docs/AW_M04EN_KANOONI_QUALITY_SAR_UNIT_HOLD.md) — kanooni quality sar unit hold; source-scope, acceptance held.
- [AW-G03ED](docs/AW_G03ED_KANOONI_WHEAT_CROP_DEFICIT_MODEL_SCOPE.md) — kanooni wheat crop deficit model scope; source-scope, acceptance held.

Next: separate fog/rain capture and tank overflow, measure crop stage-specific deficit, qualified delivered volume and actual lifecycle cost. All five accepted null.

## R127 — sorbent release/collection and crop soil-stock boundary (2026-12-31 ICT)
- [AW-M01FB](docs/AW_M01FB_ELIDRISSI_HYDROGEL_RELEASE_CAPTURE_BOUNDARY.md) — elidrissi hydrogel release capture boundary; source-scope, acceptance held.
- [AW-M02FD](docs/AW_M02FD_ELIDRISSI_CONDENSATE_COST_ENDPOINT_SCOPE.md) — elidrissi condensate cost endpoint scope; source-scope, acceptance held.
- [AW-M03FH](docs/AW_M03FH_ZHOU_SOIL_MIXED_MASS_DENOMINATOR.md) — zhou soil mixed mass denominator; source-scope, acceptance held.
- [AW-M04EO](docs/AW_M04EO_ELIDRISSI_NUTRIENT_WATER_FACTOR_SCOPE.md) — elidrissi nutrient water factor scope; source-scope, acceptance held.
- [AW-G03EE](docs/AW_G03EE_GOTO_PADDY_STANDING_WATER_BOUNDARY.md) — goto paddy standing water boundary; source-scope, acceptance held.

Next: separate released vapor, qualified liquid condensate, soil moisture stock, nutrient contribution and crop response, then actual cost. Five acceptance fields null.

## R128 — solar-regenerated wheel, AC reuse, quality heterogeneity and rice phenology (2026-12-31 ICT)
- [AW-M01FC](docs/AW_M01FC_KUSHWAHA_WHEEL_SOLAR_WINDOW_SCOPE.md) — kushwaha wheel solar window scope; source-scope, acceptance held.
- [AW-M02FE](docs/AW_M02FE_KUSHWAHA_WHEEL_AIR_WATER_COST_SCOPE.md) — kushwaha wheel air water cost scope; source-scope, acceptance held.
- [AW-M03FI](docs/AW_M03FI_AHMED_AC_REUSE_CAPACITY_DUTY_SCOPE.md) — ahmed ac reuse capacity duty scope; source-scope, acceptance held.
- [AW-M04EP](docs/AW_M04EP_ALEASAWI_AC_CONDENSATE_RANGE_GATE.md) — aleasawi ac condensate range gate; source-scope, acceptance held.
- [AW-G03EF](docs/AW_G03EF_HOMMA_RICE_HEADING_DROUGHT_SCOPE.md) — homma rice heading drought scope; source-scope, acceptance held.

Next: matched water and energy windows, incremental reuse vs standalone generation, sample quality, then measured crop-stage deficit and actual delivered LCOW. Five acceptance fields null.

## R129 — tropical compressor location effects and rice blue/green water accounting (2026-12-31 ICT)
- [AW-M01FD](docs/AW_M01FD_DJAFAR_SITE_WINDOW_WATER_SCOPE.md) — djafar site window water scope; source-scope, acceptance held.
- [AW-M02FF](docs/AW_M02FF_DJAFAR_COST_WINDOW_BOUNDARY_SCOPE.md) — djafar cost window boundary scope; source-scope, acceptance held.
- [AW-M03FJ](docs/AW_M03FJ_DJAFAR_FROST_HUMIDITY_PROXY_SCOPE.md) — djafar frost humidity proxy scope; source-scope, acceptance held.
- [AW-M04EQ](docs/AW_M04EQ_MONTILLO_CONDENSATE_TREATMENT_REPEAT_SCOPE.md) — montillo condensate treatment repeat scope; source-scope, acceptance held.
- [AW-G03EG](docs/AW_G03EG_PERRET_RICE_BLUE_GREEN_CYCLE_SCOPE.md) — perret rice blue green cycle scope; source-scope, acceptance held.

Next: matched source time, frost/retention balance, actual electrical and water quality readings; separate modeled rice supply from metered crop deficit and acceptable delivered water. Five acceptance fields null.

## R130 — Thai solar prototype, TEC collection and Pangola soil-water deficit (2026-12-31 ICT)
- [AW-M01FE](docs/AW_M01FE_UTTASILP_CHAINGMAI_PV_DAY_SCOPE.md) — uttasilp chaingmai pv day scope; source-scope, acceptance held.
- [AW-M02FG](docs/AW_M02FG_DJAFAR_COPPER_FAN_EFFICIENCY_SCOPE.md) — djafar copper fan efficiency scope; source-scope, acceptance held.
- [AW-M03FK](docs/AW_M03FK_IRFAN_HYDROPHOBIC_AREA_EFFICIENCY_CONTROL.md) — irfan hydrophobic area efficiency control; source-scope, acceptance held.
- [AW-M04ER](docs/AW_M04ER_NASUTION_CONDENSATE_TDS_COPPER_SCOPE.md) — nasution condensate tds copper scope; source-scope, acceptance held.
- [AW-G03EH](docs/AW_G03EH_BYAM_PANGOLA_SOIL_DEFICIT_BOUNDARY.md) — byam pangola soil deficit boundary; source-scope, acceptance held.

Next: metered energy and collection, matched surface/footprint and quality, paired analytical sampling, crop-specific actual soil water balance. Five acceptance fields null.

### R131 — sealed-chamber capture, cooler cost allocation, recoverable condensation, quality discrepancy and Thai rice stress
- [AW-M01FF](docs/AW_M01FF_SULONG_SEALED_CHAMBER_WATER_SCOPE.md) — IJRISS 10(8) 12424–12429 (2026), publisher abstract; accepted null.
- [AW-M02FH](docs/AW_M02FH_DESHMUKH_COOLER_COP_COST_SCOPE.md) — Library Progress International 44(3) (2024), abstract https://bpasjournals.com/library-science/index.php/journal/article/view/1791; accepted null.
- [AW-M03FL](docs/AW_M03FL_KANNAPPAN_POROUS_RECOVERABLE_CONTROL.md) — Results in Engineering 32 113878 (2026), sections3.5/4; accepted null.
- [AW-M04ES](docs/AW_M04ES_SIAM_CONDENSATE_TABLE_TEXT_CONFLICT.md) — Water 11(8)1696 (2019), Tables2–4; accepted null.
- [AW-G03EI](docs/AW_G03EI_CLERMONT_DAUPHIN_RICE_DROUGHT_SALINITY_SCOPE.md) — Field Crops Research 118(3)289–296 (2010), publisher indexed abstract and site snippet; accepted null.

### R132 — measured capture, modeled energy, area comparisons, low-electrolyte quality and rice supply scale
- [AW-M01FG](docs/AW_M01FG_ALENEZI_INTERVAL_MASS_DISCREPANCY.md) — J Korean Soc Marine Engineering 42(5)358–363 (2018), Table1 and §2–4; https://www.e-jamet.org/_PR/view/index.php?aidx=14594&bidx=1126; accepted null.
- [AW-M02FI](docs/AW_M02FI_ESLAMI_MODEL_ENERGY_COST_BOUNDARY.md) — Energy Conversion and Management 174 417–429 (2018), publisher indexed abstract and methods; accepted null.
- [AW-M03FM](docs/AW_M03FM_JOSHI_HEATSINK_AREA_RELATIVE_SCOPE.md) — Energy Procedia109 161–166 (2017), publisher indexed abstract; accepted null.
- [AW-M04ET](docs/AW_M04ET_SEGUELA_LOW_EC_HPC_CENSOR_GATE.md) — Water Conservation Science and Engineering5 215–234 (2020), Tables4–5 p224, https://d-nb.info/1223972755/34#page=10; accepted null.
- [AW-G03EJ](docs/AW_G03EJ_PERRET_SAM_CHUK_SUPPLY_SCALE.md) — Cahiers Agricultures22 385–392 (2013), Tables1–2 printed388 https://revues.cirad.fr/index.php/cahiers-agricultures/article/download/31045/30805/31280#page=4; accepted null.

- [AW-G03EK](docs/AW_G03EK_MARGINAL_ELIGIBLE_FIELD_DELIVERY.md) supplemental marginal eligible delivery: 0/4/8 baseline vs 4/6/8 with same gross AWG8L; synthetic only.

### R133 — partition capture, reflector costs, heating denominator, microbial and crop soil-water boundary
- [AW-M01FH](docs/AW_M01FH_SUPARLAN_PARTITION_DAY_SCOPE.md) — LONTAR Jurnal Teknik Mesin Undana 10(2)8–14 (2023) publisher abstract; accepted null.
- [AW-M02FJ](docs/AW_M02FJ_SRIVASTAVA_REFLECTOR_COST_SCOPE.md) — Solar Energy169 302–315 (2018) publisher indexed abstract; accepted null.
- [AW-M03FN](docs/AW_M03FN_JAFRI_HEATER_POWER_LABEL_SCOPE.md) — Jurnal Polimesin21(3)285–291 (2023) publisher abstract; accepted null.
- [AW-M04EU](docs/AW_M04EU_ALIPOUR_CITY_SCALE_AND_MICROBIAL_GATE.md) — Desalination and Water Treatment53(7)1834–1839 (2015), publisher PDF pp1835/1838/1839 https://www.deswater.com/DWT_articles/TDWT_I_53_7_J/TDWT_A_870724/TDWT_A_870724_O.pdf; accepted null.
- [AW-G03EL](docs/AW_G03EL_BLUNT_PANGOLA_MOISTURE_RESPONSE.md) — Australian Journal of Experimental Agriculture and Animal Husbandry18(95)825–833 (1978), publisher abstract; accepted null.

### R134 — airflow yield units, PCM cost scope, flooded fins, condensate quality conflict and Pangola leaf-stage index
- [AW-M01FI](docs/AW_M01FI_TARIGAN_PSYS_UNIT_CONFLICT.md) — Armatur4(1)87–95 (2023), Table1 printed91; https://scholar.ummetro.ac.id/index.php/armatur/article/download/3432/1566; accepted null.
- [AW-M02FK](docs/AW_M02FK_AGRAWAL_PCM_YIELD_COST_BOUNDARY.md) — Solar Energy Materials and Solar Cells269 112764 (2024), publisher abstract and snippets; accepted null.
- [AW-M03FO](docs/AW_M03FO_HAND_PEUKER_FLOODED_FIN_CONTROL.md) — Heliyon5 e02752 (2019), author abstract archived PubMed31720480 and indexed primary PDF; accepted null.
- [AW-M04EV](docs/AW_M04EV_NOUTCHA_CONDENSATE_TABLE_MASS_CONFLICT.md) — Advances in Applied Science Research7(6)45–48 (2016), publisher-hosted original Table3; accepted null.
- [AW-G03EM](docs/AW_G03EM_BLUNT_JONES_PANGOLA_LEAF_STRESS_GATE.md) — Australian Journal of Experimental Agriculture and Animal Husbandry20(106)556–560 (1980), CSIRO publisher abstract; accepted null.

### R135 — evaporated versus captured, annual cost reconciliation, young-tree TEC, condensate assay scope, and Thai rice footprint
- [AW-M01FJ](docs/AW_M01FJ_WILLIAM_CLOTH_EVAPORATED_NOT_COLLECTED.md) — Energy90(2)1707–1720 (2015), publisher indexed abstract and conclusion; accepted null.
- [AW-M02FL](docs/AW_M02FL_KUMAR_VERMICULITE_SALVAGE_SCOPE.md) — Applied Water Science7 2103–2111 (2017; online2016), source cost section Eqs8–13; accepted null.
- [AW-M03FP](docs/AW_M03FP_MUNOZ_GARCIA_TREE_DUTY_SCOPE.md) — Computers and Electronics in Agriculture (2013), institutional author paper PDF p7–8 https://oa.upm.es/21685/9/INVE_MEM_2013_145714_2.pdf; accepted null.
- [AW-M04EW](docs/AW_M04EW_SCALIZE_CONDENSATE_HPC_SCOPE.md) — Open Engineering8 284–292 (2018), Methods and Results, UFG publisher copy; accepted null.
- [AW-G03EN](docs/AW_G03EN_PUNYAWANSIRI_RICE_FOOTPRINT_BOUNDARY.md) — Interdisciplinary Research Review15(5)32–37 (2020), publisher abstract; accepted null.

### R136 — Collection geometry, annual duty, chamber water boundary, microbial controls and rice season/soil
- [AW-M01FK](docs/AW_M01FK_KUMAR_SAW_WOOD_AREA_SCOPE.md) — Desalination 367 (2015) 216–222, DOI 10.1016/j.desal.2015.04.009, publisher indexed primary text; accepted null.
- [AW-M02FM](docs/AW_M02FM_SRIVASTAVA_SCHEFFLER_ANNUAL_DENOMINATOR.md) — Applied Water Science 9:3 (2019; online 2018), DOI 10.1007/s13201-018-0883-7, economic analysis section; accepted null.
- [AW-M03FQ](docs/AW_M03FQ_AL_FARAYEDHI_CDD_CHAMBER_BOUNDARY.md) — Desalination 349 (2014) 60–67, DOI 10.1016/j.desal.2014.05.002, publisher primary snippets; accepted null.
- [AW-M04EX](docs/AW_M04EX_VALENTINI_CONDENSATE_MICROBIAL_BOUNDARY.md) — Biodiversidade 18(3) (2019), pp. 9, 13, 19–20; primary PDF Tables 5,11,12; accepted null.
- [AW-G03EO](docs/AW_G03EO_RUENSUK_RICE_SEASON_AND_SOIL_BOUNDARY.md) — Agriculture and Natural Resources 55(1)119–130 (2021), DOI 10.34044/j.anres.2021.55.1.16, pp124,127,128; accepted null.

### R137 — Measured/model harvest, avoided tariff, surface ratio, chemistry, Thai rice rainfall boundary
- [AW-M01FL](docs/AW_M01FL_KUMAR_SOLID_DESICCANT_MODEL_GAP.md) — International Journal of Sustainable Engineering, DOI 10.1080/19397038.2016.1200692 (2016 online), publisher indexed primary abstract/conclusions; accepted null.
- [AW-M02FN](docs/AW_M02FN_BOLINA_CONDENSATE_AVOIDED_TARIFF_SCOPE.md) — Revista Eletrônica de Educação da Faculdade Araguaia 12:14–27 (2017), Tables2–5 pp21–23; accepted null.
- [AW-M03FR](docs/AW_M03FR_LUQIYANA_SURFACE_RATIO_BOUNDARY.md) — Environmental Progress & Sustainable Energy 45(3):e70294 (2026; online 31 Dec 2025), DOI 10.1002/ep.70294, publisher abstract; accepted null.
- [AW-M04EY](docs/AW_M04EY_INBAR_CHEMISTRY_DENOMINATOR_SCOPE.md) — Water 12(10):2940 (2020), DOI 10.3390/w12102940, Sections3.1.1,3.1.4,3.1.5; accepted null.
- [AW-G03EP](docs/AW_G03EP_CHIDTHAISONG_RICE_ACID_SULFATE_INPUT_BOUNDARY.md) — Soil Science and Plant Nutrition 64(1):31–38 (2018; online 2017), DOI 10.1080/00380768.2017.1399044, indexed publisher primary abstract; accepted null.
- R136 AW-M04EX locator corrected: raw 2014 coliform is Table4 p13, not Table5; no previous numerical values or acceptance changed.

### R138 — Target vs steady yield, cost qualification, climate model, wet-coil DNA and rice stage input
- [AW-M01FM](docs/AW_M01FM_JOHN_TEC_TARGET_VS_STEADY_OUTPUT.md) — Materials Today: Proceedings 56(5)2563–2567 (2022), DOI 10.1016/j.matpr.2021.09.149, publisher primary abstract and results snippets; accepted null.
- [AW-M02FO](docs/AW_M02FO_SHOAR_MODELED_COST_QUALIFIED_DENOMINATOR.md) — International Journal of Thermofluids 23:100740 (2024), DOI 10.1016/j.ijft.2024.100740, publisher abstract; accepted null.
- [AW-M03FS](docs/AW_M03FS_ASHOUR_MODELED_VOLTAGE_CLIMATE_BOUNDARY.md) — Desalination and Water Treatment 322:101179 (2025), DOI 10.1016/j.dwt.2025.101179, indexed publisher abstract and Eq21; accepted null.
- [AW-M04EZ](docs/AW_M04EZ_WU_WET_COIL_DNA_NOT_VIABILITY.md) — Atmospheric Environment 144:257–265 (2016), DOI 10.1016/j.atmosenv.2016.09.004, publisher primary abstract; accepted null.
- [AW-G03EQ](docs/AW_G03EQ_SRIPHIROM_RICE_STAGE_DAILY_INPUT.md) — Chemical Engineering Transactions 63:139–144 (2018), DOI 10.3303/CET1863024, §2.4 Table1 p141; accepted null.

### R139 — Sorbent rate windows, carbon cost boundary, condensation-area model, aerosol chemistry and aggregate rice water productivity
- [AW-M01FN](docs/AW_M01FN_AGRAWAL_EVACUATED_TUBE_PHASE_RATE_SCOPE.md) — Applied Thermal Engineering 232:121087 (2023), DOI 10.1016/j.applthermaleng.2023.121087, indexed publisher primary abstract; accepted null.
- [AW-M02FP](docs/AW_M02FP_KUSHWAHA_WHEEL_COST_CARBON_BOUNDARY.md) — Journal of Water Process Engineering 105377 (2024), DOI 10.1016/j.jwpe.2024.105377, publisher abstract; accepted null.
- [AW-M03FT](docs/AW_M03FT_ESFE_CONDENSATION_SURFACE_MODEL_BOUNDARY.md) — Case Studies in Thermal Engineering 28:101473 (2021), DOI 10.1016/j.csite.2021.101473, publisher abstract; accepted null.
- [AW-M04FA](docs/AW_M04FA_INBAR_AEROSOL_MEDIAN_ION_SCOPE.md) — Science of the Total Environment 790:147940 (2021), DOI 10.1016/j.scitotenv.2021.147940, publisher abstract; accepted null.
- [AW-G03ER](docs/AW_G03ER_MANEEPITAK_RICE_WATER_PRODUCTIVITY_AGGREGATION.md) — Agricultural Water Management 211:89–97 (2019), DOI 10.1016/j.agwat.2018.09.041, publisher abstract and primary snippets; accepted null.

### R140 — Coil heat, cost rank by eligible fraction, simulated climates, composite chemistry and rice yield tradeoff
- [AW-M01FO](docs/AW_M01FO_MIRMANTO_SPIRAL_COIL_HEAT_BOUNDARY.md) — JP Journal of Heat and Mass Transfer 36:59–69 (2023), DOI 10.17654/0973576323052, publisher indexed primary abstract; accepted null.
- [AW-M02FQ](docs/AW_M02FQ_AGRAWAL_DOUBLE_OPEN_COST_RANK_BOUNDARY.md) — Solar Energy 263:111953 (2023), DOI 10.1016/j.solener.2023.111953, publisher primary abstract; accepted null.
- [AW-M03FU](docs/AW_M03FU_TASHTOUSH_OFFGRID_CLIMATE_SIMULATION_SCOPE.md) — Science of the Total Environment 906:167804 (2024), DOI 10.1016/j.scitotenv.2023.167804, publisher abstract; accepted null.
- [AW-M04FB](docs/AW_M04FB_MATARNEH_COMPOSITE_SAMPLE_QUALITY_BOUNDARY.md) — Case Studies in Chemical and Environmental Engineering 9:100585 (2024), DOI 10.1016/j.cscee.2023.100585, Tables2/6 and §3.1; accepted null.
- [AW-G03ES](docs/AW_G03ES_ULLAH_RICE_POT_YIELD_WATER_TRADEOFF.md) — Annals of Applied Biology 173:302–312 (2018), DOI 10.1111/aab.12463, publisher abstract; accepted null.

### R141 — Hybrid yield, modular capital capacity, water-origin balance, sample scope and irrigation baseline
- [AW-M01FP](docs/AW_M01FP_BAIJU_HYBRID_COMPONENT_YIELD_SCOPE.md) — Energy Conversion and Management 330:119665 (2025), DOI 10.1016/j.enconman.2025.119665, publisher primary abstract; accepted null.
- [AW-M02FR](docs/AW_M02FR_DENG_MODULAR_MANUFACTURING_COST_SCOPE.md) — Device 2(10):100441 (2024), DOI 10.1016/j.device.2024.100441, publisher primary indexed text Figure6/conclusion; accepted null.
- [AW-M03FV](docs/AW_M03FV_DALAI_HUMIDIFICATION_WATER_ORIGIN_BOUNDARY.md) — Energy Procedia 109:253–260 (2017), DOI 10.1016/j.egypro.2017.03.058, publisher abstract; accepted null.
- [AW-M04FC](docs/AW_M04FC_FRANSISKU_SRI_LANKA_SAMPLE_SCOPE.md) — Proceedings of International Forestry and Environment Symposium 28 (2024), DOI 10.31357/fesympo.v28.7103, publisher poster abstract; accepted null.
- [AW-G03ET](docs/AW_G03ET_ULLAH_FIELD_COMMON_IRRIGATION_BASELINE.md) — Experimental Agriculture 56(3):331–346 (2020; online 2019), DOI 10.1017/S0014479719000395, publisher primary abstract; accepted null.

### R142 — Fog selection, condensate allocation, TEC marginal operation, stored irrigation quality and rice rain separation
- [AW-M01FQ](docs/AW_M01FQ_FERNANDEZ_FOG_DRAINAGE_SELECTION.md) — Atmospheric Research 315 (2025), 107869; accepted null.
- [AW-M02FS](docs/AW_M02FS_DHAMODHARAN_CONDENSATE_COMPETING_USE.md) — Applied Thermal Engineering 236 (2024), 121492; accepted null.
- [AW-M03FW](docs/AW_M03FW_SHOURIDEH_TEC_MARGINAL_OPERATING_MODE.md) — Thermal Science and Engineering Progress (2018), pp. 14–26; accepted null.
- [AW-M04FD](docs/AW_M04FD_HO_STORAGE_MICROBIAL_CROP_ENDPOINT.md) — Water Reuse 15(2) (2025), 300–318; author-hosted article PDF p.307; accepted null.
- [AW-G03EU](docs/AW_G03EU_RID_PHITSANULOK_IRRIGATION_RAIN_SCOPE.md) — Thai Royal Irrigation Department field report, Table 3 PDF p.6, 2015/16; accepted null.

### R143 — Wind nonmonotonicity, AC runtime, thermal denominator, metal share and Kalasin baseline
- [AW-M01FR](docs/AW_M01FR_MOSA_FOG_RAIN_WIND_NONMONOTONIC.md) — Earth Science Informatics 17 (2024), 617–631; accepted null.
- [AW-M02FT](docs/AW_M02FT_KIM_AC_RUNTIME_CONDENSATE_COMPETITION.md) — Energy 281 (2023), 128335; accepted null.
- [AW-M03FX](docs/AW_M03FX_WANG_SORPTION_HEAT_QUALIFIED_DENOMINATOR.md) — Energy 165 A (2018), 387–395; accepted null.
- [AW-M04FE](docs/AW_M04FE_XU_YANGTZE_FOG_METAL_SHARE_NOT_CONCENTRATION.md) — Journal of Environmental Sciences 71 (2018), 2–12; accepted null.
- [AW-G03EV](docs/AW_G03EV_SRIPHIROM_KALASIN_WATER_PROFIT_BASELINE.md) — Agricultural Water Management 290 (2023), 108586; accepted null.

### R144 — Field fog share, existing AC recovery economics, sorbent mass balance, fog ion loads and rice soil controls
- [AW-M01FS](docs/AW_M01FS_CARRERA_GALTE_FIELD_CATCHMENT_SCOPE.md) — Transactions of the ASABE 60(6) (2017), 1917–1923; accepted null.
- [AW-M02FU](docs/AW_M02FU_SOUZA_CAMPUS_CONDENSATE_PAYBACK_SCOPE.md) — Federal University of Alagoas civil engineering thesis, 2020, Tables 5–7 pp.40–41; accepted null.
- [AW-M03FY](docs/AW_M03FY_SLEITI_CAPTURE_RELEASE_COLLECTION.md) — Separation and Purification Technology 257 (2021), 117921; Table 2 experiment 1 and conclusion; accepted null.
- [AW-M04FF](docs/AW_M04FF_WANG_SEJILA_ION_LOAD_FOG_V_RAIN.md) — Environmental Pollution 253 (2019), 560–568; accepted null.
- [AW-G03EW](docs/AW_G03EW_ISUWAN_RICE_SOIL_HETEROGENEOUS_DENOMINATOR.md) — Science, Engineering and Health Studies 16 (2022), 22030010; accepted null.

### R145 — Mesh shade scope, AC ratio, solar gel, event/sample quality and rice savings denominators
- [AW-M01FT](docs/AW_M01FT_SHANYENGANA_MESH_WEAVE_DENOMINATOR.md) — Journal of Water Supply: Research and Technology-Aqua 52(3) (2003), 237–241; accepted null.
- [AW-M02FV](docs/AW_M02FV_CHEN_CONDENSATE_PRECOOLER_RATIO_AGGREGATION.md) — Energy Reports 12 (2024), 4004–4015; accepted null.
- [AW-M03FZ](docs/AW_M03FZ_KUMAR_THREE_DAY_SOLAR_GEL_SCOPE.md) — Materials Today: Proceedings 45(9) (2021), 7881–7884; accepted null.
- [AW-M04FG](docs/AW_M04FG_KHOURY_LEBANON_EVENT_SAMPLE_ION_SCOPE.md) — Atmospheric Pollution Research 15 (2024), 101958; accepted null.
- [AW-G03EX](docs/AW_G03EX_SUNTORNCHAI_RICE_ABSOLUTE_AND_RELATIVE_SAVINGS.md) — Khon Kaen Agriculture Journal 49(5) (2021), 1259–1267, p1262 Figure1; accepted null.

### R146 — Rain admixture, simulated substitution, solar modification, mist chemistry and rice water hold
- [AW-M01FU](docs/AW_M01FU_WANG_OYAMA_RAIN_CONTAMINATION_SCOPE.md) — Water, Air & Soil Pollution 232 (2021), 260; accepted null.
- [AW-M02FW](docs/AW_M02FW_MAGRINI_HVAC_DEMAND_INTERACTION.md) — Sustainability 9(8) (2017), 1309, §5; accepted null.
- [AW-M03GA](docs/AW_M03GA_ESSA_SOLAR_STILL_MODIFIER_COMMON_BASELINE.md) — Sustainable Energy Technologies and Assessments 39 (2020), 100712; accepted null.
- [AW-M04FH](docs/AW_M04FH_IGAWA_MIST_ION_ESTIMATION_NOT_BULK_ASSAY.md) — Atmospheric Environment 171 (2017), 230–236; accepted null.
- [AW-G03EY](docs/AW_G03EY_PATTANI_RICE_YIELD_UNIT_WATER_HOLD.md) — Pattani Rice Research Center, Thai Rice Department, 2021 dry-season experiment abstract; accepted null.

### R147 — Fog unit hold, actual vs theoretical condensate, measured foldable range, acidity and blue water footprint
- [AW-M01FV](docs/AW_M01FV_OLIVIER_CAPE_COLUMBINE_UNIT_HOLD.md) — Water SA 28(4) (2002), 349–360, Table8 and pp357–358; accepted null.
- [AW-M02FX](docs/AW_M02FX_MELO_HOSPITAL_RECOVERY_THEORETICAL_V_ACTUAL.md) — Fórum Ambiental da Alta Paulista 19(3) (2023), pp168–181, p173 and conclusion; accepted null.
- [AW-M03GB](docs/AW_M03GB_FATHY_FOLDABLE_RANGE_SERVICE_COST.md) — Renewable Energy 162 (2020), 1462–1489; accepted null.
- [AW-M04FI](docs/AW_M04FI_LIANG_TAIWAN_FOG_ACID_ACTIVITY_SCOPE.md) — Journal of Environmental Quality 38(2) (2009), 627–636; accepted null.
- [AW-G03EZ](docs/AW_G03EZ_MAELAO_RICE_BLUE_VS_TOTAL_WATER_FOOTPRINT.md) — 11th THAICID National Symposium, Mae Lao Pathum Thani1 2019 dry season, Table2 printed p118; accepted null.

### R148 — Artificial fog controls, cooling recovery, sorption area, pollutant load, Thai rice and Pangola schedules
- [AW-M01FW](docs/AW_M01FW_ELSHENNAWY_ARTIFICIAL_FOG_MESH_SCOPE.md) — Water Resources Management 37 (2023), 6107–6126, Table2 p6118; accepted null.
- [AW-M02FY](docs/AW_M02FY_DHAMODHARAN_CONDENSATE_CAPACITY_SCOPE.md) — Thermal Science and Engineering Progress 59 (2025), 103255; accepted null.
- [AW-M03GC](docs/AW_M03GC_TALAAT_CONICAL_AREA_RANGE_SCOPE.md) — Renewable Energy 119 (2018), 662–674; accepted null.
- [AW-M04FJ](docs/AW_M04FJ_IGAWA_FOG_DEPOLLUTION_LOAD_NOT_DILUTION.md) — Environmental Science & Technology 32(11) (1998), 1566–1572; accepted null.
- [AW-G03FA](docs/AW_G03FA_STUART_FORCED_AWD_BASELINE_CONFOUND.md) — Field Crops Research 220 (2018), 78–87; accepted null.
- [AW-G03FB](docs/AW_G03FB_DEUTSCHMANN_PANGOLA_REGROWTH_IRRIGATION_GAP.md) — Italian Journal of Animal Science 16(3) (2017), 521–529; accepted null.

### R149 — Fog flux, modeled condensate versus field disposal, solar fan input, fog assay independence, seasonal rice and Pangola event depth
- [AW-M01FX](docs/AW_M01FX_MONCUQUET_FLOW_VERSUS_EFFICIENCY.md) — Atmospheric Research (2022), 106312; accepted null.
- [AW-M02FZ](docs/AW_M02FZ_CARVALHO_BRASILIA_MODEL_NOT_METER.md) — XVI National Symposium on Building Systems, Brasília (2025), Table1 p4; accepted null.
- [AW-M03GD](docs/AW_M03GD_GAD_SOLAR_FAN_ANCILLARY_SCOPE.md) — Renewable Energy 22(4) (2001), 541–556; accepted null.
- [AW-M04FK](docs/AW_M04FK_NIEBERDING_FOG_EVENT_SAMPLE_INDEPENDENCE.md) — Aerosol and Air Quality Research 18 (2018), 37–48; accepted null.
- [AW-G03FC](docs/AW_G03FC_SRIPHIROM_COMPLETE_INCOMPLETE_AWD_SEASON.md) — Journal of Cleaner Production 223 (2019); accepted null.
- [AW-G03FD](docs/AW_G03FD_SOTOMAYOR_PANGOLA_SUPPLEMENTAL_EVENT_DEPTH.md) — Journal of Agriculture of the University of Puerto Rico 57(3) (1973), 173–184; accepted null.

### R150 — independent original machine and additional applied agricultural lanes
Four original machine research packets (M01–M04) and two special agricultural application packets (G03), disjoint outputs, no dual counting or substitution. Original machine research evaluates capture/transfer/quality; applied agriculture evaluates matched crop service and costs. All accepted endpoints null.
- [AW-M01FY](docs/AW_M01FY_FOG_PRINTED_COMPLEMENT.md) — original_machine; SN Applied Sciences 3:516, abstract and §2; accepted null.
- [AW-M02GA](docs/AW_M02GA_CONDENSATE_DUTY_CLOCK.md) — original_machine; ASEE Southeast conference, discussion pp. 4–5; accepted null.
- [AW-M03GE](docs/AW_M03GE_DESICCANT_TRANSFER_NOT_RECOVERY.md) — original_machine; Renewable Energy 27:13–25, abstract and conclusion preview; accepted null.
- [AW-M04FL](docs/AW_M04FL_FOG_ACID_EQUIVALENT_SCOPE.md) — original_machine; Geochemical Journal 54:315–326, abstract; accepted null.
- [AW-G03FE](docs/AW_G03FE_THAI_RICE_RAINY_COST_CLOCK.md) — special_applied_agriculture; Agriculture and Natural Resources 57:777–786, Tables 4–5 p783, DOI 10.34044/j.anres.2023.57.5.04; accepted null.
- [AW-G03FF](docs/AW_G03FF_PANGOLA_K_YEAR_CONFOUNDER.md) — special_applied_agriculture; J Agric Univ Puerto Rico 72(1):81–90, methods and results pp82–85; accepted null.

## 2026-12-31 — Owner all-16 continuity policy
Added [all-16 principal queues and scalable sublane directive](docs/OWNER_ALL16_SCALABLE_RESEARCH_DIRECTIVE_2026-12-31.md), separate from R150 and not counted as science progress. Existing navigation and research packet artifacts preserved.

### R151 — independent machine and agricultural service evidence
Four original machine research packets and two additional agricultural AWG packets, independent outputs, no dual credit per owner all-16 directive. Source-scope only; all accepted endpoints null.
- [AW-M01FZ](docs/AW_M01FZ_CFD_AERODYNAMIC_NOT_TANK.md) — original_machine; Atmospheric Research 245:105123 DOI 10.1016/j.atmosres.2020.105123, abstract; accepted null.
- [AW-M02GB](docs/AW_M02GB_CONDENSATE_MONTH_WEIGHTING.md) — original_machine; Building and Environment 117:127–134 DOI 10.1016/j.buildenv.2017.02.025, §2.4 and §3.4; accepted null.
- [AW-M03GF](docs/AW_M03GF_PYRAMID_HOST_SOLUTION_RATIO.md) — original_machine; Renewable Energy 32:157–172 DOI 10.1016/j.renene.2006.01.015, abstract; accepted null.
- [AW-M04FM](docs/AW_M04FM_FOG_THROUGHFALL_MEDIA.md) — original_machine; Water Air Soil Pollution 233:474 DOI 10.1007/s11270-022-05939-5; institutional primary abstract; accepted null.
- [AW-G03FG](docs/AW_G03FG_THAI_WATERSHED_FOOTPRINT_SCOPE.md) — special_applied_agriculture; Sustainability 9:2283 DOI 10.3390/su9122283, §2.3 and §3.1; accepted null.
- [AW-G03FH](docs/AW_G03FH_PANGOLA_GRAZING_RAIN_UNIT.md) — special_applied_agriculture; Journal of Agriculture of University of Puerto Rico pp179–185, Table 1 p181 and Table 2 p182; accepted null.

### R152 — independent machine and agricultural service evidence
Four original machine packets, two additional agricultural AWG packets; independent outputs and acceptance states, no dual credit. All accepted endpoints null.
- [AW-M01GA](docs/AW_M01GA_PARAMO_MIXED_PRECIPITATION.md) — original_machine; Rev U.D.C.A 26(1):e1994, DOI 10.31910/rudca.v26.n1.2023.1994, bilingual abstract; accepted null.
- [AW-M02GC](docs/AW_M02GC_CONDENSATE_REUSE_COMPETITION.md) — original_machine; Energy Reports DOI 10.1016/j.egyr.2021.01.037, abstract and highlights; accepted null.
- [AW-M03GG](docs/AW_M03GG_TWIN_COLUMN_CYCLE_ACCOUNTING.md) — original_machine; Renewable Energy 29:1515–1535 DOI 10.1016/S0960-1481(03)00020-X, abstract; accepted null.
- [AW-M04FN](docs/AW_M04FN_FOG_ION_LOAD_CONCENTRATION.md) — original_machine; Atmospheric Research 164–165:328–338 DOI 10.1016/j.atmosres.2015.05.002, abstract; accepted null.
- [AW-G03FI](docs/AW_G03FI_THAI_AWD_INTENTION_NOT_SERVICE.md) — special_applied_agriculture; Water 15:402 DOI 10.3390/w15030402, §§4.1–4.3 and data availability; accepted null.
- [AW-G03FJ](docs/AW_G03FJ_THAI_PANGOLA_SPRINKLER_CLOCK.md) — special_applied_agriculture; Journal of Science Engineering and Technology 6(2):37–46; methods p39 and abstract p37, published 27 Oct 2026; accepted null.

### R153 — independent machine and agricultural service evidence
Four original machine research packets plus two additional agricultural AWG packets; no dual credit. All acceptance gates null, preserve historical corrections.
- [AW-M01GB](docs/AW_M01GB_FOG_SUBSIDY_RESOURCE_COST.md) — original_machine; Water International 42(8):1022–1036 DOI 10.1080/02508060.2017.1393714, institutional author abstract; accepted null.
- [AW-M02GD](docs/AW_M02GD_CONDENSATE_INTERVAL_SUM.md) — original_machine; IOSR-JMCE 18(3):13–19 DOI 10.9790/1684-1803021319, Table1 p15 and calculation; accepted null.
- [AW-M03GH](docs/AW_M03GH_SALT_MASS_CONCENTRATION_BALANCE.md) — original_machine; Renewable Energy 19:625–635 DOI 10.1016/S0960-1481(99)00068-3; indexed publisher preview and author abstract https://ideas.repec.org/a/eee/renene/v19y2000i4p625-635.html; accepted null.
- [AW-M04FO](docs/AW_M04FO_FOG_DEW_SULFATE_RATIO.md) — original_machine; Aerosol Air Quality Research 18:26–36 DOI 10.4209/aaqr.2017.01.0033, abstract and Table1; accepted null.
- [AW-G03FK](docs/AW_G03FK_THAI_DRY_RICE_IRRIGATION_COST_SCOPE.md) — special_applied_agriculture; Agriculture and Natural Resources 57:437–446 DOI 10.34044/j.anres.2023.57.3.09, Tables5–6 p444; accepted null.
- [AW-G03FL](docs/AW_G03FL_PANGOLA_FARM_NUTRIENT_YIELD_SCOPE.md) — special_applied_agriculture; Journal of Agriculture 25(1):47–57, Tables2–4 pp51–54; accepted null.

### R154 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GC](docs/AW_M01GC_FOG_PROTOTYPE_TO_INSTALLED_SCALE.md) — original_machine; Isabela Island Harvesting Water field project primary report; accepted null.
- [AW-M02GE](docs/AW_M02GE_CONDENSATE_CENSUS_UNIT_HOURS.md) — original_machine; IOP Conf Ser Mater Sci Eng 737:012177 DOI 10.1088/1757-899X/737/1/012177, Table1 pp3–4; accepted null.
- [AW-M03GI](docs/AW_M03GI_DESICCANT_EFFECTIVENESS_SCOPE.md) — original_machine; Energy 35:5192–5201 DOI 10.1016/j.energy.2010.07.047; indexed publisher and author abstract https://ideas.repec.org/a/eee/energy/v35y2010i12p5192-5201.html; accepted null.
- [AW-M04FP](docs/AW_M04FP_FOG_FOUR_SITE_DILUTION.md) — original_machine; Aerosol Air Quality Research 16:618–631 DOI 10.4209/aaqr.2015.03.0154; primary abstract and conclusions; accepted null.
- [AW-G03FM](docs/AW_G03FM_RICE_FREE_CHANNEL_PRICE_SCOPE.md) — special_applied_agriculture; Science Engineering and Health Studies 19:25030004 DOI 10.69598/sehs.19.25030004, §§2.1–2.2 and abstract; accepted null.
- [AW-G03FN](docs/AW_G03FN_CP_PANGOLA_SPLIT_N_CONFOUND.md) — special_applied_agriculture; Agriculture and Natural Resources 33(4):515–521, Table1 p517; accepted null.

### R155 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GD](docs/AW_M01GD_FOG_MAXIMUM_CAPEX_BOUND.md) — original_machine; Busitema University dissertation indexed abstract; accepted null.
- [AW-M02GF](docs/AW_M02GF_CONDENSATE_NO_TARIFF_BASELINE.md) — original_machine; Research Society and Development, abstract and rights; accepted null.
- [AW-M03GJ](docs/AW_M03GJ_REGENERATOR_EVAPORATION_NOT_CONDENSATE.md) — original_machine; Energy 36:3992–4001 abstract and indexed methods; accepted null.
- [AW-M04FQ](docs/AW_M04FQ_CLOUD_FRACTION_SEQUENCING_NOT_CFU.md) — original_machine; Aerosol and Air Quality Research 18:1–14, Fig.3 and sequencing methods indexed; accepted null.
- [AW-G03FO](docs/AW_G03FO_RICE_PLOT_WATER_VS_MARGINAL_SERVICE.md) — special_applied_agriculture; Agriculture and Natural Resources 58:603–616 DOI10.34044/j.anres.2024.58.5.07, p605/p607/Fig2 p613; accepted null.
- [AW-G03FP](docs/AW_G03FP_GIANT_PANGOLA_MOISTURE_CONFOUND.md) — special_applied_agriculture; Agriculture and Natural Resources 22(1):37–44 abstract; accepted null.

### R156 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GE](docs/AW_M01GE_FOG_SHADE_MODEL_DRAINAGE_HOLD.md) — original_machine; IOE Graduate Conference pp389–394, Tables 3–4; accepted null.
- [AW-M02GG](docs/AW_M02GG_CONDENSATE_HETEROGENEOUS_UNIT_HOURS.md) — original_machine; Revista Hábitat Sustentable 3(2):66–74, Tables1–3 p71; accepted null.
- [AW-M03GK](docs/AW_M03GK_DESICCANT_DRY_SUPPORT_DENOMINATOR.md) — original_machine; Renewable Energy 28:1587–1596, indexed abstract/Fig2 discussion; accepted null.
- [AW-M04FR](docs/AW_M04FR_NEUTRAL_FOG_ION_BALANCE_NOT_CLEARANCE.md) — original_machine; Atmosphere 13(3):497 §§2.2,3.4,3.7; accepted null.
- [AW-G03FQ](docs/AW_G03FQ_RICE_IRRIGATION_VS_CONSUMPTIVE_DENOMINATOR.md) — special_applied_agriculture; Scientific Reports 15:39660, abstract and phase2 methods; accepted null.
- [AW-G03FR](docs/AW_G03FR_PANGOLA_RAINFALL_SEASONAL_CONFOUND.md) — special_applied_agriculture; Journal of Agriculture of University of Puerto Rico, p107 Fig2 discussion; accepted null.

### R157 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GF](docs/AW_M01GF_FOG_MESH_RANGE_COST_BREAK_EVEN.md) — original_machine; Journal of the Textile Institute indexed abstract, Politecnico di Milano research portal; accepted null.
- [AW-M02GH](docs/AW_M02GH_CONDENSATE_OPERATING_DAY_DENOMINATOR.md) — original_machine; FUMEC dissertation, weekly Tables 04–08 (full PDF in repository); accepted null.
- [AW-M03GL](docs/AW_M03GL_PACKED_BED_AIR_GRADIENT_BOUND.md) — original_machine; Renewable Energy 27:525–541 indexed abstract/experimental snippet; accepted null.
- [AW-M04FS](docs/AW_M04FS_FOG_SULFUR_SPECIATION_LOAD.md) — original_machine; Atmospheric Chemistry and Physics 16:437–453 abstract; accepted null.
- [AW-G03FS](docs/AW_G03FS_RICE_PUMP_CARBON_BASELINE.md) — special_applied_agriculture; Sustainability 18(10):5097 §§2.4,3.3, Fig5; accepted null.
- [AW-G03FT](docs/AW_G03FT_PANGOLA_TDN_NOT_DRY_HARVEST.md) — special_applied_agriculture; Journal of Agriculture of University of Puerto Rico, pp195–198 Tables2–3; accepted null.

### R158 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GG](docs/AW_M01GG_ELECTROSTATIC_AREA_GAIN_COST_HOLD.md) — original_machine; Journal of Electrostatics 96:128–133, abstract/Table2 discussion indexed; accepted null.
- [AW-M02GI](docs/AW_M02GI_CONDENSATE_COMPETING_USE_DEMAND.md) — original_machine; National Journal of City Management 8(65), abstract and license; accepted null.
- [AW-M03GM](docs/AW_M03GM_FLUIDIZED_REGENERATION_TEMPERATURE_BOUND.md) — original_machine; Renewable Energy 30:1913–1921, indexed primary abstract; accepted null.
- [AW-M04FT](docs/AW_M04FT_FOG_ALKALINITY_SHARE_BOUND.md) — original_machine; Environmental Monitoring and Assessment 133:435–445, DOI10.1007/s10661-006-9598-6, abstract; accepted null.
- [AW-G03FU](docs/AW_G03FU_RICE_NURSERY_WATER_DEPTH_SCALE.md) — special_applied_agriculture; Khon Kaen Agriculture Journal 52(5):1021–1038 DOI10.14456/kaj.2024.74, Methods/Table6 p1033; accepted null.
- [AW-G03FV](docs/AW_G03FV_PANGOLA_FERTILITY_MARGIN_NOT_AWG.md) — special_applied_agriculture; Thai DLD Animal Nutrition annual research report, project 50(1)-0214-044, English abstract; accepted null.

### R159 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GH](docs/AW_M01GH_FOG_MODELED_FLUX_CONSERVATION.md) — original_machine; Aerosol and Air Quality Research 18:200–213, abstract; accepted null.
- [AW-M02GJ](docs/AW_M02GJ_CONDENSATE_STORAGE_AND_PAYBACK_SCOPE.md) — original_machine; XII SEGeT conference, abstract §§5,6.2,7.2; accepted null.
- [AW-M03GN](docs/AW_M03GN_SORBENT_REGENERATION_FAN_WORK_BOUND.md) — original_machine; International Journal of Heat and Technology 34:103–109, Tables3–4; accepted null.
- [AW-M04FU](docs/AW_M04FU_FOG_BUFFERING_LEAD_NEGATIVE_CONTROL.md) — original_machine; Environmental Science and Pollution Research 30:25635–25649, DOI10.1007/s11356-022-22571-2, primary abstract; accepted null.
- [AW-G03FW](docs/AW_G03FW_RICE_SALINITY_WATER_SERVICE_LOSS.md) — special_applied_agriculture; Chilean Journal of Agricultural Research 83(5), abstract and Table7 discussion; accepted null.
- [AW-G03FX](docs/AW_G03FX_PANGOLA_IRRIGATION_ACCOUNTING_RESIDUAL.md) — special_applied_agriculture; Technical Paper15-5, Comparison Table of Cost and Return; official publication, underlying DLD raw survey not available; accepted null.

### R160 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GI](docs/AW_M01GI_FOG_SURFACE_AGEING_COST_BOUND.md) — original_machine; Micro and Nano Engineering 22:100236, publisher abstract and highlights; accepted null.
- [AW-M02GK](docs/AW_M02GK_CONDENSATE_HOURLY_SPREAD_NOT_DAILY.md) — original_machine; Ciência e Natura 46 e87077, Table3 discussion pp13–14; accepted null.
- [AW-M03GO](docs/AW_M03GO_FLUIDIZED_ENERGY_FACTOR_SCOPE.md) — original_machine; Applied Energy 155:708–718, abstract/Table1/conclusions; accepted null.
- [AW-M04FV](docs/AW_M04FV_DEPOSITED_FOG_ION_SHARE_LIMIT.md) — original_machine; Aerosol and Air Quality Research 24:230098, abstract and methods indexed; accepted null.
- [AW-G03FY](docs/AW_G03FY_RICE_RESOURCE_SUBSIDY_DENOMINATOR.md) — special_applied_agriculture; Development Economic Review 20(2), Tables10–11 pp113–115, field/secondary CBA; accepted null.
- [AW-G03FZ](docs/AW_G03FZ_PANGOLA_DEPTH_TARGET_NOT_METERED_IRRIGATION.md) — special_applied_agriculture; Thai DLD R4907 pp90–103, methods p94; accepted null.

### R161 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GJ](docs/AW_M01GJ_FOG_CLOG_DEPOSITION_DRAINAGE_SCOPE.md) — original_machine; Authors’ preprint pp19–21 Eqs14–15, final DOI 10.1021/acs.langmuir.4c00075; accepted null.
- [AW-M02GL](docs/AW_M02GL_CONDENSATE_MEAN_ROUNDING_TIME_SCOPE.md) — original_machine; ENTAC 2026 DOI 10.46421/entac.v21i1.8721 Table1 and abstract; accepted null.
- [AW-M03GP](docs/AW_M03GP_ROTARY_DESICCANT_UPTAKE_GEOMETRIC_SCOPE.md) — original_machine; Renewable Energy 30:1689–1712 indexed publisher abstract; accepted null.
- [AW-M04FW](docs/AW_M04FW_FOG_RAIN_CONCENTRATION_DEPOSITION_DISTINCTION.md) — original_machine; Water Air Soil Pollution 186:273–288 primary abstract; accepted null.
- [AW-G03GA](docs/AW_G03GA_RICE_RD41_WATER_AND_ROOT_SERVICE.md) — special_applied_agriculture; SWU Science and Technology 12(24), primary Thai/English abstract; accepted null.
- [AW-G03GB](docs/AW_G03GB_PANGOLA_CUT_INTERVAL_DEMAND_CONFOUND.md) — special_applied_agriculture; Journal of Agriculture of the University of Puerto Rico PDF Tables1–2 pp28–29 and printed p31; accepted null.

### R162 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GK](docs/AW_M01GK_FOG_THIN_GRID_CLOGGING_MODEL_SCOPE.md) — original_machine; Separation and Purification Technology 354(5)129137 DOI10.1016/j.seppur.2024.129137, abstract/Equation6 preview; accepted null.
- [AW-M02GM](docs/AW_M02GM_CONDENSATE_PROTOTYPE_STORAGE_PV_NAMEPLATE.md) — original_machine; BJPE10(2)225–232 DOI10.47456/bjpe.v10i2.44255 pp227–230; accepted null.
- [AW-M03GQ](docs/AW_M03GQ_DESICCANT_MULTILAYER_MARGINAL_FAN_COST.md) — original_machine; Renewable Energy34:255–265 DOI10.1016/j.renene.2008.04.011 primary abstract/methods; accepted null.
- [AW-M04FX](docs/AW_M04FX_FOG_QUALITY_SITE_SAMPLE_WEIGHTING.md) — original_machine; Atmospheric Research DOI10.1016/j.atmosres.2009.11.008 primary abstract/method snippets; accepted null.
- [AW-G03GC](docs/AW_G03GC_RICE_AWD_METHANE_SERVICE_NOT_WATER_VOLUME.md) — special_applied_agriculture; Engineering Journal of Research and Development25(1), printed p63 §3.1 screenshot; journal abstract; accepted null.
- [AW-G03GD](docs/AW_G03GD_PANGOLA_ERODED_SOIL_NONWATER_CONFOUND.md) — special_applied_agriculture; Journal of Agriculture of University of Puerto Rico, primary abstract PDF p1, manuscript submitted 1986; accepted null.

### R163 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GL](docs/AW_M01GL_FOG_TUNNEL_INCLINATION_PROJECTION_SCOPE.md) — original_machine; Applied Thermal Engineering181:115963 DOI10.1016/j.applthermaleng.2020.115963 author-affiliated abstract; accepted null.
- [AW-M02GN](docs/AW_M02GN_CONDENSATE_PRELIMINARY_COST_RESIDUAL.md) — original_machine; ENSUS 2020 primary PDF Tables1–2 p7 and Table5 pp10–11; accepted null.
- [AW-M03GR](docs/AW_M03GR_SOLAR_REGENERATION_DIRECTION_REVERSAL.md) — original_machine; Renewable Energy32:173–182 DOI10.1016/j.renene.2006.02.009 primary abstract/conclusion; accepted null.
- [AW-M04FY](docs/AW_M04FY_SHANGHAI_FOG_ION_EQUIVALENT_BALANCE_SCOPE.md) — original_machine; Atmospheric Environment DOI10.1016/j.atmosenv.2011.04.036 indexed primary abstract; accepted null.
- [AW-G03GE](docs/AW_G03GE_RICE_BIOCHAR_AWD_TOTAL_WATER_COST_BOUND.md) — special_applied_agriculture; Soil Science and Plant Nutrition66:235–246 DOI10.1080/00380768.2019.1706431 publisher-indexed primary excerpts Fig5 and methods; accepted null.
- [AW-G03GF](docs/AW_G03GF_PANGOLA_CUT_HEIGHT_RAINFALL_CONFOUND.md) — special_applied_agriculture; Journal of Agriculture of University of Puerto Rico pp46–49, Table1 p47; accepted null.

R163 correction: AW-M02GN Table2 printed p92 source row255.75 vs7×2.15×15=225.75L/day; reported 2150.85/47318.7 vs corrected 2120.85/46658.7 L. No additional independent source count; source values kept, acceptance null. See [corrected packet](docs/AW_M02GN_CONDENSATE_PRELIMINARY_COST_RESIDUAL.md).

### R164 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GM](docs/AW_M01GM_FOG_WETTABILITY_REGIME_REVERSAL.md) — original_machine; Frontiers in Physics9:680641 DOI10.3389/fphy.2021.680641 Figures5–10; accepted null.
- [AW-M02GO](docs/AW_M02GO_CONDENSATE_SCHOOL_CAPTURE_DENOMINATOR.md) — original_machine; 10º Fórum de Extensão e Cultura UEM, results/discussion; accepted null.
- [AW-M03GS](docs/AW_M03GS_SILICA_SHELF_REGENERATION_ENERGY_OPTIMUM_SCOPE.md) — original_machine; Renewable Energy13:105–119 DOI10.1016/S0960-1481(97)00056-6 primary abstract; accepted null.
- [AW-M04FZ](docs/AW_M04FZ_FOG_SOIL_PH_MATRIX_NOT_QUALITY.md) — original_machine; Tellus B57(5):436–439 primary abstract DOI10.3402/tellusb.v57i5.16566; accepted null.
- [AW-G03GG](docs/AW_G03GG_RICE_STUBBLE_AWD_WATER_PRODUCTIVITY_AGGREGATION.md) — special_applied_agriculture; Soil Science and Plant Nutrition65:203–207 DOI10.1080/00380768.2019.1579615 Table1 printed p206; accepted null.
- [AW-G03GH](docs/AW_G03GH_PANGOLA_IRRIGATED_FORAGE_SPECIES_SCOPE.md) — special_applied_agriculture; Agronomy Journal51(2):111–113 primary publisher synopsis DOI10.2134/agronj1959.00021962005100020016x; accepted null.

### R165 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GN](docs/AW_M01GN_FOG_COLLECTOR_FLOW_DIRECTION_EFFICIENCY.md) — original_machine; Scientific Reports12:4658 DOI10.1038/s41598-022-08701-3 Figure10 primary PDF indexed; accepted null.
- [AW-M02GP](docs/AW_M02GP_CONDENSATE_GAMMA_ZERO_AND_TIME_SCOPE.md) — original_machine; Applied Water Science16:220 DOI10.1007/s13201-026-02874-2 materials/methods and conclusions; accepted null.
- [AW-M03GT](docs/AW_M03GT_DESICCANT_SIMULATOR_PHASE_MASS_BALANCE.md) — original_machine; Renewable Energy17:549–568 DOI10.1016/S0960-1481(98)00776-9 primary indexed abstract; accepted null.
- [AW-M04GA](docs/AW_M04GA_KOREA_FOG_PH_AGGREGATION_ION_MASS.md) — original_machine; Journal of Atmospheric Chemistry55:13–29 DOI10.1007/s10874-005-9004-8 primary abstract; accepted null.
- [AW-G03GI](docs/AW_G03GI_RICE_AWD_SEEDLING_AGE_WATER_SERVICE.md) — special_applied_agriculture; Paddy and Water Environment13:215–227 DOI10.1007/s10333-014-0423-5 primary abstract; accepted null.
- [AW-G03GJ](docs/AW_G03GJ_PANGOLA_SPLIT_NITROGEN_WATER_COMPARATOR_SCOPE.md) — special_applied_agriculture; Agriculture and Natural Resources33(3):303–309 primary abstract; accepted null.

### R166 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GO](docs/AW_M01GO_COOLING_TOWER_DRIFT_RECOVERY_DENOMINATOR.md) — original_machine; Energy89:1018–1028 DOI10.1016/j.energy.2015.06.050 primary abstract; accepted null.
- [AW-M02GQ](docs/AW_M02GQ_CONDENSATE_GARANHUNS_MONTHLY_ROW_RESIDUAL.md) — original_machine; I CONIMAS III CONIDIS primary PDF Table1 and conclusion; accepted null.
- [AW-M03GU](docs/AW_M03GU_SILICA_PACKED_BED_LENGTH_PARTICLE_SCOPE.md) — original_machine; International Journal of Heat and Mass Transfer37:1173–1179 DOI10.1016/0017-9310(94)90203-8 primary abstract; accepted null.
- [AW-M04GB](docs/AW_M04GB_CLOUD_RAIN_ION_RATIO_EXCEPTIONS.md) — original_machine; Environmental Science and Pollution Research31:53304–53314 DOI10.1007/s11356-024-34793-7 primary abstract; accepted null.
- [AW-G03GK](docs/AW_G03GK_RICE_IRRIGATION_ARSENIC_MATCHED_SERVICE.md) — special_applied_agriculture; Global Change Biology21:407–417 DOI10.1111/gcb.12701 Tables3–4 printed p413; accepted null.
- [AW-G03GL](docs/AW_G03GL_PANGOLA_NITROGEN_CUT_CROSS_FACTOR_BASELINE.md) — special_applied_agriculture; Agriculture and Natural Resources33(1):21–32 primary abstract; accepted null.

### R167 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GP](docs/AW_M01GP_FOG_PERIODIC_VIBRATION_INCREMENTAL_ENERGY.md) — original_machine; Results in Engineering29:108617 DOI10.1016/j.rineng.2025.108617 primary abstract/highlights; accepted null.
- [AW-M02GR](docs/AW_M02GR_CONDENSATE_GAZIPUR_ANNUAL_COST_ROW_CHECK.md) — original_machine; Desalination and Water Treatment210:164–169 DOI10.5004/dwt.2021.26571 Tables3–5 pp167–168; accepted null.
- [AW-M03GV](docs/AW_M03GV_DESICCANT_DIFFUSIVITY_SENSITIVITY_SCOPE.md) — original_machine; International Journal of Thermal Sciences41:41–49 DOI10.1016/S1290-0729(01)01302-3 primary abstract; accepted null.
- [AW-M04GC](docs/AW_M04GC_CLOUD_BLACK_CARBON_FILTERED_SCOPE.md) — original_machine; Atmospheric Environment129:256–264 DOI10.1016/j.atmosenv.2016.01.028 indexed primary abstract/overview; accepted null.
- [AW-G03GM](docs/AW_G03GM_RICE_SHALLOW_GROUNDWATER_WATER_SAVING_BOUND.md) — special_applied_agriculture; Agricultural Water Management65:193–210 DOI10.1016/j.agwat.2003.09.002 author-affiliated institutional abstract; accepted null.
- [AW-G03GN](docs/AW_G03GN_PANGOLA_REGROWTH_TOTAL_N_RESPONSE_BOUND.md) — special_applied_agriculture; Journal of Agriculture32(1):118–125 Table1 printed p121; accepted null.

### R168 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GQ](docs/AW_M01GQ_FOG_ASYMMETRIC_FLUX_RESIDUAL_DIMENSIONS.md) — original_machine; Surfaces and Interfaces, publisher abstract; accepted null.
- [AW-M02GS](docs/AW_M02GS_CONDENSATE_PURIFIER_RECOVERY_DENOMINATOR_AUDIT.md) — original_machine; Licuri, pp.32–44, Tables 3 and 5 printed pp.37,40; accepted null.
- [AW-M03GW](docs/AW_M03GW_DESICCANT_COATING_HEAT_MASS_BOTTLENECK.md) — original_machine; International Journal of Heat and Mass Transfer 92:149–157, abstract and conclusion; accepted null.
- [AW-M04GD](docs/AW_M04GD_CLOUD_SE_SPECIATION_ACIDITY_LAB_SCOPE.md) — original_machine; Atmospheric Research 276:106253; indexed publisher abstract and methods excerpt; accepted null.
- [AW-G03GO](docs/AW_G03GO_RICE_STRAW_FLOODING_STATIC_STORAGE_SCOPE.md) — special_applied_agriculture; Kasetsart J. Nat. Sci. 33:295–302, methods and discussion p.297; accepted null.
- [AW-G03GP](docs/AW_G03GP_PANGOLA_POT_FIELD_WATER_CONFOUNDING.md) — special_applied_agriculture; J. Agriculture Univ. Puerto Rico 64(1):9–27; printed pp11–12,20, DOI 10.46429/jaupr.v64i1.10243; accepted null.

### R169 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GR](docs/AW_M01GR_FOG_JANUS_TIME_FLUX_NON_EQUIVALENCE.md) — original_machine; ACS Omega 10:23421–23426, abstract and conclusion; accepted null.
- [AW-M02GT](docs/AW_M02GT_AC_CONDENSATE_MONITORED_VS_INSTALLED_CAPACITY.md) — original_machine; IFMG Bambuí dissertation repository indexed metadata and author abstract, 2026-02-12; accepted null.
- [AW-M03GX](docs/AW_M03GX_DESICCANT_FILM_AREA_AND_RESISTANCE_SCOPE.md) — original_machine; Transactions JSRAE DOI 10.11322/tjsrae.19-10DC_OA, §2.1.3 and summary; accepted null.
- [AW-M04GE](docs/AW_M04GE_CLOUD_PEROXIDE_CENSORING_ACTIVITY_RANGE.md) — original_machine; Atmospheric Environment 35:645–655, indexed publisher abstract and summary; accepted null.
- [AW-G03GQ](docs/AW_G03GQ_RICE_METERED_IRRIGATION_VS_RAIN_DENOMINATOR.md) — special_applied_agriculture; IJAT 17(3):1171–1182, Tables1,4–6 pp1175–1177; methods p1174; accepted null.
- [AW-G03GR](docs/AW_G03GR_PANGOLA_DRY_SEASON_IRRIGATION_EVENT_VS_RAIN_VOLUME.md) — special_applied_agriculture; J. Agriculture Univ. Puerto Rico 62(4):389–398, procedure p390; accepted null.

### R170 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GS](docs/AW_M01GS_FOG_JANUS_TILT_SOURCE_RESIDUAL.md) — original_machine; Small Structures, §2.5, abstract and conclusion; accepted null.
- [AW-M02GU](docs/AW_M02GU_CONDENSATE_NATIONAL_MODEL_ENERGY_BOUNDARY.md) — original_machine; Water Resources and Industry 36:100383; publisher abstract and separately pre-proof §3.3, pp21–23; accepted null.
- [AW-M03GY](docs/AW_M03GY_DESICCANT_COMPOSITE_SHEET_SYSTEM_SCALE_GAP.md) — original_machine; Energy 141:149–158 publisher abstract; accepted null.
- [AW-M04GF](docs/AW_M04GF_CLOUD_DISSOLVED_METAL_SPECIES_SCOPE.md) — original_machine; Atmospheric Environment 31:2515–2526, author abstract; accepted null.
- [AW-G03GS](docs/AW_G03GS_RICEBERRY_WATER_PRODUCTIVITY_TABLE_SCOPE.md) — special_applied_agriculture; Thai Agricultural Research Journal 38(2):128–138, Tables3–5 pp134–135; DOI 10.14456/thaidoa-agres.2020.9; accepted null.
- [AW-G03GT](docs/AW_G03GT_DIGIT_GRASS_ANALOGUE_RAINWATER_MIXTURE_SCOPE.md) — special_applied_agriculture; Agricultural Water Management 259:107266, abstract and discussion preview; accepted null.

### R171 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GT](docs/AW_M01GT_FOG_AUXILIARY_WATER_NET_BALANCE.md) — original_machine; Small, early view 28 Nov 2026; author abstract indexed PMID43104802; accepted null.
- [AW-M02GV](docs/AW_M02GV_CONDENSATE_EVAPORATED_VS_RETAINED_SERVICE.md) — original_machine; Energy Reports 15:109037, §3.3.2 and conclusion; accepted null.
- [AW-M03GZ](docs/AW_M03GZ_DESICCANT_RELEASE_VS_CONDENSED_WATER.md) — original_machine; Energy 245:123206 author abstract; accepted null.
- [AW-M04GG](docs/AW_M04GG_FOG_DUPLICATE_SAMPLES_AND_PH_SCOPE.md) — original_machine; Atmospheric Environment 29(17):2235–2252, indexed publisher abstract; accepted null.
- [AW-G03GU](docs/AW_G03GU_RICE_SANDY_LOAM_WATER_YIELD_TRADEOFF.md) — special_applied_agriculture; IJAT 9(6):1545–1560, Table4a and methods; accepted null.
- [AW-G03GV](docs/AW_G03GV_PANGOLA_SEASONAL_FERTILIZER_SOURCE_CONFLICT.md) — special_applied_agriculture; INIAP thesis summary Spanish p53/English p56, metadata handle 41000/567; accepted null.

### R172 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GU](docs/AW_M01GU_YU_FOG_NET_SAMPLE_BOUNDARY.md) — original_machine; JMST primary PDF, DOI 10.1016/j.jmst.2020.05.054; §2.3 and Fig.6/eq.7; accepted null.
- [AW-M02GW](docs/AW_M02GW_SENSOY_DEFROST_REUSE_BOUNDARY.md) — original_machine; Applied Thermal Engineering primary abstract DOI 10.1016/j.applthermaleng.2025.126315; accepted null.
- [AW-M03HA](docs/AW_M03HA_VIVEKH_SORBENT_CYCLE_SCOPE.md) — original_machine; Applied Energy primary abstract DOI 10.1016/j.apenergy.2020.115428; accepted null.
- [AW-M04GH](docs/AW_M04GH_ANDERSON_CLOUD_CONCENTRATION_LOADING.md) — original_machine; Atmospheric Environment primary abstract DOI 10.1016/S1352-2310(99)00193-4; accepted null.
- [AW-G03GW](docs/AW_G03GW_BUENO_RICE_ADAPTATION_SCOPE.md) — special_applied_agriculture; Agricultural Water Management primary abstract DOI 10.1016/j.agwat.2010.08.015; accepted null.
- [AW-G03GX](docs/AW_G03GX_JONES_PANGOLA_IRRIGATION_EXTRAPOLATION.md) — special_applied_agriculture; CSIRO Australian Journal of Experimental Agriculture primary abstract pp599–605; accepted null.

### R173 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GV](docs/AW_M01GV_NGUYEN_WAVE_BUMP_LAYER_DENOMINATOR.md) — original_machine; Molecules primary full text DOI 10.3390/molecules29214978; §2.1–2.2, Figs.10–11; accepted null.
- [AW-M02GX](docs/AW_M02GX_KHAN_LATENT_CAPACITY_NOT_INPUT.md) — original_machine; Heriot-Watt author publication record/abstract IJERT 3(6) pp548–555; accepted null.
- [AW-M03HB](docs/AW_M03HB_CHAI_SOLAR_DESICCANT_MOISTURE_SCOPE.md) — original_machine; Energy primary indexed abstract/highlights DOI 10.1016/j.energy.2022.124983; accepted null.
- [AW-M04GI](docs/AW_M04GI_PLESSOW_CLOUD_LEAD_MEDIAN_SCOPE.md) — original_machine; Atmospheric Environment primary author PDF DOI 10.1016/S1352-2310(00)00134-5 Table1 pp370–371; accepted null.
- [AW-G03GY](docs/AW_G03GY_CHUONG_RICE_WATER_PRODUCTIVITY_RESIDUAL.md) — special_applied_agriculture; AASIC7 primary conference paper Tables4–5 pp212–214; accepted null.
- [AW-G03GZ](docs/AW_G03GZ_BLUNT_PANGOLA_STOCKING_AND_WATER_BOUNDARY.md) — special_applied_agriculture; Tropical Grasslands primary archive pp90–93, independent 1973/74–1974/75 trial; accepted null.

### R174 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GW](docs/AW_M01GW_WANG_RADIATIVE_COOLING_INCREMENT_SCOPE.md) — original_machine; Colloids and Surfaces A primary indexed abstract DOI 10.1016/j.colsurfa.2022.130584; accepted null.
- [AW-M02GY](docs/AW_M02GY_GALINDO_CONDENSATE_OCCUPANCY_TIME_SCOPE.md) — original_machine; ICTCBW primary proceedings PDF Tables1–3 and conclusion; accepted null.
- [AW-M03HC](docs/AW_M03HC_TSUJIGUCHI_DESICCANT_HEAT_STEP_BOUNDARY.md) — original_machine; International Journal of Refrigeration primary indexed abstract DOI 10.1016/j.ijrefrig.2019.03.011; accepted null.
- [AW-M04GJ](docs/AW_M04GJ_BATOR_SIZE_FRACTION_WATER_COMPOSITION.md) — original_machine; JGR Atmospheres primary abstract pp28071–28078 DOI 10.1029/97JD02306; accepted null.
- [AW-G03HA](docs/AW_G03HA_QUANG_RICE_BLOCK_DRYING_INDEX_SCOPE.md) — special_applied_agriculture; Agricultural Water Management primary abstract DOI 10.1016/j.agwat.2019.02.015; accepted null.
- [AW-G03HB](docs/AW_G03HB_HENDY_PANGOLA_RAIN_SEASON_INTERACTION.md) — special_applied_agriculture; Tropical Grasslands primary archive p27 Table2 and pp25–28; accepted null.

### R175 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GX](docs/AW_M01GX_GAO_WEAVE_PRIMARY_RATE_CITATION_RESIDUAL.md) — original_machine; ACS Sustainable Chemistry & Engineering primary indexed abstract DOI 10.1021/acssuschemeng.8b01387 pp7216–7220; accepted null.
- [AW-M02GZ](docs/AW_M02GZ_DHAMODHARAN_PRECOOL_CONDENSATE_SERVICE_SCOPE.md) — original_machine; Building and Environment primary indexed abstract DOI 10.1016/j.buildenv.2019.106321; accepted null.
- [AW-M03HD](docs/AW_M03HD_LOVIS_COATING_IDEAL_WATER_PRODUCTIVITY.md) — original_machine; Results in Materials primary indexed abstract DOI 10.1016/j.rinma.2025.100734; accepted null.
- [AW-M04GK](docs/AW_M04GK_SCHELL_CLOUD_AGE_SIZE_REVERSAL.md) — original_machine; Atmospheric Environment primary indexed abstract DOI 10.1016/S1352-2310(96)00286-5; accepted null.
- [AW-G03HC](docs/AW_G03HC_REJESUS_RICE_PUMP_TIME_DISCHARGE_SCOPE.md) — special_applied_agriculture; Food Policy primary indexed abstract DOI 10.1016/j.foodpol.2010.11.026; accepted null.
- [AW-G03HD](docs/AW_G03HD_PARADA_PANGOLA_LIVEWEIGHT_BEEF_SCOPE.md) — special_applied_agriculture; Primary departmental research annual report, Parada station pasture results; accepted null.

### R176 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GY](docs/AW_M01GY_ALMASI_HAIRY_HARP_CAPTURE_DRAINAGE_SCOPE.md) — original_machine; Scientific Reports primary full text DOI 10.1038/s41598-025-28497-2 Eq.1 and conclusion; accepted null.
- [AW-M02HA](docs/AW_M02HA_CASTRO_CONDENSATE_SINGLE_UNIT_PROJECTION_RESIDUAL.md) — original_machine; UFC primary undergraduate research thesis §5.1 Quadros6–7 and §6; accepted null.
- [AW-M03HE](docs/AW_M03HE_LIU_FAM_Z05_SIMULATED_MOISTURE_NOT_PRODUCT.md) — original_machine; Energy primary indexed abstract DOI 10.1016/j.energy.2021.122957; accepted null.
- [AW-M04GL](docs/AW_M04GL_MOORE_MULTISTAGE_CLOUD_CONCENTRATION_BOUNDARY.md) — original_machine; Atmospheric Environment primary abstract DOI 10.1016/j.atmosenv.2003.12.013; accepted null.
- [AW-G03HE](docs/AW_G03HE_TABBAL_RICE_WATER_INPUT_PRODUCTIVITY_SCOPE.md) — special_applied_agriculture; Agricultural Water Management primary abstract DOI 10.1016/S0378-3774(02)00007-0; accepted null.
- [AW-G03HF](docs/AW_G03HF_PARADA_1962_MIXED_PANGOLA_N_BOUNDARY.md) — special_applied_agriculture; Primary departmental annual report p13 Table5, 184-day Parada trial; accepted null.

### R177 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01GZ](docs/AW_M01GZ_ZHANG_SPINE_HARP_SCALE_SEPARATION.md) — original_machine; Chemical Engineering Journal primary indexed abstract DOI 10.1016/j.cej.2025.166738; accepted null.
- [AW-M02HB](docs/AW_M02HB_ALI_CONDENSATE_REGRESSION_DOMAIN_CONTROL.md) — original_machine; Author-uploaded primary article Global Science and Technology Journal 6(3):44–56 p54 Eq3/Table1; accepted null.
- [AW-M03HF](docs/AW_M03HF_GOLDSWORTHY_SORPTION_HEAT_SCOPE.md) — original_machine; Microporous and Mesoporous Materials primary abstract DOI 10.1016/j.micromeso.2014.04.046; accepted null.
- [AW-M04GM](docs/AW_M04GM_HU_MODELED_CLOUD_PH_RATE_BOUNDARY.md) — original_machine; JGR Atmospheres primary model paper DOI 10.1029/2018JD029453 §3 Fig8; accepted null.
- [AW-G03HG](docs/AW_G03HG_MISHRA_RICE_SHALLOW_GROUNDWATER_SCOPE.md) — special_applied_agriculture; Agricultural Water Management primary indexed abstract DOI 10.1016/0378-3774(90)90045-Z; accepted null.
- [AW-G03HH](docs/AW_G03HH_AYR_PANGOLA_MILK_STOCKING_DENOMINATORS.md) — special_applied_agriculture; Primary departmental research report Table1 p220; accepted null.

### R178 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01HA](docs/AW_M01HA_XU_CELLULOSE_CAPTURE_MATERIAL_RELEASE_SCOPE.md) — original_machine; ACS Sustainable Chemistry & Engineering primary indexed abstract DOI 10.1021/acssuschemeng.8b03247; accepted null.
- [AW-M02HC](docs/AW_M02HC_TORRES_CANCUN_CONDENSATE_SERVICE_DEMAND_SCOPE.md) — original_machine; ECORFAN primary paper pp26–38, Tables1–2, p31; accepted null.
- [AW-M03HG](docs/AW_M03HG_SHIMOOKA_DESICCANT_PHASE_AIR_VOLUME_SCOPE.md) — original_machine; Journal of Chemical Engineering of Japan primary advanced PDF DOI 10.1252/jcej.07WE193 §1.3/Fig3; accepted null.
- [AW-M04GN](docs/AW_M04GN_MENON_FOG_PH_STORAGE_MEASUREMENT_SCOPE.md) — original_machine; Journal of Applied Meteorology primary indexed text DOI 10.1175/1520-0450(2000)039<0887:CHACDS>2.0.CO;2; accepted null.
- [AW-G03HI](docs/AW_G03HI_BRAR_RICE_PUDDLING_WATER_ECONOMIC_SCOPE.md) — special_applied_agriculture; Agricultural Water Management primary section snippets DOI 10.1016/j.agwat.2015.04.018, Table5 values quoted; accepted null.
- [AW-G03HJ](docs/AW_G03HJ_CHEN_PANGOLA_POT_DAILY_WATER_FRESH_DRY_SCOPE.md) — special_applied_agriculture; TLRI primary R&D annual report p58 irrigation treatment and grass yield; accepted null.

### R179 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null.
- [AW-M01HB](docs/AW_M01HB_SHI_JANUS_PLA_LAYER_RATE.md) — original_machine; Carbohydrate Polymers 323:121369, publisher-indexed abstract; accepted null.
- [AW-M02HD](docs/AW_M02HD_ANSARI_CONDENSATE_ALLOCATION_NOT_CAPTURE.md) — original_machine; Journal of Environmental Management 351:119917, author abstract indexed and DUT repository https://openscholar.dut.ac.za/items/998674ed-318c-4006-b3ec-1c22b19a8ea0/full; accepted null.
- [AW-M03HH](docs/AW_M03HH_OSHIMA_FAM_Z02_ROTOR_SCOPE.md) — original_machine; Kagaku Kogaku Ronbunshu 32:518–523, J-STAGE indexed abstract; accepted null.
- [AW-M04GO](docs/AW_M04GO_CINI_CLOUD_QUALITY_SECTION_CONFLICT.md) — original_machine; Atmospheric Research 61:311–334; primary PDF https://files01.core.ac.uk/download/pdf/41128705.pdf#page=1; accepted null.
- [AW-G03HK](docs/AW_G03HK_XU_RICE_WATER_BUDGET_SCOPE_CONFLICT.md) — special_applied_agriculture; Food and Energy Security 9:e206, Table 1 and Figure 2 caption; accepted null.
- [AW-G03HL](docs/AW_G03HL_CHANG_PANGOLA_CLIMATE_REGRESSION_DF.md) — special_applied_agriculture; Journal of Taiwan Agricultural Research 51(1) p24 summary and p20 Table3 discussion; accepted null.

### R180 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179 source contradictions remain historical and unresolved as documented.
- [AW-M01HC](docs/AW_M01HC_ZHANG_FUNGI_MIMETIC_COMPOSITE_SCOPE.md) — original_machine; ACS Sustainable Chemistry & Engineering 10:12529–12539, author abstract; accepted null.
- [AW-M02HE](docs/AW_M02HE_SUMERU_TWO_CITY_CAPACITY_CONFOUND.md) — original_machine; IJATR 3:36–45, Figures 4–5, PDF https://ijatr.polban.ac.id/ijatr/article/download/76/43/; accepted null.
- [AW-M03HI](docs/AW_M03HI_AUMOND_MIL160_CYCLED_NOT_LIQUID.md) — original_machine; ACS Omega 11:16294–16299, results and abstract; accepted null.
- [AW-M04GP](docs/AW_M04GP_FISAK_EVENT_SAMPLE_SITE_MEANS.md) — original_machine; Atmospheric Research 64:75–87, publisher-indexed abstract and method; accepted null.
- [AW-G03HM](docs/AW_G03HM_LIANG_RICE_WATER_PRODUCTIVITY_SERVICE_CONTROL.md) — special_applied_agriculture; Agricultural Water Management 163:319–331, author abstract; accepted null.
- [AW-G03HN](docs/AW_G03HN_QDAS_SOUTH_JOHNSTONE_PANGOLA_RAIN_SCOPE.md) — special_applied_agriculture; Annual report p15 PDF, South Johnstone Experiment Station source-indexed text; accepted null.

### R181 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179 source contradictions remain historical and unresolved as documented.
- [AW-M01HD](docs/AW_M01HD_ZHANG_JANUS_FOG_VS_SEAWATER_EVAPORATION.md) — original_machine; Desalination 540:115975, indexed primary abstract; accepted null.
- [AW-M02HF](docs/AW_M02HF_BAMISAYE_CONDENSATE_CUMULATIVE_PEAK_BOUND.md) — original_machine; Current Journal of Applied Science and Technology 32(3):1–13, author abstract; accepted null.
- [AW-M03HJ](docs/AW_M03HJ_SHAKOURI_STARCH_LATENT_EFFECTIVENESS_SCOPE.md) — original_machine; ACS Omega 4:14378–14389, abstract and p14381; accepted null.
- [AW-M04GQ](docs/AW_M04GQ_FISAK_2006_AIR_LIQUID_DENOMINATORS.md) — original_machine; Soil & Water Research 4:S123–S130, Table 3 pS126 and Table1 pS125; https://swr.agriculturejournals.cz/pdfs/swr/2009/10/04.pdf; accepted null.
- [AW-G03HO](docs/AW_G03HO_WIJESUNDARA_RICE_DEPTH_LABEL_AMBIGUITY.md) — special_applied_agriculture; Brazilian Journal of Development 10(11):e74475, author abstract; accepted null.
- [AW-G03HP](docs/AW_G03HP_THOMAS_BODLES_HARVEST_IRRIGATION_SCOPE.md) — special_applied_agriculture; 10th West Indies Agricultural Economics Conference; Bodles 1969–1971 Table1 guide remarks and Table2 p172 (PDF page9); accepted null.

### R182 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179 source contradictions remain historical and unresolved as documented.
- [AW-M01HE](docs/AW_M01HE_ZHANG_HYDROGEL_FOG_UPTAKE_VAPOR_RELEASE.md) — original_machine; Chemical Engineering Journal 466:143330, author abstract and paper; accepted null.
- [AW-M02HG](docs/AW_M02HG_FERREIRA_WEEK_ANNUAL_CONDENSATE_CONFLICT.md) — original_machine; Agrarian Academy 3(6):99–107, methods p102 and narrative p103; https://www.conhecer.org.br/Agrarian%20Academy/2016b/uso%20de%20agua.pdf; accepted null.
- [AW-M03HK](docs/AW_M03HK_HOSSAIN_STARCH_EXCHANGER_MASS_SCOPE.md) — original_machine; ACS Omega 3:3796–3808, author results transient vapor exchanger; accepted null.
- [AW-M04GR](docs/AW_M04GR_FISAK_RIME_FOG_ION_SUM_UNBALANCED_SAMPLING.md) — original_machine; Soil & Water Research 3:S68–S73, Table2 pS71 and methods pS70; https://swr.agriculturejournals.cz/pdfs/swr/2008/10/15.pdf; accepted null.
- [AW-G03HQ](docs/AW_G03HQ_MORSHED_RICE_TOTAL_WATER_AND_YIELD_CONFLICT.md) — special_applied_agriculture; International Journal of Agriculture Environment and Food Sciences 7:778–784, Tables6–8 p782; accepted null.
- [AW-G03HR](docs/AW_G03HR_BALBUENA_PANGOLA_GRAZING_INTERVAL_SCOPE.md) — special_applied_agriculture; Caribbean Food Crops Society 1970 vol8, p25 (PDF p37) bilingual field experiment; accepted null.

### R183 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R182 source contradictions remain historical and unresolved as documented.
- [AW-M01HF](docs/AW_M01HF_BAI_FOG_PROJECTED_AREA_CYCLE_SCOPE.md) — original_machine; RSC Advances 16:53307–53313, abstract, method and Fig7; accepted null.
- [AW-M02HH](docs/AW_M02HH_ORTIZ_CONDENSATE_SAMPLE_STORAGE_GEOMETRY.md) — original_machine; Brazilian Journal of Development 7:25133–25142, primary abstract; accepted null.
- [AW-M03HL](docs/AW_M03HL_DEHABADI_STARCH_FLOW_EFFECTIVENESS_SCOPE.md) — original_machine; ACS Sustainable Chemistry & Engineering 5:221–231, primary abstract and Figs12–13 indexed excerpts; accepted null.
- [AW-M04GS](docs/AW_M04GS_GE_DONGHAI_FOG_SIZE_PH_AND_ION_BALANCE.md) — original_machine; Frontiers in Environmental Science, four Donghai winter2020 events, Table1 and section3; accepted null.
- [AW-G03HS](docs/AW_G03HS_ICAR2024_RICE_FIELD_TOTAL_WATER_PRODUCTIVITY.md) — special_applied_agriculture; Annual Report 2024 p51 Table10, Mendhasal research farm kharif; accepted null.
- [AW-G03HT](docs/AW_G03HT_MARTINEZ_SEN_PANGOLA_BILINGUAL_YIELD_CONFLICT.md) — special_applied_agriculture; Caribbean Food Crops Society 1970 vol8 p26 (PDF p38), distinct morphology study from prior grazing trial; accepted null.

### R184 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R183 source contradictions remain historical and unresolved as documented. Danley R184 preserves reported versus recomputed on-time rate and abstract/body uncertainty conflict.
- [AW-M01HG](docs/AW_M01HG_LI_KIRIGAMI_FOG_AREA_RATE.md) — original_machine; Chemical Engineering Journal 2026 doi:10.1016/j.cej.2026.174564; accepted null.
- [AW-M02HI](docs/AW_M02HI_DANLEY_CONDENSATE_DUTY_RATE_DISCREPANCY.md) — original_machine; ASEE Southeast 2014, results/discussion pp4–5; accepted null.
- [AW-M03HM](docs/AW_M03HM_FATHIEH_STARCH_VAPOR_PORE_EFFECTIVENESS.md) — original_machine; ACS Sustainable Chem Eng 2016 4(3) 1262–1273; author thesis https://harvest.usask.ca/server/api/core/bitstreams/90b771e5-2f82-4a4f-9d7e-2f58129bbd39/content#page=169; accepted null.
- [AW-M04GT](docs/AW_M04GT_KHOURY_FOG_SITE_WEIGHTED_ION_CONTROL.md) — original_machine; Air 2024 2(3) 229–246 doi:10.3390/air2030014 §2.2, §3.2.1–2; accepted null.
- [AW-G03HU](docs/AW_G03HU_BASHIR_RICE_IRRIGATION_RAIN_DRAINAGE_BALANCE.md) — special_applied_agriculture; Scientific Reports 2026 16:22210 doi:10.1038/s41598-026-53265-1 Table4 p8; accepted null.
- [AW-G03HV](docs/AW_G03HV_TEISSIER_PANGOLA_CUT_FERTILIZER_SCOPE.md) — special_applied_agriculture; CFCS 1970 Vol VIII printed p24 bilingual research summary; accepted null.

### R185 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R184 source contradictions remain historical and unresolved as documented. Phukan R185 preserves printed totals and independently recomputed rows, plus conflicting date scope.
- [AW-M01HH](docs/AW_M01HH_ZHAO_LIU_TOPOLOGICAL_FOG_RATE.md) — original_machine; Progress in Organic Coatings 220 (2026) 110417 doi:10.1016/j.porgcoat.2026.110417; accepted null.
- [AW-M02HJ](docs/AW_M02HJ_PHUKAN_CONDENSATE_TABLE3_ROW_DISCREPANCY.md) — original_machine; IARJSET 2023 10(9) p32 Table3 doi:10.17148/IARJSET.2023.10905; accepted null.
- [AW-M03HN](docs/AW_M03HN_ALABI_FLAX_STARCH_CYCLIC_EFFECTIVENESS.md) — original_machine; ACS Omega 2020 5:9529–9539 doi:10.1021/acsomega.0c00762 pp9533–9535; accepted null.
- [AW-M04GU](docs/AW_M04GU_MICHNA_FOG_DEPOSITION_EXPOSURE_DENOMINATOR.md) — original_machine; Atmospheric Research 2015 pp31–44 doi:10.1016/j.atmosres.2014.02.008; ETH record https://www.research-collection.ethz.ch/entities/publication/5d90a6b6-054f-4b2b-a5e5-406148d3f45f; accepted null.
- [AW-G03HW](docs/AW_G03HW_BO_AWD_AREA_PAIRED_DENOMINATOR.md) — special_applied_agriculture; Nature Food 2024 5:1005–1013 doi:10.1038/s43016-024-01081-z; author publication collection https://ntrs.nasa.gov/api/citations/20250008197/downloads/2024%20GISS%20Research%20Publications%20Book-2.pdf#page=79; accepted null.
- [AW-G03HX](docs/AW_G03HX_QUEENSLAND1962_PANGOLA_STOCKING_SCOPE.md) — special_applied_agriculture; Annual report1961–1962 printed13, South Johnstone grazing trial; accepted null.

### R186 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R185 source contradictions remain historical and unresolved as documented. Galindo R186 preserves the source prediction direction and proposed area residual.
- [AW-M01HI](docs/AW_M01HI_DUAN_CELLULOSE_FOG_STEPWISE_RATE.md) — original_machine; Separation and Purification Technology 409 (2026) 139286 doi:10.1016/j.seppur.2026.139286; accepted null.
- [AW-M02HK](docs/AW_M02HK_GALINDO_AC_CONDENSATE_AREA_RESIDUAL.md) — original_machine; ICAE2019 primary proceedings pp2–3 §§3.1/3.3; accepted null.
- [AW-M03HO](docs/AW_M03HO_SETH_PECTIN_UPTAKE_SOLAR_EXPOSURE.md) — original_machine; Chemical Communications 2026 62:8230–8234 doi:10.1039/d6cc00921b; RSC https://pubs.rsc.org/en/content/articlelanding/2026/cc/d6cc00921b; accepted null.
- [AW-M04GV](docs/AW_M04GV_YAMAGUCHI_FOG_N_DEPOSITION_SCOPE.md) — original_machine; Atmospheric Research 151 (2015) 82–92 doi:10.1016/j.atmosres.2014.01.023; accepted null.
- [AW-G03HY](docs/AW_G03HY_PAUL_RICE_SALINITY_YIELD_TRADEOFF.md) — special_applied_agriculture; Discover Agriculture 4 (2026) 325 doi:10.1007/s44279-026-00804-z abstract §2.4 §3.1; accepted null.
- [AW-G03HZ](docs/AW_G03HZ_KAEOKLIANG_PANGOLA_SOIL_DEPTH_CONTROL.md) — special_applied_agriculture; Thai DLD research report 2561 (2018), reg57(1)-0214-021, printed157 Table1 and p152 abstract; accepted null.

### R187 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R186 source contradictions remain historical and unresolved as documented. R187 records Bryant gallon conversion and Antonio-Medina DM unit residual separately.
- [AW-M01HJ](docs/AW_M01HJ_WANG_MBP_FOG_FILM_RATE_BOUND.md) — original_machine; ACS Appl Mater Interfaces 2026 18(36):50234–50242 doi:10.1021/acsami.6c14930; accepted null.
- [AW-M02HL](docs/AW_M02HL_BRYANT_AHU_CONDENSATE_DUTY_PROJECTION.md) — original_machine; ESL-HH-08-12-40 2008 §Results, Eq2 p9–10; accepted null.
- [AW-M03HP](docs/AW_M03HP_KANG_HRIMP_CYCLE_TIME_SCOPE.md) — original_machine; ACS Appl Mater Interfaces 2026 18:36854–36865 doi:10.1021/acsami.6c08757; accepted null.
- [AW-M04GW](docs/AW_M04GW_THALMANN_FOG_WET_ION_FLUX_RATIO.md) — original_machine; Atmospheric Research 64 (2002)147–158 doi:10.1016/S0169-8095(02)00087-X; accepted null.
- [AW-G03IA](docs/AW_G03IA_ISLAM_BORO_MATCHED_GRAIN_WATER_CONTROL.md) — special_applied_agriculture; Water Practice & Technology 2025 20(5):1131–1152 doi:10.2166/wpt.2025.071 indexed abstract and Tables4–5 text; author copy https://www.researchgate.net/publication/391553409_Optimizing_water_footprints_and_yield_sustainability_in_Boro_rice_through_alternate_wetting_and_intense_drying_a_climate-resilient_strategy_for_Bangladesh; accepted null.
- [AW-G03IB](docs/AW_G03IB_ANTONIO_MEDINA_PANGOLA_MAIN_EFFECT_UNIT_RESIDUAL.md) — special_applied_agriculture; Ecosistemas y Recursos Agropecuarios 12(1) e4120 2025 doi:10.19136/era.a12n1.4120 Tables2–3 pp6–7; accepted null.

### R188 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R187 source contradictions remain historical and unresolved as documented. R188 preserves DLD bilingual Pangola yield and soil-density discrepancy.
- [AW-M01HK](docs/AW_M01HK_CUI_TITANIUM_FOG_FEED_BOUND.md) — original_machine; Applied Materials Today 44 (2025)102792 doi:10.1016/j.apmt.2025.102792; accepted null.
- [AW-M02HM](docs/AW_M02HM_ELSARRAG_COOLING_CAPACITY_NOT_WALL_ENERGY.md) — original_machine; CIBSE Technical Symposium 2011 primary paper pp4–5 (public mirror); accepted null.
- [AW-M03HQ](docs/AW_M03HQ_CHEN_ZWITTERIONIC_HYDROGEL_RELEASE_DENOMINATOR.md) — original_machine; Small 2026 22(24)e14936 doi:10.1002/smll.202514936; accepted null.
- [AW-M04GX](docs/AW_M04GX_SUN_CLOUD_RAIN_PH_VOLUME_WEIGHTING.md) — original_machine; JGR Atmospheres 115 D22303 (2010) doi:10.1029/2010JD014315; accepted null.
- [AW-G03IC](docs/AW_G03IC_SHEKHAR_RICE_CROP_FIELD_WUE_DENOMINATORS.md) — special_applied_agriculture; Physics and Chemistry of the Earth 2026 104272 doi:10.1016/j.pce.2026.104272; accepted null.
- [AW-G03ID](docs/AW_G03ID_SAICHUER_PANGOLA_DLD_BILINGUAL_YIELD_CONTROL.md) — special_applied_agriculture; Thai DLD research report 2561 reg57(1)-0214-028 printed182 Table2 and bilingual pp176–177; accepted null.

### R189 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R188 source contradictions remain historical and unresolved as documented.
- [AW-M01HL](docs/AW_M01HL_PRADHAN_STAMPED_PDMS_FLUX.md) — original_machine; Desalination (2026), abstract; accepted null.
- [AW-M02HN](docs/AW_M02HN_SYAHPUTRA_CONDENSATE_TABLE11_RESIDUAL.md) — original_machine; GEOMATE 25(110), p17 Table 11 and section 3.3.5 (2023); accepted null.
- [AW-M03HR](docs/AW_M03HR_ELWADOOD_BAGY_CYCLE_RECOVERY.md) — original_machine; ACS Applied Materials & Interfaces 16 (2024), section 3.3 Figure 3; accepted null.
- [AW-M04GY](docs/AW_M04GY_WATANABE_TATEYAMA_ION_LOAD_SCOPE.md) — original_machine; ERDKUNDE 65(3), pp233–245, text p237–238 and Table2 (2011); accepted null.
- [AW-G03IE](docs/AW_G03IE_BUSS_RICE_WATER_YIELD_MATCH.md) — special_applied_agriculture; Journal of Environmental Management 397 (2026), abstract and Results preview; accepted null.
- [AW-G03IF](docs/AW_G03IF_MINSON_PANGOLA_RAIN_PROTEIN_CONFOUND.md) — special_applied_agriculture; British Journal of Nutrition 21, pp587–588 (1967), abstract and Experimental; accepted null.

### R190 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R189 source contradictions remain historical and unresolved as documented.
- [AW-M01HM](docs/AW_M01HM_ZHANG_EDM_COPPER_AREA_SCOPE.md) — original_machine; Journal of Environmental Chemical Engineering 14(1), 2026, abstract/materials preview; accepted null.
- [AW-M02HO](docs/AW_M02HO_SHAH_CONDENSATE_PV_OPPORTUNITY.md) — original_machine; Sustainability 15(21) 15431 (2023), sections 2.1, 3.3, 4; accepted null.
- [AW-M03HS](docs/AW_M03HS_FU_AEROGEL_KINETIC_UPTAKE.md) — original_machine; ACS Applied Materials & Interfaces (2024), author abstract indexed PubMed PMID38918074; accepted null.
- [AW-M04GZ](docs/AW_M04GZ_UEHARA_CANOPY_CHEMISTRY_DISTINCT.md) — original_machine; Arctic Antarctic and Alpine Research 47(2), pp389–399 (2015), Table1/results; accepted null.
- [AW-G03IG](docs/AW_G03IG_JANG_RICE_CROSS_TREATMENT_GUARD.md) — special_applied_agriculture; Agriculture Ecosystems & Environment 405 (2026), abstract; accepted null.
- [AW-G03IH](docs/AW_G03IH_BRYAN_PANGOLA_RAINFED_FACTORIAL.md) — special_applied_agriculture; Australian Journal of Experimental Agriculture 5(19) pp433–441 (1965), CSIRO publisher preview; accepted null.

### R191 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R190 source contradictions remain historical and unresolved as documented.
- [AW-M01HN](docs/AW_M01HN_KNAPCZYK_HARP_MATCHED_RATE.md) — original_machine; MRS Communications (2026), Fig3/results; accepted null.
- [AW-M02HP](docs/AW_M02HP_ROUNGBUNGRUD_STEG_TABLE4_FLOW.md) — original_machine; International Journal of Heat and Technology 40(3), pp737–742 (2022), Tables4–5 and section3.2; accepted null.
- [AW-M03HT](docs/AW_M03HT_HU_XEROGEL_RELEASE_COLLECTION.md) — original_machine; ACS Nano 19 (2025), Fig5 outdoor cycle; accepted null.
- [AW-M04HA](docs/AW_M04HA_GIULIANELLI_FOG_DISSOLVED_SUSPENDED.md) — original_machine; Atmospheric Environment 98 (2014), abstract publisher/author indexed; accepted null.
- [AW-G03II](docs/AW_G03II_WU_DRIP_RICE_IRRIGATION_MATCH.md) — special_applied_agriculture; Water Practice & Technology (2026), publisher indexed article abstract/results; accepted null.
- [AW-G03IJ](docs/AW_G03IJ_CHEVALLIER_PANGOLA_TOTAL_WATER_SCOPE.md) — special_applied_agriculture; Applied Soil Ecology 16 (2001), p13 §2.2 and abstract; accepted null.

### R192 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R191 source contradictions remain historical and unresolved as documented.
- [AW-M01HO](docs/AW_M01HO_ZAREI_FOG_DEW_FEED_BOUND.md) — original_machine; Journal of Water Process Engineering 70, 106950 (2025), indexed publisher abstract; accepted null.
- [AW-M02HQ](docs/AW_M02HQ_SUMERU_CONDENSATE_SUBCOOLING_BOUND.md) — original_machine; MATEC Web of Conferences 197, 08002 (2018), abstract and results pp3–4; accepted null.
- [AW-M03HU](docs/AW_M03HU_YAN_LIGNIN_INTERLAYER_AREA.md) — original_machine; Advanced Functional Materials, first published 2025-12-17, abstract and Fig6 scope; accepted null.
- [AW-M04HB](docs/AW_M04HB_SUN_CLOUD_WSOC_PHASE_DENOMINATORS.md) — original_machine; JGR Atmospheres 129(7), 2024, indexed publisher abstract; accepted null.
- [AW-G03IK](docs/AW_G03IK_CHANDRA_RICE_DAYS_NOT_VOLUME.md) — special_applied_agriculture; Australian Journal of Agricultural and Resource Economics 70(1) 147–164 (2026), Tables2–3; accepted null.
- [AW-G03IL](docs/AW_G03IL_RODRIGUEZ_PANGOLA_RAINFALL_RESIDUAL.md) — special_applied_agriculture; Journal of Agriculture of University of Puerto Rico, pp238–239, rainfall tabulation and Table1 (1974–76 trial); accepted null.

### R193 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R192 source contradictions remain historical and unresolved as documented.
- [AW-M01HP](docs/AW_M01HP_WANG_SHORT_FOG_DURATION_BOUND.md) — original_machine; Environmental Science & Technology 58(8) 3812–3822 (2024), primary author abstract; accepted null.
- [AW-M02HR](docs/AW_M02HR_ARDITA_CONDENSATE_INTERMITTENT_COOLING.md) — original_machine; Journal of Physics Conference Series 953 012059 (2018), abstract; accepted null.
- [AW-M03HV](docs/AW_M03HV_LU_PCC20_CYCLE_DENOMINATOR.md) — original_machine; Advanced Functional Materials 35(42) 2505359 (2025), publisher abstract; accepted null.
- [AW-M04HC](docs/AW_M04HC_SHEN_CLOUD_AEROSOL_ACIDITY.md) — original_machine; Science of the Total Environment 925, 171775 (2024), author abstract; accepted null.
- [AW-G03IM](docs/AW_G03IM_XIAO_RICE_WUE_RATIO_SCOPE.md) — special_applied_agriculture; Field Crops Research 332, 110035 (2025), author abstract; accepted null.
- [AW-G03IN](docs/AW_G03IN_WIYABOT_PANGOLA_BED_WATER_UNKNOWN.md) — special_applied_agriculture; International Journal of Agricultural Technology 14(3) 441–454 (2018), p443 methods and Fig1; accepted null.

### R194 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R193 source contradictions remain historical and unresolved as documented.
- [AW-M01HQ](docs/AW_M01HQ_ZHAO_PATTERNED_FOG_AREA_SCOPE.md) — original_machine; ACS Sustainable Chemistry & Engineering 13:12252–12265; accepted null.
- [AW-M02HS](docs/AW_M02HS_HOMON_CONDENSATE_OPPORTUNITY_COP.md) — original_machine; International Journal of Heat and Technology 40:390–396; accepted null.
- [AW-M03HW](docs/AW_M03HW_ZHOU_CURDLAN_PROJECTION_AREA.md) — original_machine; Energy 335:138033; accepted null.
- [AW-M04HD](docs/AW_M04HD_YU_NITRATE_AEROSOL_PHASE.md) — original_machine; Applied Geochemistry 155:105721; accepted null.
- [AW-G03IO](docs/AW_G03IO_HU_RICE_TOTAL_WATER_EQUAL_GRAIN.md) — special_applied_agriculture; Water Supply 25:1629–1643; accepted null.
- [AW-G03IP](docs/AW_G03IP_GUSMAO_SURVENOLA_STRESS_EVENT_VOLUME.md) — special_applied_agriculture; Revista Mexicana de Ciencias Pecuarias 11:38–52; accepted null.

### R195 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R194 source contradictions remain historical and unresolved as documented.
- [AW-M01HR](docs/AW_M01HR_WU_ACTIVE_AREA_FOG_FEED_COST.md) — original_machine; Nature Communications 16:9793; accepted null.
- [AW-M02HT](docs/AW_M02HT_AHMED_PRECOOL_WATER_DEFICIT.md) — original_machine; Scientific Reports 15:4933; accepted null.
- [AW-M03HX](docs/AW_M03HX_ALI_XEROGEL_INCIDENT_ENERGY_SCOPE.md) — original_machine; Separation and Purification Technology 134765; accepted null.
- [AW-M04HE](docs/AW_M04HE_XU_INTERSTITIAL_NITRATE_RATE.md) — original_machine; Environmental Science & Technology 58:22298–22311; accepted null.
- [AW-G03IQ](docs/AW_G03IQ_ISLAM_RICE_VALIDATION_FIXED_INPUT.md) — special_applied_agriculture; Journal of Water and Climate Change jwc2026391; accepted null.
- [AW-G03IR](docs/AW_G03IR_MIDDLETON_CROP_CUT_FREQUENCY_SERVICE.md) — special_applied_agriculture; Tropical Grasslands 16:112–117; accepted null.

### R196 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R195 source contradictions remain historical and unresolved as documented.
- [AW-M01HS](docs/AW_M01HS_LUO_VENATION_FOG_RATE_SPREAD.md) — original_machine; Journal of Colloid and Interface Science 693:137653; accepted null.
- [AW-M02HU](docs/AW_M02HU_NETHAJI_CONDENSATE_SENSIBLE_VALUE.md) — original_machine; International Journal of Refrigeration 104:95–102; accepted null.
- [AW-M03HY](docs/AW_M03HY_CHEN_C2N_RELEASED_NOT_COLLECTED.md) — original_machine; Water Research 306:126587; accepted null.
- [AW-M04HF](docs/AW_M04HF_NAPOLITANO_FILTERED_ELEMENT_SCOPE.md) — original_machine; Atmospheric Environment 384:122327; accepted null.
- [AW-G03IS](docs/AW_G03IS_ZENG_RICE_CONTROL_SAVING_SCOPE.md) — special_applied_agriculture; Agricultural Water Management 280:108216; accepted null.
- [AW-G03IT](docs/AW_G03IT_LADEIRA_IRRIGATION_FERTILIZER_INTERACTION.md) — special_applied_agriculture; Revista Ceres 13(74):105–116; accepted null.

### R197 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R196 source contradictions remain historical and unresolved as documented.
- [AW-M01HT](docs/AW_M01HT_HAN_MICROFIBER_RATE_BASELINE.md) — original_machine; Small 22:e09852; accepted null.
- [AW-M02HV](docs/AW_M02HV_GOUDARZI_CONDENSATE_STORAGE_SCOPE.md) — original_machine; Applied Thermal Engineering 300:131291; accepted null.
- [AW-M03HZ](docs/AW_M03HZ_DONG_BIOMASS_SORBENT_ELECTRICAL_SEPARATION.md) — original_machine; Chemical Engineering Journal 550:184570; accepted null.
- [AW-M04HG](docs/AW_M04HG_SHANG_SOLUBILITY_VS_AEROSOL_LOAD.md) — original_machine; Marine Pollution Bulletin 206:116711; accepted null.
- [AW-G03IU](docs/AW_G03IU_CHEN_RICE_BIOCHAR_QUALITY_CONFOUND.md) — special_applied_agriculture; Journal of Integrative Agriculture 25:3595–3608; accepted null.
- [AW-G03IV](docs/AW_G03IV_LOPEZ_PANGOLA_PK_SPLIT_FIXED_TOTAL.md) — special_applied_agriculture; International Grassland Congress proceedings session7 paper46; accepted null.

### R198 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R197 discrepancies remain historical.
- [AW-M01HU](docs/AW_M01HU_PENG_JANUS_FABRIC_RATE.md) — original_machine; Advanced Functional Materials 36:e79148; accepted null.
- [AW-M02HW](docs/AW_M02HW_DHAMODHARAN_CCU_FLOW_CAPACITY_SCOPE.md) — original_machine; Journal of Thermal Analysis and Calorimetry 149:3303–3316; accepted null.
- [AW-M03IA](docs/AW_M03IA_NARYSHKINA_WASTE_POLYMER_UPTAKE.md) — original_machine; Chem Circularity 100175; accepted null.
- [AW-M04HH](docs/AW_M04HH_GIORIO_NAMIBIA_PHASE_RATIO.md) — original_machine; Atmospheric Chemistry and Physics 25:16107–16125; accepted null.
- [AW-G03IW](docs/AW_G03IW_HAN_RICE_CRAB_CHAIN_BASELINE.md) — special_applied_agriculture; Agriculture, Ecosystems & Environment 408:110477; accepted null.
- [AW-G03IX](docs/AW_G03IX_LUH_PANGOLA_HSINHUA_CUT_COUNT.md) — special_applied_agriculture; Joint Commission on Rural Reconstruction Animal Industry Series No.6, Table3 printed24; accepted null.

### R199 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R198 discrepancies remain historical.
- [AW-M01HV](docs/AW_M01HV_ZENG_DUAL_GRADIENT_TEXTILE_RATE.md) — original_machine; Chemical Engineering Journal 519:165498 (2025), publisher indexed abstract; accepted null.
- [AW-M02HX](docs/AW_M02HX_AHMED_BAHRAIN_MONTH_ROWS.md) — original_machine; Journal of Energy Technologies and Policy 9(7) (2019), pp36–37 DOI 10.7176/JETP/9-7-05; accepted null.
- [AW-M03IB](docs/AW_M03IB_SCHWENG_SULFONATE_ENDPOINTS.md) — original_machine; Nanoscale 18(5):2830–2836 (2026), Table2, abstract and Fig3d/f, DOI 10.1039/D5NR04338G; accepted null.
- [AW-M04HI](docs/AW_M04HI_ECKARDT_NAMIB_EVENT_DENOMINATOR.md) — original_machine; Atmospheric Environment 32(14–15):2595–2599 (1998), DOI 10.1016/S1352-2310(97)00498-6, indexed publisher results; accepted null.
- [AW-G03IY](docs/AW_G03IY_WANG_RICE_CRAB_WATER_PARTITIONS.md) — special_applied_agriculture; Agricultural Water Management 334:110704 (2026), DOI 10.1016/j.agwat.2026.110704; accepted null.
- [AW-G03IZ](docs/AW_G03IZ_LUH_HWALIEN_FRESH_CUT_SCOPE.md) — special_applied_agriculture; Joint Commission on Rural Reconstruction Animal Industry Series No.6 (1961), printed24 Hwalien narrative; accepted null.

### R200 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R199 discrepancies remain historical.
- [AW-M01HW](docs/AW_M01HW_LI_TIO2_PATTERN_BASELINE.md) — original_machine; ACS Applied Nano Materials 8:2753–2762 (2025), indexed publisher abstract; accepted null.
- [AW-M02HY](docs/AW_M02HY_IBRAHIM_CONDENSATE_PRECOOL_OPPORTUNITY.md) — original_machine; Applied Thermal Engineering 110:1255–1263 (2017), indexed publisher abstract; accepted null.
- [AW-M03IC](docs/AW_M03IC_SCHWENG_CARBON_SCALE_BOUNDARY.md) — original_machine; Carbon 247:120964 (2026), university author publication abstract DOI 10.1016/j.carbon.2025.120964; accepted null.
- [AW-M04HJ](docs/AW_M04HJ_FORMENTI_AEROSOL_PHASE_SCOPE.md) — original_machine; Atmospheric Chemistry and Physics 25:16127–16145 (2025), DOI 10.5194/acp-25-16127-2025; accepted null.
- [AW-G03JA](docs/AW_G03JA_WANG_AWD_ROOT_N_DENOMINATOR.md) — special_applied_agriculture; Field Crops Research 110577 (2026), publisher abstract and field site/results excerpts; accepted null.
- [AW-G03JB](docs/AW_G03JB_WANG_PANGOLA_TOPDRESS_TIMING.md) — special_applied_agriculture; International Grassland Congress 1989, Session4b paper29, UKnowledge author description; accepted null.

### R201 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R200 discrepancies remain historical.
- [AW-M01HX](docs/AW_M01HX_FU_SPONGE_EXTRUSION_BOUNDARY.md) — original_machine; Journal of Colloid and Interface Science 649:646–654 (2023), publisher abstract and methods excerpt; accepted null.
- [AW-M02HZ](docs/AW_M02HZ_ANDERSON_DAYTON_FOUR_HOUR_SCOPE.md) — original_machine; AFIT thesis AFIT-ENV-MS-25-M-081 (2025), author abstract; accepted null.
- [AW-M03ID](docs/AW_M03ID_NAGHAVI_MOF_UNMATCHED_ENDPOINTS.md) — original_machine; Environmental Science and Pollution Research 33(42):18606–18627 (2026), author abstract indexed PubMed PMID43018883; accepted null.
- [AW-M04HK](docs/AW_M04HK_EVANS_FOG_MICROBIAL_DENOMINATORS.md) — original_machine; Science of the Total Environment 1547–1556 (2019), §§2.4,3 and SRA SRP155760; accepted null.
- [AW-G03JC](docs/AW_G03JC_TERCETE_RICE_IRRIGATION_IWP.md) — special_applied_agriculture; Water 18(23):2973 (2026), §§2.1,3.3,4; accepted null.
- [AW-G03JD](docs/AW_G03JD_ALEXANDRE_PANGOLA_REGROWTH_DAY_BASIS.md) — special_applied_agriculture; Journal of Agriculture University of Puerto Rico 91(3–4):169–182 (2007), Table2 p175; accepted null.

### R202 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R201 discrepancies remain historical.
- [AW-M01HY](docs/AW_M01HY_ZHANG_CONICAL_ACTIVE_FOG_RATE.md) — original_machine; Advanced Functional Materials 36 (2026), publisher and CityU author abstract; accepted null.
- [AW-M02IA](docs/AW_M02IA_DHAMODHARAN_LOAD_VENTILATION_MODEL.md) — original_machine; Case Studies in Thermal Engineering 82:108086 (2026), indexed publisher abstract; accepted null.
- [AW-M03IE](docs/AW_M03IE_KHALIFA_ALGINATE_TWO_BATCH_SCOPE.md) — original_machine; Polymers 18(23):2948 (2026), Tables8–10 and §results; accepted null.
- [AW-M04HL](docs/AW_M04HL_NAPOLITANO_FOG_ISOTOPE_MISSINGNESS.md) — original_machine; Atmospheric Environment 382:122209 (2026), publisher abstract and sample/results snippets; accepted null.
- [AW-G03JE](docs/AW_G03JE_YANG_RATOON_CROP_STAGE_IRRIGATION.md) — special_applied_agriculture; Field Crops Research 110077 (2025), publisher abstract/conclusion and highlights; accepted null.
- [AW-G03JF](docs/AW_G03JF_TAYLOR_PANGOLA_IRRIGATED_DRYLAND.md) — special_applied_agriculture; New Zealand Journal of Agricultural Research 19(2):127–133 (1976), Tables3–5 p129–130; accepted null.

### R203 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R202 discrepancies remain historical.
- [AW-M01HZ](docs/AW_M01HZ_WANG_ORIGAMI_FOG_RATE_SCOPE.md) — original_machine; ACS Applied Materials & Interfaces (2025), indexed author abstract PMID40637168; accepted null.
- [AW-M02IB](docs/AW_M02IB_KUMAR_TEC_ENERGY_COST_BOUNDARY.md) — original_machine; Journal of the Brazilian Society of Mechanical Sciences and Engineering 48:426 (2026), publisher abstract; accepted null.
- [AW-M03IF](docs/AW_M03IF_VU_GELATIN_DESORPTION_VS_COLLECTION.md) — original_machine; Advanced Functional Materials (2026), publisher abstract; accepted null.
- [AW-M04HM](docs/AW_M04HM_ADYANIS_POP_PHASE_MEDIAN_SCOPE.md) — original_machine; Environmental Science & Technology 60(18):13544–13554 (2026), publisher/author abstract; accepted null.
- [AW-G03JG](docs/AW_G03JG_ZHANG_RATOON_HEAT_REVERSAL.md) — special_applied_agriculture; BMC Plant Biology 26:1316 (2026), abstract/results; accepted null.
- [AW-G03JH](docs/AW_G03JH_TAYLOR_PANGOLA_COOL_SEASON_CONTINUATION.md) — special_applied_agriculture; New Zealand Journal of Agricultural Research 19(4):477–481 (1976), Table5 p480; accepted null.

### R204 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and R179–R203 discrepancies remain historical.
- [AW-M01IA](docs/AW_M01IA_ZHONG_FOG_TOPOGRAPHY_COMPARATOR.md) — original_machine; Journal of Colloid and Interface Science 525:234–242 (2018), publisher abstract; accepted null.
- [AW-M02IC](docs/AW_M02IC_FAINSAN_AC_SOLAR_MEAN_BOUNDARY.md) — original_machine; World Congress on Engineering 2016 Vol II pp661–665, Table I; accepted null.
- [AW-M03IG](docs/AW_M03IG_RANJAN_STRAW_SORBENT_CYCLE_SCOPE.md) — original_machine; Journal of Environmental Chemical Engineering 14(5):124423 (2026), publisher abstract/highlights; accepted null.
- [AW-M04HN](docs/AW_M04HN_NIBERT_CLOUD_CA_TIME_AND_METALS.md) — original_machine; Atmospheric Chemistry and Physics 26:6489–6506 (2026), sections 3.2 and 3.5; accepted null.
- [AW-G03JI](docs/AW_G03JI_RAO_RICE_MATCHED_WATER_PRODUCTIVITY.md) — special_applied_agriculture; Resources 15(9):122 (2026), Tables 3,4,6; accepted null.
- [AW-G03JJ](docs/AW_G03JJ_TAYLOR_PANGOLA_FORAGE_QUALITY_SCOPE.md) — special_applied_agriculture; New Zealand Journal of Agricultural Research 19(4):483–488 (1976), Table 1 p484; accepted null.

### R205 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IB](docs/AW_M01IB_RAJARAM_FOG_COMBINED_GAIN_SCOPE.md) — original_machine; Colloids and Surfaces A 508:218–229 (2016), abstract/highlights; accepted null.
- [AW-M02ID](docs/AW_M02ID_PONTIOUS_TWO_PROTOTYPE_MATCHING.md) — original_machine; IEEE SIEDS 2016 pp6–11, Table II p9, indexed manuscript at https://www.academia.edu/27276479/Design_of_an_Atmospheric_Water_Generator_Harvesting_Water_Out_of_Thin_Air; accepted null.
- [AW-M03IH](docs/AW_M03IH_WANG_HOLLOW_FIBER_HUMIDITY_SCOPE.md) — original_machine; Advanced Functional Materials 36(46):e74928 (2026), publisher/author abstract; accepted null.
- [AW-M04HO](docs/AW_M04HO_CAO_FOG_CHEMISTRY_TIMESCALE_SCOPE.md) — original_machine; Atmospheric Environment 360:121402 (2025), author institutional abstract; accepted null.
- [AW-G03JK](docs/AW_G03JK_SONGTOASRISAKUL_RICE_POSTER_YIELD_SCOPE.md) — special_applied_agriculture; ICRF2026 Bangkok poster PS2-08, primary preliminary abstract; accepted null.
- [AW-G03JL](docs/AW_G03JL_STANDLEY_PANGOLA_INVALIDATED_COMPARISON.md) — special_applied_agriculture; Queensland Journal of Agricultural and Animal Sciences 38(2):163–177 (1981), Experiment1 Results p167; accepted null.

### R206 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IC](docs/AW_M01IC_DAMAK_FOG_ENERGY_ORIGIN_BOUNDARY.md) — original_machine; Science Advances 4(6):eaao5323 (2018), results and experimental setup; accepted null.
- [AW-M02IE](docs/AW_M02IE_SURYANINGSIH_TEC_DAY_POWER_SCOPE.md) — original_machine; AIP Conference Proceedings 1712:030009 (2016), Table1 and2 pp4–5; indexed manuscript https://www.academia.edu/89355031/Optimal_design_of_an_atmospheric_water_generator_AWG_based_on_thermo_electric_cooler_TEC_for_drought_in_rural_area; accepted null.
- [AW-M03II](docs/AW_M03II_WANG_ISLAND_SORBENT_DEVICE_CYCLE.md) — original_machine; Renewable and Sustainable Energy Reviews 141:110802 (2021), primary laboratory-device abstract; accepted null.
- [AW-M04HP](docs/AW_M04HP_ASIF_FOG_MOLAR_EQUIVALENT_DISCREPANCY.md) — original_machine; Atmosphere 13(9):1376 (2022), abstract, section3.3/3.5 and Figure3; accepted null.
- [AW-G03JM](docs/AW_G03JM_SIRIVADHANABHAKDI_RICE_TDS_YIELD_GATE.md) — special_applied_agriculture; ICRF2026 Bangkok PS6-01, preliminary primary field abstract; accepted null.
- [AW-G03JN](docs/AW_G03JN_STANDLEY_SILKWOOD_DISTINCT_SITE_SEASON.md) — special_applied_agriculture; Queensland Journal of Agricultural and Animal Sciences 38(2):163–177 (1981), distinct Experiment2 Table3; accepted null.

### R207 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01ID](docs/AW_M01ID_NGUYEN_MULTILAYER_FOG_RATE_SCOPE.md) — original_machine; ACS Omega 6:3910–3920 (2021), p3917 and abstract; accepted null.
- [AW-M02IF](docs/AW_M02IF_DU_CIVIL_RESCUE_ORIGIN_COST_SCOPE.md) — original_machine; Journal of Water Reuse and Desalination 10(1):30–44 (2020), abstract/Table4; accepted null.
- [AW-M03IJ](docs/AW_M03IJ_CHEN_SILICA_ADSORPTION_HEAT_SCOPE.md) — original_machine; ACS Applied Materials & Interfaces 16:40275–40285 (2024), abstract; accepted null.
- [AW-M04HQ](docs/AW_M04HQ_GE_FOG_SIZE_WEIGHTING_SCOPE.md) — original_machine; Science of the Total Environment 950:175329 (2024), abstract; accepted null.
- [AW-G03JO](docs/AW_G03JO_RUMSUAY_RICE_YIELD_EMISSION_TRADEOFF.md) — special_applied_agriculture; ICRF2026 Bangkok PS2-22, preliminary primary field abstract; accepted null.
- [AW-G03JP](docs/AW_G03JP_FIANU_PANGOLA_ESTABLISHMENT_SEASON_HOLD.md) — special_applied_agriculture; University of Guelph PhD 1977 hosted University of Ghana, pp55–56; accepted null.

### R208 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IE](docs/AW_M01IE_ZHONG_JANUS_PERCENT_BASELINE_SCOPE.md) — original_machine; Journal of Materials Chemistry A 7:8405–8413 (2019), publisher abstract; accepted null.
- [AW-M02IG](docs/AW_M02IG_ALAMRI_AC_YIELD_ENERGY_TRADEOFF.md) — original_machine; Assiut University Journal of Multidisciplinary Scientific Research 51(3):309–331 (2022), Table1 p328; accepted null.
- [AW-M03IK](docs/AW_M03IK_ZHANG_MOF_HYDROGEL_CYCLE_SCOPE.md) — original_machine; Angewandte Chemie International Edition 65(41):e5095501 (2026), author abstract PMID42569890; accepted null.
- [AW-M04HR](docs/AW_M04HR_SCHEMENAUER_OMAN_OVERLAPPING_SAMPLE_SCOPE.md) — original_machine; Atmospheric Environment 26A(9):1583–1587 (1992), Table1 p1584; accepted null.
- [AW-G03JQ](docs/AW_G03JQ_PANOMJAN_RICE_AREA_YIELD_BASELINE_SCOPE.md) — special_applied_agriculture; ICRF2026 Bangkok PS2-25, preliminary primary participatory field abstract; accepted null.
- [AW-G03JR](docs/AW_G03JR_LUH_PANGOLA_LEGUME_PERSISTENCE_SCOPE.md) — special_applied_agriculture; Joint Commission on Rural Reconstruction Animal Industry Series No.6 (1961), printed26 independent Hwalien mixed-stand trial; accepted null.

### R209 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IF](docs/AW_M01IF_ZHOU_COPPER_FOAM_DURABILITY_SCOPE.md) — original_machine; Journal of Colloid and Interface Science 561:730–740 (2020), publisher/author abstract; accepted null.
- [AW-M02IH](docs/AW_M02IH_ARDIANSYAH_COP_YIELD_DIVERGENCE.md) — original_machine; International Journal of Advanced Engineering and Technology 2(1) 2026, abstract; accepted null.
- [AW-M03IL](docs/AW_M03IL_LU_FOAMED_HYDROGEL_RELEASE_DISCREPANCY.md) — original_machine; Energy Conversion and Management 371:122184 (2027); online 2026-09-22, pp4,8; accepted null.
- [AW-M04HS](docs/AW_M04HS_ALI_DELHI_SAMPLE_CAMPAIGN_SCOPE.md) — original_machine; Atmospheric Environment 38(25):4215–4222 (2004), introduction/abstract; accepted null.
- [AW-G03JS](docs/AW_G03JS_TANACHOTE_RICE_MULTI_INTERVENTION_SCOPE.md) — special_applied_agriculture; ICRF2026 Bangkok PS2-12, preliminary on-farm abstract; accepted null.
- [AW-G03JT](docs/AW_G03JT_TIERNEY_PANGOLA_WET_HEATH_DRAINAGE_SCOPE.md) — special_applied_agriculture; Tropical Grasslands 17(3):132–138 (1983), pp133–134; accepted null.

### R210 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IG](docs/AW_M01IG_ZHU_TRIBOELECTRIC_INPUT_BOUNDARY.md) — original_machine; ACS Applied Materials & Interfaces 18(1):2939–2950 (2026); indexed author abstract, online 2025-12-28; accepted null.
- [AW-M02II](docs/AW_M02II_NAYAN_TEC_RECIPROCAL_CONFLICT.md) — original_machine; ICCESD 2026 Khulna, paper 453, Table1 and §3.1 p6, §2.1 p4; accepted null.
- [AW-M03IM](docs/AW_M03IM_LI_ALGINATE_HUMIDITY_CYCLE_SCOPE.md) — original_machine; Journal of Environmental Chemical Engineering 14(5):123984 (2026), publisher abstract; accepted null.
- [AW-M04HT](docs/AW_M04HT_ELBERT_CLOUD_LOAD_CONCENTRATION_DISTINCTION.md) — original_machine; Atmospheric Environment 34(7):1109–1122 (2000), author institution abstract and publisher introduction; accepted null.
- [AW-G03JU](docs/AW_G03JU_PONCHEEWIN_PHICHIT_YIELD_EMISSION_DENOMINATORS.md) — special_applied_agriculture; ICRF2026 Bangkok PS2-07, preliminary primary conference abstract, 23–24 Nov 2026; accepted null.
- [AW-G03JV](docs/AW_G03JV_COWLISHAW_PANGOLA_MIXED_PASTURE_PROXY.md) — special_applied_agriculture; Tropical Agriculture 49(4):305–310 (1972), journal indexed primary abstract; accepted null.

### R211 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IH](docs/AW_M01IH_ZHANG_3D_HARP_AREA_BOUNDARY.md) — original_machine; Advanced Functional Materials 34(48):2408522 (2024), indexed primary abstract and author institutional bibliography; accepted null.
- [AW-M02IJ](docs/AW_M02IJ_SAMPATH_TEC_LOOP_INPUT_SCOPE.md) — original_machine; IEEE ICOSEC 2026, pp84–89, publisher indexed primary abstract; posted 23 Oct 2026; accepted null.
- [AW-M03IN](docs/AW_M03IN_CHEN_CELLULOSE_UPTAKE_DISCREPANCY.md) — original_machine; Carbohydrate Polymers 377:124874 (2026), author abstract and indexed publisher conclusion; accepted null.
- [AW-M04HU](docs/AW_M04HU_WATANABE_NORIKURA_PEROXIDE_ACIDITY_SCOPE.md) — original_machine; Journal of the Meteorological Society of Japan 77(5):997–1006 (1999), primary J-STAGE open abstract; accepted null.
- [AW-G03JW](docs/AW_G03JW_PANNAK_RICE_DROUGHT_TIMING_PROXY_HOLD.md) — special_applied_agriculture; ICRF2026 Bangkok PS1-08, preliminary primary randomized-block abstract, 23–24 Nov 2026; accepted null.
- [AW-G03JX](docs/AW_G03JX_STRICKLAND_PANGOLA_SEASONAL_CONFOUNDERS.md) — special_applied_agriculture; Tropical Grasslands 12(2):109–112 (1978), pp109–111 Table2; accepted null.

### R212 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01II](docs/AW_M01II_ZHU_ASYMMETRIC_FIBER_AREA_AND_REFERENCE.md) — original_machine; Chemical Engineering Journal 415:128944 (2021), author institution and publisher indexed primary abstracts; accepted null.
- [AW-M02IK](docs/AW_M02IK_RAJENDREN_COOLING_SERVICE_CONDENSATE_BOUNDARY.md) — original_machine; Universiti Tenaga Nasional 2020-09 interim project, primary author abstract; accepted null.
- [AW-M03IO](docs/AW_M03IO_SEGOVIA_ACTIVATED_CARBON_REGENERATION_SCOPE.md) — original_machine; ACS Omega 10(45):54329–54340 (2025), open primary abstract and conclusion; accepted null.
- [AW-M04HV](docs/AW_M04HV_HOSONO_PH_LOG_SCALE_QUALITY_BOUNDARY.md) — original_machine; Bulletin of the Chemical Society of Japan 67(2):368–374 (1994), publisher primary abstract; accepted null.
- [AW-G03JY](docs/AW_G03JY_JUNHAMAKASIT_RICE_INTEGRATED_BASELINE_SERVICE.md) — special_applied_agriculture; Area Based Development Research Journal 17(4):261–284 (2025), ThaiJO primary abstract; accepted null.
- [AW-G03JZ](docs/AW_G03JZ_FORDE_PANGOLA_MATCHED_SECOND_SEASON.md) — special_applied_agriculture; New Zealand Journal of Agricultural Research 19(2):135–142 (1976), primary Table2 p137 and Table3 p138; accepted null.

### R213 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IJ](docs/AW_M01IJ_JI_FABRIC_TIME_UNIT_HOLD.md) — original_machine; Small 19(46):2304037 (2023), indexed author/publisher abstract; accepted null.
- [AW-M02IL](docs/AW_M02IL_YUSOFF_HOURLY_FIGURE_RUNTIME_SCOPE.md) — original_machine; Advanced Structured Materials 162, pp223–232 (2022), §22.3 and Fig22.8 p231; accepted null.
- [AW-M03IP](docs/AW_M03IP_DUAN_BILAYER_UPTAKE_CYCLE_BOUNDARY.md) — original_machine; Applied Surface Science 660:159884 (2024), publisher author abstract; accepted null.
- [AW-M04HW](docs/AW_M04HW_ADZUHATA_ION_BALANCED_SELECTION_SCOPE.md) — original_machine; Analytical Sciences 17(1):71–76 (2001), Table1 p72 and Methods; accepted null.
- [AW-G03KA](docs/AW_G03KA_NONAY_RICE_THREE_SEASON_TOTAL_INPUT.md) — special_applied_agriculture; Agriculture and Natural Resources 59:590311 (2025), p12 Fig6A and text; accepted null.
- [AW-G03KB](docs/AW_G03KB_ESQUEDA_PANGOLA_WEED_BASELINE_CONFOUND.md) — special_applied_agriculture; Agronomía Mesoamericana 18(1):1–10 (2007), Cuadro7 p7 and methods; accepted null.

### R214 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IK](docs/AW_M01IK_CHEN_FABRIC_TEMPERATURE_CONTRAST.md) — original_machine; Chemical Engineering Journal 510:161525 (2025), publisher indexed author abstract; accepted null.
- [AW-M02IM](docs/AW_M02IM_HERMAWAN_TEC_SIGN_AND_ENDPOINT_HOLD.md) — original_machine; Universitas Mercu Buana Jakarta S1 thesis (2025), public author abstract; accepted null.
- [AW-M03IQ](docs/AW_M03IQ_DONG_HYDROGEL_RELEASE_CONDITIONAL.md) — original_machine; ACS Applied Polymer Materials 6(17):10193–10201 (2024), publisher indexed author abstract; accepted null.
- [AW-M04HX](docs/AW_M04HX_SASAKAWA_CHARGE_BALANCE_NONSAFETY.md) — original_machine; Atmospheric Environment 39(7):1357–1362 (2005), publisher abstract/preview; accepted null.
- [AW-G03KC](docs/AW_G03KC_RUNGCHAROEN_HIGHLAND_RICE_IRRIGATION_COMPARATOR.md) — special_applied_agriculture; Tropentag 2016 Vienna, primary conference abstract, Chiang Mai 2014–15; accepted null.
- [AW-G03KD](docs/AW_G03KD_VELEZ_PANGOLA_WEIGHTED_MASS_SCOPE.md) — special_applied_agriculture; S-9 Technical Committee 1980 report, New Crops Research in Puerto Rico July 1979–June1980, Table4; accepted null.

### R215 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IL](docs/AW_M01IL_LIU_SOY_FILM_FLUX_VS_EFFICIENCY.md) — original_machine; Chemical Engineering Journal 369:1040–1048 (2019), publisher indexed author abstract; accepted null.
- [AW-M02IN](docs/AW_M02IN_LAYLA_BILINGUAL_POWER_DISCREPANCY.md) — original_machine; Politeknik Negeri Jakarta Diploma III thesis (Aug 2021), ppv–vi bilingual abstracts; accepted null.
- [AW-M03IR](docs/AW_M03IR_JI_LITHIUM_LOCK_CYCLE_COST_BOUNDARY.md) — original_machine; Energy & Environmental Science 18(16):8077–8087 (2025), institution abstract and primary supporting Tables S1–S3 pp31–33; accepted null.
- [AW-M04HY](docs/AW_M04HY_YOSHIDA_SIZE_MODE_COMPOSITION_SCOPE.md) — original_machine; Chikyukagaku 41(4):165–172 (2007), J-STAGE primary abstract, 2004 cruise; accepted null.
- [AW-G03KE](docs/AW_G03KE_PHORMMARD_RICE_RAIN_AND_IRRIGATION_DENOMINATORS.md) — special_applied_agriculture; Agriculture and Natural Resources 56(1):180–192 (2022), §Advanced generation and Fig5 pp185–186; accepted null.
- [AW-G03KF](docs/AW_G03KF_TUDSRI_CP_PANGOLA_HARVEST_WINDOW_SCOPE.md) — special_applied_agriculture; Agriculture and Natural Resources 32(3):265–274 (1998), primary author abstract; accepted null.

### R216 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IM](docs/AW_M01IM_YANG_SIMULATED_FOG_AREA_AND_INPUT_SCOPE.md) — original_machine; Scientific Reports 7, 8816 (2017); full primary Fig7 and methods via https://pmc.ncbi.nlm.nih.gov/articles/PMC5562878/; accepted null.
- [AW-M02IO](docs/AW_M02IO_FELLES_HUACHO_SAMPLE_COUNT_AND_COST_SCOPE.md) — original_machine; Chemical Engineering Transactions 100:31–36 (2023), DOI 10.3303/CET23100006; pp32–35, Tables 1–3; accepted null.
- [AW-M03IS](docs/AW_M03IS_GUO_LICL_VS_COMPOSITE_MASS_DENOMINATOR.md) — original_machine; RSC Advances 14:15619–15626 (2024), abstract; primary PDF https://pmc.ncbi.nlm.nih.gov/articles/PMC11091862/pdf/#page=1; accepted null.
- [AW-M04HZ](docs/AW_M04HZ_SASAKAWA_COARSE_AEROSOL_SAMPLING_SCOPE.md) — original_machine; Journal of Geophysical Research 108(D3), 4120 (2003), sections 2–3; ship campaign KY01-3 Leg1; accepted null.
- [AW-G03KG](docs/AW_G03KG_MIYAGAWA_RICE_SUPPLEMENTAL_AREA_AND_YIELD_SCOPE.md) — special_applied_agriculture; Tropical Agriculture and Development 55(3):97–102 (2011); primary Tables 1 and 3 at https://www.jstage.jst.go.jp/article/jsta/55/3/55_3_97/_pdf/-char/ja; accepted null.
- [AW-G03KH](docs/AW_G03KH_LAREDO_PANGOLA_INITIAL_REGROWTH_WATER_EQUIVALENT.md) — special_applied_agriculture; British Journal of Nutrition 33:159 (1975), primary methods p160; CSIRO Lawes plots; accepted null.

### R217 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IN](docs/AW_M01IN_WANG_DROPLET_JUMPING_RELATIVE_BOUND.md) — original_machine; Journal of Materials Chemistry A 9:1507–1516 (2021); author abstract https://research.polyu.edu.hk/en/publications/beetle-and-cactus-inspired-surface-endows-continuous-and-directio/; accepted null.
- [AW-M02IP](docs/AW_M02IP_CHAVEZ_PELTIER_ENERGY_UNIT_AMBIGUITY.md) — original_machine; Revista del Desarrollo Urbano y Sustentable 6(19):22–30 (2020), DOI 10.35429/JUSD.2020.19.6.22.30, Table 2; accepted null.
- [AW-M03IT](docs/AW_M03IT_WANG_MULTICYCLE_AREAL_MASS_CROSSCHECK.md) — original_machine; Cell Reports Physical Science 3:100879 (2022), Fig4D and conclusions, primary author repository https://scholars.cityu.edu.hk/ws/portalfiles/portal/108411589/1_s2.0_S2666386422001539_main.pdf#page=3; accepted null.
- [AW-M04IA](docs/AW_M04IA_BREUER_FOG_ALIQUOT_TIME_HETEROGENEITY.md) — original_machine; Tellus B (2023), abstract and event analysis; primary PDF https://storage.googleapis.com/jnl-su-j-tbcpm-files/journals/1/articles/35/650d82e940652.pdf#page=11; accepted null.
- [AW-G03KI](docs/AW_G03KI_BOLING_RICE_YIELD_GAP_MODEL_SCOPE.md) — special_applied_agriculture; NJAS Wageningen Journal of Life Sciences 58:11–19 (2011), publisher abstract; accepted null.
- [AW-G03KJ](docs/AW_G03KJ_VARELA_PANGOLA_ESTABLISHMENT_DENSITY_CONFOUND.md) — special_applied_agriculture; Acta Agronómica 9(3–4):185–202 (1959), original abstract, Palmira experiments 1956 and 1957; accepted null.

### R218 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IO](docs/AW_M01IO_GAO_ANGLE_FOG_RATE_UNIT_DISCREPANCY.md) — original_machine; Microsystems & Nanoengineering 12:174 (2026), DOI 10.1038/s41378-026-01240-1, p10 Fig4b discussion; accepted null.
- [AW-M02IQ](docs/AW_M02IQ_BELDAR_TEC_AREA_AND_POWER_BOUNDARY.md) — original_machine; IRJET 8(6):4525–4529 (2021), primary abstract p4525; accepted null.
- [AW-M03IU](docs/AW_M03IU_LIN_MULTISTAGE_RH_ENERGY_TRADEOFF.md) — original_machine; Nature Communications 16:11098 (2025), DOI 10.1038/s41467-025-66053-8, Fig4 and p7; accepted null.
- [AW-M04IB](docs/AW_M04IB_ALEKSIC_ION_BALANCE_SCREEN_NOT_POTABILITY.md) — original_machine; Atmospheric Environment 43(17):2709–2716 (2009), publisher preview Data section; accepted null.
- [AW-G03KK](docs/AW_G03KK_KHUNTHASUVON_RICE_IRRIGATION_NUTRIENT_INTERACTION.md) — special_applied_agriculture; Field Crops Research 59(2):99–108 (1998), primary publisher abstract; accepted null.
- [AW-G03KL](docs/AW_G03KL_TEITZEL_PANGOLA_SEASONAL_RAIN_SITE_SCOPE.md) — special_applied_agriculture; Queensland Journal of Agricultural and Animal Sciences 40(1):1–14 (1983), p4 Table3; accepted null.

### R219 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IP](docs/AW_M01IP_ZHOU_SPIRAL_ARRAY_AND_PINNING_SCOPE.md) — original_machine; ACS Applied Materials & Interfaces 18(35):48417–48427 (2026), publisher author abstract, PMID42674463; accepted null.
- [AW-M02IR](docs/AW_M02IR_GUTIERREZ_TEC_SAMPLE_CHRONOLOGY_DISCREPANCY.md) — original_machine; Prisma ODS 5(3):433–453 (2026), primary PDF Tables4–5 pp447–450 https://prismaods.latindes.org/index.php/pods/article/download/300/525; accepted null.
- [AW-M03IV](docs/AW_M03IV_WANG_TEXTILE_CYCLE_MASS_BASIS.md) — original_machine; Advanced Fiber Materials 8(5):1930–1941 (2026), publisher abstract https://journal.hep.com.cn/afm/EN/10.1007/s42765-026-00715-0; accepted null.
- [AW-M04IC](docs/AW_M04IC_SAIKH_AIRBORNE_MICROBE_DENOMINATOR_SCOPE.md) — original_machine; Applied and Environmental Microbiology 89(1):e01367-22 (2023), primary publisher results and Table2; accepted null.
- [AW-G03KM](docs/AW_G03KM_HAEFELE_RICE_STRESS_TRIAL_DENOMINATORS.md) — special_applied_agriculture; Field Crops Research 98(1):39–51 (2006), author institution abstract https://researchoutput.csu.edu.au/en/publications/factors-affecting-rice-yield-and-fertilizer-response-in-rainfed-l/; accepted null.
- [AW-G03KN](docs/AW_G03KN_DUNSMORE_PANGOLA_DRAINAGE_AND_ROTATION_CONTEXT.md) — special_applied_agriculture; Tropical Grasslands 3(2):117–121 (1969), primary pp117–118; accepted null.

### R220 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IQ](docs/AW_M01IQ_JING_FOG_AREAL_RATE.md) — original_machine; Chemical Engineering Journal 388 (2020), DOI:10.1016/j.cej.2020.124283; accepted null.
- [AW-M02IS](docs/AW_M02IS_SANAYE_TEC_MODEL_ECONOMICS.md) — original_machine; Energy Reports 10 (2023), DOI:10.1016/j.egyr.2023.07.062, Tables 14–15; accepted null.
- [AW-M03IW](docs/AW_M03IW_ZHANG_HYDROGEL_SCOPE.md) — original_machine; Advanced Materials 38 (2026), DOI:10.1002/adma.202522241; accepted null.
- [AW-M04ID](docs/AW_M04ID_BRIDGES_CLOUD_CHEMISTRY_WINDOWS.md) — original_machine; Atmospheric Environment (2002), DOI:10.1016/S1352-2310(01)00388-0; accepted null.
- [AW-G03KO](docs/AW_G03KO_PUTTHIDECH_SENA_PANEL_AREA.md) — special_applied_agriculture; Journal of Water and Land Development 69 (2026), DOI:10.24425/jwld.2026.158701, pp72–74; accepted null.
- [AW-G03KP](docs/AW_G03KP_PRATCHETT_MIXED_PANGOLA_IRRIGATION.md) — special_applied_agriculture; Tropical Grasslands 25 (1991), pp268–274, p269; accepted null.

### R221 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IR](docs/AW_M01IR_YANG_ZIF_MESH_RATE.md) — original_machine; Chemical Engineering Journal (2025), DOI:10.1016/j.cej.2024.159001; accepted null.
- [AW-M02IT](docs/AW_M02IT_HODYK_TEC_ENERGY_INTERVAL.md) — original_machine; Energy and Automation 3 (2026), 111–119, DOI:10.31548/energiya3(85).2026.111; accepted null.
- [AW-M03IX](docs/AW_M03IX_YANG_CRYOGEL_AREA_MASS.md) — original_machine; Advanced Functional Materials 36 (2026), e20072, DOI:10.1002/adfm.202520072; accepted null.
- [AW-M04IE](docs/AW_M04IE_ZHANG_SIZE_RESOLVED_FOG.md) — original_machine; Atmospheric Environment 263 (2021), DOI:10.1016/j.atmosenv.2021.118667; accepted null.
- [AW-G03KQ](docs/AW_G03KQ_SUDCHIT_MAETAENG_RICE_WATER.md) — special_applied_agriculture; Royal Irrigation Department, 2015–2016 Maetaeng experiment, Table 2 and abstract; accepted null.
- [AW-G03KR](docs/AW_G03KR_ROBERTS_CARBON_PANGOLA_SITE.md) — special_applied_agriculture; Tropical Grasslands 3 (1969), 109–116, Table 5 p115; accepted null.

### R222 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IS](docs/AW_M01IS_ZHOU_HARP_CAPTURE_RATE.md) — original_machine; Chemical Engineering Journal (2025), DOI:10.1016/j.cej.2025.165692; accepted null.
- [AW-M02IU](docs/AW_M02IU_CHETANKUMAR_TEC_RATE_SCOPE.md) — original_machine; IEEE CISCON 2026, DOI:10.1109/CISCON71603.2026.11709220; accepted null.
- [AW-M03IY](docs/AW_M03IY_GUAN_BIOMASS_SORBENT_RELEASE.md) — original_machine; Advanced Materials (2025), DOI:10.1002/adma.202420319; accepted null.
- [AW-M04IF](docs/AW_M04IF_HERCKES_RADIATION_FOG_IONS.md) — original_machine; Water, Air, and Soil Pollution 181 (2007),65–75, DOI:10.1007/s11270-006-9276-x; accepted null.
- [AW-G03KS](docs/AW_G03KS_ISUWAN_RICE_POT_VISUAL_CONTROL.md) — special_applied_agriculture; Journal of Agri. Research & Extension 40(3) (2023), 34–42, Table 3 printed p39; accepted null.
- [AW-G03KT](docs/AW_G03KT_KHUAMANGKORN_PANGOLA_SEASON_SERVICE.md) — special_applied_agriculture; Thailand DLD Annual Research Report 2008 pp128–143, Saraburi field-survey and adoption study; accepted null.

### R223 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IT](docs/AW_M01IT_ZHANG_MICROFIBER_DRAINAGE_SCOPE.md) — original_machine; Soft Matter 14 (2018), 8276–8283, DOI:10.1039/C8SM01688G, author manuscript §3.4 Fig6; accepted null.
- [AW-M02IV](docs/AW_M02IV_KHOLODKOV_SOLAR_COOLING_EFFICIENCY.md) — original_machine; Eastern-European Journal of Enterprise Technologies 3(8) (2018), 41–51 DOI:10.15587/1729-4061.2018.133643; accepted null.
- [AW-M03IZ](docs/AW_M03IZ_LIU_HYBRID_SORPTION_RELEASE.md) — original_machine; Small 21 (2025), e09128, DOI:10.1002/smll.202509128; accepted null.
- [AW-M04IG](docs/AW_M04IG_MOORE_LOW_LWC_SAMPLING_BOUND.md) — original_machine; Atmospheric Environment 38 (2004),1403–1415, DOI:10.1016/j.atmosenv.2003.12.014; accepted null.
- [AW-G03KU](docs/AW_G03KU_CHAENGSPUI_RICEBERRY_RAIN_SPLIT.md) — special_applied_agriculture; Royal Irrigation Department organic Riceberry trial 2015–16, Phitsanulok, Table3 p6; accepted null.
- [AW-G03KV](docs/AW_G03KV_CRUZ_BOVAL_PANGOLA_FACTORIAL_CONTROL.md) — special_applied_agriculture; International Grassland Congress XIX, 2001, ID06-01; methods II/figure2 from authors' proceedings text; accepted null.

### R224 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain.
- [AW-M01IU](docs/AW_M01IU_KARIPER_PP_SURFACE_BOUND.md) — original_machine; npj Clean Water 4 (2021),24, DOI:10.1038/s41545-021-00117-2; accepted null.
- [AW-M02IW](docs/AW_M02IW_MILANI_MODEL_WINDOW_CONTRAST.md) — original_machine; Energy and Buildings 77 (2014),236–246, DOI:10.1016/j.enbuild.2014.03.041; accepted null.
- [AW-M03JA](docs/AW_M03JA_FENG_SELF_COOLING_DAILY_SCOPE.md) — original_machine; ACS Materials Letters 7 (2025), DOI:10.1021/acsmaterialslett.5c00340; accepted null.
- [AW-M04IH](docs/AW_M04IH_YU_LUSHAN_FOG_ION_RATIO.md) — original_machine; Conference on Fog and Fog Collection 2001, pp201–203, visually checked Table2 p203; accepted null.
- [AW-G03KW](docs/AW_G03KW_SANGTHONG_MAETAENG_TABLE_PROSE.md) — special_applied_agriculture; RID Maetaeng San Pa Tong 1 field trial 2014–15, visual Table1 and prose p5; accepted null.
- [AW-G03KX](docs/AW_G03KX_BONHOMME_PANGOLA_LYSIMETER_ET.md) — special_applied_agriculture; Caribbean Food Crops Society 11th Annual Meeting, 1973, pp372–374, 1966–69 Guadeloupe experiments; accepted null.

### R225 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; each retains separate evidence and acceptance null. R163 correction and historical discrepancies remain. Owner ethical methodology remains separately documented.
- [AW-M01IV](docs/AW_M01IV_AZAD_PET_PROFILE_MASS.md) — original_machine; Fog Collection on Plant Surfaces and Biomimetic Applications, chapter 8, Figure 8.4; accepted null.
- [AW-M02IX](docs/AW_M02IX_RAVEESH_COOLING_CLIMATE_COST.md) — original_machine; IIT Delhi doctoral thesis, abstract iv; accepted null.
- [AW-M03JB](docs/AW_M03JB_ZHANG_AEROGEL_RH_UPTAKE.md) — original_machine; Advanced Materials 36, 2310219 (2024); accepted null.
- [AW-M04II](docs/AW_M04II_AIKAWA_PHASE_SPECIES_SCOPE.md) — original_machine; Atmospheric Environment 41(9), 1950–1959 (2007); accepted null.
- [AW-G03KY](docs/AW_G03KY_CHAENGPUI_RICE_TOTAL_VS_IRRIGATION.md) — special_applied_agriculture; RID, Phitsanulok 2 dry-season AWD field report, Table 3 p6; accepted null.
- [AW-G03KZ](docs/AW_G03KZ_ABRAHA_MIXED_GRASS_EVENT_DEPTH.md) — special_applied_agriculture; Agrosystems, Geosciences & Environment 8(3), e70204 (2025), §2.2; accepted null.

### R226 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163 correction and historical discrepancies remain. Owner ethics methodology separate.
- [AW-M01IW](docs/AW_M01IW_AZAD_BARLEY_AWN_FOG_AREA.md) — original_machine; Langmuir 31(48),13172–13179 (2015); accepted null.
- [AW-M02IY](docs/AW_M02IY_BRANNSTROM_MIMIR_DAY_DENOMINATOR.md) — original_machine; Luleå MSc thesis 2009:037 CIV, §11.9 Fig109/Table20; accepted null.
- [AW-M03JC](docs/AW_M03JC_BRASSARD_CARBON_PRESSURE_SCOPE.md) — original_machine; Advanced Sustainable Systems 8(1),2300309 (2024); accepted null.
- [AW-M04IJ](docs/AW_M04IJ_YUE_SEA_FOG_MEAN_RATIO.md) — original_machine; Advances in Atmospheric Sciences 31(3),624–636 (2014), §3.1 Eq2; accepted null.
- [AW-G03LA](docs/AW_G03LA_TOMITAKA_MAE_KLONG_PREPARATION.md) — special_applied_agriculture; JICA Technical Report MK-1 (March 1985), abstract ix–xi; accepted null.
- [AW-G03LB](docs/AW_G03LB_SALETTE_PANGOLA_DRY_EVENT_DEPTH.md) — special_applied_agriculture; Les effets d’épandages d’azote importants et répétés sur Digitaria decumbens, printed pp136–138, trial1963–64; accepted null.

R226 navigation correction: failed archive d47083aa0d69c7ba0c3941cfb85a2a40af2565a2 run53125147883 rejected numeric suffix L0/L1. Canonical IDs LA/LB replace the invalid IDs with the same evidence. No duplicate credit; historic source pins retained by git history. Validator unchanged.

### R227 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163 and R226 corrections remain. Owner ethics methodology separate.
- [AW-M01IX](docs/AW_M01IX_MTULENI_NAMIB_EVENT_DAY_SCOPE.md) — original_machine; Evaluation of Fog-Harvesting Potential in Namibia, 1998 Vancouver conference Table1; accepted null.
- [AW-M02IZ](docs/AW_M02IZ_PHAN_VIETNAM_WINDOW_SEC.md) — original_machine; Journal of Technical Education Science 20(04SI(V)),78–87, Nov2025; accepted null.
- [AW-M03JD](docs/AW_M03JD_SHAN_DAILY_WATER_SORBENT_MASS.md) — original_machine; Nature Communications 13 (2022) primary article; accepted null.
- [AW-M04IK](docs/AW_M04IK_WANG_CANOPY_ACID_FLUX_SCOPE.md) — original_machine; Atmospheric Research 330,108605 (2026), §3.2 Eq3/Fig5; accepted null.
- [AW-G03LC](docs/AW_G03LC_AKANDA_THABUA_RICE_ET_PERCOLATION.md) — special_applied_agriculture; Journal of Civil Engineering, CE28(2),2000 abstract; accepted null.
- [AW-G03LD](docs/AW_G03LD_LAREDO_PANGOLA_REGROWTH_EVENT.md) — special_applied_agriculture; British Journal of Nutrition 33,1975, printed p160; accepted null.

### R228 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and existing owner ethical links remain.
- [AW-M01IY](docs/AW_M01IY_AZAD_MESH_CONTROL_RATIO.md) — original_machine; Bioinspiration & Biomimetics 10,016004 (2015), abstract; accepted null.
- [AW-M02JA](docs/AW_M02JA_NGUYEN_ENERGY_ROW_SCOPE.md) — original_machine; JTE19(1),29–39 (2024), Tables3–4, §4; accepted null.
- [AW-M03JE](docs/AW_M03JE_LI_WASTE_HEAT_BED_SCALE.md) — original_machine; ACS Energy Letters 9,3391–3399 (2024), pp3392/3396; accepted null.
- [AW-M04IL](docs/AW_M04IL_QIAN_SMALL_DROPLET_PH_SCOPE.md) — original_machine; Journal of Meteorological Society of Japan 70(2),711–722 (1992); accepted null.
- [AW-G03LE](docs/AW_G03LE_PRABNAKORN_MUN_RICE_BALANCE.md) — special_applied_agriculture; World Irrigation Forum 2016 W.2.2.24, Table6; accepted null.
- [AW-G03LF](docs/AW_G03LF_SANTOS_PANGOLA_REFERENCE_ET.md) — special_applied_agriculture; Engenharia Agrícola28(1), Mar2008; Results; accepted null.

### R229 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and existing owner ethical links remain.
- [AW-M01IZ](docs/AW_M01IZ_EC_FOG_HARDWARE_AREA.md) — original_machine; EC research report printed p102; accepted null.
- [AW-M02JB](docs/AW_M02JB_MARLOG_PROTOTYPE_ENERGY_RATE.md) — original_machine; MARLOG 2025 14(1), performance comparison; accepted null.
- [AW-M03JF](docs/AW_M03JF_SORPTION_CORRECTION_UNIT_AUDIT.md) — original_machine; Nature Water author correction, DOI 10.1038/s44221-023-00150-0; accepted null.
- [AW-M04IM](docs/AW_M04IM_COSTA_RICA_IONS_RANGE_SCOPE.md) — original_machine; Uniciencia 26(1–2), 2012, rain/fog ion comparison; accepted null.
- [AW-G03LG](docs/AW_G03LG_CHANTHABURI_RICE_AWD_BASELINE.md) — special_applied_agriculture; Atlantis Press DOI 10.2991/absr.k.210609.035, pp221–222 Tables1–4; accepted null.
- [AW-G03LH](docs/AW_G03LH_PANGOLA_NOVOA_ET_PRIMARY_RETROSPECTIVE.md) — special_applied_agriculture; Engormix 2020, author retrospective of 1990 UCV experiment, Tables24–25; accepted null.

### R230 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JA](docs/AW_M01JA_RIVERA_AERODYNAMIC_EFFICIENCY_SCOPE.md) — original_machine; Atmospheric Research 2011, analytical model; author PDF https://www.fogquest.org/wp-content/uploads/2022/10/Rivera-Aerodynamic-Collection-Efficiency-2011.pdf; accepted null.
- [AW-M02JC](docs/AW_M02JC_ZOLFAGHARKHANI_MODEL_ENERGY_ENVELOPE.md) — original_machine; Energy Conversion and Management 170, 97–107 (2018), publisher abstract; accepted null.
- [AW-M03JG](docs/AW_M03JG_XU_SILICA_LATTICE_RATE_SCOPE.md) — original_machine; Advanced Functional Materials 2024, abstract and introduction; accepted null.
- [AW-M04IN](docs/AW_M04IN_BEEM_CLOUD_SAMPLE_SCOPE.md) — original_machine; FOGDEW 2010 conference primary author report, 1 page; accepted null.
- [AW-G03LI](docs/AW_G03LI_AYUTTHAYA_RICE_SEASONAL_BASELINE.md) — special_applied_agriculture; European Journal of Agronomy 107 (2019), publisher abstract and Mahidol institutional author record; accepted null.
- [AW-G03LJ](docs/AW_G03LJ_PRETORIA_DIGITARIA_TAXON_DDM.md) — special_applied_agriculture; Water Research Commission 2002, Part2 tables8–10 printed pp48–49; accepted null.

### R231 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JB](docs/AW_M01JB_WRC_BUCKET_CHANNEL_NONINDEPENDENCE.md) — original_machine; WRC Report 902/1/02 (February 2003), printed pp17–19, Fig9; accepted null.
- [AW-M02JD](docs/AW_M02JD_ASEE_ICE_VS_GROUND_PROTOTYPE.md) — original_machine; ASEE 2023, paper37512, abstract; accepted null.
- [AW-M03JH](docs/AW_M03JH_PPU_SILICA_GEL_PROTOTYPE_DENOMINATOR.md) — original_machine; Palestine Polytechnic University ENG4PAL 2025 working paper, pp359–362 abstract; accepted null.
- [AW-M04IO](docs/AW_M04IO_DELHI_FOG_RAIN_ION_SCOPE.md) — original_machine; Asian Journal of Atmospheric Environment 16:2021092 (2022), posted Nov2023; accepted null.
- [AW-G03LK](docs/AW_G03LK_KU_RICE_CATCH_CAN_SCOPE.md) — special_applied_agriculture; Drought-Tolerant Rice Research in Thailand Chapter1, line-source sprinkler and screening methodology; accepted null.
- [AW-G03LL](docs/AW_G03LL_JONES_PANGOLA_FLOOD_IRRIGATION_YIELD_SCOPE.md) — special_applied_agriculture; Tropical Grasslands 40 (2006) pp1–13, methods p2 and results p3; accepted null.

### R232 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JC](docs/AW_M01JC_MARZOL_FOG_PEAK_VS_SEASON.md) — original_machine; Atmospheric Research 64:239–250 (2002), publisher abstract; accepted null.
- [AW-M02JE](docs/AW_M02JE_HASANUDDIN_TEC_FAN_RATES.md) — original_machine; Universitas Hasanuddin 2023 undergraduate thesis repository abstract; accepted null.
- [AW-M03JI](docs/AW_M03JI_KALLENBERGER_BULK_CYCLE_SCOPE.md) — original_machine; Communications Chemistry 1:28 (2018), Fig3 and cycling §Results; accepted null.
- [AW-M04IP](docs/AW_M04IP_TATEYAMA_SULFATE_RANGE_SCOPE.md) — original_machine; FOGDEW 2010, Table1 and methods; accepted null.
- [AW-G03LM](docs/AW_G03LM_MEKONG_TRIPLE_CROP_YIELD_WATER_RATIO.md) — special_applied_agriculture; Soil Science and Plant Nutrition 67(4):493–506 (2021), author abstract; accepted null.
- [AW-G03LN](docs/AW_G03LN_SHARMA_PANGOLA_EFFLUENT_DEPTH_SCOPE.md) — special_applied_agriculture; Desalination 187:361–374 (2006), abstract; accepted null.

### R233 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JD](docs/AW_M01JD_ETTIMADAI_IMPACTION_MODEL_UNIT_AUDIT.md) — original_machine; Indian Journal of Science and Technology 8(28) (2015), §3, §4.1, §4.3, p5; accepted null.
- [AW-M02JF](docs/AW_M02JF_ZULFIKAR_TEC_TIME_DENOMINATOR_HOLD.md) — original_machine; Institut Teknologi Sepuluh Nopember 2019, primary thesis abstract (full text restricted); accepted null.
- [AW-M03JJ](docs/AW_M03JJ_ENTEZARI_POLYMER_HOLDUP_SCOPE.md) — original_machine; Applied Thermal Engineering (2019), highlights and abstract; accepted null.
- [AW-M04IQ](docs/AW_M04IQ_OYAMA_FOG_ACIDITY_OCCURRENCE_SCOPE.md) — original_machine; Water, Air, and Soil Pollution 130:607–612 (2001), publisher abstract; accepted null.
- [AW-G03LO](docs/AW_G03LO_JOHNSON_RICE_GENOTYPE_YIELD_NEGATIVE.md) — special_applied_agriculture; Journal of Agronomy and Crop Science (2023), §2.4, §3.1 Table2; accepted null.
- [AW-G03LP](docs/AW_G03LP_LEITE_DIGITARIA_SALINITY_TAXON_CONTROL.md) — special_applied_agriculture; Revista Brasileira de Engenharia Agrícola e Ambiental 27(1):26–33 (2023), Table1 and abstract; accepted null.

### R234 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JE](docs/AW_M01JE_LIMA_FOG_SCREEN_AREA_CONFLICT.md) — original_machine; NewTech2022 ICEPR165, DOI 10.11159/icepr22.165 pp2–3 §2 and Fig2/3; accepted null.
- [AW-M02JG](docs/AW_M02JG_FAISHAL_CONDENSATION_POWER_PAIRING.md) — original_machine; Universitas Mercu Buana Jakarta 2020, thesis abstract, full chapters restricted; accepted null.
- [AW-M03JK](docs/AW_M03JK_ENTEZARI_THREE_PHASE_MASS_DISCREPANCY.md) — original_machine; Materials Today Energy 13:362–373 (2019), indexed publisher abstract and introduction; accepted null.
- [AW-M04IR](docs/AW_M04IR_BAMBOO_FOG_QA_INTERSECTION.md) — original_machine; Atmosphere 6(11):1785–1800 (2015), §3 data QA; accepted null.
- [AW-G03LQ](docs/AW_G03LQ_SANDHU_NEPAL_IRRIGATION_TOTAL_DENOMINATOR.md) — special_applied_agriculture; Frontiers in Plant Science 8:1879 (2017), Table3; accepted null.
- [AW-G03LR](docs/AW_G03LR_QUEENSLAND_PANGOLA_EXCESS_WATER_NEGATIVE.md) — special_applied_agriculture; Queensland DPI annual report 1971–1972, pasture research Parada/Millaroo; accepted null.

### R235 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JF](docs/AW_M01JF_MONTECINOS_FOG_EVENT_GUTTER_DENOMINATOR.md) — original_machine; Atmospheric Research 209:163–169; abstract and methods, author paper at FogQuest; accepted null.
- [AW-M02JH](docs/AW_M02JH_ROHMAN_ARDUINO_RUNTIME_YIELD_BOUND.md) — original_machine; Universitas Mercu Buana S1 thesis repository abstract; accepted null.
- [AW-M03JL](docs/AW_M03JL_DAS_SOLAR_DESICCANT_MATERIAL_YIELD.md) — original_machine; IOP Conference Series: Materials Science and Engineering 1130:012054, abstract; accepted null.
- [AW-M04IS](docs/AW_M04IS_NOVAK_FOG_NITROGEN_DEPOSITION_SCOPE.md) — original_machine; Journal of Hazardous Materials 507:141757, abstract; accepted null.
- [AW-G03LS](docs/AW_G03LS_HOANG_RICE_AWD_RELATIVE_WATER_PRODUCTIVITY.md) — special_applied_agriculture; European Journal of Agronomy 151:126992, abstract and experiment section; accepted null.
- [AW-G03LT](docs/AW_G03LT_TEITZEL_WILSON_PANGOLA_PEST_WATER_CONFOUND.md) — special_applied_agriculture; Queensland Journal of Agricultural and Animal Sciences 31:31–32, indexed primary text; accepted null.

### R236 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JG](docs/AW_M01JG_MARZOL_FOG_TABLE4_RATIO_SCOPE.md) — original_machine; Conference on Fog and Fog Collection, pp247–250, visual Table4; accepted null.
- [AW-M02JI](docs/AW_M02JI_RIZKY_EXHAUST_AIR_CONDENSATION_BOUNDARY.md) — original_machine; Institut Teknologi Sepuluh Nopember thesis repository abstract; accepted null.
- [AW-M03JM](docs/AW_M03JM_SRIVASTAVA_RECOVERY_VS_ADSORPTION_MASS.md) — original_machine; Heat Transfer 53:1770–1789, abstract; accepted null.
- [AW-M04IT](docs/AW_M04IT_VANDECAR_FOG_PHOSPHORUS_MASS_SCOPE.md) — original_machine; JGR Biogeosciences 120:2493–2504, abstract; accepted null.
- [AW-G03LU](docs/AW_G03LU_BUN_CARDI_RICE_WATER_BALANCE_RESIDUAL.md) — special_applied_agriculture; Techno-Science Research Journal 2:17–24, Tables3–4 pp21–22 and abstract; accepted null.
- [AW-G03LV](docs/AW_G03LV_CARO_COSTAS_IRRIGATED_PANGOLA_OUTPUT_CONTEXT.md) — special_applied_agriculture; Journal of Agriculture of the University of Puerto Rico 45(1):32–36; author abstract; accepted null.

### R237 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JH](docs/AW_M01JH_SCHEMENAUER_ATITLAN_MIXED_FOG_RAIN.md) — original_machine; FogQuest Interim Report, Lake Atitlán, p5 monthly averages and rain discussion; accepted null.
- [AW-M02JJ](docs/AW_M02JJ_AMAN_COASTAL_TEC_PEAK_RATE.md) — original_machine; Universitas Hasanuddin Skripsi thesis abstract; accepted null.
- [AW-M03JN](docs/AW_M03JN_KUMAR_COMPOSITE_PEAK_ADSORPTION_VS_DAY.md) — original_machine; International Journal of Ambient Energy 40(4):343–349, abstract and author full-text conclusion; accepted null.
- [AW-M04IU](docs/AW_M04IU_ADZUHATA_FOG_ION_SELECTION_SCOPE.md) — original_machine; International Journal of the Society of Materials Engineering for Resources 9:23–27, primary indexed methods p23; accepted null.
- [AW-G03LW](docs/AW_G03LW_OH_KOREA_RICE_WATER_DENOMINATOR.md) — special_applied_agriculture; Agriculture 15(21):2238, abstract and §§2.2,3 Figure7 discussion; accepted null.
- [AW-G03LX](docs/AW_G03LX_JONES_PANGOLA_DRY_MOIST_SITE_COMPOSITION.md) — special_applied_agriculture; Tropical Grasslands 16:118–127, visually confirmed p121; accepted null.

### R238 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JI](docs/AW_M01JI_CERRO_ORARA_FOG_FIELD_VS_PROJECTED_SERVICE.md) — original_machine; FogQuest Cerro Orara historical project report; accepted null.
- [AW-M02JK](docs/AW_M02JK_GUNAWAN_TEC_AIR_MASS_VS_WATER_LOOP.md) — original_machine; Universitas Hasanuddin Skripsi thesis abstract; accepted null.
- [AW-M03JO](docs/AW_M03JO_DAS_RADIATION_YIELD_EFFICIENCY_REVERSAL.md) — original_machine; Journal of Thermal Analysis and Calorimetry 147:2641–2651, abstract; accepted null.
- [AW-M04IV](docs/AW_M04IV_BIRDWELL_FOG_ORGANIC_CARBON_UNIDENTIFIED_SCOPE.md) — original_machine; Atmospheric Environment 44:3246–3253, USGS author abstract and publisher indexed discussion; accepted null.
- [AW-G03LY](docs/AW_G03LY_SOT_RICE_SOIL_COLUMN_TABLE3_SCOPE.md) — special_applied_agriculture; Techno-Science Research Journal 13(1):1–7, visually confirmed Table3 p5; accepted null.
- [AW-G03LZ](docs/AW_G03LZ_WILSON_PANGOLA_PASTURE_WATER_COMPETING_SERVICE.md) — special_applied_agriculture; Journal of Agricultural Science 58:257–264, publisher extract; accepted null.

### R239 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JJ](docs/AW_M01JJ_nepal_kalpokhari_peak_storage_failure.md) — original_machine; NCDF/NEWAH March 2005 project assessment, printed pp50–52; accepted null.
- [AW-M02JL](docs/AW_M02JL_malaysia_amh_entrant_prototype_denominator.md) — original_machine; James Dyson Award 2026 entrant self-report, How it is different and Future plans; accepted null.
- [AW-M03JP](docs/AW_M03JP_karbala_flat_plate_matched_desiccant.md) — original_machine; AIP Conference Proceedings 3292 040003 (May 2025), publisher abstract mirror https://aipp.silverchair-cdn.com/article-minimal/3346526; accepted null.
- [AW-M04IW](docs/AW_M04IW_hachmantai_ion_particle_cohort_subset.md) — original_machine; Int J Soc Mater Eng Resour 9 (2001) pp28–31 DOI 10.5188/ijsmer.9.28, Figs 2–3; accepted null.
- [AW-G03MA](docs/AW_G03MA_philrice_wetseeded_water_denominator.md) — special_applied_agriculture; Philippine Journal of Science 149(1) 121–131 (2020), Tables2–3 pp125–126; accepted null.
- [AW-G03MB](docs/AW_G03MB_pangola_regrowth_quality_service_hold.md) — special_applied_agriculture; Animal Feed Science and Technology 87 (2000) 153–162, indexed publisher abstract and introduction; accepted null.

### R240 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JK](docs/AW_M01JK_ecuador_fog_pilot_scale_maintenance.md) — original_machine; Second International Conference on Fog and Fog Collection, 2001, pp281–282; accepted null.
- [AW-M02JM](docs/AW_M02JM_mexico_tec_duration_specific_energy.md) — original_machine; UAEM doctoral thesis abstract, available 2026-09-11; accepted null.
- [AW-M03JQ](docs/AW_M03JQ_kirkuk_pyramid_relative_gain_discrepancy.md) — original_machine; Tikrit Journal of Engineering Sciences 32(2)1009 2025, pp9–11 §4.3, https://www.tj-es.com/ojs/index.php/tjes/article/download/1009/1284/27824#page=9; accepted null.
- [AW-M04IX](docs/AW_M04IX_fuji_fog_rain_mix_ammonium_censor.md) — original_machine; Analytical Sciences 17 supplement (2001), Table2 p i810; accepted null.
- [AW-G03MC](docs/AW_G03MC_rice_transpiration_denominator_rallos.md) — special_applied_agriculture; Philippine Journal of Science 153(S1)73–86, Table4 p81; accepted null.
- [AW-G03MD](docs/AW_G03MD_pangola_conrad_seasonal_model_service.md) — special_applied_agriculture; McGill MSc thesis August 1978, model coefficients TablesII-5–6 printed pp42–44; accepted null.

### R241 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JL](docs/AW_M01JL_tojquia_fog_maintenance_fund_denominator.md) — original_machine; 7th International Conference on Fog, Fog Collection and Dew, Wroclaw July 2016 pp1–3; accepted null.
- [AW-M02JN](docs/AW_M02JN_juliaca_tec_daily_energy_gap.md) — original_machine; Universidad Andina Néstor Cáceres Velásquez, Peru, 2025 thesis indexed repository record (handle UANCV/6148); accepted null.
- [AW-M03JR](docs/AW_M03JR_rotatable_silica_annualization_cost.md) — original_machine; Desalination and Water Treatment 304 (2023) 12–24, §4 cost eq27–28 pp22–23, https://www.deswater.com/DWT_articles/vol_304_papers/304_2023_12.pdf; accepted null.
- [AW-M04IY](docs/AW_M04IY_fuji_peroxide_ph_range_scope.md) — original_machine; Atmospheric Research 82 (2006) 652–662 publisher abstract and methods, indexed preview; accepted null.
- [AW-G03ME](docs/AW_G03ME_cambodia_rice_marginal_elasticity.md) — special_applied_agriculture; IAAE 2012 conference May version abstract, section4 and Tables8–9; final 2014 DOI 10.1111/agec.12096; accepted null.
- [AW-G03MF](docs/AW_G03MF_pangola_hay_drying_service_denominator.md) — special_applied_agriculture; NIAS Journal of Animal Science and Technology vol105 Nov2019 pp37–47, primary abstract collection printed p81; accepted null.

### R242 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JM](docs/AW_M01JM_eritrea_fog_intensity_denominator.md) — original_machine; Vision Eritrea project report, 5th Fog Conference 2010 FOGDEW2010-123; accepted null.
- [AW-M02JO](docs/AW_M02JO_cordoba_tec_final_trial_pooled_sec.md) — original_machine; Universidad de Córdoba research report, Table6 final experiments and §4.2.1; accepted null.
- [AW-M03JS](docs/AW_M03JS_jses_silica_screening_versus_collected_water.md) — original_machine; JSES conference 2025 pp71–74, J-STAGE abstract https://www.jstage.jst.go.jp/article/jsesc/2025/0/2025_71/_article/-char/en; accepted null.
- [AW-M04IZ](docs/AW_M04IZ_taiwan_cloud_pop_phase_separation.md) — original_machine; Journal of Hazardous Materials 489 (2025)137707, PubMed PMID40010219 author abstract https://pubmed.ncbi.nlm.nih.gov/40010219/; accepted null.
- [AW-G03MG](docs/AW_G03MG_cambodia_yield_gap_not_water_only.md) — special_applied_agriculture; Field Crops Research 337 (2026)110238 publisher preview; accepted null.
- [AW-G03MH](docs/AW_G03MH_pangola_yabucoa_service_and_gross_returns.md) — special_applied_agriculture; Journal of Agriculture of University of Puerto Rico 38(2)96–104 April1954 DOI10.46429/jaupr.v38i2.12710; accepted null.

### R243 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JN](docs/AW_M01JN_PINCHE_PERU_FOG_CONTROL_DAYS.md) — original_machine; SENAMHI archived conference manuscript, Table 2; accepted null.
- [AW-M02JP](docs/AW_M02JP_GARCIA_MORENO_PELTIER_SHORT_RUN.md) — original_machine; Universidad Distrital Francisco José de Caldas thesis Table 22; accepted null.
- [AW-M03JT](docs/AW_M03JT_TIWARI_DESICCANT_REGENERATION_DURATION.md) — original_machine; Separation Science and Technology indexed publisher abstract; accepted null.
- [AW-M04JA](docs/AW_M04JA_HU_LUSHAN_SIZE_RESOLVED_ION_MEDIANS.md) — original_machine; Acta Meteorologica Sinica DOI 10.11676/qxxb2019.034 §2.1 and Table 2; accepted null.
- [AW-G03MI](docs/AW_G03MI_CAMBODIA_RICE_IRRIGATION_ACCESS_COEFFICIENTS.md) — special_applied_agriculture; Journal of Southeast Asian Economies DOI 10.1355/ae41-2b Table 4 p115; accepted null.
- [AW-G03MJ](docs/AW_G03MJ_SUZUKI_PANGOLA_HAY_SERVICE_ENERGY.md) — special_applied_agriculture; JARQ DOI 10.6090/jarq.42.123 abstract; accepted null.

### R244 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JO](docs/AW_M01JO_JIMENEZ_ATIQUIPA_MONTH_WEIGHTING.md) — original_machine; Second International Conference on Fog and Fog Collection pp255–256 Table 3; accepted null.
- [AW-M02JQ](docs/AW_M02JQ_ANDRANGO_LLOA_DAY_NIGHT_PROTOTYPE.md) — original_machine; Universidad Politécnica Salesiana thesis Tables 5–6 and §4.3; accepted null.
- [AW-M03JU](docs/AW_M03JU_CAS_MPC_CYCLE_TIMING_SCOPE.md) — original_machine; MIT Mechanical Engineering thesis repository abstract, hdl1721.1/165121; accepted null.
- [AW-M04JB](docs/AW_M04JB_ZHU_NANJING_SAMPLE_VOLUME_AND_ION_LOAD.md) — original_machine; China Environmental Science 40(8):3342–3351 Table 1 and §2.1.1; accepted null.
- [AW-G03MK](docs/AW_G03MK_SAMOY_PASCUAL_RICE_AWD_DEPTH_SCOPE.md) — special_applied_agriculture; Field Crops Research DOI 10.1016/j.fcr.2024.109674 abstract and field-water-level snippet; accepted null.
- [AW-G03ML](docs/AW_G03ML_FANCHONE_PANGOLA_REGROWTH_SERVICE.md) — special_applied_agriculture; animal DOI 10.1017/S175173111100259X publisher abstract; accepted null.

### R245 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JP](docs/AW_M01JP_MACQUARRIE_NEPAL_FOG_RANGE.md) — original_machine; Second International Conference on Fog and Fog Collection pp227–229 abstract and §1.3; accepted null.
- [AW-M02JR](docs/AW_M02JR_MOSQUEIRA_CAJAMARCA_PELTIER_REGRESSION.md) — original_machine; LACCEI DOI 10.18687/LACCEI2025.1.1.1325 Tables III–V and results; accepted null.
- [AW-M03JV](docs/AW_M03JV_WANG_ISLAND_MULTICYCLE_SCOPE.md) — original_machine; Water Research DOI 10.1016/j.watres.2021.118029 abstract, introduction and conclusion; accepted null.
- [AW-M04JC](docs/AW_M04JC_KHOURY_ALSACE_PHENOL_ACID_SCOPE.md) — original_machine; Atmosphere DOI 10.3390/atmos15101240 §§2.1,3.1–3.2; accepted null.
- [AW-G03MM](docs/AW_G03MM_EVANGELISTA_RICE_TURNOUT_WATER_SCOPE.md) — special_applied_agriculture; Agricultural Systems DOI 10.1016/j.agsy.2025.104491 Table3; accepted null.
- [AW-G03MN](docs/AW_G03MN_CARO_COSTAS_COROZAL_PANGOLA_RAINFALL.md) — special_applied_agriculture; Journal of Agriculture of University of Puerto Rico Table1 pp43–46; accepted null.

### R246 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JQ](docs/AW_M01JQ_ESCOBAR_COLOMBIA_FOG_SCHOOL.md) — original_machine; 5th International Conference on Fog, Fog Collection and Dew abstract FOGDEW2010-67; accepted null.
- [AW-M02JS](docs/AW_M02JS_MAFLA_ECUADOR_TEC_WARMING_SHORT_RUN.md) — original_machine; Escuela Politécnica Nacional thesis §3.1.4–3.1.5 pp25–26; accepted null.
- [AW-M03JW](docs/AW_M03JW_EJEIAN_BINARY_SALT_CAPACITY_BOUNDARY.md) — original_machine; Applied Thermal Engineering DOI 10.1016/j.applthermaleng.2020.115396 abstract; accepted null.
- [AW-M04JD](docs/AW_M04JD_MATTSSON_PO_VALLEY_FOG_RESIDUAL_SCOPE.md) — original_machine; Atmospheric Chemistry and Physics DOI 10.5194/acp-25-7973-2025 §§3.3–3.4; accepted null.
- [AW-G03MO](docs/AW_G03MO_RANA_RICE_WATER_FOOTPRINT_PONDING.md) — special_applied_agriculture; Water Science and Engineering 18(4):454–463 abstract DOI 10.1016/j.wse.2025.09.004; accepted null.
- [AW-G03MP](docs/AW_G03MP_REES_MINSON_PANGOLA_SULPHUR_SERVICE.md) — special_applied_agriculture; British Journal of Nutrition 39:5 Table1 DOI 10.1079/BJN19780005; accepted null.

### R247 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JR](docs/AW_M01JR_MEJIA_FOG_COST_SCOPE.md) — original_machine; FogQuest Peru Mejia 1995–99, 2009 update; accepted null.
- [AW-M02JT](docs/AW_M02JT_CHAVEZ_PELTIER_MAX_SCOPE.md) — original_machine; Revista de Ingeniería Innovativa 3(11) pp22–28, printed p26 Results; accepted null.
- [AW-M03JX](docs/AW_M03JX_WANG_SEMIOPEN_CYCLE_SCOPE.md) — original_machine; Energy 138:542–551, indexed publisher abstract/highlights; accepted null.
- [AW-M04JE](docs/AW_M04JE_KHOURY_LEBANON_ORGANIC_SCOPE.md) — original_machine; Science of the Total Environment 958:178108 DOI10.1016/j.scitotenv.2024.178108, author abstract; accepted null.
- [AW-G03MQ](docs/AW_G03MQ_SAHA_BORO_SURVEY_WP_SCOPE.md) — special_applied_agriculture; Discover Agriculture 3:223, §2.1 and §3.3 Table4 discussion; accepted null.
- [AW-G03MR](docs/AW_G03MR_NESTEL_PANGOLA_FARM_OUTPUT_SCOPE.md) — special_applied_agriculture; Journal of Agricultural Science 62(2):187–197, Cambridge extract; accepted null.

### R248 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JS](docs/AW_M01JS_CRUZ_SANTANA_FOG_PROJECTION.md) — original_machine; FogQuest Dominican Republic project description; accepted null.
- [AW-M02JU](docs/AW_M02JU_CALDERON_ACTIVE_PASSIVE_SCOPE.md) — original_machine; Verano de la Ciencia XXIX vol28, pp3–4 discussion/Fig3; accepted null.
- [AW-M03JY](docs/AW_M03JY_KABEEL_WICK_GLASS_AREA_SCOPE.md) — original_machine; Environmental Engineering and Management Journal 14(10):2365–2372, abstract; accepted null.
- [AW-M04JF](docs/AW_M04JF_KHOURY_STRASBOURG_PESTICIDE_SCOPE.md) — original_machine; Environmental Pollution 359:124564, indexed publisher abstract and methods; accepted null.
- [AW-G03MS](docs/AW_G03MS_HOSSAIN_RICE_METER_COST_SCOPE.md) — special_applied_agriculture; Water 14(7):1056, §3.1 and §4.1; accepted null.
- [AW-G03MT](docs/AW_G03MT_NESTEL_PANGOLA_ESTABLISHMENT_SCOPE.md) — special_applied_agriculture; Journal of Agricultural Science 62(2):179–186, indexed Cambridge extract; accepted null.

### R249 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JT](docs/AW_M01JT_DHOFAR_SEASONAL_STORAGE_SCOPE.md) — original_machine; FogQuest project summary, 2009 update; accepted null.
- [AW-M02JV](docs/AW_M02JV_CATUNDA_DATASET_TRIAL_SCOPE.md) — original_machine; Mendeley Data v1 DOI10.17632/npwbtntgtj.1; accepted null.
- [AW-M03JZ](docs/AW_M03JZ_ISLAM_STILL_BEAKER_CONTROL.md) — original_machine; Procedia Computer Science 241:308–315, publisher abstract; accepted null.
- [AW-M04JG](docs/AW_M04JG_MILLET_FOG_ION_MAX_SCOPE.md) — original_machine; Environmental Pollution 94(3):345–354, indexed author abstract PMID15093495; accepted null.
- [AW-G03MU](docs/AW_G03MU_DOU_RICE_THEORETICAL_YIELD_SCOPE.md) — special_applied_agriculture; Agronomy 15(10):2372, §3.2.5 Table3 discussion; accepted null.
- [AW-G03MV](docs/AW_G03MV_CHEN_PANGOLA_WATER_N_CONFOUND.md) — special_applied_agriculture; Taiwan Livestock Research 57(3):161–170 Table2 and Table6, Ministry of Agriculture PDF; accepted null.

### R250 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JU](docs/AW_M01JU_FALDA_VERDE_PHASE_SCOPE.md) — original_machine; FogQuest operational project record; accepted null.
- [AW-M02JW](docs/AW_M02JW_OVIEDO_PRECOOL_ENERGY_SCOPE.md) — original_machine; Corporación Universitaria Autónoma del Cauca thesis, printed pp86–89 §§5.3–5.5; accepted null.
- [AW-M03KA](docs/AW_M03KA_HUANG_HYDROGEL_SCOPE.md) — original_machine; Separation and Purification Technology, indexed publisher abstract; accepted null.
- [AW-M04JH](docs/AW_M04JH_CHERIF_FILTERED_TOTAL_SCOPE.md) — original_machine; Environmental Pollution 103(2–3):301–308, primary institutional abstract; accepted null.
- [AW-G03MW](docs/AW_G03MW_OPOKU_RICE_GENOTYPE_IWP_SCOPE.md) — special_applied_agriculture; Food and Energy Security 15(6):e70363, publisher field comparison/Supplementary Fig10; accepted null.
- [AW-G03MX](docs/AW_G03MX_GUYANA_PANGOLA_DRY_SERVICE_SCOPE.md) — special_applied_agriculture; Colonial report 1961, printed p101 Production; accepted null.

### R251 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JV](docs/AW_M01JV_TOJQUIA_DEPLOYMENT_STAGE_SCOPE.md) — original_machine; FogQuest project report; accepted null.
- [AW-M02JX](docs/AW_M02JX_ALMARZOOQI_COOLING_SEC_SCOPE.md) — original_machine; Materials Research Proceedings 67:663–670, publisher abstract; accepted null.
- [AW-M03KB](docs/AW_M03KB_GUPTA_DESICCANT_KINETICS_SCOPE.md) — original_machine; University of Louisville master's thesis abstract; accepted null.
- [AW-M04JI](docs/AW_M04JI_ROMPP_FOG_HALOACETATE_SCOPE.md) — original_machine; Environmental Science & Technology 35(7):1294–1298, author abstract PMID11348059; accepted null.
- [AW-G03MY](docs/AW_G03MY_WU_RICE_IRRIGATION_COST_SCOPE.md) — special_applied_agriculture; Frontiers in Plant Science 17, §3.7 and §2.3.3; accepted null.
- [AW-G03MZ](docs/AW_G03MZ_CHANG_PANGOLA_EROSION_SCOPE.md) — special_applied_agriculture; Taiwan Livestock Research 22(2):67–74, Ministry of Agriculture abstract; accepted null.

### R252 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain.
- [AW-M01JW](docs/AW_M01JW_HAJJA_MAINTENANCE_LIFETIME_SCOPE.md) — original_machine; FogQuest Hajja/Mabijan field project documentation; accepted null.
- [AW-M02JY](docs/AW_M02JY_ALKEYYAM_MODEL_ENERGY_FLOW_SCOPE.md) — original_machine; International Journal of Energy Research 45(11):16400–16417, model abstract; accepted null.
- [AW-M03KC](docs/AW_M03KC_LI_XEROGEL_FIELD_RATE_SCOPE.md) — original_machine; Desalination article120982, indexed primary abstract; accepted null.
- [AW-M04JJ](docs/AW_M04JJ_LAWSON_CANOPY_MERCURY_SCOPE.md) — original_machine; Journal of Environmental Monitoring 5(4):578–583, author abstract PMID12948231; accepted null.
- [AW-G03NA](docs/AW_G03NA_CHEN_RICE_WATER_CONFOUND_SCOPE.md) — special_applied_agriculture; Biochar 8:79, abstract and §2.4.1; accepted null.
- [AW-G03NB](docs/AW_G03NB_HUANG_PANGOLA_WATER_QUALITY_CONFOUND.md) — special_applied_agriculture; Taiwan Livestock Research 40(2):129–139, Ministry of Agriculture abstract; accepted null.

### R253 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain. M02 thesis provenance overlaps an earlier related fin paper and is not an independent replicate.
- [AW-M01JX](docs/AW_M01JX_CHAINPUR_FOG_PILOT_PROJECTION_SCOPE.md) — original_machine; FogQuest project report, 23 April 2018; accepted null.
- [AW-M02JZ](docs/AW_M02JZ_HAND_THESIS_COMPRESSION_TEC_ENERGY_SCOPE.md) — original_machine; Cal Poly MS thesis, June 2019, DOI10.15368/theses.2019.64, abstract; accepted null.
- [AW-M03KD](docs/AW_M03KD_WEGISSA_DESICCANT_MODEL_MISMATCH_SCOPE.md) — original_machine; Addis Ababa University thermal engineering thesis, 14 May 2019, URI18289, repository abstract; accepted null.
- [AW-M04JK](docs/AW_M04JK_ZHANG_DAVIS_DISSOLVED_N_MEDIAN_SCOPE.md) — original_machine; Atmospheric Environment 35(32):5629–5643 (2001), DOI10.1016/S1352-2310(01)00337-5, Table2 summary and author abstract archived EPA HERO2473724; accepted null.
- [AW-G03NC](docs/AW_G03NC_KAUR_RICE_FIRST_IRRIGATION_SCOPE.md) — special_applied_agriculture; Irrigation and Drainage 74(3):1051–1068 (2025), Wiley author abstract; accepted null.
- [AW-G03ND](docs/AW_G03ND_CHANG_PANGOLA_HAY_MOISTURE_DENOMINATOR_SCOPE.md) — special_applied_agriculture; Taiwan Livestock Research 33(4):339–351, Ministry of Agriculture abstract; accepted null.

### R254 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets, no duplication; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain. Buu historic Pangola B pF 1.7–2.1 converts to 4.915–12.346 kPa magnitude, but abstract prints 6.5–16.5 kPa magnitude; retain discrepancy, no operational setpoint. M03 thesis overlaps E021 lineage, distinct table analysis not another replicate.
- [AW-M01JY](docs/AW_M01JY_SAADA_FOG_RATE_BOUNDS_SCOPE.md) — original_machine; FogQuest Saada evaluation project, 2005 and 2009 updates; accepted null.
- [AW-M02KA](docs/AW_M02KA_CONSER_THEORETICAL_COST_PROTOTYPE_BOUNDARY.md) — original_machine; Bucknell University MS thesis, Fall 2019, repository abstract; accepted null.
- [AW-M03KE](docs/AW_M03KE_AYYAGARI_THESIS_DESORPTION_ENERGY_BOUNDARY.md) — original_machine; University of Maryland MS thesis 2019, DOI10.13016/six4-e9iu, visually verified Tables7–9 printed49,51,52; accepted null.
- [AW-M04JL](docs/AW_M04JL_FUZZI_NEVALPA_FOG_AIR_ION_SCOPE.md) — original_machine; Atmospheric Environment 30(2):201–213 (1996), indexed publisher abstract; accepted null.
- [AW-G03NE](docs/AW_G03NE_NATARAJAN_RICE_DEMONSTRATION_WATER_SCOPE.md) — special_applied_agriculture; Journal of Experimental Agriculture International 47(1):451–460, 2025 abstract; accepted null.
- [AW-G03NF](docs/AW_G03NF_BUU_PANGOLA_PF_BAR_DISCREPANCY_SCOPE.md) — special_applied_agriculture; Taiwan Livestock Research 29(2):123–128 (1996), indexed official abstract; EU JRC LISFLOOD annex10 conversion definition; accepted null.

### R255 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain. Buu official indexed abstract rechecked; full methods/tables not retrieved, discrepancy remains held and no setpoint. Independent Hsinchu age and crop-yield evidence adds a confound control. M03 thesis related lineage, not an independent replication.
- [AW-M01JZ](docs/AW_M01JZ_ATITLAN_PILOT_SCALE_AND_CONTINUITY.md) — original_machine; FogQuest field evaluation updates 2003–2009; accepted null.
- [AW-M02KB](docs/AW_M02KB_HABEEBULLAH_EVAPORATOR_MONTHLY_MODEL_SCOPE.md) — original_machine; Desalination 237(1–3):330–345 (2009), publisher indexed abstract; accepted null.
- [AW-M03KF](docs/AW_M03KF_WILSON_THESIS_ACTIVE_PASSIVE_LIFETIME_SCOPE.md) — original_machine; MIT PhD thesis September 2024, handle1721.1/158311, indexed author abstract; accepted null.
- [AW-M04JM](docs/AW_M04JM_GORDON_CARACAS_TRACE_METAL_SCOPE.md) — original_machine; Atmospheric Environment 28(2):323–334 (1994), indexed publisher abstract; accepted null.
- [AW-G03NG](docs/AW_G03NG_HOSSAIN_RICE_CONVEYANCE_FIELD_CONTROL.md) — special_applied_agriculture; Bangladesh Rice Journal 20(1):17–22 (2016), full primary PDF text; accepted null.
- [AW-G03NH](docs/AW_G03NH_LIAO_PANGOLA_AGE_CONTROL_BUU_METHOD_HOLD.md) — special_applied_agriculture; Taiwan National Science Council project report, Hsinchu 1997 field sampling, primary methods printed p5 (PDF page5); accepted null.

### R256 — independent machine and applied agricultural source gates
Four original machine evidence packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections and all owner ethical links remain. R254 Buu pF/bar discrepancy and R255 full-method retrieval hold remain; no setpoint/local demand. New crop evidence retains season and N×irrigation confounding.
- [AW-M01KA](docs/AW_M01KA_SALAGNAC_MIXED_CAPTURE_PROJECTION_SCOPE.md) — original_machine; FogQuest field evaluation December2001–March2002 and 2009 update; accepted null.
- [AW-M02KC](docs/AW_M02KC_BORTOLINI_REFRIGERATION_POWER_ERROR_SCOPE.md) — original_machine; University of Padua repository, XIX Francesco Turco conference 2014, author abstract; accepted null.
- [AW-M03KG](docs/AW_M03KG_ABUALHAMAYEL_DAY_NIGHT_MODEL_AREA_SCOPE.md) — original_machine; Desalination 113(1):51–63 (1997), publisher and KFUPM repository abstract; accepted null.
- [AW-M04JN](docs/AW_M04JN_MUNGER_FOG_HMSA_ANALYTE_SCOPE.md) — original_machine; Science 231(4735):247–249 (1986), DOI10.1126/science.231.4735.247, author abstract; accepted null.
- [AW-G03NI](docs/AW_G03NI_WU_DOUBLE_RICE_SEASON_REVERSAL_SCOPE.md) — special_applied_agriculture; PLOS ONE12(12):e0189280 (2017), primary article; accepted null.
- [AW-G03NJ](docs/AW_G03NJ_AYR_PANGOLA_IRRIGATION_N_CONFOUND_SCOPE.md) — special_applied_agriculture; QDPI 1973–1974 annual report, printed p31 dairy research Ayr section; accepted null.

### R257 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections and owner ethics links remain. R254 Buu pF/bar discrepancy and R255 retrieval hold remain. Ghoneim indexed Table8 W2 saving 19.15% versus recomputed 9.1544% visual verification held. Machine simulation and illustrative heat budget explicitly not measured.
- [AW-M01KB](docs/AW_M01KB_NAMIB_FOG_EVENT_ANNUAL_SCOPE.md) — original_machine; FogQuest Namibia historical project reports, 2004 and 2009 updates; accepted null.
- [AW-M02KD](docs/AW_M02KD_CECCATO_SIMULATED_TANK_TRANSFER_BOUNDARY.md) — original_machine; University of Padua undergraduate thesis November2023, primary section4.5.1–4.5.4,4.7 and abstract; accepted null.
- [AW-M03KH](docs/AW_M03KH_ZHONG_THESIS_MULTISCALE_HEAT_RECOVERY_SCOPE.md) — original_machine; MIT PhD thesis February2025, handle1721.1/158799 indexed primary abstract; accepted null.
- [AW-M04JO](docs/AW_M04JO_WALDMAN_ACID_FOG_PH_ACTIVITY_SCOPE.md) — original_machine; Science218(4573):677–680 (1982), DOI10.1126/science.218.4573.677, primary author abstract; accepted null.
- [AW-G03NK](docs/AW_G03NK_GHONEIM_RICE_TABLE8_WATER_DISCREPANCY.md) — special_applied_agriculture; Journal of Plant Production, Mansoura University 11(1):7–16 (2020), indexed primary Table8 text, printed p14; accepted null.
- [AW-G03NL](docs/AW_G03NL_CHEN_PANGOLA_DIGESTATE_N_AND_QUALITY_SCOPE.md) — special_applied_agriculture; Taiwan Livestock Research57(3):161–170 (2024), indexed official abstract; accepted null.

### R258 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections and owner ethics links remain. R254 Buu pF/bar discrepancy and R255 retrieval hold remain. R257 Ghoneim Table8 indexed discrepancy remains held pending visual verification; PDF and screenshot retried unsuccessfully.
- [AW-M01KC](docs/AW_M01KC_CERRO_TALINAY_PROJECTED_COLLECTOR_SERVICE.md) — original_machine; FogQuest project chronology; accepted null.
- [AW-M02KE](docs/AW_M02KE_KHAN_CONDENSATE_CREDIT_CONFLICT.md) — original_machine; IJERT DOI10.17577/IJERTV3IS060693; accepted null.
- [AW-M03KI](docs/AW_M03KI_GANDHIDASAN_STAGE_RATE_RATIO.md) — original_machine; KFUPM author-affiliation record DOI10.1111/j.1747-6593.2009.00189.x; accepted null.
- [AW-M04JP](docs/AW_M04JP_WRZESINSKY_FOG_SAMPLE_N_BALANCE.md) — original_machine; University-hosted dissertation English summary xii; accepted null.
- [AW-G03NM](docs/AW_G03NM_LIANG_RICE_CONTROLLED_IRRIGATION_DENOMINATOR.md) — special_applied_agriculture; Author abstract indexed by USDA NAL/FAO AGRIS; DOI10.1016/j.still.2021.104944; accepted null.
- [AW-G03NN](docs/AW_G03NN_CHEN_PANGOLA_ALFALFA_IRRIGATION_CONFOUND.md) — special_applied_agriculture; Taiwan TLRI Livestock Research 58(2):135–144 official indexed abstract; accepted null.

### R259 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections and owner ethics links remain. R254 Buu pF/bar discrepancy, R255 retrieval hold, R257 Ghoneim indexed discrepancy and R258 Khan credit conflict remain held.
- [AW-M01KD](docs/AW_M01KD_ECUADOR_PILOT_MIXED_PRECIPITATION.md) — original_machine; FogQuest Ecuador early project chronology; accepted null.
- [AW-M02KF](docs/AW_M02KF_RINCON_PUNO_DESIGN_AVAILABILITY_BOUND.md) — original_machine; PUCP research record DOI10.46932/sfjdv5n7-002; accepted null.
- [AW-M03KJ](docs/AW_M03KJ_GANDHIDASAN_ABSORBER_INVENTORY_CONTROL.md) — original_machine; Publisher-provided abstract indexed RePEc DOI10.1016/0960-1481(96)88391-1; accepted null.
- [AW-M04JQ](docs/AW_M04JQ_MUIR_FORMALDEHYDE_RANGE_SCOPE.md) — original_machine; Author abstract PubMed DOI10.1080/10473289.1991.10466822; accepted null.
- [AW-G03NO](docs/AW_G03NO_PHILRICE_2014_REPORT_RAINFALL_DENOMINATOR.md) — special_applied_agriculture; PhilRice Rice R&D Highlights 2014 Table55 p138; accepted null.
- [AW-G03NP](docs/AW_G03NP_QUEENSLAND_IRRIGATED_PANGOLA_OUTPUT_SCOPE.md) — special_applied_agriculture; Qld official annual report p75; accepted null.

### R260 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections and owner ethics links remain. R254 Buu pF/bar discrepancy, R255 retrieval hold, R257 Ghoneim indexed discrepancy and R258 Khan credit conflict remain held. New R260 indexed Sheng Eq1 and Morshed yield discrepancy held pending visual verification.
- [AW-M01KE](docs/AW_M01KE_ATACAMA_EDUCATIONAL_COLLECTOR_ALLOCATION.md) — original_machine; FogQuest Atacama Desert Center project chronology; accepted null.
- [AW-M02KG](docs/AW_M02KG_LITTRELL_PATENT_WIND_ACTUATION_BOUNDARY.md) — original_machine; US patent US4892570A inventor disclosure; accepted null.
- [AW-M03KK](docs/AW_M03KK_SHENG_AEROGEL_WATER_UPTAKE_DENOMINATOR.md) — original_machine; Cell Reports Sustainability DOI10.1016/j.crsus.2025.100574; accepted null.
- [AW-M04JR](docs/AW_M04JR_MUNGER_URBAN_FOG_LEAD_LOWER_BOUND.md) — original_machine; Caltech author repository DOI10.1029/JC088iC09p05109; accepted null.
- [AW-G03NQ](docs/AW_G03NQ_MORSHED_2010_RICE_YIELD_WATER_DISCREPANCY.md) — special_applied_agriculture; Bangladesh Agricultural University thesis abstract and Table4.3/4.4; accepted null.
- [AW-G03NR](docs/AW_G03NR_LIU_PANGOLA_AGRIVOLTAIC_YIELD_SCOPE.md) — special_applied_agriculture; Taiwan TLRI Livestock Research 56(4):294–302 official indexed abstract; accepted null.

### R261 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, owner ethics links, R254 Buu, R257 Ghoneim, R258 Khan and R260 Sheng/Morshed holds remain. New Riverside sulfate and Paul rice denominator discrepancies held pending visual verification.
- [AW-M01KF](docs/AW_M01KF_PADRE_HURTADO_RESERVOIR_SERVICE_BOUND.md) — original_machine; FogQuest operational history; accepted null.
- [AW-M02KH](docs/AW_M02KH_FAQIH_PATENT_MODEL_DAILY_ENVELOPE.md) — original_machine; US patent publication US20020046569A1, Table2 indexed model; accepted null.
- [AW-M03KL](docs/AW_M03KL_MICHEL_RECIRCULATION_THROUGHPUT_NOT_CAPTURE.md) — original_machine; US patent US4285702A inventor disclosure; accepted null.
- [AW-M04JS](docs/AW_M04JS_MUNGER_RIVERSIDE_SULFATE_EQUIVALENT_DISCREPANCY.md) — original_machine; Caltech thesis ch6 p118; related DOI10.1016/0957-1272(90)90025-P; accepted null.
- [AW-G03NS](docs/AW_G03NS_PAUL_BRRI_RICE_SAVING_DENOMINATORS.md) — special_applied_agriculture; Bangladesh Rice J17(1–2) Table2 p36 DOI10.3329/brj.v17i1-2.20899; accepted null.
- [AW-G03NT](docs/AW_G03NT_CHEN_PANGOLA_MIXED_SWARD_SEASONAL_SCOPE.md) — special_applied_agriculture; Taiwan TLRI official indexed abstract, record1388; accepted null.

### R262 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, owner ethics links, R254 Buu, R257 Ghoneim, R258 Khan, R260 Sheng/Morshed and R261 Riverside/Paul holds remain. R262 Queensland indexed mass label unresolved.
- [AW-M01KG](docs/AW_M01KG_COLLANAC_PILOT_WATER_AREA_BOUND.md) — original_machine; FogQuest Collanac field history; accepted null.
- [AW-M02KI](docs/AW_M02KI_QIN_CONDENSATE_EVAPORATION_OPPORTUNITY_COST.md) — original_machine; ASME Journal of Thermal Science and Engineering Applications 18:081004 DOI10.1115/1.4070932; accepted null.
- [AW-M03KM](docs/AW_M03KM_GROTH_PATENT_GRAVITY_ENERGY_BOUND.md) — original_machine; US patent US4146372A claims7–8 and concept disclosure; accepted null.
- [AW-M04JT](docs/AW_M04JT_JACOB_ION_BALANCE_NOT_ANALYTE_VALIDATION.md) — original_machine; Tellus B DOI10.3402/tellusb.v36i4.14909; Table indexed publisher PDF page4; accepted null.
- [AW-G03NU](docs/AW_G03NU_MANIRUZZAMAN_RICE_RAIN_INPUT_SCOPE.md) — special_applied_agriculture; Bangladesh Rice Journal 17(1–2):68–78 report pp71–72; accepted null.
- [AW-G03NV](docs/AW_G03NV_QUEENSLAND_1972_73_PANGOLA_HEIFER_ENDPOINT_SCOPE.md) — special_applied_agriculture; Queensland public annual report p28, indexed OCR; accepted null.

### R263 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, owner ethics links, R254 Buu, R257 Ghoneim, R258 Khan, R260 Sheng/Morshed, R261 Riverside/Paul and R262 Queensland holds remain.
- [AW-M01KH](docs/AW_M01KH_FOGQUEST_ZUQUALA_PENDING_SERVICE.md) — original_machine; FogQuest pending field-project record; accepted null.
- [AW-M02KJ](docs/AW_M02KJ_SEOANE_AIRFLOW_MASS_BOUND.md) — original_machine; US 2012/0073320 A1 inventor disclosure; accepted null.
- [AW-M03KN](docs/AW_M03KN_BULANG_SILICA_LOADING_VERSUS_DELIVERY.md) — original_machine; US patent US4197713A description; accepted null.
- [AW-M04JU](docs/AW_M04JU_IGAWA_FOG_THROUGHFALL_POLLUTANT_DENOMINATOR.md) — original_machine; Environmental Science & Technology 36(1), 1–6, author abstract; accepted null.
- [AW-G03NW](docs/AW_G03NW_OLIVER_BORO_TABLE4_WATER_SCOPE.md) — special_applied_agriculture; Journal of Bangladesh Agricultural University 6(2),409–414, Table 4; accepted null.
- [AW-G03NX](docs/AW_G03NX_QUEENSLAND_PARADA_IRRIGATED_STOCKING_CONFOUND.md) — special_applied_agriculture; 1974–1975 annual report p13 Parada Research Station, indexed text; accepted null.

### R264 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, owner ethics links, R254 Buu, R257 Ghoneim, R258 Khan, R260 Sheng/Morshed, R261 Riverside/Paul, R262 Queensland and R263 Oliver holds remain.
- [AW-M01KI](docs/AW_M01KI_FOGQUEST_CHANAVAYA_CONVEYANCE_HOLD.md) — original_machine; FogQuest historical Chanavaya project scope; accepted null.
- [AW-M02KK](docs/AW_M02KK_REIDY_FILTER_GATE_DOWNTIME_DENOMINATOR.md) — original_machine; US patent US5203989A claims 3,6,9,20,26,29–30; accepted null.
- [AW-M03KO](docs/AW_M03KO_CLARKE_PASSIVE_DESICCANT_ENERGY_BOUNDARY.md) — original_machine; US patent US5233843A Figures 1–3 description; accepted null.
- [AW-M04JV](docs/AW_M04JV_TAKEUCHI_DEW_PH_SUMMARY_SCOPE.md) — original_machine; Bulletin of the Chemical Society of Japan 75(4), 757–764 publisher abstract; accepted null.
- [AW-G03NY](docs/AW_G03NY_RAHMAN_BULBUL_CONFLICTING_WATER_TABLES.md) — special_applied_agriculture; Agriculture, Forestry and Fisheries 3(2),86–92; Tables 4–5 via author article mirror; accepted null.
- [AW-G03NZ](docs/AW_G03NZ_FRANZMANN_PANGOLA_PEST_CONFOUND.md) — special_applied_agriculture; Queensland Journal of Agricultural and Animal Sciences 30(1),85–89 p86–87; accepted null.

### R265 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, owner ethics links, R254 Buu, R257 Ghoneim, R258 Khan, R260 Sheng/Morshed, R261 Riverside/Paul, R262 Queensland, R263 Oliver and R264 Rahman/Bulbul holds remain.
- [AW-M01KJ](docs/AW_M01KJ_FOGQUEST_HISTORICAL_ISRAEL_EVENT_OVERLAP.md) — original_machine; FogQuest historical evaluation update 2009; accepted null.
- [AW-M02KL](docs/AW_M02KL_ENGEL_CLASBY_MULTI_SERVICE_ENERGY_SCOPE.md) — original_machine; US patent US5259203A description; accepted null.
- [AW-M03KP](docs/AW_M03KP_SPLETZER_CALLOW_FOUR_PHASE_BALANCE.md) — original_machine; US patent US6511525B2 description; accepted null.
- [AW-M04JW](docs/AW_M04JW_OGAWA_AKITA_1997_FOG_RAIN_PH.md) — original_machine; Int J Soc Mater Eng Resources 7(2),282–295 p285 Fig3 text; accepted null.
- [AW-G03OA](docs/AW_G03OA_CHAKRAVORTY_RICE_RCT_PRICE_BASELINE.md) — special_applied_agriculture; 3ie Impact Evaluation Report108 Table5 p18 and §7.1; accepted null.
- [AW-G03OB](docs/AW_G03OB_QUEENSLAND_EMERALD_LUCERNE_NOT_PANGOLA.md) — special_applied_agriculture; 1970–1971 annual report p28 pasture section; accepted null.

### R266 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, owner ethics links, R254 Buu, R257 Ghoneim, R258 Khan, R260 Sheng/Morshed, R261 Riverside/Paul, R262 Queensland, R263 Oliver, R264 Rahman/Bulbul and R265 Chakravorty holds remain.
- [AW-M01KK](docs/AW_M01KK_CARTER_FALDA_PHASE_AREA_DENOMINATOR.md) — original_machine; Field team conference paper §4; accepted null.
- [AW-M02KM](docs/AW_M02KM_SWANSON_RECIRCULATION_OUTPUT_ACCOUNTING.md) — original_machine; US patent US3675442A abstract and claim 1; accepted null.
- [AW-M03KQ](docs/AW_M03KQ_TSYMERMAN_SECONDARY_CAPTURE_SCOPE.md) — original_machine; US patent US6336957 claims5–6 and9–11; accepted null.
- [AW-M04JX](docs/AW_M04JX_LAMMEL_VOSGES_ACIDITY_COMPONENT_SCOPE.md) — original_machine; Journal of Aerosol Science 22 suppl, S533–S536, author abstract indexed in SciXplorer; accepted null.
- [AW-G03OC](docs/AW_G03OC_TALUKDER_RICE_ARSENIC_IRRIGATION_SCOPE.md) — special_applied_agriculture; Ecotoxicology and Environmental Safety, PubMed author abstract PMID21146217; accepted null.
- [AW-G03OD](docs/AW_G03OD_QUEENSLAND_URANNAH_PROPOSAL_AREA_SCOPE.md) — special_applied_agriculture; 1969–1970 annual report p35, indexed Urannah Dam proposal; accepted null.

### R267 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, owner ethics links, R254 Buu, R257 Ghoneim, R258 Khan, R260 Sheng/Morshed, R261 Riverside/Paul, R262 Queensland, R263 Oliver, R264 Rahman/Bulbul, R265 Chakravorty and R266 Talukder/Falda holds remain.
- [AW-M01KL](docs/AW_M01KL_SCHEMENAUER_HAJJA_SFC_ARRAY_ESTIMATE.md) — original_machine; Field team conference paper §4; accepted null.
- [AW-M02KN](docs/AW_M02KN_COURNEYA_CONDENSATION_FLOW_TRADEOFF.md) — original_machine; US patent US4351651A claim1; accepted null.
- [AW-M03KR](docs/AW_M03KR_HUSSMANN_HEAT_STORAGE_CARRYOVER.md) — original_machine; US patent US4345917, abstract and claim1; accepted null.
- [AW-M04JY](docs/AW_M04JY_KIM_DAEGWALLYEONG_PH_AND_ION_SCOPE.md) — original_machine; Journal of the Environment 1,61–70, author abstract indexed in Korean RISS; accepted null.
- [AW-G03OE](docs/AW_G03OE_RAHMAN_FARIDPUR_AS_WATER_SOURCE_INTERACTION.md) — special_applied_agriculture; J Environ Sci & Natural Resources 7(2),43–46 Table2 p44; accepted null.
- [AW-G03OF](docs/AW_G03OF_BROADLEY_ROGERS_PANGOLA_APHID_GROWTH_CONFUND.md) — special_applied_agriculture; Queensland Agricultural Journal July–Aug1978 p321 observations; accepted null.

### R268 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, owner ethics links, R254 Buu, R257 Ghoneim, R258 Khan, R260 Sheng/Morshed, R261 Riverside/Paul, R262 Queensland, R263 Oliver, R264 Rahman/Bulbul, R265 Chakravorty and R266 Talukder/Falda holds remain; R267 Faridpur source interaction retained.
- [AW-M01KM](docs/AW_M01KM_TOJQUIA_MAINTENANCE_FUND_NOT_LCOW.md) — original_machine; 7th International Conference on Fog, Fog Collection and Dew §3.2; accepted null.
- [AW-M02KO](docs/AW_M02KO_SMITH_WIND_BATTERY_ENERGY_SCOPE.md) — original_machine; US patent US4433552A disclosure; accepted null.
- [AW-M03KS](docs/AW_M03KS_BENNETT_VAPOR_PRESSURE_EXAMPLE_DENOMINATOR.md) — original_machine; US patent US4377398A Fig10 discussion; accepted null.
- [AW-M04JZ](docs/AW_M04JZ_NAM_SOBAEK_FOG_VOLUME_WEIGHTED_PH.md) — original_machine; Water, Air, & Soil Pollution 130,433–438 author abstract; accepted null.
- [AW-G03OG](docs/AW_G03OG_ISLAM_RICE_GENOTYPE_AS_YIELD_RANGE.md) — special_applied_agriculture; Science of the Total Environment 609,311–318 PubMed author abstract; accepted null.
- [AW-G03OH](docs/AW_G03OH_JAMAICA_APPRAISAL_PANGOLA_IRRIGATION_CONTEXT.md) — special_applied_agriculture; Second Agricultural Credit Project, Annex5 p1 paragraphs1,3; accepted null.

### R269 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, owner ethics links, R254 Buu, R257 Ghoneim, R258 Khan, R260 Sheng/Morshed, R261 Riverside/Paul, R262 Queensland, R263 Oliver, R264 Rahman/Bulbul, R265 Chakravorty, R266 Talukder/Falda and R267 Faridpur holds remain; R268 Bennett discrepancy retained.
- [AW-M01KN](docs/AW_M01KN_Tojquia_planned_array_capacity.md) — original_machine; FogQuest field bulletin; accepted null.
- [AW-M02KP](docs/AW_M02KP_Ehrlich_dual_cooling_energy_boundary.md) — original_machine; US4255937A patent; accepted null.
- [AW-M03KT](docs/AW_M03KT_Gentile_hydrogel_cycle_scope.md) — original_machine; US20230313507A1 patent table; accepted null.
- [AW-M04KA](docs/AW_M04KA_Millet_fog_sulfate_equivalent_scope.md) — original_machine; Environmental Pollution DOI10.1016/S0269-7491(96)00064-4; accepted null.
- [AW-G03OI](docs/AW_G03OI_Polizzotto_rice_arsenic_transport_scope.md) — special_applied_agriculture; Environmental Pollution; accepted null.
- [AW-G03OJ](docs/AW_G03OJ_Jamaica_ministry_irrigation_trial_scope.md) — special_applied_agriculture; Ministry Paper 19, Livestock Research; accepted null.

### R270 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, owner ethics links, R254 Buu, R257 Ghoneim, R258 Khan, R260 Sheng/Morshed, R261 Riverside/Paul, R262 Queensland, R263 Oliver, R264 Rahman/Bulbul, R265 Chakravorty, R266 Talukder/Falda, R267 Faridpur, R268 Bennett holds remain; R269 Tojquia planned versus subsequently reported construction distinguished.
- [AW-M01KO](docs/AW_M01KO_Tojquia_october_completion_scope.md) — original_machine; FogQuest project update; accepted null.
- [AW-M02KQ](docs/AW_M02KQ_LeBleu_reservoir_delivery_boundary.md) — original_machine; US5669221A claim 1(h); accepted null.
- [AW-M03KU](docs/AW_M03KU_Conrad_regenerable_desiccant_boundary.md) — original_machine; US6251172B1 patent; accepted null.
- [AW-M04KB](docs/AW_M04KB_Straub_sampling_and_chemistry_denominator.md) — original_machine; Atmospheric Environment; accepted null.
- [AW-G03OK](docs/AW_G03OK_Lineberger_channel_arsenic_denominator.md) — special_applied_agriculture; Journal of Environmental Quality DOI10.2134/jeq2013.05.0191; accepted null.
- [AW-G03OL](docs/AW_G03OL_Mullik_pangola_rain_irrigation_window.md) — special_applied_agriculture; Majalah Ilmiah Peternakan 11(1), methods p18; accepted null.

### R271 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, owner ethics links, R254 Buu, R257 Ghoneim, R258 Khan, R260 Sheng/Morshed, R261 Riverside/Paul, R262 Queensland, R263 Oliver, R264 Rahman/Bulbul, R265 Chakravorty, R266 Talukder/Falda, R267 Faridpur, R268 Bennett holds retained; R270 Tojquia construction and Mullik separate water windows retained; new Rosenthal power unit and Burkard indexed ratio unresolved.
- [AW-M01KP](docs/AW_M01KP_Villasante_Peru_collector_spread.md) — original_machine; IDESIA 40(2), Table2 printed p80; accepted null.
- [AW-M02KR](docs/AW_M02KR_Rosenthal_power_unit_discrepancy.md) — original_machine; US5857344A patent description; accepted null.
- [AW-M03KV](docs/AW_M03KV_Becze_capacity_efficiency_denominator.md) — original_machine; US9039816B2 patent; accepted null.
- [AW-M04KC](docs/AW_M04KC_Burkard_fog_ammonium_ratio_discrepancy.md) — original_machine; University of Bern SNF project final report Table3.3 printed p18; accepted null.
- [AW-G03OM](docs/AW_G03OM_Neumann_rice_arsenic_partition_scope.md) — special_applied_agriculture; Environmental Science & Technology DOI10.1021/es102635d; accepted null.
- [AW-G03ON](docs/AW_G03ON_Michell_pangola_capital_return_boundary.md) — special_applied_agriculture; Tropical Grasslands 6(3)177–190 original budget model; accepted null.

### R272 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, owner ethics links, R254 Buu, R257 Ghoneim, R258 Khan, R260 Sheng/Morshed, R261 Riverside/Paul, R262 Queensland, R263 Oliver, R264 Rahman/Bulbul, R265 Chakravorty, R266 Talukder/Falda, R267 Faridpur, R268 Bennett holds retained; R270 Tojquia construction and Mullik separate water windows; R271 Rosenthal power unit unresolved, Burkard visual retry access denied. R272 Suau collection rate and chain-of-custody hold.
- [AW-M01KQ](docs/AW_M01KQ_Cereceda_Mejia_forestry_water_accounting.md) — original_machine; First International Conference on Fog and Fog Collection p463; accepted null.
- [AW-M02KS](docs/AW_M02KS_Nasser_cooling_coproduct_energy_scope.md) — original_machine; US4182132A patent; accepted null.
- [AW-M03KW](docs/AW_M03KW_Velasco_loop_inventory_origin.md) — original_machine; EP3135365B1 patent; accepted null.
- [AW-M04KD](docs/AW_M04KD_Suau_fog_quality_and_source_discrepancy.md) — original_machine; JMEST 2(7) pp1937–1939 Fig5; accepted null.
- [AW-G03OO](docs/AW_G03OO_Roberts_rice_arsenic_residual_scope.md) — special_applied_agriculture; Environmental Science & Technology DOI10.1021/es070298u; accepted null.
- [AW-G03OP](docs/AW_G03OP_Standley_pangola_drainage_cohort_boundary.md) — special_applied_agriculture; Queensland Agricultural Journal 103(5) pp411–415; accepted null.

### R273 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, owner ethics links, R254 Buu, R257 Ghoneim, R258 Khan, R260 Sheng/Morshed, R261 Riverside/Paul, R262 Queensland, R263 Oliver, R264 Rahman/Bulbul, R265 Chakravorty, R266 Talukder/Falda, R267 Faridpur, R268 Bennett holds retained; R270 Tojquia construction and Mullik separate water windows; R271 Rosenthal printed unit unresolved and Burkard visual retry denied; R272 Suau rate/chain-of-custody holds now visually verified pp1938–1940 with Figure5 p1940 locator and underlying report unresolved.
- [AW-M01KR](docs/AW_M01KR_CERECEDA_1998_SEASON_DENOMINATOR.md) — original_machine; 1998 Conference on Fog and Fog Collection pp.409–410 Tables 1–3; accepted null.
- [AW-M02KT](docs/AW_M02KT_MORGAN_2005_MIXED_SUPPLY.md) — original_machine; US6931756B2 description alternative input; accepted null.
- [AW-M03KX](docs/AW_M03KX_MCGRAIL_2023_DUAL_CAPTURE_WATER_BOUNDARY.md) — original_machine; US20230233989A1 claim 23 and paragraphs 0013–0020; accepted null.
- [AW-M04KE](docs/AW_M04KE_BLAS_2008_CLOUD_CHEMISTRY_SUAAU_VISUAL.md) — original_machine; Atmospheric Research 87 (2008) 224–231, indexed primary abstract; accepted null.
- [AW-G03OQ](docs/AW_G03OQ_DITTMAR_2007_PADDY_SOIL_HETEROGENEITY.md) — special_applied_agriculture; Environmental Science & Technology 41 (2007) 5967–5972 DOI10.1021/es0702972; accepted null.
- [AW-G03OR](docs/AW_G03OR_CARO_COSTAS_1965_RAINFALL_NOT_DEMAND.md) — special_applied_agriculture; J Agric Univ Puerto Rico 49(1) 99–111 DOI10.46429/jaupr.v49i1.13012, primary article abstract mirror; accepted null.

### R274 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, owner ethics links, R254 Buu, R257 Ghoneim, R258 Khan, R260 Sheng/Morshed, R261 Riverside/Paul, R262 Queensland, R263 Oliver, R264 Rahman/Bulbul, R265 Chakravorty, R266 Talukder/Falda, R267 Faridpur, R268 Bennett, R270 and R271 discrepancy holds retained; R272/R273 Suau original laboratory report not accessible, visual findings retained.
- [AW-M01KS](docs/AW_M01KS_GARCIA_2004_ATITLAN_PAIRED_SITE.md) — original_machine; Author-hosted 2004 field report Table 1; accepted null.
- [AW-M02KU](docs/AW_M02KU_DEARBORN_2024_AUXILIARY_ENERGY_BOUNDARY.md) — original_machine; US12054923B1 background and summary; accepted null.
- [AW-M03KY](docs/AW_M03KY_VELASCO_2012_SERIAL_RECOVERY.md) — original_machine; WO2012172525A2 claim 1, distinct family 46940744; accepted null.
- [AW-M04KF](docs/AW_M04KF_CAPE_2015_OROGRAPHIC_CHEMISTRY_SCOPE.md) — original_machine; Atmospheric Research 153 (2015) 335–347 DOI10.1016/j.atmosres.2014.09.003 author accepted manuscript conclusions; accepted null.
- [AW-G03OS](docs/AW_G03OS_DITTMAR_2010_SOIL_STOCK_BALANCE.md) — special_applied_agriculture; Environmental Science & Technology 44 (2010) 2925–2931 DOI10.1021/es903117r; accepted null.
- [AW-G03OT](docs/AW_G03OT_CARO_COSTAS_1972_GRAZING_DENOMINATOR.md) — special_applied_agriculture; J Agric Univ Puerto Rico 56(3) 219–222 DOI10.46429/jaupr.v56i3.10827 hosted primary abstract; accepted null.

### R275 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancies retained, including R271 Rosenthal/Burkard holds and R272/R273 Suau original laboratory report inaccessible.
- [AW-M01KT](docs/AW_M01KT_MILETA_2001_CROATIA_WINDOW.md) — original_machine; 2001 Fog and Fog Collection p267 Table 1; accepted null.
- [AW-M02KV](docs/AW_M02KV_LEDERMUELLER_2025_POWER_UNIT_HOLD.md) — original_machine; US20250034847A1 claims 40,50; accepted null.
- [AW-M03KZ](docs/AW_M03KZ_SHAHZAD_XU_2024_RECOVERED_HEAT.md) — original_machine; GB2624409A first aspect/claim1; accepted null.
- [AW-M04KG](docs/AW_M04KG_KIM_2019_ORGANIC_CHEMISTRY_RATIO.md) — original_machine; Atmospheric Environment 200 (2019), DOI10.1016/j.atmosenv.2018.11.062; accepted null.
- [AW-G03OU](docs/AW_G03OU_DITTMAR_2010_RICE_SOIL_WATER_FACTORIAL.md) — special_applied_agriculture; Environmental Science & Technology December2010 DOI10.1021/es101962d; accepted null.
- [AW-G03OV](docs/AW_G03OV_FUKUMOTO_2003_MEALANI_SITE_INTERVAL.md) — special_applied_agriculture; University of Hawai'i CTAHR April2003 LM-4 Table 1; accepted null.

### R276 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and historical discrepancy holds retained. R271 Rosenthal/Burkard unresolved; R272/R273 Suau original laboratory report inaccessible. R276 Chou Table3 verified visual discrepancies and Rivera acre/cuerda scope held.
- [AW-M01KU](docs/AW_M01KU_SABINO_2001_MONTE_VERDE_PROJECT_COST.md) — original_machine; 2001 Fog and Fog Collection p272 project estimate Table 5; accepted null.
- [AW-M02KW](docs/AW_M02KW_VAN_DE_MORTEL_2023_COOLING_VS_WATER_SERVICE.md) — original_machine; US20230277957A1 description and claims22–24; accepted null.
- [AW-M03LA](docs/AW_M03LA_SHAHRIARI_2020_ABSORBENT_CARRYOVER.md) — original_machine; US10703645B2 description Fig1 stream boundary; accepted null.
- [AW-M04KH](docs/AW_M04KH_MAZZOLENI_2010_MOLECULAR_SCOPE.md) — original_machine; Environmental Science & Technology 44 (2010)3690–3697 DOI10.1021/es903409k; accepted null.
- [AW-G03OW](docs/AW_G03OW_CHOU_2016_RICE_IRRIGATION_TABLE_DISCREPANCY.md) — special_applied_agriculture; Crop Science 56 (2016)422–431 DOI10.2135/cropsci2015.04.0233 Table3 visually verified p429; accepted null.
- [AW-G03OX](docs/AW_G03OX_RIVERA_1961_LAJAS_SEASONAL_HAY_BASIS.md) — special_applied_agriculture; J Agric Univ Puerto Rico 45(3)123–146 primary abstract; accepted null.

### R277 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and historical discrepancy holds retained. R271 Rosenthal/Burkard unresolved; R272/R273 Suau original laboratory report inaccessible; R276 Chou Table3/prose and Rivera acre/cuerda scope held unchanged.
- [AW-M01KV](docs/AW_M01KV_BRESCI_2001_WAKE_SCALE.md) — original_machine; 2001 Fog and Fog Collection pp251–254, abstract/methods; accepted null.
- [AW-M02KX](docs/AW_M02KX_ZAKRYK_2000_RECIRCULATION_FLOW_BOUNDARY.md) — original_machine; US6029461A claims7–9,12–16; accepted null.
- [AW-M03LB](docs/AW_M03LB_YAGHI_2024_PATENT_ENERGY_SOURCE_RESIDUAL.md) — original_machine; US12000122B2 example Mojave Desert supplemental energy account; accepted null.
- [AW-M04KI](docs/AW_M04KI_INGRAHAM_2001_ISOTOPE_SOURCE_SCOPE.md) — original_machine; 2001 Fog and Fog Collection p370 Table1; accepted null.
- [AW-G03OY](docs/AW_G03OY_CHOU_2014_RICE_TRANSFER_SCOPE.md) — special_applied_agriculture; Agronomy Journal 106 (2014)945–951 DOI10.2134/agronj13.0497; accepted null.
- [AW-G03OZ](docs/AW_G03OZ_RIVERA_YABUCOA_PASTURE_SYSTEM_SCOPE.md) — special_applied_agriculture; J Agric Univ Puerto Rico 38(2)96–104 DOI10.46429/jaupr.v38i2.12710, article abstract mirror; accepted null.

### R278 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and historical discrepancy holds retained. R271 Rosenthal/Burkard unresolved; R272/R273 Suau original laboratory report inaccessible; R276 Chou Table3/prose and Rivera acre/cuerda scope held unchanged.
- [AW-M01KW](docs/AW_M01KW_LEON_1994_MANCHAY_CAPTURE_DAY_DENOMINATOR.md) — original_machine; TECNIDES circa1994 Manchay report Cuadro II printed p7, visually checked; accepted null.
- [AW-M02KY](docs/AW_M02KY_AKKAD_2011_CONDITIONING_SERVICE_COST.md) — original_machine; USRE42907E1 claim1 downstream treatment/conditioning stage; accepted null.
- [AW-M03LC](docs/AW_M03LC_WAMSTAD_2020_SORPTION_ACCOUNTING_BOUNDARY.md) — original_machine; EP2501461B1 granted claims1–3,10 versus description unclaimed method; accepted null.
- [AW-M04KJ](docs/AW_M04KJ_YIN_2013_FOG_EVENT_ORGANIC_VARIABILITY.md) — original_machine; Journal of Environmental Sciences 25 (2013)1824–1832 DOI10.1016/S1001-0742(12)60230-7; accepted null.
- [AW-G03PA](docs/AW_G03PA_HSU_2012_RICE_GRAIN_CONCENTRATION_SCOPE.md) — special_applied_agriculture; Chemosphere86(2012)606–613 DOI10.1016/j.chemosphere.2011.10.029; accepted null.
- [AW-G03PB](docs/AW_G03PB_WHITNEY_1969_PANGOLA_RAINFALL_CONFOUND.md) — special_applied_agriculture; Hawaii Agricultural Experiment Station abstract compilation of Agronomy Journal61(1969)577–581 DOI10.2134/agronj1969.00021962006100040029x; accepted null.

### R279 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and historical discrepancy holds retained. R271 Rosenthal/Burkard unresolved; R272/R273 Suau original laboratory report inaccessible; R276 Chou Table3/prose and Rivera acre/cuerda scope held unchanged.
- [AW-M01KX](docs/AW_M01KX_GEA_BABATI_PROJECTED_ANNUAL_VS_MISTY_DAY.md) — original_machine; GEA sponsor report p63 (German; English corporate report equivalent); accepted null.
- [AW-M02KZ](docs/AW_M02KZ_OTANICAR_CONDENSER_AUXILIARY_ENERGY_BOUNDARY.md) — original_machine; US12151195B2 published 2024-11-26, Figs 1–4 description; accepted null.
- [AW-M03LD](docs/AW_M03LD_LEHKY_LAB_YIELD_VS_THEORETICAL_CEILING.md) — original_machine; WO2012069901A1 publication 2012-05-31; laboratory claim and theoretical calculation; accepted null.
- [AW-M04KK](docs/AW_M04KK_KANG_NANJING_LOG_PH_SPREAD.md) — original_machine; Acta Meteorologica Sinica 2017 DOI10.11676/qxxb2017.022 author abstract; accepted null.
- [AW-G03PC](docs/AW_G03PC_RAHMAN_RICE_GRAIN_FRACTION_WATER_QUALITY_CONTROL.md) — special_applied_agriculture; Chemosphere 2007 DOI10.1016/j.chemosphere.2007.05.044 author abstract; accepted null.
- [AW-G03PD](docs/AW_G03PD_WHITNEY_PANGOLA_FOLIAGE_SAMPLING_CONTROL.md) — special_applied_agriculture; University Hawaii Agricultural Experiment Station author abstract compilation, Agronomy Journal 1974 66:334–336 DOI10.2134/agronj1974.00021962006600020044x; accepted null.

### R280 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and historical discrepancy holds retained. R271 Rosenthal/Burkard unresolved; R272/R273 Suau original laboratory report inaccessible; R276 Chou Table3/prose and Rivera acre/cuerda scope held unchanged; R279 Rahman grain fraction prose/numeric contradiction retained.
- [AW-M01KY](docs/AW_M01KY_GABRIEL_GRUNOW_ZERO_VS_FOGDRIP_EVENTS.md) — original_machine; Atmospheric Research 87 (2008) 338–351 DOI10.1016/j.atmosres.2007.11.014 Table1 printed p342; accepted null.
- [AW-M02LA](docs/AW_M02LA_ANDERSON_DISPENSING_SERVICE_AUXILIARY_COST.md) — original_machine; US7272947B2 inventor disclosure Figs17–21, lines describing separate heat pump & UV; accepted null.
- [AW-M03LE](docs/AW_M03LE_ELLSWORTH_CLAIM_UPTAKE_WINDOW_DENOMINATOR.md) — original_machine; US20110232485A1 claim2 2011-09-29; accepted null.
- [AW-M04KL](docs/AW_M04KL_POLKOWSKA_AIRCRAFT_CLOUD_ANALYTE_PANEL_SCOPE.md) — original_machine; J Environmental Quality 43 (2014) 328–337 DOI10.2134/jeq2013.05.0172 author abstract; accepted null.
- [AW-G03PE](docs/AW_G03PE_GARNIER_RICE_TIME_RESOLVED_ARSENIC_SCOPE.md) — special_applied_agriculture; Science of the Total Environment 408 (2010) 4185–4193 DOI10.1016/j.scitotenv.2010.05.019 author abstract; accepted null.
- [AW-G03PF](docs/AW_G03PF_WHITNEY_GREEN_MIXED_PANGOLA_YIELD_DENOMINATOR.md) — special_applied_agriculture; Hawaii Agricultural Experiment Station author abstract compilation; Agronomy Journal 1969 61:741–746; accepted null.

### R281 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including Rosenthal/Burkard, Suau original laboratory report inaccessible, Chou Table3/prose, Rivera acre/cuerda and Rahman grain fraction prose/numeric contradiction. New Hsinhua Table5 CP decimal/unit held; source screenshot denied.
- [AW-M01KZ](docs/AW_M01KZ_KEIM_VERA_FOG_CLASS_COLLECTION_SHARE.md) — original_machine; Atmospheric Research 312:107747 DOI10.1016/j.atmosres.2024.107747 author abstract; accepted null.
- [AW-M02LB](docs/AW_M02LB_PAUTZ_MIXED_FEED_ATMOSPHERIC_ORIGIN_BOUNDARY.md) — original_machine; US20060124440A1 inventor disclosure Fig3 and separate Fig2 routes; accepted null.
- [AW-M03LF](docs/AW_M03LF_KAPUSTIN_KUO_MODELED_THERMAL_LIFT_COMPARATOR.md) — original_machine; WO2023028020A1 inventor model Table1 and paragraphs0063–0064; accepted null.
- [AW-M04KM](docs/AW_M04KM_YANG_NANJING_ION_EQUIVALENT_PARTIAL_BALANCE.md) — original_machine; Pure and Applied Geophysics 169 (2012) 1037–1052 DOI10.1007/s00024-011-0342-y author abstract indexed EPA HERO; author manuscript available via ResearchGate; accepted null.
- [AW-G03PG](docs/AW_G03PG_BHATTACHARYA_RICE_VARIETY_TRANSLOCATION_BOUNDARY.md) — special_applied_agriculture; Paddy and Water Environment 8 (2010) 63–70 DOI10.1007/s10333-009-0180-z author abstract; accepted null.
- [AW-G03PH](docs/AW_G03PH_LUH_HSINHUA_FRESH_VS_DRY_MATTER_DENOMINATOR.md) — special_applied_agriculture; Joint Commission on Rural Reconstruction Animal Industry Series No.6 (1961), printed p26 Table5, Hsinhua separate trial; accepted null.

### R282 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and historical discrepancy holds retained including Rosenthal/Burkard, Suau original laboratory report inaccessible, Chou Table3/prose, Rivera acre/cuerda, Rahman grain fraction contradiction, Hsinhua CP decimal/unit held. New Dhoje Danda monthly calendar denominator discrepancy held.
- [AW-M01LA](docs/AW_M01LA_APIGIAN_DHOJE_DANDA_JANUARY_DAY_COUNT.md) — original_machine; NCDF/NEWAH 2005 assessment Appendix B printed p104, Dhoje Danda 2000 visually verified; accepted null.
- [AW-M02LC](docs/AW_M02LC_RODRIGUEZ_KHANJI_RADIANT_VS_WALL_ENERGY.md) — original_machine; US8118912B2 inventor example Fig1–2 description; accepted null.
- [AW-M03LG](docs/AW_M03LG_EPLEE_GRAYBILL_SHARED_FAN_SCOPE.md) — original_machine; US20070028769A1 inventor four-flow-path sorption-wheel description; accepted null.
- [AW-M04KN](docs/AW_M04KN_FISAK_ZINC_WATER_AIR_SCOPE_CROSSCHECK.md) — original_machine; Biologia64 (2009) 492–495 DOI10.2478/s11756-009-0080-0 Tables4–5; accepted null.
- [AW-G03PI](docs/AW_G03PI_BOGDAN_SCHENK_GRAIN_MASS_CONCENTRATION_DECOUPLING.md) — special_applied_agriculture; Journal of Plant Nutrition and Soil Science 175 (2012) 135–141 DOI10.1002/jpln.201000426 author abstract indexed EPA HERO; accepted null.
- [AW-G03PJ](docs/AW_G03PJ_WHITNEY_MIXTURE_CUTTING_WINDOW_CONTROL.md) — special_applied_agriculture; Hawaii Agricultural Experiment Station author abstract compilation; XI International Grassland Congress 1970 pp633–636; accepted null.

### R283 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and historical discrepancy holds retained including Rosenthal/Burkard, Suau original laboratory report inaccessible, Chou Table3/prose, Rivera acre/cuerda, Rahman grain fraction contradiction, Hsinhua CP decimal/unit held and Dhoje Danda calendar denominator.
- [AW-M01LB](docs/AW_M01LB_Field_Wind_Pooled_Ratio.md) — original_machine; Conference proceedings, Table 1 p221; accepted null.
- [AW-M02LD](docs/AW_M02LD_Mixed_Tank_Source_Attribution.md) — original_machine; US20130220906A1 claim20 and tank description; accepted null.
- [AW-M03LH](docs/AW_M03LH_Sorbent_Cycling_Release_Boundary.md) — original_machine; US20250290300A1 Example 3; accepted null.
- [AW-M04KO](docs/AW_M04KO_Fog_Concentration_Volume_Weighting.md) — original_machine; Studia Geophysica et Geodaetica abstract; accepted null.
- [AW-G03PK](docs/AW_G03PK_Rice_Irrigation_Arsenic_Soil_Scope.md) — special_applied_agriculture; Science of the Total Environment DOI 10.1016/j.scitotenv.2006.01.030; accepted null.
- [AW-G03PL](docs/AW_G03PL_Pangola_Irrigation_Nutrient_Identity.md) — special_applied_agriculture; JTLR DOI 10.6991/JTLR.202409_57(3).0002 Table 1; accepted null.

### R284 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and historical discrepancy holds retained including Rosenthal/Burkard, Suau original laboratory report inaccessible, Chou Table3/prose, Rivera acre/cuerda, Rahman grain fraction contradiction, Hsinhua CP decimal/unit held, Dhoje Danda calendar denominator, Taiwan total-N/NH4-N minima. Pathivara November and Arthauli pH interpretation held separately.
- [AW-M01LC](docs/AW_M01LC_Pathivara_November_Denominator_Hold.md) — original_machine; NCDF/NEWAH Appendix B pp105 and107; accepted null.
- [AW-M02LE](docs/AW_M02LE_Tank_Level_Stop_Energy_Boundary.md) — original_machine; US20230338892A1 water level sensor and threshold disclosure; accepted null.
- [AW-M03LI](docs/AW_M03LI_Field_Cycle_Dry_Mass_Inference.md) — original_machine; US20240344303A1 Fig7A and field results; accepted null.
- [AW-M04KP](docs/AW_M04KP_Rural_Fog_Ionic_Scope_PH_Hold.md) — original_machine; Aerosol and Air Quality Research DOI10.4209/aaqr.230098 CC BY4.0; accepted null.
- [AW-G03PM](docs/AW_G03PM_Rice_Arsenic_Load_Unit_Conversion.md) — special_applied_agriculture; J Health Popul Nutr24(3):305–316 results; accepted null.
- [AW-G03PN](docs/AW_G03PN_Thai_Forage_Waterlogging_Cultivar_Scope.md) — special_applied_agriculture; Tropical Grasslands37:20–32 primary abstract; accepted null.

### R285 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and historical discrepancy holds retained including Rosenthal/Burkard, Suau original laboratory report inaccessible, Chou Table3/prose, Rivera acre/cuerda, Rahman grain fraction contradiction, Hsinhua CP decimal/unit held, Dhoje Danda calendar denominator, Taiwan total-N/NH4-N minima, Pathivara November and Arthauli pH interpretation. Khan T3 straw source sign held.
- [AW-M01LD](docs/AW_M01LD_Fog_Sampler_Capture_Upper_Bound.md) — original_machine; Environmental Science & Technology18:827–832 Table I and Fig5; accepted null.
- [AW-M02LF](docs/AW_M02LF_Prior_Art_Priming_Inventory_Cost.md) — original_machine; US20100212335A1 background section; accepted null.
- [AW-M03LJ](docs/AW_M03LJ_Aerogel_Release_Window_Denominator.md) — original_machine; US12070734B2 Fig6A description; accepted null.
- [AW-M04KQ](docs/AW_M04KQ_Baton_Rouge_Molar_Trace_Conversion.md) — original_machine; Environmental Monitoring and Assessment DOI10.1007/s10661-005-6281-2; accepted null.
- [AW-G03PO](docs/AW_G03PO_Rice_Residual_Season_Outcome_Sign_Hold.md) — special_applied_agriculture; J Sher Agric Univ1(1):1–7 Table4 p5; accepted null.
- [AW-G03PP](docs/AW_G03PP_Pangola_Rainfed_Cohort_Coverage.md) — special_applied_agriculture; Revista ICA16(3):133–140 primary author abstract; Agrosavia metadata CC BY-NC-SA4.0; accepted null.

### R286 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and historical discrepancy holds retained including Rosenthal/Burkard, Suau original laboratory report inaccessible, Chou Table3/prose, Rivera acre/cuerda, Rahman grain fraction contradiction, Hsinhua CP decimal/unit held, Dhoje Danda calendar denominator, Taiwan total-N/NH4-N minima, Pathivara November and Arthauli pH interpretation, Khan T3 straw source sign held. Mejia final report p8 OCR corrected visually.
- [AW-M01LE](docs/AW_M01LE_Mejia_Visual_Annual_Rate_Scope.md) — original_machine; European Commission Final Report1995–1998 section c visually verified PDF p8; accepted null.
- [AW-M02LG](docs/AW_M02LG_Coproduct_Export_Energy_Boundary.md) — original_machine; US20160317945A1 excess electricity export description; accepted null.
- [AW-M03LK](docs/AW_M03LK_Composite_Capacity_Transition_Tradeoff.md) — original_machine; US12472483B2 Fig10A-D description; accepted null.
- [AW-M04KR](docs/AW_M04KR_Organic_Compound_Maximum_Scope.md) — original_machine; Tellus B41B:230–242 author record CC BY4.0; accepted null.
- [AW-G03PQ](docs/AW_G03PQ_Rice_Tissue_Concentration_Range_Scope.md) — special_applied_agriculture; Communications in Soil Science and Plant Analysis DOI10.1080/00103620701759335 author abstract; accepted null.
- [AW-G03PR](docs/AW_G03PR_Pangola_Weed_Competition_Density_Control.md) — special_applied_agriculture; Agronomía Mesoamericana18(1):1–10 Cuadro8 p8 DOI10.15517/am.v18i1.5031; accepted null.

### R287 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and historical discrepancy holds retained including Rosenthal/Burkard, Suau original laboratory report inaccessible, Chou Table3/prose, Rivera acre/cuerda, Rahman grain fraction contradiction, Hsinhua CP decimal/unit held, Dhoje Danda calendar denominator, Taiwan total-N/NH4-N minima, Pathivara November and Arthauli pH interpretation, Khan T3 straw source sign held, Mejia final report p8 OCR corrected visually.
- [AW-M01LF](docs/AW_M01LF_Galapagos_Fog_Versus_Mixed_Yield.md) — original_machine; Chapter III Table3 printed p118; accepted null.
- [AW-M02LH](docs/AW_M02LH_Closed_Coolant_Loop_Meter_Boundary.md) — original_machine; US20230235540A1 claims1,7,34; accepted null.
- [AW-M03LL](docs/AW_M03LL_Capture_Footprint_Release_Balance.md) — original_machine; US20250345745A1 Example6 and Fig49; accepted null.
- [AW-M04KS](docs/AW_M04KS_Fog_Sulfur_And_Carbonyl_Unpaired_Maxima.md) — original_machine; Journal of Atmospheric Chemistry DOI10.1007/BF00053799 author abstract; accepted null.
- [AW-G03PS](docs/AW_G03PS_Rice_Baseline_Soil_Trend_Scope.md) — special_applied_agriculture; Environmental Science & Technology DOI10.1021/es802794w; accepted null.
- [AW-G03PT](docs/AW_G03PT_Pangola_Cutting_Interval_Confound.md) — special_applied_agriculture; Queensland Agricultural Journal May–June1975 Table2 p354; accepted null.

### R288 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and historical discrepancy holds retained including Rosenthal/Burkard, Suau original laboratory report inaccessible, Chou Table3/prose, Rivera acre/cuerda, Rahman grain fraction contradiction, Hsinhua CP decimal/unit held, Dhoje Danda calendar denominator, Taiwan total-N/NH4-N minima, Pathivara November and Arthauli pH interpretation, Khan T3 straw source sign held, Mejia final report p8 OCR corrected visually. New visually verified Sanzonowicz/Jaster annual-total residuals held.
- [AW-M01LG](docs/AW_M01LG_Tojquia_Early_Operation_Denominator.md) — original_machine; FOGDEW2010-122 author project report; accepted null.
- [AW-M02LI](docs/AW_M02LI_Curtailment_Opportunity_Cost_Boundary.md) — original_machine; US20260346192A1 surplus renewable energy diversion and storage disclosure; accepted null.
- [AW-M03LM](docs/AW_M03LM_Sorbent_Heat_And_Condensation_Boundary.md) — original_machine; US12115488B1 Fig2 background thermal arithmetic discussion; accepted null.
- [AW-M04KT](docs/AW_M04KT_Fog_Chloride_Interference_Upper_Bound.md) — original_machine; Environmental Science & Technology19:730–736 methods p731; accepted null.
- [AW-G03PU](docs/AW_G03PU_Rice_Within_Field_Variability_Scope.md) — special_applied_agriculture; Environmental Pollution DOI10.1016/j.envpol.2010.12.016; accepted null.
- [AW-G03PV](docs/AW_G03PV_Pangola_Visual_Yield_Total_Discrepancy.md) — special_applied_agriculture; Pesquisa Agropecuária Brasileira16(2):159–163 Table1 p160 and Table3 p162 visually verified; accepted null.

### R289 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and historical discrepancy holds retained including Rosenthal/Burkard, Suau original laboratory report inaccessible, Chou Table3/prose, Rivera acre/cuerda, Rahman grain fraction contradiction, Hsinhua CP decimal/unit held, Dhoje Danda calendar denominator, Taiwan total-N/NH4-N minima, Pathivara November and Arthauli pH interpretation, Khan T3 straw source sign held, Mejia final report p8 OCR corrected visually, Sanzonowicz/Jaster annual total residuals held. New adaptive MOF relative denominator discrepancy retained.
- [AW-M01LH](docs/AW_M01LH_Falda_Verde_Project_Stage_Denominator.md) — original_machine; FogQuest operator historical project stages; accepted null.
- [AW-M02LJ](docs/AW_M02LJ_Adaptive_Mof_Relative_Denominator_Discrepancy.md) — original_machine; Nature Communications 13:4873 DOI10.1038/s41467-022-32642-0, Fig4; accepted null.
- [AW-M03LN](docs/AW_M03LN_Radiative_Cooler_Area_Mass_Scope.md) — original_machine; Applied Thermal Engineering 225:120163, abstract and introduction; accepted null.
- [AW-M04KU](docs/AW_M04KU_Monduver_Dry_Deposition_Sample_Boundary.md) — original_machine; Atmospheric Research 258:105636 DOI10.1016/j.atmosres.2021.105636, abstract/section snippets; accepted null.
- [AW-G03PW](docs/AW_G03PW_Rice_Monsoon_Arsenic_Release_Area_Scope.md) — special_applied_agriculture; Nature Geoscience 3:53–59 DOI10.1038/ngeo723 abstract; author synthesis ETH https://www.research-collection.ethz.ch/bitstreams/0bdf8494-c3ad-4b1d-859b-c280d7287667/download#page=4; accepted null.
- [AW-G03PX](docs/AW_G03PX_Pangola_Matao_Rainfall_Interannual_Scope.md) — special_applied_agriculture; Pesquisa Agropecuária Brasileira Série Zootecnia7:17–21, Quadro1–2 p18 visually verified; accepted null.

R289 metadata correction: the six source records were accessed and rebuilt on 2027-01-02 UTC / ICT after runtime resumed; initial inherited 2027-01-01 UTC stamp was incorrect. Source values, evidence scopes and acceptance unchanged; original commits 537c4880a61cd7e33cfeb280b1277da167cb532b and 62232fd22e29d8dd967d766a8e722b79fa9fc410 remain in history.

### R290 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained (including R289 access-date correction and adaptive MOF relative denominator). New Salagnac strict/inclusive threshold ambiguity and rounded correlation retained. Owner grand strategy crosslinks and actual water quality/demand/rights/lifecycle-cost gates preserved.
- [AW-M01LI](docs/AW_M01LI_Salagnac_Final_Report_Threshold_Scope.md) — original_machine; Evaluation of the Fog Collection Potential on the Salagnac Plateau, Water Production section; accepted null.
- [AW-M02LK](docs/AW_M02LK_Storage_Cooling_Thermal_Load_Scope.md) — original_machine; US12246283B2, storage tank example and cooling compartment; accepted null.
- [AW-M03LO](docs/AW_M03LO_Modified_Wood_Measured_Night_Fraction.md) — original_machine; Advanced Science13:e75248, Fig5d–f and supplementary S16; accepted null.
- [AW-M04KV](docs/AW_M04KV_Urban_Rural_Fog_Evaporation_Boundary.md) — original_machine; Caltech author metadata DOI10.1080/02786828308958621, abstract; accepted null.
- [AW-G03PY](docs/AW_G03PY_Rice_Bund_Water_Vs_Arsenic_Reduction.md) — special_applied_agriculture; Environmental Science & Technology48:9632–9640 DOI10.1021/es500338u source abstract; accepted null.
- [AW-G03PZ](docs/AW_G03PZ_Pangola_Seasonal_Rain_And_Foliar_Volume_Scope.md) — special_applied_agriculture; Kasetsart University original publication PDF, methods and Figure1, study Nov2553–May2554; accepted null.

### R291 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R289 metadata/MOF relative denominator and R290 Salagnac strict/inclusive threshold. New DLD Thai/English yield significance-direction conflict held. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01LJ](docs/AW_M01LJ_Stratofog_Collector_Interval_Boundary.md) — original_machine; Atmospheric Chemistry and Physics DOI10.5194/acp-26-17709-2026 Fig7–8; CC BY4.0; accepted null.
- [AW-M02LL](docs/AW_M02LL_Heat_Driven_Patent_Compressor_Boundary.md) — original_machine; WO2024148434A1 Table1 [00102], printed p26; accepted null.
- [AW-M03LP](docs/AW_M03LP_Hydro_Sponge_Uptake_Vs_Area_Output.md) — original_machine; Advanced Functional Materials DOI10.1002/adfm.202500679 abstract; accepted null.
- [AW-M04KW](docs/AW_M04KW_Bahregan_Hvac_Aggregate_Quality_Scope.md) — original_machine; International Journal of Environmental Studies83:251–262 DOI10.1080/00207233.2026.2614646 abstract; accepted null.
- [AW-G03QA](docs/AW_G03QA_Rice_Perimeter_Area_Bund_Flow_Scope.md) — special_applied_agriculture; Water Resources Research DOI10.1029/2008WR007542 Fig1, equation1b; accepted null.
- [AW-G03QB](docs/AW_G03QB_Pangola_Sukhothai_Water_Schedule_And_Yield_Sign.md) — special_applied_agriculture; Thai DLD research44(1)-0514-042, pp49–52 Thai/English abstracts and methods; accepted null.

### R292 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R289 metadata/MOF relative denominator, R290 Salagnac threshold and R291 DLD P-sign (new visual Table 2 supports Thai significance; raw ANOVA unspecified, same study). G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01LK](docs/AW_M01LK_Fog_Centerline_To_Collector_Scale.md) — original_machine; Atmospheric Research DOI 10.1016/0169-8095(89)90036-7 abstract; accepted null.
- [AW-M02LM](docs/AW_M02LM_Adaptive_Patent_Adsorption_Phase_Scope.md) — original_machine; US20250012058A1 Example 1; accepted null.
- [AW-M03LQ](docs/AW_M03LQ_Biomass_Sorbent_Uptake_Mass_Scope.md) — original_machine; ACS Sustainable Chemistry & Engineering DOI 10.1021/acssuschemeng.3c06321 abstract; accepted null.
- [AW-M04KX](docs/AW_M04KX_Andalas_Condensate_Quality_Range_Hold.md) — original_machine; Dampak DOI 10.25077/dampak.22.1.61-67.2025 Tables 3–5; accepted null.
- [AW-G03QC](docs/AW_G03QC_Suphanburi_Rd41_Season_Matched_Water.md) — special_applied_agriculture; NRCT research report English abstract; accepted null.
- [AW-G03QD](docs/AW_G03QD_Pangola_Sukhothai_Visual_Dmrt_Sign_Resolution.md) — special_applied_agriculture; Thai DLD Table 2 printed p56, visually checked; accepted null.

### R293 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R289 metadata/MOF relative denominator, R290 Salagnac threshold and R292 DLD visual DMRT clarification (same R291 study, raw ANOVA unspecified). G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01LL](docs/AW_M01LL_Fog_Influx_Drip_Surface_Boundary.md) — original_machine; Ecohydrology DOI 10.1002/eco.70288; accepted null.
- [AW-M02LN](docs/AW_M02LN_Heat_Recovery_Patent_Energy_Scope.md) — original_machine; US20250319433A1 illustrative disclosure; accepted null.
- [AW-M03LR](docs/AW_M03LR_Biopolymer_Aerogel_Uptake_Outdoor_Scope.md) — original_machine; Journal of Cleaner Production DOI 10.1016/j.jclepro.2023.138948; accepted null.
- [AW-M04KY](docs/AW_M04KY_Condensate_Lab_Inorganic_Removal_Residual.md) — original_machine; RECET DOI 10.66983/recet.v7i1.5368 abstract; accepted null.
- [AW-G03QE](docs/AW_G03QE_Thai_Rice_Iot_Water_Denominator_Discrepancy.md) — special_applied_agriculture; Agriculture DOI 10.3390/agriculture16111235 abstract and Table 5; accepted null.
- [AW-G03QF](docs/AW_G03QF_Salvador_Pangola_Etp_Not_Applied_Water.md) — special_applied_agriculture; University of El Salvador thesis metadata/author abstract in AGRIS; accepted null.

### R294 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R292 DLD visual DMRT clarification (same R291 study, raw ANOVA unspecified), R293 Thai IoT ratios and Salvador ETP not applied volume. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01LM](docs/AW_M01LM_Syria_Flat_Cylinder_Unit_Boundary.md) — original_machine; Water Supply DOI 10.2166/ws.2021.229 Table 4 original PDF; accepted null.
- [AW-M02LO](docs/AW_M02LO_Stanford_Liquid_Desiccant_Test_Cost_Boundary.md) — original_machine; Winter Quarter Report section 4.7.3 printed p77; accepted null.
- [AW-M03LS](docs/AW_M03LS_Chitosan_Component_Mass_Saturation_Boundary.md) — original_machine; Biosurface and Biotribology DOI 10.1049/bsb2.12056 author-institution abstract; accepted null.
- [AW-M04KZ](docs/AW_M04KZ_Margonda_Condensate_Month_Unit_Quality_Hold.md) — original_machine; Universitas Indonesia author abstract/search-indexed record; accepted null.
- [AW-G03QG](docs/AW_G03QG_Hanoi_Rice_Irrigation_Vs_Total_Water_Saved.md) — special_applied_agriculture; Philippine Journal of Crop Science author-institution abstract; accepted null.
- [AW-G03QH](docs/AW_G03QH_Salvador_Pangola_Runtime_Not_Metered_Volume.md) — special_applied_agriculture; Universidad de El Salvador thesis sections 3.4.1–2 printed pp32–33; accepted null.

### R295 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R292 DLD visual DMRT clarification (same R291 study, raw ANOVA unspecified), R293 Thai IoT ratios and Salvador ETP, R294 crop runtime and Margonda units. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01LN](docs/AW_M01LN_Toraja_Fog_Rainfree_Calendar_Denominator.md) — original_machine; UKI Toraja diploma thesis author abstract; accepted null.
- [AW-M02LP](docs/AW_M02LP_Solar_Awg_Daily_Energy_Design_Not_Sec.md) — original_machine; Universitas Hasanuddin thesis abstract; accepted null.
- [AW-M03LT](docs/AW_M03LT_Loofah_Outdoor_Mass_Vs_Uptake_Scope.md) — original_machine; ACS Applied Materials & Interfaces DOI 10.1021/acsami.1c20576 author abstract; accepted null.
- [AW-M04LA](docs/AW_M04LA_Minna_Condensate_Quality_Scope_And_Ph_Unit.md) — original_machine; JOSTMED 14(1) pp199 onward author abstract; accepted null.
- [AW-G03QI](docs/AW_G03QI_Red_River_Rice_Plot_Water_Table_Prose_Hold.md) — special_applied_agriculture; Hanoi University agriculture journal Table8 printed p497; accepted null.
- [AW-G03QJ](docs/AW_G03QJ_Pangola_Residue_Mulch_Potato_Water_Hold.md) — special_applied_agriculture; Korean Journal of Soil Science and Fertilizer DOI 10.7745/KJSSF.2026.59.1.113; accepted null.

### R296 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R292 DLD visual DMRT clarification, R293 Thai IoT ratios, R294 crop runtime, R295 Toraja and Red River WP. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01LO](docs/AW_M01LO_North_Toraja_Monthly_Volume_Discrepancy.md) — original_machine; Dynamicsaint Vol4 No2 Tables 1–4 and abstract; accepted null.
- [AW-M02LQ](docs/AW_M02LQ_Tec_Three_Hour_Metered_Boundary.md) — original_machine; Journal of Testing and Evaluation DOI 10.1520/JTE20120105 author-institution abstract; accepted null.
- [AW-M03LU](docs/AW_M03LU_Cellulose_Graphite_Daily_Yield_Climate_Boundary.md) — original_machine; Nano Energy DOI 10.1016/j.nanoen.2023.108371 author-hosted publisher PDF; accepted null.
- [AW-M04LB](docs/AW_M04LB_Ibadan_Wqi_Arithmetic_Not_Quality_Clearance.md) — original_machine; IOSR-JMCE DOI 10.9790/1684-1806012530 Tables3–4; accepted null.
- [AW-G03QK](docs/AW_G03QK_Bukidnon_Rice_Productivity_Inverse_Discrepancy.md) — special_applied_agriculture; CMU Journal of Science Table3 printed p34; accepted null.
- [AW-G03QL](docs/AW_G03QL_Chainat_Pangola_Standing_Depth_Not_Delivery.md) — special_applied_agriculture; Thai DLD report printed pp4–5, Pangola methods; accepted null.

### R297 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, G03EK, owner ethics links and all historical discrepancies retained, including R296 Toraja/Ibadan/Bukidnon. G1/G2/G4 rights, matched usable water/demand/LCOW gates preserved. Kobalima vapor/droplet denominator, EUB means, Pakistan WP denominator discrepancies held.
- [AW-M01LP](docs/AW_M01LP_Kobalima_Vapour_Droplet_Denominator.md) — original_machine; JEPTEC 3(1), 116–122; DOI 10.31764/jeptec.v3i1.37853; accepted null.
- [AW-M02LR](docs/AW_M02LR_Ecoloblue_Nameplate_Energy_Storage_Boundary.md) — original_machine; Manufacturer corporate presentation PDF p15, visually verified; accepted null.
- [AW-M03LV](docs/AW_M03LV_Copper_Cellulose_Outdoor_Energy_Denominator.md) — original_machine; ACS Applied Materials & Interfaces 18(37), 51665–51674; accepted null.
- [AW-M04LC](docs/AW_M04LC_Eub_Tds_Mean_Discrepancy.md) — original_machine; IARJSET 10(10), DOI 10.17148/IARJSET.2023.101001; accepted null.
- [AW-G03QM](docs/AW_G03QM_Pakistan_Basmati_Water_Productivity_Denominator.md) — special_applied_agriculture; Sarhad Journal of Agriculture 41(1),383–395; DOI 10.17582/journal.sja/2025/41.1.383.395; accepted null.
- [AW-G03QN](docs/AW_G03QN_Martinique_Pangola_Irrigated_Stocking_Rainfall.md) — special_applied_agriculture; International Grassland Congress Proceedings, archived author abstract; accepted null.

### R298 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R297 Kobalima vapor/droplet denominator, EUB means and Pakistan WP. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01LQ](docs/AW_M01LQ_Cerro_Grande_Upper_Annual_Capture_Scope.md) — original_machine; FAO direct project account; accepted null.
- [AW-M02LS](docs/AW_M02LS_Hybrid_Patent_Waste_Heat_Comparator_Boundary.md) — original_machine; US20180209123A1 Table4; original patent text mirrored https://www.patentsencyclopedia.com/app/20180209123; accepted null.
- [AW-M03LW](docs/AW_M03LW_Mof_Desorption_Pressure_Scope.md) — original_machine; Nature Communications 17:2097; DOI 10.1038/s41467-026-68946-8; accepted null.
- [AW-M04LD](docs/AW_M04LD_Unifor_Mpn_And_Projected_Savings_Boundary.md) — original_machine; Rev. Tecnol. Fortaleza 37(1),37–54; accepted null.
- [AW-G03QO](docs/AW_G03QO_Faisalabad_Rice_Wue_Inverse_Boundary.md) — special_applied_agriculture; Sustainability 17(17),7712; DOI 10.3390/su17177712; accepted null.
- [AW-G03QP](docs/AW_G03QP_Cauca_Pangola_Seasonal_Mean_Scope.md) — special_applied_agriculture; Acta Agronómica 35(2),80–101; accepted null.

### R299 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, G03EK, owner ethics links, prior discrepancy holds including R297 and R298 retained. G1/G2/G4 rights, matched usable water/demand/LCOW gates preserved. New CIAE yield prose/table discrepancy and Maranhão rounding held.
- [AW-M01LR](docs/AW_M01LR_Savonius_Artificial_Fog_Area_Boundary.md) — original_machine; Rekayasa 18(2), DOI 10.21107/rekayasa.v18i2.28510; government archive author abstract; accepted null.
- [AW-M02LT](docs/AW_M02LT_Its_Coil_Spacing_Nonmonotonic_Yield.md) — original_machine; Institut Teknologi Sepuluh Nopember thesis repository; accepted null.
- [AW-M03LX](docs/AW_M03LX_Alginate_Core_Shell_Uptake_Not_Recovery.md) — original_machine; ACS Omega 11(44),69336–69347; DOI 10.1021/acsomega.6c09889; accepted null.
- [AW-M04LE](docs/AW_M04LE_Maranhao_Physical_Quality_Annual_Scope.md) — original_machine; Revista Brasileira de Iniciação Científica 10:e023025; accepted null.
- [AW-G03QQ](docs/AW_G03QQ_Ciae_Rice_Yield_Table_Prose_Discrepancy.md) — special_applied_agriculture; AgriEngineering 6(4),4720–4738; DOI 10.3390/agriengineering6040270; accepted null.
- [AW-G03QR](docs/AW_G03QR_Zamorano_Transvala_Etc_Cultivar_Boundary.md) — special_applied_agriculture; Escuela Agrícola Panamericana thesis repository, URI11036/2144; accepted null.

### R300 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. Prior R163/R226 corrections, G03EK, owner ethics links, prior discrepancy holds including R297/R298 and R299 CIAE and Maranhão retained. G1/G2/G4 rights, matched usable water/demand/LCOW gates preserved. Ngoho numeric source same project, not independent replication of earlier institutional notice; Cambodia denominators distinguished.
- [AW-M01LS](docs/AW_M01LS_Ngoho_Fog_Event_Mean_Not_Calendar.md) — original_machine; PKM-P 2013 author report in Indonesia government archive; accepted null.
- [AW-M02LU](docs/AW_M02LU_Its_Cooling_Thesis_Scale_Scope.md) — original_machine; Institut Teknologi Sepuluh Nopember thesis author abstract; accepted null.
- [AW-M03LY](docs/AW_M03LY_Mof_Alginate_Release_Fraction_Capacity_Tradeoff.md) — original_machine; Gels 12(10),869; DOI 10.3390/gels12100869; accepted null.
- [AW-M04LF](docs/AW_M04LF_Unb_Storage_Sample_Microbiology_Boundary.md) — original_machine; University of Brasília official graduate defense register item24; accepted null.
- [AW-G03QS](docs/AW_G03QS_Cambodia_Rice_Irrigation_Total_Input_Denominator.md) — special_applied_agriculture; Paddy and Water Environment; DOI 10.1007/s10333-024-01012-5; author postprint; accepted null.
- [AW-G03QT](docs/AW_G03QT_Cuba_Pangola_Seasonal_N_Confounder.md) — special_applied_agriculture; International Grassland Congress proceedings, author abstract archive; accepted null.

### R301 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R297-R300. New Forzini abstract maximum and printed equation vs converted table hold. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01LT](docs/AW_M01LT_Forzini_Juvik_Range_And_Conversion_Hold.md) — original_machine; University of Florence primary dissertation; accepted null.
- [AW-M02LV](docs/AW_M02LV_Safii_Internal_Airflow_Best_Point_Scope.md) — original_machine; Universitas Negeri Semarang journal (CC BY 4.0 indicated); accepted null.
- [AW-M03LZ](docs/AW_M03LZ_Creatine_Microgel_Capacity_Response_Tradeoff.md) — original_machine; ACS publisher abstract; authors also listed at Australian National University research portal; accepted null.
- [AW-M04LG](docs/AW_M04LG_Chota_Fog_Low_Tds_Microbiology_Gate.md) — original_machine; Journal publisher primary field study; accepted null.
- [AW-G03QU](docs/AW_G03QU_Peru_Rice_Awdcrop_Irrigation_Vs_Et.md) — special_applied_agriculture; MDPI publisher, CC BY 4.0; accepted null.
- [AW-G03QV](docs/AW_G03QV_Cuba_Pangola_Grazing_Irrigation_Nominal_Depth.md) — special_applied_agriculture; UNAM Biblat primary journal PDF; accepted null.

### R302 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R297-R301. Hipler shared-data gauge-volume clarification does not resolve Forzini, Telkom aggregate energy and Poblete censoring are held. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01LU](docs/AW_M01LU_Hipler_Juvik_Tip_Calibration_Scope.md) — original_machine; Copernicus primary research, CC BY 4.0; accepted null.
- [AW-M02LW](docs/AW_M02LW_Telkom_Vapour_Compression_Energy_Aggregation.md) — original_machine; Universitas Telkom primary proceedings PDF; accepted null.
- [AW-M03MA](docs/AW_M03MA_Hof_Regeneration_Cycle_Mass_Boundary.md) — original_machine; NLM author abstract; ACS publisher citation; accepted null.
- [AW-M04LH](docs/AW_M04LH_Poblete_Fog_Metal_Censoring_And_Threshold.md) — original_machine; University primary dissertation and attached lab reports; accepted null.
- [AW-G03QW](docs/AW_G03QW_Laos_Rice_Awd_Range_Pairing_Boundary.md) — special_applied_agriculture; ACIAR primary final report; accepted null.
- [AW-G03QX](docs/AW_G03QX_Guadeloupe_Pangola_Irrigated_Seasonal_Biomass.md) — special_applied_agriculture; INRA primary research compilation PDF; accepted null.

### R303 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R297-R302. New Falda Verde year, CFD power unit, Eca table header/footnotes, Bangladesh water denominator and Guatemala rainy-month holds. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01LV](docs/AW_M01LV_Falda_Verde_Calendar_Capture_And_Date_Hold.md) — original_machine; Journal publisher primary field record; CC BY 4.0 indicated; accepted null.
- [AW-M02LX](docs/AW_M02LX_Its_Cfd_Power_Energy_Unit_Ambiguity.md) — original_machine; ITS primary repository abstract (indexed text, direct PDF inaccessible); accepted null.
- [AW-M03MB](docs/AW_M03MB_Gyroid_Desorption_Energy_Not_Wall_Energy.md) — original_machine; NLM author abstract, ACS publication; accepted null.
- [AW-M04LI](docs/AW_M04LI_Eca_Storage_Biofilm_Label_And_Time_Scope.md) — original_machine; UFRB primary journal research PDF; accepted null.
- [AW-G03QY](docs/AW_G03QY_Bangladesh_Rice_Water_Denominator_Reconciliation.md) — special_applied_agriculture; Bangladesh Rice Journal publisher primary field experiments; accepted null.
- [AW-G03QZ](docs/AW_G03QZ_Guatemala_Pangola_Weed_Control_Water_Confounder.md) — special_applied_agriculture; University primary thesis; accepted null.

### R304 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R297-R303. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01LW](docs/AW_M01LW_Las_Tunas_Fog_Denominator_Hold.md) — original_machine; Universidad Peruana Unión thesis abstract, handle20.500.12840/3111; accepted null.
- [AW-M02LY](docs/AW_M02LY_Pelra_Condensation_Hour_Day_Unit_Hold.md) — original_machine; Institut Teknologi Sepuluh Nopember thesis abstract; accepted null.
- [AW-M03MC](docs/AW_M03MC_Guar_Nanocellulose_Uptake_Vapor_Bound.md) — original_machine; ACS Applied Nano Materials publisher indexed abstract DOI10.1021/acsanm.5c02075; accepted null.
- [AW-M04LJ](docs/AW_M04LJ_Cimahi_Condensate_Censored_Mpn.md) — original_machine; Seminar Nasional Teknik Kimia Kejuangan, Tables2–3 pp A3-2–3; accepted null.
- [AW-G03RA](docs/AW_G03RA_Kyushu_Rice_Pot_Water_Productivity.md) — special_applied_agriculture; Agricultural Sciences 2:511–517 Table3 DOI10.4236/as.2011.24066; accepted null.
- [AW-G03RB](docs/AW_G03RB_Pangola_Regrowth_Quality_Comparator.md) — special_applied_agriculture; Asian-Australasian Journal of Animal Sciences 20(6):925–932 Table1 p927; accepted null.

### R305 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R297-R304. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01LX](docs/AW_M01LX_Catzuqui_Fog_Geometry_Economic_Hold.md) — original_machine; Escuela Politécnica Nacional environmental engineering undergraduate thesis, abstract p XIV; accepted null.
- [AW-M02LZ](docs/AW_M02LZ_Wah_Solar_Awg_Power_And_Runtime_Hold.md) — original_machine; COMSATS University Islamabad Wah engineering project outcome page; accepted null.
- [AW-M03MD](docs/AW_M03MD_Shihezi_Gel_Liquid_Recovery_Denominator.md) — original_machine; Shihezi University MSc thesis, Chapter3 Fig3-11 and §3.4; accepted null.
- [AW-M04LK](docs/AW_M04LK_Iranshahr_Water_Index_Normalization_Hold.md) — original_machine; J Adv Environ Health Res 14(1):18–25 DOI10.34172/jaehr.1420 Eq1 Tables1–4; accepted null.
- [AW-G03RC](docs/AW_G03RC_Vietnam_Rice_Irrigation_Axis_Hold.md) — special_applied_agriculture; Vietnam Journal of Agricultural Sciences 4(3):1117–1130 DOI10.31817/vjas.2021.4.3.02 pp1124 and1127 Table6 visually verified; accepted null.
- [AW-G03RD](docs/AW_G03RD_Thai_Dld_Pangola_Guidance_Water_Service.md) — special_applied_agriculture; Thai DLD forage cultivation manual pp5–6; accepted null.

### R306 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R297-R305. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01LY](docs/AW_M01LY_Ensenada_Fog_Abstract_Calendar_Hold.md) — original_machine; Universidad Autónoma de Baja California MSc thesis Table17 p110 and abstract; accepted null.
- [AW-M02MA](docs/AW_M02MA_Nandyal_Ground_Condensation_Model_Denominator.md) — original_machine; Rajeev Gandhi Memorial College of Engineering & Technology project report Table5.15 p61 and conclusion p64; accepted null.
- [AW-M03ME](docs/AW_M03ME_Feng_Hydrogel_Adsorption_Vapor_Release.md) — original_machine; ChemSusChem e202301905 DOI10.1002/cssc.202301905 abstract and pp1–3; accepted null.
- [AW-M04LL](docs/AW_M04LL_Humaita_Condensate_Ec_And_Scaling_Holds.md) — original_machine; Universidade Federal do Amazonas engineering thesis Tables4,7,9 and conclusion pp42–49; accepted null.
- [AW-G03RE](docs/AW_G03RE_Punjab_Rice_Drainage_And_Footprint_Scope.md) — special_applied_agriculture; Journal of Environmental Management 392:126915 DOI10.1016/j.jenvman.2025.126915 author abstract; accepted null.
- [AW-G03RF](docs/AW_G03RF_Suphanburi_Pangola_Bale_Service_Denominator.md) — special_applied_agriculture; DOAE district field visit report, grower-reported figures; accepted null.

### R307 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R297-R306. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01LZ](docs/AW_M01LZ_Tulua_Shade_Site_Contrast.md) — original_machine; RIAA 15(2), 131–150, DOI 10.22490/21456453.6740; accepted null.
- [AW-M02MB](docs/AW_M02MB_Petra_Endpoint_Extrapolation.md) — original_machine; Jurnal Teknik Mesin 19(1), 1–7, DOI 10.9744/jtm.19.1.1-7; accepted null.
- [AW-M03MF](docs/AW_M03MF_ANU_Cycle_Projection.md) — original_machine; RSC DOI 10.1039/d4lp00373j, Fig. 4 p.484; CC BY-NC 3.0; accepted null.
- [AW-M04LM](docs/AW_M04LM_ITENAS_AC_Analyte_Scope.md) — original_machine; ITENAS FTSP proceedings, source abstract; accepted null.
- [AW-G03RG](docs/AW_G03RG_Vietnam_AWD_Water_Productivity.md) — special_applied_agriculture; Pertanika J Trop Agric Sci 47(3), 605–619; DOI 10.47836/pjtas.47.3.02; accepted null.
- [AW-G03RH](docs/AW_G03RH_MSU_Pangola_Sprinkler_Denominator.md) — special_applied_agriculture; Thai Ministry-hosted final project report, executive summary and printed pp.21–22; accepted null.

### R308 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R307 Petra/ANU/ITENAS/MSU. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01MA](docs/AW_M01MA_Ortiz_Harp_Scale_Boundary.md) — original_machine; Universidad de los Andes thesis record 1992/74427, CC BY-ND4.0; accepted null.
- [AW-M02MC](docs/AW_M02MC_Chethana_Cutoff_Peak_Energy.md) — original_machine; AIP Conf. Proc.2943 020012; DOI10.1063/5.0183006, authors' uploaded original pp4–6 Figs3–6; accepted null.
- [AW-M03MG](docs/AW_M03MG_Wu_Encapsulation_Retention.md) — original_machine; Journal of Energy Storage, publisher abstract PII S2352152X26024254; accepted null.
- [AW-M04LN](docs/AW_M04LN_IFCE_Condensate_Extrapolation_Quality.md) — original_machine; Brazilian Journal of Irrigated Agriculture 18,123–127 DOI10.7127/rbai.v1801370 pp125–126 Table1; accepted null.
- [AW-G03RI](docs/AW_G03RI_Chira_Rice_Allocation_Productivity.md) — special_applied_agriculture; Frontiers Agronomy DOI10.3389/fagro.2026.1939924 Table3; accepted null.
- [AW-G03RJ](docs/AW_G03RJ_Pangolao_Salinity_Species_Control.md) — special_applied_agriculture; Rev. Bras. Eng. Agríc. Ambient.27(1),26–33 DOI10.1590/1807-1929/agriambi.v27n1p26-33; accepted null.

### R309 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R308 Ortiz/Chethana/Wu/IFCE/Peru/species. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01MB](docs/AW_M01MB_Chota_Mesh_Rank_Seasonality.md) — original_machine; Ciencia Nor@ndina7(2),276–285 DOI10.37518/2663-6360X2024v7n2p276 CC BY-NC4.0; accepted null.
- [AW-M02MD](docs/AW_M02MD_UTM_Indoor_Output_Quality.md) — original_machine; UTM Procedia Undergraduate Mechanical Engineering Research1 p223 original proceedings copy; official repository link unverified; accepted null.
- [AW-M03MH](docs/AW_M03MH_Parvazinia_Bead_Energy_Boundary.md) — original_machine; Separation and Purification Technology360,131096 DOI10.1016/j.seppur.2024.131096, publisher abstract and introduction; accepted null.
- [AW-M04LO](docs/AW_M04LO_Recife_Sampling_PH_Scope.md) — original_machine; Fórum Ambiental da Alta Paulista18(3),160ff, pp164–167 Table1; accepted null.
- [AW-G03RK](docs/AW_G03RK_Tolima_Rice_Season_Matched_WP.md) — special_applied_agriculture; Irrigation Science43,1615–1633 DOI10.1007/s00271-025-01025-w Figure5; accepted null.
- [AW-G03RL](docs/AW_G03RL_Nong_Khai_Existing_Pond_Baseline.md) — special_applied_agriculture; Kasetsart University Fisheries Research Bulletin35(2), 2007 surveys, methods p26/Table4 p30; accepted null.

### R310 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R309 Chota, UTM, Parvazinia, Recife, Tolima, Nong Khai. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01MC](docs/AW_M01MC_Kuntur_Wasi_Event_Denominator.md) — original_machine; UPN thesis institutional abstract 11537/23842, 2018 field study, CC BY-NC-SA2.5 Peru; accepted null.
- [AW-M02ME](docs/AW_M02ME_UTM_Outdoor_Time_Denominator.md) — original_machine; UTM Procedia Undergraduate Mechanical Engineering Research1 p222, distinct outdoor paper from R309 p223, common supervisor; original proceedings copy; accepted null.
- [AW-M03MI](docs/AW_M03MI_Li_Batch_Continuous_Scope.md) — original_machine; Nano Energy67,104255 DOI10.1016/j.nanoen.2019.104255, abstract/introduction; accepted null.
- [AW-M04LP](docs/AW_M04LP_Mato_Grosso_EC_Denominator.md) — original_machine; RCT11 (2025), Figure1 and Table1; accepted null.
- [AW-G03RM](docs/AW_G03RM_Loaiza_Rice_Season_Rank_Reversal.md) — special_applied_agriculture; Agriculture Ecosystems & Environment360,108787 DOI10.1016/j.agee.2023.108787, §3.2, Fig2, §4.1; accepted null.
- [AW-G03RN](docs/AW_G03RN_Nakhon_Phanom_Pangola_Group_Denominator.md) — special_applied_agriculture; NRCT-hosted knowledge-transfer final project report, pp60–62 and p122–123 Tables5.20–5.21; accepted null.

### R311 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R310. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01MD](docs/AW_M01MD_Cerro_Campana_Calendar_Hold.md) — original_machine; Universidad Privada del Norte thesis abstract; accepted null.
- [AW-M02MF](docs/AW_M02MF_Pmu_Early_Test_Cost_Boundary.md) — original_machine; PMU senior design report, §5.4.1 and Table 11; accepted null.
- [AW-M03MJ](docs/AW_M03MJ_Ademola_Modeled_Vapor_Arithmetic.md) — original_machine; CSME Congress paper §4.1 pp.6–7; accepted null.
- [AW-M04LQ](docs/AW_M04LQ_Panzo_Condensate_Age_Scope.md) — original_machine; UNILAB monograph Portuguese abstract and §5.3; accepted null.
- [AW-G03RO](docs/AW_G03RO_Burkina_Rice_Season_Baseline.md) — special_applied_agriculture; Agricultural Water Management DOI 10.1016/j.agwat.2024.109096; accepted null.
- [AW-G03RP](docs/AW_G03RP_Digit_Grass_Density_Hydrology.md) — special_applied_agriculture; Grass and Forage Science DOI 10.1111/gfs.12409, publisher abstract; accepted null.

### R312 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R311. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01ME](docs/AW_M01ME_Reko_Parallel_Lab_Fog.md) — original_machine; Universidad Técnica Federico Santa María project report; accepted null.
- [AW-M02MG](docs/AW_M02MG_Sathyamurthy_Tec_Day_Denominator.md) — original_machine; 9th Advances in Cleaner Production workshop abstract printed p174; accepted null.
- [AW-M03MK](docs/AW_M03MK_Herrero_Simulated_Regenerator_Boundary.md) — original_machine; UTFPR engineering thesis pp47–49; accepted null.
- [AW-M04LR](docs/AW_M04LR_Sudema_Coliform_Unit_Hold.md) — original_machine; GESTA DOI10.9771/gesta.v7i2.30779, pp168,171–172; accepted null.
- [AW-G03RQ](docs/AW_G03RQ_Ghana_Rice_Sensor_Rank_Boundary.md) — special_applied_agriculture; Tropical Agriculture DOI10.47161/TA.2026.u00027; accepted null.
- [AW-G03RR](docs/AW_G03RR_Uganda_Rice_Variety_Yield_Scope.md) — special_applied_agriculture; African Journal of Agricultural Research DOI10.5897/AJAR2025.17089 (CC BY4.0); accepted null.

### R313 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R312. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01MF](docs/AW_M01MF_Armendariz_Peak_Scale_Boundary.md) — original_machine; Universidad de las Américas thesis repository abstract; accepted null.
- [AW-M02MH](docs/AW_M02MH_Honggoputra_Peak_Target_Boundary.md) — original_machine; Petra Christian University engineering thesis abstract No.02011362/MES/2020; accepted null.
- [AW-M03ML](docs/AW_M03ML_Chen_Pv_Water_Coproduct_Boundary.md) — original_machine; Applied Energy DOI10.1016/j.apenergy.2026.129217; accepted null.
- [AW-M04LS](docs/AW_M04LS_Darmawan_Ro_Quality_Denominator.md) — original_machine; Universitas Halu Oleo journal-index author abstract, Enthalpy 11(2):87–96; accepted null.
- [AW-G03RS](docs/AW_G03RS_Tanzania_Rice_Saving_Sign_Audit.md) — special_applied_agriculture; Agronomy DOI10.3390/agronomy11081629 Table10 and Eq5 (CC BY4.0); accepted null.
- [AW-G03RT](docs/AW_G03RT_Pangola_Flume_Reliability_Scope.md) — special_applied_agriculture; Sustainability DOI10.3390/su15086580 Tables1–3 and discussion (CC BY4.0); accepted null.

### R314 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R313. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01MG](docs/AW_M01MG_Sena_Caney_Month_Rank.md) — original_machine; GIPAMA 2(1) pp64–71, Table2 and Figures5,7; accepted null.
- [AW-M02MI](docs/AW_M02MI_Oliveira_Rate_Discrepancy.md) — original_machine; Revista FT DOI10.5281/zenodo.7818003 §7.4–7.5 and conclusion; accepted null.
- [AW-M03MM](docs/AW_M03MM_Li_Aerogel_Outdoor_Recovery.md) — original_machine; Desalination DOI10.1016/j.desal.2026.121041; accepted null.
- [AW-M04LT](docs/AW_M04LT_Duarte_Storage_Control_Cost.md) — original_machine; UFERSA thesis pp37–38 Tables5–6; accepted null.
- [AW-G03RU](docs/AW_G03RU_Mwea_Soil_Denominator_Audit.md) — special_applied_agriculture; JAGST 19(1):100–117, Table6 p109; accepted null.
- [AW-G03RV](docs/AW_G03RV_Madagascar_Rice_Percolation_Scope.md) — special_applied_agriculture; Cornell thesis Table3.6 p34 and pp37–38; accepted null.

### R315 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R314. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01MH](docs/AW_M01MH_Bolivia_Fog_Area_And_Family_Denominator.md) — original_machine; UCB primary conference paper §§2.2.2,3.2,3.3, conclusions pp1196–1200; accepted null.
- [AW-M02MJ](docs/AW_M02MJ_Peru_Condensation_Cost_Microbial_Threshold.md) — original_machine; UPN primary thesis pp53–57; accepted null.
- [AW-M03MN](docs/AW_M03MN_Controlled_Condenser_Rate_Vs_Model.md) — original_machine; Results in Engineering accepted preproof doi:10.1016/j.rineng.2026.112912 abstract; accepted null.
- [AW-M04LU](docs/AW_M04LU_Air_Water_Nontarget_Reporting_Limits.md) — original_machine; Springer primary study doi:10.1007/s43832-025-00332-9 §§3.3,4.2; accepted null.
- [AW-G03RW](docs/AW_G03RW_Mwea_2009_Rice_Irrigation_Total.md) — special_applied_agriculture; CIGR primary paper Tables3–5, pp4–5; accepted null.
- [AW-G03RX](docs/AW_G03RX_Senegal_Rice_Unpaired_Range_Weed_Control.md) — special_applied_agriculture; University of Greenwich author archive abstract doi:10.1016/j.fcr.2009.12.006; accepted null.

### R316 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R315. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01MI](docs/AW_M01MI_Loja_Jute_Vs_Saran_Cost_Scope.md) — original_machine; UPS primary thesis §§5.2–5.3 pp50–52; accepted null.
- [AW-M02MK](docs/AW_M02MK_Cusco_August_Test_Cost_Modes.md) — original_machine; UNSAAC primary thesis conclusions pp167–169; accepted null.
- [AW-M03MO](docs/AW_M03MO_Mittal_Gel_Uptake_Cycle_Conflict.md) — original_machine; Scientific Reports 12:5626 doi:10.1038/s41598-022-08191-3 abstract, Fig1, Fig8; accepted null.
- [AW-M04LV](docs/AW_M04LV_India_Collection_Tank_Microbe_Scope.md) — original_machine; JWARP primary paper doi:10.4236/jwarp.2020.122006 §§2–3; accepted null.
- [AW-G03RY](docs/AW_G03RY_Kou_Valley_Total_Vs_Irrigation_Productivity.md) — special_applied_agriculture; Nutrient Cycling in Agroecosystems doi:10.1007/s10705-024-10360-x abstract, §discussion; accepted null.
- [AW-G03RZ](docs/AW_G03RZ_Arkansas_Paired_Farm_Water_Scope.md) — special_applied_agriculture; ITRC primary abstract printed pp40–41; accepted null.

### R317 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R316. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01MJ](docs/AW_M01MJ_Ayabaca_Proposed_Capacity_Vs_Observation.md) — original_machine; Peru CONCYTEC thesis abstract, Universidad Nacional de Piura; accepted null.
- [AW-M02ML](docs/AW_M02ML_Pokorny_Steady_State_Vs_Annual_Model.md) — original_machine; Energy 250:123813 doi:10.1016/j.energy.2022.123813 abstract; accepted null.
- [AW-M03MP](docs/AW_M03MP_Sun_Desorption_Time_Normalization.md) — original_machine; Advanced Materials Early View doi:10.1002/adma.75958 abstract; accepted null.
- [AW-M04LW](docs/AW_M04LW_Pixquiac_Mercury_Reporting_Boundary.md) — original_machine; TIP primary paper doi:10.1016/j.recqb.2015.09.004 Tables2–3; accepted null.
- [AW-G03SA](docs/AW_G03SA_Kharagpur_Input_Vs_Consumption.md) — special_applied_agriculture; IWA publisher full-text mirror doi:10.2166/ws.2021.068 abstract; accepted null.
- [AW-G03SB](docs/AW_G03SB_Nepal_Cultivar_And_Governance_Saving.md) — special_applied_agriculture; Food and Energy Security doi:10.1002/fes3.58 Table1; accepted null.

### R318 — independent machine and applied agricultural source gates
Four original machine source packets and two additional agricultural service packets; separate evidence and acceptance null. R163/R226 corrections, G03EK, owner ethics links and all historical discrepancy holds retained including R317. G1/G2/G4 ownership and actual qualified water/demand/lifecycle cost gates preserved.
- [AW-M01MK](docs/AW_M01MK_Lima_Area_Time_Unit_Discrepancy.md) — original_machine; UPeU primary thesis abstract, §5.1 Figs3–4, §6.1; accepted null.
- [AW-M02MM](docs/AW_M02MM_Basrah_Runtime_Day_Denominator.md) — original_machine; BJES 21:17–28 doi:10.33971/bjes.21.2.4 Tables3,4,7; accepted null.
- [AW-M03MQ](docs/AW_M03MQ_Song_Uptake_Vs_Desorption_Area_Rate.md) — original_machine; Journal of Cleaner Production doi:10.1016/j.jclepro.2024.142661 abstract; accepted null.
- [AW-M04LX](docs/AW_M04LX_Yucatan_Condensate_Acidity_Scope.md) — original_machine; UADY Ingeniería22(1) Table1 and discussion; accepted null.
- [AW-G03SC](docs/AW_G03SC_Ubon_Rd10_Irrigation_Cost_Denominator.md) — special_applied_agriculture; IRRI primary CURE demonstration chapter Table9 p130; accepted null.
- [AW-G03SD](docs/AW_G03SD_Coimbatore_Water_Efficiency_Vs_Yield.md) — special_applied_agriculture; Agriculture Update doi:10.15740/HAS/AU/12.TECHSEAR(3)2017/849-852 pp851–852; accepted null.
