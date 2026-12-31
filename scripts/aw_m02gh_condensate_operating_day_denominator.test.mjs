import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gh_condensate_operating_day_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.fumec.br/xmlui/handle/123456789/962");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.week3_L/d.week3_days,221.22);near(d.week6_L/d.week6_days,236.8);near(d.week7_L/d.week7_days,42.64);near((d.week3_L+d.week6_L)/(d.week3_days+d.week6_days),227.0625);near((221.22+236.8)/2,229.01);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
