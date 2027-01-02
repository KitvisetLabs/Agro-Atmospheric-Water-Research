import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01mk_lima_area_time_unit_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01MK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.upeu.edu.pe/server/api/core/bitstreams/d5a9ba8f-1592-4e21-b292-fca3f6284145/content");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.hex_printed_l_year[i]-d.standard_printed_l_year[i],d.numeric_hex_minus_sfc[i]);assert.ok(d.abstract_window!==d.results_window);assert.ok(d.figure_axis!==d.source_prose_unit);assert.ok(d.peak_hex_l_m2_d[0]>d.peak_hex_l_m2_d[1]);assert.equal(d.annual_integral,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
