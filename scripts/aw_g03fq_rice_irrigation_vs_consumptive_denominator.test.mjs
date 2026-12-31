import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fq_rice_irrigation_vs_consumptive_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1038/s41598-025-23184-8");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.WP_irrigation_kg_m3[2]/d.WP_irrigation_kg_m3[0],3.3793103448275863);near(d.WF_consumptive_m3_t[2]/d.WF_consumptive_m3_t[0],.47926254479457003);near(1000/d.WP_irrigation_kg_m3[2],1000/3.92);assert.notEqual(1000/d.WP_irrigation_kg_m3[2],d.WF_consumptive_m3_t[2]);near(d.plot_length_m*d.plot_width_m,2);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
