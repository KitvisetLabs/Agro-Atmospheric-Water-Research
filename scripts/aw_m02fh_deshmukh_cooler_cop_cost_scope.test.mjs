import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fh_deshmukh_cooler_cop_cost_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.48165/bapas.2024.44.2.1");});
test('source arithmetic and negative controls',()=>{near(d.reported_L_day[1]/d.reported_L_day[0]-1,d.gain);near(d.INR_L/d.USD_L,d.implied_fx);near(d.reported_L_day[1]*d.INR_L,d.daily_INR);assert.equal(d.whole_system_sec,null);assert.equal(d.qualified_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
