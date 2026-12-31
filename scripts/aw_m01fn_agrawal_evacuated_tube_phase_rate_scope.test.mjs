import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fn_agrawal_evacuated_tube_phase_rate_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S135943112301116X");});
test('source arithmetic and negative controls',()=>{near(d.peak_L_day/d.case_bed_kg,.1065);near(d.peak_L_day/d.collector_m2,2.13/8.46);near(d.regeneration_kg_h/d.adsorption_kg_h,.461/.592);near(d.peak_L_day/d.regeneration_kg_h,2.13/.461);assert.equal(d.accepted_harvest,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
