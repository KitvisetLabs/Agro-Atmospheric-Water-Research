import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fp_giant_pangola_moisture_confound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li01.tci-thaijo.org/index.php/anres/article/view/242330");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.giant_DM_kg_ha/d.rai_per_ha,2443.04);near(d.giant_DM_kg_ha/d.rai_per_ha/d.harvests,407.17333333333335);near(d.rhodes_DM_kg_ha-d.giant_DM_kg_ha,6780);assert.equal(d.N_kg_ha_cut.length,5);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
