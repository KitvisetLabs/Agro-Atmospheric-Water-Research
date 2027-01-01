import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ie_zhong_janus_percent_baseline_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1039/C9TA01906E");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(1+d.reported_enhancement_pct_approx/100,d.conditional_ratio_if_increment);near(d.reported_enhancement_pct_approx/100,d.conditional_ratio_if_percent_of_baseline);assert.equal(d.actual_collected_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
