import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kv_bresci_2001_wake_scale.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01KV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cms.fogquest.org/wp-content/uploads/2023/07/i-Bresci-2001-Wind-tunnel-experiments.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.source_real_panel_width_m*d.source_real_panel_height_m,d.conditional_full_area_m2);near(d.conditional_full_area_m2/d.model_length_scale**2,d.conditional_model_area_m2);near(d.source_real_panel_height_m*d.source_wind_abatement_height_multiple,d.conditional_length_equivalent_m);assert.equal(d.actual_field_spacing,null);assert.equal(d.actual_water_yield,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
