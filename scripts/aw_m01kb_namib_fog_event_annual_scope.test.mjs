import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kb_namib_fog_event_annual_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/projects/past-projects/namibia-early-projects");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.source_event_daily_peak_l_m2_day/d.source_annual_order_l_m2_day,d.conditional_peak_to_order_ratio);near(d.source_annual_order_l_m2_day*365,d.conditional_365_day_order_l_m2);near(d.source_event_daily_peak_l_m2_day*365,d.conditional_365_day_peak_misuse_l_m2);assert.ok(d.conditional_365_day_peak_misuse_l_m2>d.conditional_365_day_order_l_m2);assert.equal(d.actual_annual_l_m2,null);assert.equal(d.actual_operational_project_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
