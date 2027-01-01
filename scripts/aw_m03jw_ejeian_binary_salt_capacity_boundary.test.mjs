import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jw_ejeian_binary_salt_capacity_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S1359431120311807");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.prototype_water_g_g/d.maximum_uptake_g_g,d.conditional_cross_scope_ratio);near(d.reported_volumetric_uptake_g_cm3/d.maximum_uptake_g_g,d.conditional_density_g_cm3);assert.equal(d.prototype_max_rh_pct,35);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
