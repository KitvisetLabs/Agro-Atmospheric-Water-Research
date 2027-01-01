import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ld_fog_sampler_capture_upper_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://fogquest.org/wp-content/uploads/2024/02/m-Jacob-et-al-1984-Fogwater-Collector.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.typical_lwc_g_m3*d.sampling_flow_m3_min*d.fictional_duration_min,d.air_water_upper_g);near(d.analysis_min_ml/d.air_water_upper_g,d.conditional_capture_fraction);near(d.median_size_cut_um*d.size_cut_uncertainty,2);assert.ok(d.conditional_capture_fraction!==.5);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
