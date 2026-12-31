import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ja_wang_awd_root_n_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.fcr.2026.110577");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((1+d.yield_gain)/(1-d.water_saving),1.125/.764);assert.ok(Math.abs((1+d.yield_gain)/(1-d.water_saving)-(1+d.WUE_gain))>.16);assert.equal(d.matched_water_denominator,null);assert.equal(d.AWG_service,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
