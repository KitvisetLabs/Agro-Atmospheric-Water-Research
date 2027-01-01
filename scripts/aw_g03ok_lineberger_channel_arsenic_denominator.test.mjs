import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ok_lineberger_channel_arsenic_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://acsess.onlinelibrary.wiley.com/doi/10.2134/jeq2013.05.0191");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.approx_removed_mass_ratio_wide/d.width_ratio,1);near(d.approx_removed_mass_ratio_winding/(d.winding_length_m/d.control_length_m),d.conditional_mass_per_length_ratio);assert.equal(d.actual_removed_mass,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
