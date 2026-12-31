import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hz_anderson_dayton_four_hour_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://scholar.afit.edu/etd/8208/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.avg_L_4h/d.hours,.3);near(d.max_L_4h/d.hours,1.25);near(d.max_L_4h/d.avg_L_4h,25/6);assert.equal(d.annual_yield,null);assert.equal(d.wall_energy,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
