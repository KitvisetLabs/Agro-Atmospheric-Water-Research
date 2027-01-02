import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03mj_ademola_modeled_vapor_arithmetic.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03MJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://librarydocs.vre3.upei.ca/islandora/object/csme2020%3A159/datastream/PDF/download/csme2020%3A159.pdf");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near((d.humidity_in-d.humidity_out)*d.mass_flow_kg_s*d.seconds,d.recomputed_kg_h);near(d.printed_kg_h*2,d.printed_two_h_kg);near(d.recomputed_kg_h*2,d.recomputed_two_h_kg);assert.ok(Math.abs(d.printed_kg_h-d.recomputed_kg_h)>.09);assert.equal(d.recovered_liquid_kg,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
