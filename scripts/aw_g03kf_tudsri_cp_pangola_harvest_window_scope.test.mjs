import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kf_tudsri_cp_pangola_harvest_window_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li01.tci-thaijo.org/index.php/anres/article/view/240575");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.interval_days.length*d.cut_height_cm.length,8);assert.equal(d.synthetic_window_days/d.interval_days[0],2);assert.equal(d.synthetic_window_days/d.interval_days[1],1);assert.equal(d.components.length,3);assert.equal(d.actual_applied_water_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
