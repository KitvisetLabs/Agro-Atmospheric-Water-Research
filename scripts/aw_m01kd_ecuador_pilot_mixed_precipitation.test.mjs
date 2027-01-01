import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kd_ecuador_pilot_mixed_precipitation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/projects/past-projects/ecuador-early-projects");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.machalilla_units+d.celica_units+d.pululahua_units,d.total_pilot_units);assert.equal(d.machalilla_units*d.calendar_windows_inclusive_months[0]+d.celica_units*d.calendar_windows_inclusive_months[1]+d.pululahua_units*d.calendar_windows_inclusive_months[2],d.conditional_nominal_collector_months);assert.equal(d.actual_complete_collector_months,null);assert.equal(d.fog_only_water,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
