import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ge_fog_shade_model_drainage_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://conference.ioe.edu.np/publications/ioegc2019-summer/IOEGC-2019-Summer-051.pdf");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.case_IV_wire_numeric_pct-d.case_IV_wire_variable_pct,15.57);near(d.case_IV_flexible_numeric_pct-d.case_IV_flexible_variable_pct,16.06);near(d.case_IV_wire_numeric_pct*.8,29.328);assert.equal(d.assumed_drainage,1);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
