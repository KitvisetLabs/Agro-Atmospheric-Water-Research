import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ew_scalize_condensate_hpc_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04EW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1515/eng-2018-0031");});
test('source arithmetic and negative controls',()=>{near(d.mean_L_h*d.hypothetical_hours,d.conditional_day_L);near(d.conditional_day_L-d.lab_daily_upper_L,d.conditional_surplus_lower_L);near(d.hpc_samples_per_type/d.samples_per_water_type,d.conditional_hpc_fraction);assert.equal(d.actual_qualified_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
