import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02kb_habeebullah_evaporator_monthly_model_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.desal.2008.01.025");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.model_estimated_monthly_water_kg_m2[i]/d.conditional_calendar_days[i],d.conditional_daily_kg_m2[i]);near(d.model_estimated_monthly_water_kg_m2[0]/d.model_estimated_monthly_water_kg_m2[1],d.conditional_monthly_ratio);near(d.conditional_daily_kg_m2[0]/d.conditional_daily_kg_m2[1],d.conditional_daily_ratio);assert.equal(d.actual_extra_power_kwh,null);assert.equal(d.area_definition_full_text,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
