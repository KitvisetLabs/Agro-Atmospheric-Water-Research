import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gw_wang_radiative_cooling_increment_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0927775722023391");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.vein_rate_mg_cm2_h+d.reported_increment_mg_cm2_h,d.conditional_combined_rate_mg_cm2_h);near(100*d.reported_increment_mg_cm2_h/d.vein_rate_mg_cm2_h,d.conditional_increase_pct);assert.equal(d.actual_matched_increment,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
