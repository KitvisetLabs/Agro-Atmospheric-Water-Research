import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kp_pratchett_mixed_pangola_irrigation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tropicalgrasslands.info/public/journals/4/Historic/Tropical%20Grasslands%20Journal%20archive/PDFs/Vol_25_1991/Vol_25_03_91_pp268_274.pdf#page=2");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.rain_threshold_mm*1600,d.l_per_rai_equivalent);near(d.rain_threshold_mm*10000,d.l_per_ha_equivalent);near(d.block_count*d.ha_per_block*d.l_per_ha_equivalent,d.conditional_l_all_blocks);assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
