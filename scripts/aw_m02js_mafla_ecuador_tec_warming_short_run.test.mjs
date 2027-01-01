import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02js_mafla_ecuador_tec_warming_short_run.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://bibdigital.epn.edu.ec/bitstream/15000/24359/1/CD%2013278.pdf");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.measured_ml/d.run_hours,d.conditional_rate_ml_h);near(d.cold_side_warming_h/d.run_hours,.4);assert.ok(d.initial_drop_observation_h<d.cold_side_warming_h);assert.equal(d.wall_kwh,null);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
