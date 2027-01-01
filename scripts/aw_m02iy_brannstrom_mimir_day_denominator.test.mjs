import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02iy_brannstrom_mimir_day_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.diva-portal.org/smash/get/diva2%3A1021711/FULLTEXT01.pdf");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_power_kw*d.day_assumption_h/d.reported_l,d.conditional_day_sec);near(d.conditional_day_sec*d.tariff_usd_kwh,d.conditional_day_cost);near(d.reported_power_kw*d.test_h/d.reported_l,d.conditional_run_sec);near(d.conditional_run_sec*d.tariff_usd_kwh,d.conditional_run_cost);assert.ok(Math.abs(d.conditional_day_cost-d.reported_estimated_cost_usd_l)<.002);assert.equal(d.confirmed_test_volume_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
