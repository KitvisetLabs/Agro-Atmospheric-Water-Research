import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02iz_phan_vietnam_window_sec.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.54644/jte.2025.1966");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.energy_kwh/d.water_l,d.sec_kwh_l);near(d.water_l/d.source_window_h,d.mean_l_h);near(d.energy_kwh/d.source_window_h,d.mean_kw);near(d.sec_kwh_l*d.illustrative_usd_kwh,d.conditional_energy_usd_l);assert.equal(d.actual_full_day,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
