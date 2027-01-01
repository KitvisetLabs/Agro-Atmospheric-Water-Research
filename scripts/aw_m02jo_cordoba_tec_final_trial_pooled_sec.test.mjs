import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jo_cordoba_tec_final_trial_pooled_sec.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.unicordoba.edu.co/bitstreams/6b0f641b-dd6c-4a0e-8315-bd4296917d28/download");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.hours.reduce((a,b)=>a+b),d.pooled_hours);near(d.energy_wh.reduce((a,b)=>a+b),d.pooled_wh);near(d.yield_ml.reduce((a,b)=>a+b),d.pooled_ml);near(d.pooled_wh/d.pooled_ml,d.pooled_sec_kwh_l);near(d.energy_wh[4]/d.yield_ml[4],d.best_trial_sec_kwh_l);assert.ok(d.best_trial_rh_pct!==d.best_trial_prose_rh_pct);assert.ok(d.table6_best_duration_h!==d.table7_best_duration_h);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
