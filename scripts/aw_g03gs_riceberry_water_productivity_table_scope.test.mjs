import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gs_riceberry_water_productivity_table_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li01.tci-thaijo.org/index.php/thaiagriculturalresearch/article/download/214953/168967#page=8");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.awd2_2016_yield_kg_rai/d.awd2_2016_total_m3_rai,d.ratio_of_means_wp);near(d.awd2_2016_yield_kg_rai/d.awd2_2016_irrigation_m3_rai,d.ratio_of_means_iwp);assert.ok(Math.abs(d.ratio_of_means_wp-d.printed_wp)>.1);assert.ok(Math.abs(d.ratio_of_means_iwp-d.printed_iwp)<.01);near(1-d.awd2_2016_irrigation_m3_rai/d.cf_2016_irrigation_m3_rai,d.irrigation_saving);near(1-d.awd2_2016_total_m3_rai/d.cf_2016_total_m3_rai,d.total_saving);assert.ok(d.irrigation_saving>d.total_saving);assert.equal(d.actual_AWG_delivery_m3,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
