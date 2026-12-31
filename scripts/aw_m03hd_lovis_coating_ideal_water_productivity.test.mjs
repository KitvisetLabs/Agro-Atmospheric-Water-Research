import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hd_lovis_coating_ideal_water_productivity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S2590048X25000792");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.ideal_l_kg_day*d.synthetic_sorbent_kg,d.conditional_ideal_l_day);near(d.conditional_ideal_l_day*d.synthetic_collected_fraction*d.synthetic_quality_fraction,d.conditional_qualified_l_day);assert.equal(d.actual_qualified_l_day,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
