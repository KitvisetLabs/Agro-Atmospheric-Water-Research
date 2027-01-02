import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lj_stratofog_collector_interval_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://acp.copernicus.org/articles/26/17709/2026/");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.source_collection_l_m2_interval*60/d.source_interval_min,d.conditional_hour_equivalent_l_m2);near(d.source_night_surface_mm,d.source_night_surface_l_m2);assert.equal(d.separate_instrument_distance_km,1);assert.equal(d.actual_daily_yield_l_m2,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
