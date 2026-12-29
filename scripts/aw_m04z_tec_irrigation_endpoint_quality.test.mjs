import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04z_tec_irrigation_endpoint_quality.json',import.meta.url),'utf8'));
test('fresh endpoint and dry endpoint differ',()=>{const {facts:f,derived:d}=read();for(const x of f.species){assert(x.fresh_Holm<.05&&x.dry_Holm>=.05)}assert(Math.abs(d.humata_fresh_difference-d.humata_dry_difference-d.humata_fresh_minus_dry_difference)<1e-12);assert(Math.abs(d.hedera_fresh_difference-d.hedera_dry_difference-d.hedera_fresh_minus_dry_difference)<1e-12);assert(d.hedera_dry_difference<0&&d.hedera_fresh_difference>0);assert(f.significant_Holm===2&&f.endpoints===18)});
test('low EC does not qualify water and excluded samples cannot vanish',()=>{const {facts:f,derived:d,gates:g}=read();assert(d.EC_ratio<1&&d.BOD_ratio>1&&d.COD_ratio>1);assert(f.condensate_K_retained<f.quality_samples_each&&f.excluded_values===null);assert(f.microbiological_2019===null&&f.per_pot_irrigation===null);assert(Object.values(g).every(v=>v===false))});
