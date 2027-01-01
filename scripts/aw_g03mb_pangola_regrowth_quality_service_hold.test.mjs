import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mb_pangola_regrowth_quality_service_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/S0377-8401(00)00207-8");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.dm_intake_start_end_g_kg_metabolic[1]/d.dm_intake_start_end_g_kg_metabolic[0],d.dm_intake_end_ratio);near((d.digestibility_start_end[1]-d.digestibility_start_end[0])*100,d.digestibility_change_pp);assert.equal(d.regrowth_days.length,4);assert.equal(d.crop_irrigation_l,null);assert.equal(d.local_delivery_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
