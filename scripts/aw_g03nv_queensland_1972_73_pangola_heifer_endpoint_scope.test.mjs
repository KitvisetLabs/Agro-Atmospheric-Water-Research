import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nv_queensland_1972_73_pangola_heifer_endpoint_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.dpi.qld.gov.au/id/eprint/10388/1/Annual%20Reports_QDPI_1972-1973.pdf#page=30");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.indexed_mass_kg_ha/d.indexed_period_days,d.conditional_mass_kg_ha_day);near(d.conditional_mass_kg_ha_day/d.indexed_heifer_stocking_per_ha,d.conditional_mass_kg_per_heifer_day);assert.equal(d.visual_verified,false);assert.equal(d.actual_crop_dm_kg_ha,null);assert.equal(d.actual_water_applied_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
