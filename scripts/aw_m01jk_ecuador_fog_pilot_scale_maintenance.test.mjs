import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jk_ecuador_fog_pilot_scale_maintenance.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2015/08/Conf_2001_Hendersen_FWC_for_Rural_Poor.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.large_n*d.large_each_m2,d.large_mesh_m2);near(d.large_mesh_m2*d.sfc_mean_l_m2_day,d.conditional_gross_l_day);near(d.reservoir_l/d.conditional_gross_l_day,d.conditional_storage_days);assert.equal(d.actual_annual_l,null);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
