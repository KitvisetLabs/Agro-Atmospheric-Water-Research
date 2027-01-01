import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ji_rizky_exhaust_air_condensation_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.its.ac.id/83507/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.mean_ml_h,d.best_volume_ml/d.run_h);near(d.conditional_ml_h_per_tec,d.mean_ml_h/d.thermoelectric_count);assert.equal(d.actual_wall_energy_kwh,null);assert.equal(d.actual_free_ambient_yield,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
