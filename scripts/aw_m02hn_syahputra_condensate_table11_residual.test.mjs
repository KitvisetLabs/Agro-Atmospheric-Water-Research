import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hn_syahputra_condensate_table11_residual.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.21660/2023.110.3691");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.field_mean_l_h*d.assumed_h,15.4);near(d.printed_l_day-15.4,.05);near(d.municipal_m3_day[0]-d.municipal_m3_day[1],18.58);assert.ok((d.h10[1]/d.h10[0])/(d.h1[1]/d.h1[0])>2);assert.equal(d.actual_marginal_kwh,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
