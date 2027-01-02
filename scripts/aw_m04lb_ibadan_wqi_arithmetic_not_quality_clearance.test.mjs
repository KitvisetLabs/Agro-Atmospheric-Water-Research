import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lb_ibadan_wqi_arithmetic_not_quality_clearance.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.iosrjournals.org/iosr-jmce/papers/vol18-issue6/Ser-1/D1806012530.pdf#page=5");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.condensate_l_8h/8,d.conditional_l_h);near(d.turbidity_q*d.turbidity_weight,d.recomputed_turbidity_component);near(d.printed_wqi-d.printed_turbidity_component+d.recomputed_turbidity_component,d.conditional_recomputed_wqi);assert.equal(d.quality_pass,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
