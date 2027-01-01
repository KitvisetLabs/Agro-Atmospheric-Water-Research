import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jm_sirivadhanabhakdi_rice_tds_yield_gate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://events.thailandricehub.org/icrf2026/abstract-poster-session?id=6&layout=abstract&view=program");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.germination_pct[0]-d.germination_pct[1],d.germination_delta_pp);near(1-d.yield_decline_pct[0]/100,d.relative_yield_ratios[0]);near(1-d.yield_decline_pct[1]/100,d.relative_yield_ratios[1]);assert.equal(d.normal_tds_ppm[1],d.high_tds_ppm[0]);assert.equal(d.actual_awg_delivery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
