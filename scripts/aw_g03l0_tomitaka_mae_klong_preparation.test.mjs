import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03l0_tomitaka_mae_klong_preparation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03L0");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://openjicareport.jica.go.jp/pdf/10504991_01.pdf#page=15");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.preparation_mm.forEach((v,i)=>near(v+d.post_preparation_mm[i],d.season_irrigation_mm[i]));near(d.season_irrigation_mm[1]-d.season_irrigation_mm[0],d.difference_mm);near(d.difference_mm*1600,d.conditional_difference_l_rai);d.post_preparation_mm.forEach((v,i)=>near((v+d.rain_mm)/d.post_days,d.postirrigation_total_daily_mm[i]));assert.equal(d.awg_delivery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
