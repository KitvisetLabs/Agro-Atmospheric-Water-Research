import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pq_rice_tissue_concentration_range_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://abdn.elsevierpure.com/en/publications/effects-of-arsenic-contaminated-irrigation-water-on-growth-yield-/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.straw_as_ug_g[0]/d.grain_as_ug_g[1],d.conditional_unpaired_ratio_min);near(d.straw_as_ug_g[1]/d.grain_as_ug_g[0],d.conditional_unpaired_ratio_max);assert.equal(d.paired_actual,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
