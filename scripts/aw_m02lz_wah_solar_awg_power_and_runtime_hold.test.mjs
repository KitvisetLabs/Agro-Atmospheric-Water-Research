import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lz_wah_solar_awg_power_and_runtime_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cdc.cuiwah.edu.pk/Event/Project/6159");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.collection_gain_pct,(d.collection_high_ml/d.collection_low_ml-1)*100);near(d.reported_power_gain_pct,(d.reported_power_high_w/d.reported_power_low_w-1)*100);near(d.conditional_mass_yield_low_ml_kg,d.reported_80rh_low_ml*1000/d.initial_mass_low_g);near(d.conditional_mass_yield_high_ml_kg,d.reported_80rh_high_ml*1000/d.initial_mass_high_g);assert.equal(d.duration_h,null);assert.equal(d.wall_energy_kwh,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
