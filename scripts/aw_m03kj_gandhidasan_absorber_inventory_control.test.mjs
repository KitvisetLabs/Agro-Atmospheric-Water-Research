import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kj_gandhidasan_absorber_inventory_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ideas.repec.org/a/eee/renene/v9y1996i1p745-748.html");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.synthetic_start_water_kg+d.synthetic_absorbed_kg,d.synthetic_end_water_kg);near(d.synthetic_end_water_kg-d.synthetic_regenerated_kg,d.synthetic_remaining_water_kg);near((d.synthetic_regenerated_kg-d.synthetic_loss_kg)/d.synthetic_absorbed_kg,d.synthetic_absorption_fraction_collected);assert.equal(d.actual_tank_water_kg,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
