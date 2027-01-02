import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ll_fog_influx_drip_surface_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://onlinelibrary.wiley.com/doi/10.1002/eco.70288");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.crest_drip_approx_l_m2/d.crest_influx_up_to_l_m2,d.conditional_drip_ratio);near(d.modeled_fog_mm_year/d.modeled_share,d.conditional_total_mm_year);assert.ok(d.conditional_drip_ratio<d.reported_mean_forest_efficiency_approx);assert.equal(d.machine_tank_volume,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
