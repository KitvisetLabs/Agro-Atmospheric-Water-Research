import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03iv_wang_textile_cycle_mass_basis.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1007/s42765-026-00715-0");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.daily_g/d.daily_g_g,d.conditional_mass_g);near(d.daily_g_g/d.uptake_g_g[2],d.conditional_daily_vs_equilibrium_60);assert.equal(d.actual_cycle_count,null);assert.equal(d.actual_wall_energy,null);assert.equal(d.actual_qualified_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
