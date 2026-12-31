import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ib_schweng_sulfonate_endpoints.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubs.rsc.org/en/content/articlepdf/2026/nr/d5nr04338g#page=9");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.table2_90rh-d.abstract_90rh,.02);near(d.table2_90rh/d.table2_30rh,71/18);near(d.kinetics_90rh/d.kinetics_hours,.09);assert.equal(d.cycle_rh[1],40);assert.equal(d.liquid_yield,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
