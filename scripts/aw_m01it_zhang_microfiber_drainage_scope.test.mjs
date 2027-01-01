import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01it_zhang_microfiber_drainage_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubs.rsc.org/en/content/getauthorversionpdf/c8sm01688g#page=13");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.coated_tilted_ul/d.coated_horizontal_lower_ul,d.conditional_ratio_upper);near((d.conditional_ratio_upper-1)*100,d.conditional_increase_upper_pct);assert.ok(d.source_reported_increase_pct>d.conditional_increase_upper_pct);assert.equal(d.actual_area_yield,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
