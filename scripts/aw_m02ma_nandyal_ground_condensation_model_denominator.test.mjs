import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ma_nandyal_ground_condensation_model_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02MA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.rgmcet.edu.in/NBA/CE/Project%20Reports/2018-19_Extraction%20of%20Water%20from%20Atmosphere.pdf");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.actual_trial_l.reduce((a,b)=>a+b),d.trial_sum_l);near(d.reported_model_values.reduce((a,b)=>a+b),d.model_sum);assert.ok(Math.abs(d.reported_model_values[0]/1000-d.reported_humidity_ratio[0])<.00005);assert.equal(d.throughput_air_m3,null);assert.equal(d.energy_kwh,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
