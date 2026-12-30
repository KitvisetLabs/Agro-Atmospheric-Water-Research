import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ed_cattani_annualization_conflict.json',import.meta.url),'utf8'));
test('AW-M03ED source identity',()=>{assert.equal(d.id,'AW-M03ED');assert.equal(d.source,'https://doi.org/10.3390/app13053094');});
test('AW-M03ED arithmetic and adverse',()=>{assert.equal(d.conditional_active_days,365-d.annual_stop_hours/24);assert.ok(Math.abs(d.conditional_annual_l-d.source_table4_l)<20);assert.ok(d.conditional_difference>250000);});
test('AW-M03ED evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
