import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gf_fog_mesh_range_cost_break_even.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1080/00405000.2024.2370990");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.eff_3D_pct[0]/d.eff_2D_pct[1],4.9/3.1);near(d.eff_3D_pct[1]/d.eff_2D_pct[0],4.8125);assert.equal(d.pressure_test_Pa,80);assert.ok(d.eff_3D_pct[0]>d.eff_2D_pct[1]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
