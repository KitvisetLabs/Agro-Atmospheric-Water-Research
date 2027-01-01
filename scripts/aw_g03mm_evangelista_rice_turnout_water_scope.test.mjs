import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mm_evangelista_rice_turnout_water_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0308521X25002318");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.irrigation_mm[0]+d.rain_mm[0],d.total_mm[0]);near(d.irrigation_mm[1]+d.rain_mm[1],d.total_mm[1]);near(d.irrigation_mm[0]-d.irrigation_mm[1],1109);near(d.total_mm[1]-d.total_mm[0],374);assert.ok(Math.abs(d.yield_kg_ha[0]/(10*d.total_mm[0])-d.printed_total_wp_kg_m3[0])>0.1);assert.equal(d.local_water_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
