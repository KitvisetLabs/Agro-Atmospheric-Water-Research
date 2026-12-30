import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03cj_yang_aerogel_outdoor_area_time_scope.json',import.meta.url),'utf8'));
test('AW-M03CJ source scope',()=>{assert.ok(d.source.startsWith('https://'));assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M03CJ calculated boundaries',()=>{assert.ok(Math.abs(d.derived_calendar_g_day-4.743076923)<1e-8);assert.ok(Math.abs(d.conditional_area_if_calendar_m2-.0092477)<1e-6);assert.equal(d.actual_device_area_m2,null);});
test('AW-M03CJ no acceptance promotion',()=>{assert.equal(d.accepted,null);});
