import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jd_shan_daily_water_sorbent_mass.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1038/s41467-022-33062-w");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.output_g_d/d.output_g_g_d,d.implied_sorbent_g);near(d.uptake_g_g[2]/d.uptake_g_g[0],d.uptake_ratio);assert.equal(d.qualified_output,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
