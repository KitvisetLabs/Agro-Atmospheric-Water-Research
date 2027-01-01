import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jn_juliaca_tec_daily_energy_gap.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.uancv.edu.pe/items/c7a8a138-cd2c-4b3a-ad90-c5865c34e753");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.daily_ml/1000,d.daily_l);near(d.daily_ml/24,d.calendar_ml_h);near(d.daily_l*30,d.conditional_30day_l);near(1/d.daily_l,d.conditional_sec_if_one_kwh_day);assert.equal(d.wall_energy_kwh,null);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
