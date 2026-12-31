import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fa_kanooni_fog_day_calendar_denominator_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.2166/ws.2023.217");});
test('source-scope arithmetic and controls',()=>{near(d.collected_mixed_L/d.fog_days,d.conditional_fog_day_L_m2);near(d.collected_mixed_L/d.period_days,d.conditional_calendar_day_L_m2);near(d.fog_days/d.period_days,d.conditional_fog_day_fraction);near(d.october_collected_L/d.collected_mixed_L,d.conditional_october_fraction);assert.equal(d.actual_pure_fog_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
