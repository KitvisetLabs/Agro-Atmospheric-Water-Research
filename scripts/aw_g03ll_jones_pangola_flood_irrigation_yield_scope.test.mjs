import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ll_jones_pangola_flood_irrigation_yield_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tropicalgrasslands.info/public/journals/4/Historic/Tropical%20Grasslands%20Journal%20archive/PDFs/Vol_40_2006/Vol_40_01_2006_pp01_13.pdf#page=2");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.paddocks*d.occasions*d.quadrats_per_paddock,d.conditional_quadrat_events);near(d.conditional_quadrat_events*d.quadrat_m2,d.conditional_sampling_m2_events);near(d.high_presentation_kg_ha/d.low_presentation_kg_ha,d.conditional_presentation_ratio);assert.equal(d.actual_irrigation_m3,null);assert.equal(d.actual_awg_service,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
