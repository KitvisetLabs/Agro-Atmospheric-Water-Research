import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hp_roungbungrud_steg_table4_flow.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.18280/ijht.400311");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const avg=a=>a.reduce((s,v)=>s+v,0)/a.length;near(avg(d.separate_g_min),33.7/3);near(avg(d.series_g_min),38.12/3);near(avg(d.conventional_g_min),14.5);near(avg([...d.separate_g_min,...d.series_g_min]),11.97);near(11.97-d.printed_mean_g_min,.41);near(avg(d.conventional_g_min)*60*d.test_h,2610);assert.equal(d.actual_net_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
