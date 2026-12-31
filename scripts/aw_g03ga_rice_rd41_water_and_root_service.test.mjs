import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ga_rice_rd41_water_and_root_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ejournals.swu.ac.th/index.php/SWUJournal/article/view/13155");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(1-d.T2_water_reduction,d.remaining_fraction[0]);near(1-d.T3_water_reduction,d.remaining_fraction[1]);near(d.wet_root_km_ha[1]/d.wet_root_km_ha[0],d.root_ratio[0]);near(d.wet_root_km_ha[2]/d.wet_root_km_ha[0],d.root_ratio[1]);assert.equal(d.actual_qualified_awg_l,null);assert.equal(d.actual_marginal_delivery,null);assert.equal(d.matched_cost,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
