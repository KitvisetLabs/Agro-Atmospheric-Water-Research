import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03li_ayutthaya_rice_seasonal_baseline.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.eja.2019.04.002");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.conditional_equal_baseline_l[0]*(1-d.wet_saving),d.conditional_awd_l[0]);near(d.conditional_equal_baseline_l[1]*(1-d.dry_saving),d.conditional_awd_l[1]);near((200-d.conditional_awd_l[0]-d.conditional_awd_l[1])/200,d.conditional_total_savings_fraction);assert.equal(d.actual_season_weights,null);assert.equal(d.local_awg_service,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
