import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ge_condensate_census_unit_hours.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://iopscience.iop.org/article/10.1088/1757-899X/737/1/012177/pdf#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.building_counts.reduce((a,b)=>a+b,0),164);assert.equal(d.building_counts.reduce((a,b,i)=>a+b*d.units_per_building[i],0),d.calculated_units);assert.equal(d.calculated_units-d.printed_units,3);assert.equal(d.building_counts.reduce((a,b,i)=>a+b*d.units_per_building[i]*d.runtime_hours[i],0),d.calculated_unit_hours);assert.equal(d.row_volumes_L.reduce((a,b)=>a+b,0),d.printed_total_L);near(d.printed_total_L/d.calculated_unit_hours,2);assert.equal(d.actual_metered_aggregate_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
