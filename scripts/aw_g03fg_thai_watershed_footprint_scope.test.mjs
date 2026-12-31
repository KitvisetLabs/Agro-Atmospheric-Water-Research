import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fg_thai_watershed_footprint_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.mdpi.com/2071-1050/9/12/2283");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.major_total_m3_ha.forEach((v,i)=>near(v*(1-d.major_rain_share_approx),d.conditional_major_nonrain_m3_ha[i]));near(d.components.reduce((a,b)=>a*b,1),.648);near(d.second_total_m3_kg.Mun/d.second_total_m3_kg.ThaChin,2.30/.89);assert.equal(d.actual_AWG_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
