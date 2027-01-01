import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jh_rohman_arduino_runtime_yield_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.mercubuana.ac.id/90903/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.conditional_l_one_hour,d.best_morning_ml_h*d.reported_battery_runtime_h/1000);near(d.conditional_l_24h,d.best_morning_ml_h*24/1000);assert.equal(d.actual_day_l,null);assert.equal(d.wall_energy_kwh,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
