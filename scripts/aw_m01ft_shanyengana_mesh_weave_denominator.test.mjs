import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ft_shanyengana_mesh_weave_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.2166/aqua.2003.0023");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++)near(d.raschel_mL_m2_day*d.relative_pct[i]/100,d.conditional_mL_m2_day[i]);assert.notEqual(d.relative_pct[0],d.figure5_mean_relative_pct);assert.equal(d.actual_field,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
