import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03oi_polizzotto_rice_arsenic_transport_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.envpol.2013.04.025");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.well_mean_ug_l/2,d.synthetic_half_ug_l);near(d.well_mean_ug_l*d.synthetic_equal_volume_l/1000,d.synthetic_mass_initial_mg);near(d.synthetic_half_ug_l*d.synthetic_equal_volume_l/1000,d.synthetic_half_mass_mg);assert.equal(d.actual_field_mass_removed,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
