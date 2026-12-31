import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fx_pangola_irrigation_accounting_residual.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://openjicareport.jica.go.jp/pdf/12128914.pdf#page=188");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(const k of ['irrigated','nonirrigated'])assert.ok(d[k].printed_cost<d[k].variable+d[k].fixed);near(d.irrigated.printed_cost-d.irrigated.variable-d.irrigated.fixed,-38.65);near(d.nonirrigated.printed_cost-d.nonirrigated.variable-d.nonirrigated.fixed,-141.21);near(d.irrigated.net-d.nonirrigated.net,2248.63);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
