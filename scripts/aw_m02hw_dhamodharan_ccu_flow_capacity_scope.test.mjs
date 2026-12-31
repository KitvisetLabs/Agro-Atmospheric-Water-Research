import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hw_dhamodharan_ccu_flow_capacity_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1007/s10973-024-12923-0");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.condensate_L_h[0]/d.cooling_kW[0],.2);near(d.condensate_L_h[1]/d.cooling_kW[1],.2);assert.equal(d.actual_wall_kWh,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
