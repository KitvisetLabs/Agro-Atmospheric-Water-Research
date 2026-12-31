import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hj_chen_pangola_pot_daily_water_fresh_dry_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://wm.moa.gov.tw/files/tlri_eng/web_structure/184/A01_1.pdf#page=58");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(100*(1-d.source_daily_ml_pot[1]/d.source_daily_ml_pot[2]),d.conditional_daily_reduction_pct);near(d.source_fresh_g_pot[1]/d.source_fresh_g_pot[2],d.conditional_fresh_ratio);near(d.source_dry_g_pot_at_1000/d.source_fresh_g_pot[1],d.conditional_dry_fraction);assert.equal(d.actual_field_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
