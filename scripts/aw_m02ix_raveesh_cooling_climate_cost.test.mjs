import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ix_raveesh_cooling_climate_cost.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ir.iitd.ac.in/server/api/core/bitstreams/3f1c1730-fc07-4d3d-a276-bb1634c3f130/content#page=7");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.low_dew_sec[0]/d.hot_sec[1],d.ratio_min);near(d.low_dew_sec[1]/d.hot_sec[0],d.ratio_max);d.hot_sec.forEach((v,i)=>near(v*d.conditional_tariff_usd_kwh,d.hot_electric_only[i]));d.low_dew_sec.forEach((v,i)=>near(v*d.conditional_tariff_usd_kwh,d.low_electric_only[i]));assert.equal(d.wall_meter_series,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
