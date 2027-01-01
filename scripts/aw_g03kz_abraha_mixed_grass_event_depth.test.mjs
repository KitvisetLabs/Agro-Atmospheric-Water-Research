import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kz_abraha_mixed_grass_event_depth.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/agg2.70204");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.treatments*d.replicates,d.bins);assert.equal(d.establishment_days/d.cadence_days,d.conditional_events);assert.equal(d.conditional_events*d.depth_mm,d.conditional_depth_mm);assert.equal(d.conditional_depth_mm*1600,d.conditional_l_rai);assert.equal(d.actual_event_count,null);assert.equal(d.pangola_only,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
