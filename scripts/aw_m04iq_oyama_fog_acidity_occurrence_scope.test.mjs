import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04iq_oyama_fog_acidity_occurrence_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1023/A:1013867620159");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.summit_fog_fraction*24,d.conditional_hours_day);near(10**d.approx_fog_rain_ph_difference,d.conditional_activity_ratio);near(10**(-d.reported_min_ph),d.conditional_min_activity);assert.equal(d.actual_fog_yield,null);assert.equal(d.actual_tank_ph,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
