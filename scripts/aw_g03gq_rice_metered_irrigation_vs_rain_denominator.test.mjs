import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gq_rice_metered_irrigation_vs_rain_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li04.tci-thaijo.org/index.php/IJAT/article/download/6110/713/37376#page=6");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(1-d.awd10_12_irrigation_m3_ha/d.cf12_irrigation_m3_ha,d.irrigation_saving_fraction);near(1-(d.awd10_12_irrigation_m3_ha+d.rain_m3_ha)/(d.cf12_irrigation_m3_ha+d.rain_m3_ha),d.synthetic_combined_input_saving);near(1-d.cf25_irrigation_m3_ha/d.cf12_irrigation_m3_ha,d.cf25_recomputed_saving);assert.ok(d.cf25_recomputed_saving>0&&d.cf25_printed_pct<0);near(1000*d.awd10_12_irrigation_m3_ha/d.awd10_12_yield_kg_ha,d.conditional_l_kg);assert.ok(d.table_letters[1].includes(d.table_letters[0]));assert.equal(d.actual_AWG_delivery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
