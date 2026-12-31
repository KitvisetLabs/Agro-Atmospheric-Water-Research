import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fo_mirmanto_spiral_coil_heat_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.pphmj.com/abstract/15146.htm");});
test('source arithmetic and negative controls',()=>{near(d.highest_mean_water_kg/d.window_h,.516/7);near(d.absorbed_heat_W*d.window_h/1000,.80794);near(.80794/d.highest_mean_water_kg,.80794/.516);assert.equal(d.actual_wall_SEC,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
