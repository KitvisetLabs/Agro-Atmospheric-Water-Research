import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jc_marzol_fog_peak_vs_season.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/S0169-8095(02)00095-9");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.peak_day_l_m2/d.high_alt_winter_spring_l_m2_day,d.unpaired_peak_day_vs_season_ratio);near(d.peak_hour_l_m2*24,d.conditional_peak_hour_24h);assert.equal(d.actual_peak_hour_duration,null);assert.equal(d.local_supply,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
