import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lp_mato_grosso_ec_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revista.ufrr.br/rct/pt_BR/article/download/8430/4243");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.ec_us_cm[1]/d.ec_us_cm[0],d.ec_b_vs_a_ratio);near(d.ec_b_vs_a_ratio-1,d.ec_b_vs_a_increase_fraction);near(1-d.ec_us_cm[0]/d.ec_us_cm[1],d.ec_a_relative_deficit);near(d.hardness_mg_l[0]/d.hardness_mg_l[1]-1,d.hardness_a_vs_b_increase);assert.ok(d.ec_b_vs_a_increase_fraction>d.printed_ec_increase_fraction);assert.equal(d.microbiological_clearance,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
