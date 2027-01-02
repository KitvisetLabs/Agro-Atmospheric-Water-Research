import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ly_pelra_condensation_hour_day_unit_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.its.ac.id/79941/");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.conditional_aggregate_l_h,d.model_ml_h*d.sets_reported/1000);near(d.conditional_aggregate_l_24h,d.conditional_aggregate_l_h*24);near(d.printed_aggregate_l_h,d.conditional_aggregate_l_24h);near(d.conditional_fraction_pct,d.conditional_aggregate_l_24h/(d.crew_count*d.assumed_l_person_day)*100);near(d.conditional_fraction_pct,d.printed_demand_fraction_pct);assert.equal(d.wall_kwh,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
