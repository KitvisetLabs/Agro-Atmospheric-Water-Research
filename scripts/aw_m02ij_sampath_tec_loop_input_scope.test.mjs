import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ij_sampath_tec_loop_input_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1109/ICOSEC70158.2026.11735942");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.peak_ml_h/d.power_w,d.conditional_l_kwh);near(1/d.conditional_l_kwh,d.conditional_kwh_l);assert.equal(Number(d.conditional_l_kwh.toFixed(3)),d.printed_ml_wh);assert.equal(d.wall_boundary,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
