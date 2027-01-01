import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03la_shahriari_2020_absorbent_carryover.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US10703645B2/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_hydrated_solution_kg-d.synthetic_regenerated_solution_kg,d.synthetic_separation_stream_kg);near(d.synthetic_separation_stream_kg-d.synthetic_separation_nonwater_kg,d.synthetic_separation_water_kg);near(d.synthetic_condensate_kg/d.synthetic_separation_water_kg,d.synthetic_raw_condensate_fraction);assert.ok(d.synthetic_condensate_kg/d.synthetic_separation_stream_kg<d.synthetic_raw_condensate_fraction);assert.equal(d.actual_solute_carryover,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
