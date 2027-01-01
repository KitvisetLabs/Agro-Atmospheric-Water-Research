import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pi_bogdan_schenk_grain_mass_concentration_decoupling.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://hero.epa.gov/reference/1343665/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.synthetic_dry_1000grain_mass_g[i]/1000*d.synthetic_total_as_mg_kg,d.conditional_as_mg_per_1000[i]);near(d.conditional_as_mg_per_1000[1]/d.conditional_as_mg_per_1000[0],d.conditional_burden_ratio);assert.equal(d.actual_grain_mass,null);assert.equal(d.actual_field_arsenic,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
