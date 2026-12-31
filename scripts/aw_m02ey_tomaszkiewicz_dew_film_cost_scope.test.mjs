import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ey_tomaszkiewicz_dew_film_cost_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-M02EY source identity',()=>{assert.equal(d.id,'AW-M02EY');assert.equal(d.source,'https://doi.org/10.1016/j.agrformet.2016.09.009');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M02EY arithmetic and adverse',()=>{near(1000/d.reported_condenser_m2_per_annual_m3,d.conditional_gross_L_m2_year);near(d.reported_petb_USD_m2_approx/(d.reported_petb_service_months_approx/12),d.conditional_yearly_flat_film_USD_m2);near(d.conditional_yearly_flat_film_USD_m2/d.conditional_gross_L_m2_year,d.conditional_film_only_USD_raw_L);assert.equal(d.actual_ldpe_service_years,null);assert.equal(d.actual_whole_energy_kWh_L,null);assert.equal(d.actual_lcow,null);});
test('AW-M02EY evidence hold',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
