import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03go_rice_straw_flooding_static_storage_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li01.tci-thaijo.org/index.php/anres/article/download/240445/163982/824685#page=3");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.plot_m[0]*d.plot_m[1]*d.standing_depth_cm[0]/100,d.standing_m3_per_plot[0]);near(d.plot_m[0]*d.plot_m[1]*d.standing_depth_cm[1]/100,d.standing_m3_per_plot[1]);near(1600*d.standing_depth_cm[0]/100,d.standing_m3_rai[0]);near(1600*d.standing_depth_cm[1]/100,d.standing_m3_rai[1]);assert.equal(d.pre_flood_days.length*d.straw_kg_rai.length*d.replicates,d.conditional_subplots);assert.equal(d.actual_irrigation_m3,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
