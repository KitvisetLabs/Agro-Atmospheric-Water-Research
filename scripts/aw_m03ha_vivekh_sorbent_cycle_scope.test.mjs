import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ha_vivekh_sorbent_cycle_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0306261920309405");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{d.duration_min.forEach((v,i)=>near(60/v,d.synthetic_hour_counts[i]));d.sorption_factor.forEach((v,i)=>near(v*d.synthetic_hour_counts[0]/d.synthetic_hour_counts[1],d.synthetic_relative[i]));assert.equal(d.actual_yield,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
