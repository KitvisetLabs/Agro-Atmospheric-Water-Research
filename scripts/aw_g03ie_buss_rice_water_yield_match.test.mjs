import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ie_buss_rice_water_yield_match.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.jenvman.2025.128273");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.cf_yield_mg_ha-d.ss_loss_mg_ha,7.73);near(d.mean_reduction_m3/d.cf_water_m3,1179/4914);assert.ok(Math.abs(d.mean_reduction_m3/d.cf_water_m3-d.printed_mean_saving)>.005);near((1-d.ss_saving)/(7.73/8.50),.7*8.5/7.73);assert.equal(d.volume_area_basis,null);assert.equal(d.actual_awg_increment,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
