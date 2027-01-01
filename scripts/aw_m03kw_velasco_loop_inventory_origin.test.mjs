import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kw_velasco_loop_inventory_origin.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/EP3135365B1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_opening_water_in_loop_kg+d.synthetic_atmospheric_capture_kg-d.synthetic_closing_water_in_loop_kg-d.synthetic_losses_kg,d.synthetic_condensate_kg);near(d.synthetic_opening_water_in_loop_kg-d.synthetic_closing_water_in_loop_kg,d.synthetic_inventory_depletion_kg);near(d.synthetic_atmospheric_capture_kg-d.synthetic_losses_kg,d.synthetic_net_atmospheric_after_losses_kg);assert.equal(d.actual_origin_fraction,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
