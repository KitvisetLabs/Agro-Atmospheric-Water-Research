import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ex_suntornchai_rice_absolute_and_relative_savings.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.14456/kaj.2021.112");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++){near(d.CF_m3_rai[i]-d.AWD_m3_rai[i],d.computed_savings_m3_rai[i]);near(d.computed_savings_m3_rai[i]/d.CF_m3_rai[i]*100,d.computed_saving_pct[i]);}assert.equal(d.computed_savings_m3_rai.indexOf(Math.max(...d.computed_savings_m3_rai)),2);assert.equal(d.computed_saving_pct.indexOf(Math.max(...d.computed_saving_pct)),1);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
