import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01js_cruz_santana_fog_projection.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cms.fogquest.org/projects/past-projects/dominican-republic/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.sfc_l_m2_d*365/1000,.9125);near(d.proposed_winter_l_d/d.proposed_lfc_count,140);assert.ok(d.eucaliptos_months<d.sfc_months)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
