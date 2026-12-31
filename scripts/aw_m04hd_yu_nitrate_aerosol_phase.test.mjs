import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hd_yu_nitrate_aerosol_phase.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.apgeochem.2023.105721");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.PM_nitrate_ug_m3[1]-d.PM_nitrate_ug_m3[0],10.8);near(d.PM_nitrate_ug_m3[1]/d.PM_nitrate_ug_m3[0],2.03846153846);assert.equal(d.fog_samples*d.fog_interval_h,108);assert.equal(d.pm_samples*d.pm_interval_h,264);assert.equal(d.water_nitrate_mg_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
