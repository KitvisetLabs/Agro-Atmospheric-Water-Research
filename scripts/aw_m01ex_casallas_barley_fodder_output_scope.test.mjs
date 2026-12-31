import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ex_casallas_barley_fodder_output_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-M01EX source identity',()=>{assert.equal(d.id,'AW-M01EX');assert.equal(d.source,'https://doi.org/10.1016/j.compag.2024.108666');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M01EX arithmetic and adverse',()=>{d.reported_mL_h.forEach((v,i)=>{near(v*24/1000,d.conditional_24h_L[i]);near(v*168/1000,d.conditional_168h_L[i])});near(100*d.conditional_168h_L[0]/d.reported_assumed_water_L_kg[1],d.conditional_fraction_pct[0]);near(100*d.conditional_168h_L[1]/d.reported_assumed_water_L_kg[0],d.conditional_fraction_pct[1]);assert.equal(d.actual_measured_168h,null);assert.equal(d.actual_pangola_water_replacement,null);});
test('AW-M01EX evidence hold',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
