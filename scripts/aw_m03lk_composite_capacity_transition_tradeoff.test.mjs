import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03lk_composite_capacity_transition_tradeoff.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US12472483B2/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((d.capacity_composite_l_kg_day/d.capacity_control_l_kg_day-1)*100,d.conditional_uplift_pct);near(d.lcst_composite_c-d.lcst_control_c,d.transition_difference_c);assert.ok(d.transition_difference_c>0);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
