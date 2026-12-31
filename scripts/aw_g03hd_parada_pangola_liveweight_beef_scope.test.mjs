import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hd_parada_pangola_liveweight_beef_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.daf.qld.gov.au/10382/1/Annual%20Reports_QDPI_1966-1967.pdf#page=20");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.source_beef_lb_ac/d.source_liveweight_gain_lb_ac,d.conditional_product_ratio);near(d.source_finished_steers_ac_year/d.source_drafts,d.conditional_finished_per_draft_ac);assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
