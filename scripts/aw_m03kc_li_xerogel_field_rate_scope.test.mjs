import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kc_li_xerogel_field_rate_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.desal.2026.120982");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((d.initial_rate_ratio-1)*100,77);near(d.outdoor_l_m2_day*d.stipulated_area_m2,5.98);assert.ok(d.solar_absorption_pct!==d.desorption_eff_pct)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
