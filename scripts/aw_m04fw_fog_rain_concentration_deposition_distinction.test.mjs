import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fw_fog_rain_concentration_deposition_distinction.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://link.springer.com/article/10.1007/s11270-007-9483-0");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(13*15,d.synthetic_equal_species_volume_ratio);assert.notEqual(d.synthetic_equal_species_volume_ratio,13/15);near(d.positive_flux_mg_m2_s*3600/1e6,d.positive_flux_kg_m2_h);near(d.negative_flux_mg_m2_s*3600/1e6,d.negative_flux_kg_m2_h);assert.equal(d.actual_collectable_water,null);assert.equal(d.actual_cleared_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
