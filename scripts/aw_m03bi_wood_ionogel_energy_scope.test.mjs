import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bi_wood_ionogel_energy_scope.json',import.meta.url),'utf8'));
test('solar absorbing area is not land area',()=>{const d=read();assert(Math.abs((d.reportedDailyG/1000)/d.solarAreaDailyL-.02000840336)<1e-9);assert(d.actualTotalArea===null)});test('synthetic night energy denominator',()=>{const d=read();const netL=d.reportedDailyG/1000;assert(Math.abs(.02/netL-.4200)<.001);assert(Math.abs(.10/netL-2.1)<.001)});test('unknown useful water and energy',()=>{const d=read();assert(d.actualNightEnergy===null&&d.actualQuality===null);assert(d.sorptionEquilibriumHours===3)})
