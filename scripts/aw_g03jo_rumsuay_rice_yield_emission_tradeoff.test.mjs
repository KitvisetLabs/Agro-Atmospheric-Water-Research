import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jo_rumsuay_rice_yield_emission_tradeoff.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://events.thailandricehub.org/icrf2026/abstract-poster-session?id=148&layout=abstract&view=program");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.cf_methane_mg_m2-d.awd_methane_mg_m2)/d.cf_methane_mg_m2,d.conditional_methane_decline);near((d.awd_methane_mg_m2/d.cf_methane_mg_m2)/(1+d.reported_yield_change_pct/100),d.conditional_yield_scaled_ratio);assert.equal(d.actual_irrigation_m3,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
