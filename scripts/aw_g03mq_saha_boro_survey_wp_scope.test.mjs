import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mq_saha_boro_survey_wp_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://link.springer.com/article/10.1007/s44279-025-00356-8");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.wp_awd_kg_m3/d.wp_cf_kg_m3-1)*100,67.24137931034484);near(d.savings_m3_ha_range[0]*1000/d.rai_per_ha,252800);near(d.savings_m3_ha_range[1]*1000/d.rai_per_ha,818880);assert.equal(d.n_awd+d.n_conventional,80)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
