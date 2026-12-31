import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fo_shoar_modeled_cost_qualified_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S2666202724001824");});
test('source arithmetic and negative controls',()=>{near(d.modeled_USD_L*d.synthetic_gross_L,23);const a=d.synthetic_qualified_fractions.map(f=>f===0?null:23/(100*f));near(a[0],.23);near(a[1],.2875);near(a[2],.46);assert.equal(a[3],null);assert.equal(d.actual_LCOW,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
