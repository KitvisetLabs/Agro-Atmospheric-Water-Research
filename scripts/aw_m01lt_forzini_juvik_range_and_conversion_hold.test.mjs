import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lt_forzini_juvik_range_and_conversion_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://flore.unifi.it/retrieve/a4371492-e757-4979-8b02-0c04538aa5da/PhD_Thesis_E._Forzini_Final.pdf");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.mean_mm.vogelfederberg-d.abstract_max_mm,d.range_discrepancy_mm);near(d.eq_area_gauge_cm2/d.eq_area_projected_cm2*10,d.printed_equation_factor);near(d.mean_mm.vogelfederberg*d.printed_equation_factor,d.printed_equation_vogelfederberg_l_m2_y);assert.ok(Math.abs(d.table_vogelfederberg_estimated_l_m2_y-d.printed_equation_vogelfederberg_l_m2_y)>900);assert.equal(d.qualified_capture_l,null);assert.ok(d.stations_with_gaps<d.stations);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
