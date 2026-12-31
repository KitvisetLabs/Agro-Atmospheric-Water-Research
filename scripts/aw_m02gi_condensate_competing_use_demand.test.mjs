import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gi_condensate_competing_use_demand.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.17271/2318847286520202588");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.estimated_capture_m3_month*d.combined_demand_fraction,24.0944);near(d.estimated_capture_m3_month*(1-d.combined_demand_fraction),8.4656);near(d.estimated_capture_m3_month/d.units,32.56/124);assert.equal(d.annual_floor_cleaning_saving_BRL,1500);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
