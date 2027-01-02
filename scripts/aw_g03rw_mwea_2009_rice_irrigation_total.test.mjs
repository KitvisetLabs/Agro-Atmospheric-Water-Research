import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rw_mwea_2009_rice_irrigation_total.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.nrf.go.ke/server/api/core/bitstreams/db16a36e-b99b-4fae-9bbc-42d40cb49981/content#page=5");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.cf_irrig_m3+d.rain_m3,d.cf_total_m3);near(d.sri_irrig_m3+d.rain_m3,d.sri_total_m3);near(100*(d.cf_irrig_m3-d.sri_irrig_m3)/d.cf_irrig_m3,d.irrig_saving_pct);near(100*(d.cf_total_m3-d.sri_total_m3)/d.cf_total_m3,d.total_saving_pct);assert.ok(d.total_saving_pct<d.irrig_saving_pct);assert.ok(d.source_crop_period!==d.source_rain_window);assert.equal(d.matched_new_field,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
