import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03he_liu_fam_z05_simulated_moisture_not_product.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0360544221032060");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.modeled_mrc_g_kg*d.synthetic_matched_air_kg/1000,d.conditional_removed_kg);near(d.conditional_removed_kg*d.synthetic_capture_fraction,d.conditional_captured_kg);assert.equal(d.actual_collected_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
