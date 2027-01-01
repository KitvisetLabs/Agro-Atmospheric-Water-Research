import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ly_sot_rice_soil_column_table3_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://techno-srj.itc.edu.kh/public/journal/document/1-Effect%20of%20Different%20Irrigation%20Methods%20on%20Water%20Use%20Efficiency%20in%20Rice%20Soil%20Column%20Test.pdf#page=5");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.table_irrigation_mm.forEach((v,i)=>near(d.ratio_of_means_wue_kg_m3[i],d.table_grain_kg_ha[i]/(v*10)));near(d.table_yield_loss_fraction_vs_t1[0],1-d.table_grain_kg_ha[1]/d.table_grain_kg_ha[0]);near(d.table_yield_loss_fraction_vs_t1[1],1-d.table_grain_kg_ha[2]/d.table_grain_kg_ha[0]);assert.ok(d.table_irrigation_mm[0]!==d.prose_irrigation_mm[0]);assert.ok(d.table_yield_loss_fraction_vs_t1[1]!==d.prose_yield_loss_fraction_vs_t1[1]);assert.equal(d.actual_local_irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
