import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mc_rice_transpiration_denominator_rallos.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://philjournalsci.dost.gov.ph/images/pdf/pjs_pdf/vol153_S1_Nuclear_ST/partitioning_evaporation_and_transpiration_in_rice_paddies_.pdf#page=9");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++){near(d.cf_irrig_mm[i]-d.awd_irrig_mm[i],d.irrig_saved_mm[i]);near(d.cf_total_mm[i]-d.awd_total_mm[i],d.total_saved_mm[i]);}near(d.cf_total_mm[0]-d.cf_irrig_mm[0],208);near(d.awd_total_mm[0]-d.awd_irrig_mm[0],7);assert.ok(d.awd_wuet_g_kg[0]<d.cf_wuet_g_kg[0]);assert.equal(d.local_delivery_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
