import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03my_wu_rice_irrigation_cost_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3389/fpls.2026.1840297");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((1/(1-d.awd_irrigation_reduction_pct[0]/100)-1)*100,19.047619047619047);near((1/(1-d.awd_irrigation_reduction_pct[1]/100)-1)*100,17.647058823529417);near(d.stipulated_cf_m3_ha*.16*d.source_cost_cny_m3,25.6);near(d.stipulated_cf_m3_ha*.15*d.source_cost_cny_m3,24)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
