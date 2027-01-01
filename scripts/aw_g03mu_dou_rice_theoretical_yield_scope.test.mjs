import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mu_dou_rice_theoretical_yield_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3390/agronomy15102372");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.la_theoretical_t_ha[0]-d.ck_theoretical_t_ha[0])*160,112);near((d.la_theoretical_t_ha[1]-d.ck_theoretical_t_ha[1])*160,128);near((1-9.5/10.2)*100,6.862745098039215);near((1-9/9.8)*100,8.163265306122447)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
