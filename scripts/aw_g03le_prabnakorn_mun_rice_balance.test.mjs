import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03le_prabnakorn_mun_rice_balance.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.icid.org/wif2_full_papers/wif2_w.2.2.24.pdf#page=9");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{const groups=[d.rain_mm,d.effective_rain_mm,d.water_use_mm,d.irrigation_mm];groups.forEach((v,i)=>near(v.reduce((a,b)=>a+b,0),d.row_totals_mm[i]));near(d.row_totals_mm[0]-d.reported_totals_mm[0],1);near(d.row_totals_mm[2]-d.reported_totals_mm[2],1);near(d.water_use_mm[4]-d.effective_rain_mm[4]-d.irrigation_mm[4],d.nov_residual_mm);near(d.reported_totals_mm[3]*1600,d.conditional_irrigation_l_rai);assert.equal(d.actual_local_need,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
