import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gr_fisak_rime_fog_ion_sum_unbalanced_sampling.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.17221/1406-SWR");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fog_samples/d.rime_samples,d.sample_count_ratio);near(d.rime_sum_mean_mg_l/d.fog_sum_mean_mg_l,d.ratio);near(1-d.ratio,d.relative_reduction);near(Math.round(d.rime_ca_mg_l/d.fog_ca_mg_l*100)/100,d.printed_rime_fog_ca_ratio);assert.ok(d.rime_ca_mg_l<d.fog_ca_mg_l);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
