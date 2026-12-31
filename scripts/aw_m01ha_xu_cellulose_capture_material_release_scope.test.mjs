import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ha_xu_cellulose_capture_material_release_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubs.acs.org/doi/10.1021/acssuschemeng.8b03247");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.source_rate_mg_cm2_h*10000/1e6,d.conditional_rate_kg_m2_h);near(d.source_rate_mg_cm2_h*d.synthetic_area_cm2/1000,d.conditional_g_h);near(d.conditional_g_h*d.synthetic_quality_fraction,d.conditional_qualified_g_h);assert.equal(d.actual_material_release,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
