import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qt_cuba_pangola_seasonal_n_confounder.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://uknowledge.uky.edu/igc/1977/sess7/11/");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.n_levels*d.seasonal_timing_systems,d.conditional_factorial_cells);near(d.conditional_factorial_cells*d.replicates,d.conditional_design_units);assert.equal(d.measured_irrigation,null);assert.equal(d.actual_yield_area_basis,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
