import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ir_ji_lithium_lock_cycle_cost_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1039/D5EE02335A");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.abstract_after_100_g_g/d.initial_table_s1_g_g,d.conditional_ratio);assert.ok(d.table_s2_heading_rh_pct!==d.abstract_rh_pct);near(d.table_s3_cost_yuan_g*1000,900);assert.equal(d.finished_tank_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
