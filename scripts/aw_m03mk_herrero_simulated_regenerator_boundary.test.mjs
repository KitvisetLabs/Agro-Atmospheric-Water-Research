import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03mk_herrero_simulated_regenerator_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03MK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://riut.utfpr.edu.br/jspui/bitstream/1/7283/1/CP_COEME_2016_2_31.pdf");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.modeled_day_l/d.target_day_l,d.modeled_target_fraction);near(d.modeled_day_l/d.model_hours,d.conditional_l_h);near((1-d.regenerator_final_w/d.regenerator_initial_w)*100,d.component_reduction_pct);assert.equal(d.measured_wall_energy,null);assert.equal(d.measured_recovered_water,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
