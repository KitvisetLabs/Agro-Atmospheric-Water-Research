import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ig_alamri_ac_yield_energy_tradeoff.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://aunj.journals.ekb.eg/article_256983_ed8a2c001e4b8ee1974545665ef44fef.pdf#page=20");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.best_l_h*d.best_sec_kwh_l,d.best_implied_kw);near(d.highest_l_h*d.highest_sec_kwh_l,d.highest_implied_kw);assert.ok(d.highest_l_h>d.best_l_h&&d.highest_sec_kwh_l>d.best_sec_kwh_l);assert.equal(d.zero_output_sec,null);assert.equal(d.qualified_cost,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
