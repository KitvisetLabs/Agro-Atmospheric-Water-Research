import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02iv_kholodkov_solar_cooling_efficiency.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://journals.uran.ua/eejet/article/view/133643");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_prospective_efficiency_pct-d.reported_base_efficiency_pct,d.delta_percentage_points);near(d.reported_prospective_efficiency_pct/d.reported_base_efficiency_pct,d.conditional_efficiency_ratio);near(d.reported_base_efficiency_pct/d.reported_prospective_efficiency_pct,d.conditional_energy_ratio);assert.equal(d.actual_liter_sec,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
