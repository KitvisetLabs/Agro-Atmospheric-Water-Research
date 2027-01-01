import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03oh_jamaica_appraisal_pangola_irrigation_context.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://documents1.worldbank.org/curated/en/123541468039010687/pdf/multi-page.pdf#page=61");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.source_irrigated_commercial_AU_acre.forEach((v,i)=>near(v*1600/d.m2_acre,d.conditional_irrigated_AU_rai[i]));assert.equal(d.actual_crop_water_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
