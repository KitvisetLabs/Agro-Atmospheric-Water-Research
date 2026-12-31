import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fa_stuart_forced_awd_baseline_confound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.fcr.2017.02.005");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_fp_income*(1+d.reported_mean_net_income_gain_pct/100),d.synthetic_CROP_income);assert.equal(d.forced_AWD_all_dry_treatments,true);assert.equal(d.actual_isolated_AWD_water_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
