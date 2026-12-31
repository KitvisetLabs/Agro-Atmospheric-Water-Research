import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hn_nibert_cloud_ca_time_and_metals.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.5194/acp-26-6489-2026");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((d.ca_start_umol_l-d.ca_end_umol_l)/d.ca_start_umol_l,d.ca_decline_fraction);near(d.pb_max_nmol_l*d.pb_mass_g_mol/1000,d.pb_ug_l);assert.equal(d.trace_metals_target-d.below_detection_count,20);assert.equal(d.full_water_qualification,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
