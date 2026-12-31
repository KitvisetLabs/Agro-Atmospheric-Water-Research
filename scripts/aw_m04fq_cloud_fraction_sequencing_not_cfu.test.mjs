import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fq_cloud_fraction_sequencing_not_cfu.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.4209/aaqr.2016.11.0493");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.ammonium_small_sets/d.ion_sets,16/17);near(d.sulfate_stage2_max_sets/d.ion_sets,12/17);near(d.genera_read_share_pct.reduce((a,b)=>a+b,0),68.9);assert.notEqual(d.LEfSe_per_category,d.ion_sets);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
