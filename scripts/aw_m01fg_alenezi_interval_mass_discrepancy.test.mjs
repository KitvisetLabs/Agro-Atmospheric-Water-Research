import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fg_alenezi_interval_mass_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.5916/jkosme.2018.42.5.358");});
test('source arithmetic and negative controls',()=>{assert.equal(d.interval_g.reduce((a,b)=>a+b,0),d.interval_sum_g);assert.equal(d.two_h_count*2,d.elapsed_h);near(d.interval_sum_g/d.elapsed_h,d.mean_g_h);near(d.peak_interval_g/2,d.peak_g_h);near(d.approx_W*d.elapsed_h/1000,d.conditional_kWh);assert.equal(d.interval_sum_g-d.abstract_g,3);assert.equal(d.solar_operation_verified,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
