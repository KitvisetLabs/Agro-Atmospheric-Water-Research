import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fz_kumar_three_day_solar_gel_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.matpr.2020.12.506");});
test('source arithmetic and negative controls',()=>{near(d.gross_L_day*1000/d.reported_mL_kg_day,d.conditional_implied_silica_kg);near(d.gross_L_day*d.test_days,d.conditional_three_day_L);assert.equal(d.actual_power_and_lifetime,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
