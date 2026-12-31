import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03iw_han_rice_crab_chain_baseline.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.agee.2026.110477");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.RC_CF_vs_RM_CF_ratio*d.RC_AWD_vs_RC_CF_ratio,.9498307);near(d.RC_AWD_vs_RC_CF_ratio*d.reported_WUE_gain,.94635268);near(100-d.ditch_area_pct,94.21);assert.equal(d.actual_AWG_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
