import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02me_utm_outdoor_time_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02ME");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://myfirstthesis.c23434.net/resources/Procedia-Sept-2019.pdf#page=239");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.day_night_total_ml[i]/d.day_night_reported_ml_h[i],d.implied_h[i]);near(d.day_night_total_ml[1]/d.day_night_total_ml[0],d.total_ratio);near(d.day_night_reported_ml_h[1]/d.day_night_reported_ml_h[0],d.rate_ratio);near(d.airflow_ml_h[1]/d.airflow_ml_h[0]-1,d.conditional_change_fraction);assert.equal(d.matched_hours,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
