import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ir_bamboo_fog_qa_intersection.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3390/atmos6111785");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.ion_pass-d.both_pass,d.ion_only);near(d.conductivity_pass-d.both_pass,d.conductivity_only);near(d.total-(d.both_pass+d.ion_only+d.conductivity_only),d.neither);near(d.total-d.both_pass,d.either_failure);near(d.either_failure/d.total,d.either_failure_fraction);assert.equal(d.local_tank_pass,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
