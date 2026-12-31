import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04he_xu_interstitial_nitrate_rate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acs.est.4c09078");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.air_nitrate_max_ug_m3_h*d.synthetic_hours,21.6);assert.equal(100-d.no2_model_night_pct[1],21);assert.equal(100-d.no2_model_day_pct[0],43);assert.equal(d.water_nitrate_mg_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
