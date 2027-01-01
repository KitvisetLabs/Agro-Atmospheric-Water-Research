import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hq_ge_fog_size_weighting_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.scitotenv.2024.175329");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((d.synthetic_equal_initial_lwc[0]*d.large_lwc_multiplier)/(d.synthetic_equal_initial_lwc[0]*d.large_lwc_multiplier+d.synthetic_equal_initial_lwc[1]*d.small_lwc_multiplier),d.synthetic_large_fraction);assert.ok(d.large_surface_multiplier<1);assert.equal(d.accepted_assay,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
