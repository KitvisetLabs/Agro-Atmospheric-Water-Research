import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03sa_kharagpur_input_vs_consumption.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03SA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.researchgate.net/publication/350001590_Consumptive_water_footprints_water_use_efficiencies_and_productivities_of_rice_under_alternate_wetting_and_drying_for_Kharagpur_West_Bengal_India");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){for(let j=0;j<2;j++)near(d.conditional_baseline_mm*d.input_reduction_pct[i][j]/100,d.conditional_saved_input_l_m2[i][j]);assert.ok(d.et_reduction_approx_pct[i]<d.input_reduction_pct[i][0]);}assert.equal(d.actual_setpoint,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
