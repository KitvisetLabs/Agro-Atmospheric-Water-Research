import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jd_ettimadai_impaction_model_unit_audit.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.17485/ijst/2015/v8i28/87123");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.conditional_lwc_g_m3*d.area_m2*d.wind_m_s*d.eta[0]*86400/1000,d.conditional_continuous_l_day[0]);near(d.conditional_lwc_g_m3*d.area_m2*d.wind_m_s*d.eta[1]*86400/1000,d.conditional_continuous_l_day[1]);assert.ok(d.reported_model_l_day>=d.conditional_continuous_l_day[0]&&d.reported_model_l_day<=d.conditional_continuous_l_day[1]);assert.equal(d.actual_duration_h,null);assert.equal(d.measured_tank_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
