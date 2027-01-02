import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02mg_sathyamurthy_tec_day_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02MG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://iris.unive.it/bitstream/10278/3726942/2/proceedings_9th.pdf#page=175");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.reported_ml_h*d.experiment_hours/1000,d.conditional_l_12h);near(d.reported_ml_h*24/1000,d.conditional_l_24h);assert.ok(d.reported_average_l_day>d.conditional_l_12h);assert.equal(d.matched_daily_history,null);assert.equal(d.wall_energy,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
