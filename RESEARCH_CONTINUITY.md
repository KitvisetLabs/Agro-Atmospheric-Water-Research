# Owner research continuity — 2026-12-30 ICT

Research owner: Kanutsanan Pongpanna. Status: IN_PROGRESS. This is the common foundation and project-specific handoff authorized by the owner, not a claim of completed research. Existing canonical scope, lanes and source-specific rights remain unchanged.

## Pure disciplines / รากฐานการวิจัย
- Mathematics: definitions, proofs, units, identifiability, uncertainty and counterexamples.
- Physics: observed quantities, conservation, energy/mass accounting, scale and independent verification.
- Chemistry: composition, transformations, materials and analytical limits.
- Biology: living systems, ecology, health and ethical sampling limits.
- Social science: institutions, history, governance, human agency and non-coercion.
- Economics and monetary science: incentives, actual paid costs, claims versus settlement, distribution and opportunity costs.
- Psychology: validated constructs, voluntary measurement, biases, no personal profiling or grading of spiritual worth.
- Ancient scriptures and occult traditions: edition-specific textual, historical, cultural and philosophical inquiry; identify belief, metaphor and hypothesis separately. Abhidhamma conditional inquiry: examine dependencies, negative controls and revise conclusions without treating doctrine as empirical causality. Never use a spiritual hypothesis to justify control of another person.
- Record when a discipline is not relevant to an specific question; do not force a connection.

## Canonical project scope
Machine-first minimum lifetime cost per accepted usable litre for farmers; all eight lanes include fog/dew, sorption, active condensation, materials, solar/heat/hybrids, new mechanisms and quality. Weather is input only. Reject unmatched gross yield, free inputs and unverified water safety. Follow [owner machine-first scope](docs/OWNER_SCOPE_MACHINE_FIRST.md).

## Latest AI release intake / การติดตามโมเดล
As of 30 Dec 2026, official candidate sources (not exhaustive, no local inference yet):
- [NVIDIA Nemotron 3.5 Super VL BF16](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16), [NVFP4](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-NVFP4), model card OpenMDW-1.1; exact checkpoint terms/revision and hardware gate before use.
- [Alibaba/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) Apache-2.0 card, 4 Dec release and 7 Dec MTP update; active parameter count is not total memory. [Qwen collection](https://huggingface.co/Qwen) follow text, coder, image, speech, embedding and multimodal family variants; check exact weights/terms.
- [DeepSeek-V4.1-Flash-1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) MIT card; full runtime, resource and quality gates distinct from upstream benchmark.
- [Wan2.2](https://github.com/Wan-Video/Wan2.2), [license](https://github.com/Wan-Video/Wan2.2/blob/main/LICENSE.txt) Apache-2.0 source, text/image/audio to video variants; check exact checkpoint and dependencies. Do not equate hosted Wan release with open weights.
- Track official [NVIDIA](https://huggingface.co/nvidia), [Alibaba/Qwen](https://huggingface.co/Qwen), [DeepSeek](https://huggingface.co/deepseek-ai), [Wan releases](https://github.com/Wan-Video/Wan2.2/releases) and upstream model cards; add family-wide candidates after verifying current release/revision/licence. Distinguish open weights and open source, hosted-only, gated and noncommercial restrictions. No weights copied, no deployment, no claim of exhaustive current versions. Read the [Kitviset pinned model registry](https://github.com/KitvisetLabs/Kitviset-AI-App/blob/6ef30acde7b67e4358ae9260d7440dcdc11fe788/docs/model-registry/open-model-registry-2026-12-30.json) and [UQPU pinned model registry](https://github.com/KitvisetLabs/UQPU-GPU-Replacement-Research/blob/0c57d215520371859e613520705f0d5ffdcbc6f6/docs/model-registry/open-model-registry-2026-12-30.json): 46 curated official rows, 37 full observed revisions, 9 abbreviated, none unresolved, 12 official code repo heads; exact license/revision eligibility before use.
- Use relevant OCR/VLM and multilingual retrieval only to audit primary measurements, table extraction, water-quality and uncertainty review. Use transparent math/physical/chemical/biological methods and non-AI baseline. Test synthetic/public reports on exact values and abstentions; no model-produced lab measurements or operational automation.

## Handoff and continuing method
Start from README, canonical project charter and task board. For each question, define falsifiable claim, primary paper/model card/edition URL and exact revision, rights, baseline, measurement protocol, uncertainty, negative controls and conditions that overturn the conclusion. Check math/physics/chemistry/biology/psychology/social/economic advances using publisher/author primary source, DOI, errata/retraction status and independent replications; record preprint as such. Public research summaries only; private chat, sensitive or unreviewed data excluded. Provide reproducible scripts and pinned dataset versions with expected values and actual outputs; never fabricate data or count proposal as completed experiment. Use non-force commits, readback and CI. Every commit carries the exact owner trailer, not an impersonated author or cryptographic signature. Reopen explicit open questions and document blocked or missing evidence. 
