import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ev_sriphirom_kalasin_water_profit_baseline.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.agwat.2023.108586");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_baseline_L*(1-d.reported_average_irrigation_saving_pct/100),d.synthetic_AWD_L);assert.notEqual(d.reported_average_irrigation_saving_pct,d.reported_annual_GHG_reduction_AWD_pct);assert.equal(d.actual_AWG_crop_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
