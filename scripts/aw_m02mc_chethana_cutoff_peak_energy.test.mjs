import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02mc_chethana_cutoff_peak_energy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02MC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.researchgate.net/publication/376844798_An_investigation_of_atmospheric_water_generator%27s_performance_through_experimentation_at_various_cutoff_timings");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++){near(d.peak_meter_units[i]/d.peak_l_day[i],d.conditional_units_l[i]);near(d.conditional_units_l[i]*d.quoted_tariff_inr_unit,d.conditional_peak_electric_inr_l[i]);}assert.ok(new Set(d.peak_rh_pct).size===3);assert.equal(d.matched_weather,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
