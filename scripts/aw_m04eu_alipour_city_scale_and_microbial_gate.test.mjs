import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04eu_alipour_city_scale_and_microbial_gate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04EU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1080/19443994.2013.870724");});
test('source arithmetic and negative controls',()=>{assert.equal(d.method_clusters.reduce((a,b)=>a+b,0),d.reported_n);assert.equal(d.table_clusters.reduce((a,b)=>a+b,0),d.table_n);near(d.reported_n*d.legionella_reported_pct/100,d.conditional_count);d.assumed_units.forEach((v,i)=>{near(v*d.mean_L_unit_day/1000,d.derived_m3_day[i]);near(d.printed_m3_day[i]/d.derived_m3_day[i],d.scale_ratios[i]);});assert.equal(d.qualified_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
