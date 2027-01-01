import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jt_chavez_peltier_max_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.35429/JOIE.2019.11.3.22.28");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.max_ml/d.estimated_hours,50);near(d.max_ml/d.estimated_hours/d.pictured_cells,10);assert.equal(d.rh_pct,70)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
