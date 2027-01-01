import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ik_zhang_mof_hydrogel_cycle_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/anie.5095501");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.sat_g_g*d.attained_frac,d.conditional_capture_g_g);near(d.conditional_capture_g_g*d.release_frac,d.conditional_release_g_g);near(d.outdoor_g_g_day/d.lab_g_g_day,d.conditional_outdoor_ratio);assert.equal(d.qualified_tank,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
