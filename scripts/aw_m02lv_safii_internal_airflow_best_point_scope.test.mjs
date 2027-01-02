import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lv_safii_internal_airflow_best_point_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://journal.unnes.ac.id/nju/sainteknol/article/view/15135");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near((d.b_ml_h-d.a_ml_h)/d.a_ml_h,d.conditional_gain);near(d.a_ml_h*24/1000,d.conditional_gross_l_day[0]);near(d.b_ml_h*24/1000,d.conditional_gross_l_day[1]);assert.ok(d.a_air_l_min!==d.b_air_l_min);assert.equal(d.airflow_matched,false);assert.equal(d.wall_kwh,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
