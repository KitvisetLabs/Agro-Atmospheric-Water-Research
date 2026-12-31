import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fs_dhamodharan_condensate_competing_use.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.applthermaleng.2023.121492");});
test('source arithmetic and negative controls',()=>{near(d.gross_L_h/d.thermal_capacity_kW,d.thermal_ratio);assert.equal(100*(1-d.reported_energy_saving_pct/100),65);assert.equal(d.actual_wall_kWh,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
