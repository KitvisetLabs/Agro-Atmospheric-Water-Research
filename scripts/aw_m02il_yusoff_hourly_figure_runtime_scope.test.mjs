import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02il_yusoff_hourly_figure_runtime_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1007/978-3-030-92964-0_22");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const sum=d.figure_approx_ml.reduce((a,b)=>a+b,0);assert.equal(sum,d.conditional_total_ml);near(sum/d.elapsed_h,79/11);assert.equal(d.figure_approx_ml.length,d.elapsed_h+1);assert.equal(d.energy_meter,null);assert.equal(d.finished_water_quality,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
