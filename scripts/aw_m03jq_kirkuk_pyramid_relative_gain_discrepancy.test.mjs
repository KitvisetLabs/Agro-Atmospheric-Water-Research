import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jq_kirkuk_pyramid_relative_gain_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.25130/tjes.32.2.27");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((d.present_l_m2_day/d.prior12_l_m2_day-1)*100,d.reported_gain_vs12_pct);near((d.prior10_l_m2_day/d.present_l_m2_day-1)*100,d.derived_gain_prior10_vs_present_pct);near(d.prior10_l_m2_day-d.present_l_m2_day,d.absolute_diff_prior10_l_m2_day);assert.ok(d.reported_gain_prior10_vs_present_pct!==d.derived_gain_prior10_vs_present_pct);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
