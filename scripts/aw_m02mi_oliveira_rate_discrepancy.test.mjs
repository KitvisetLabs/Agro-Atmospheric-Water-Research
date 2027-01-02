import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02mi_oliveira_rate_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02MI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistaft.com.br/adaptacao-de-sistema-de-refrigeracao-para-obtencao-de-agua-potavel/");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.printed_component_energy_kwh/d.abstract_l_h,d.conditional_abstract_kwh_l);near(d.printed_component_energy_kwh/d.conclusion_l_h,d.conditional_conclusion_kwh_l);near(d.printed_specific_energy_kwh_l*d.tariff_brl_kwh,d.conditional_printed_sec_cost);assert.ok(d.conditional_conclusion_kwh_l>d.conditional_abstract_kwh_l);assert.equal(d.matched_period,null);assert.equal(d.raw_energy_log,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
