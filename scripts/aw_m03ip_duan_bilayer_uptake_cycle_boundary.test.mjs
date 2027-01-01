import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ip_duan_bilayer_uptake_cycle_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.apsusc.2024.159884");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.lab_uptake_g_g/d.lab_absorb_h,.375);near(24/(d.lab_absorb_h+d.lab_desorb_h),4.363636363636363);near(d.outdoor_uptake_g_g_day/d.lab_uptake_g_g,3.4133333333333336);assert.equal(d.tank_recovery_g_g,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
