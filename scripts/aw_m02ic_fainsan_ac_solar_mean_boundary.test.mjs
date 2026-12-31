import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ic_fainsan_ac_solar_mean_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.iaeng.org/publication/WCE2016/WCE2016_pp661-665.pdf#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;near(mean(d.ac_l_day),d.ac_mean);near(mean(d.solar_l_day),d.solar_mean);near(d.solar_mean-d.ac_mean,d.difference_l_day);near(d.difference_l_day/d.ac_mean,d.relative_difference);assert.equal(d.wall_kwh,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
