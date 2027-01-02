import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qo_faisalabad_rice_wue_inverse_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.mdpi.com/2071-1050/17/17/7712");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(100*(1-1/(1+d.cf_wue_gain_pct[i]/100)),d.conditional_inverse_water_per_kg_reduction_pct[i]);assert.equal(d.actual_crop_water_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
