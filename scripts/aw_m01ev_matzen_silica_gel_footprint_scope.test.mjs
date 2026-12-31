import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ev_matzen_silica_gel_footprint_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-M01EV source scope',()=>{assert.equal(d.id,'AW-M01EV');assert.equal(d.source,'https://doi.org/10.1016/j.ceja.2026.101619');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M01EV arithmetic and adverse',()=>{assert.equal(d.reported_cycles,25);d.reported_peak_by_climate_L_m2_day.forEach((v,i)=>near(v*d.reported_footprint_m2,d.conditional_L_per_device_day[i]));assert.equal(d.artificial_solar,true);assert.equal(d.actual_outdoor_yield,null);});
test('AW-M01EV unresolved acceptance',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
