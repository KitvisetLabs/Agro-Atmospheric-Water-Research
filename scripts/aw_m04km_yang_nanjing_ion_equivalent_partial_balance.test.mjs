import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04km_yang_nanjing_ion_equivalent_partial_balance.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://hero.epa.gov/reference/2008249/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.three_ion_meq_l.reduce((a,b)=>a+b,0),d.conditional_sum_meq_l);near(d.source_tic_meq_l-d.conditional_sum_meq_l,d.conditional_residual_meq_l);near(d.conditional_sum_meq_l/d.source_tic_meq_l,d.conditional_fraction);assert.ok(d.fog_samples>d.fog_events);assert.equal(d.actual_charge_balance,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
