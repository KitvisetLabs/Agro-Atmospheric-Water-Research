import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jw_pannak_rice_drought_timing_proxy_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://events.thailandricehub.org/icrf2026/abstract-poster-session?id=132&layout=abstract&view=program");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.genotypes*d.replicates*d.conditions,48);assert.equal(d.drought_days_after_sowing[0][1]-d.drought_days_after_sowing[0][0]+1,6);assert.equal(d.drought_days_after_sowing[1][1]-d.drought_days_after_sowing[1][0]+1,8);near(d.correlations.late_drying_stomatal**2,.9604);near(d.correlations.early_rolling_transpiration**2,.7744);assert.equal(d.actual_water_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
