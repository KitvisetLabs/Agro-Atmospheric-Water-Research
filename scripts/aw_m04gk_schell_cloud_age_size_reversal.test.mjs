import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gk_schell_cloud_age_size_reversal.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S1352231096002865");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_young_conc_mg_l[0]*d.synthetic_small_volume_share+d.synthetic_young_conc_mg_l[1]*(1-d.synthetic_small_volume_share),d.synthetic_young_pooled_mg_l);near(d.synthetic_aged_conc_mg_l[0]*d.synthetic_small_volume_share+d.synthetic_aged_conc_mg_l[1]*(1-d.synthetic_small_volume_share),d.synthetic_aged_pooled_mg_l);assert.ok(d.synthetic_aged_pooled_mg_l>d.synthetic_young_pooled_mg_l);assert.equal(d.actual_paired_assay,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
