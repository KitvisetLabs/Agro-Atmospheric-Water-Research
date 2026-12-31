import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ft_esfe_condensation_surface_model_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S2214157X21006365");});
test('source arithmetic and negative controls',()=>{assert.equal(d.surface_C_range[1]-d.surface_C_range[0]+1,d.modeled_count);near(d.max_condensation_kg_m2_h/(1+d.relative_gain),.323/1.368);near(d.max_condensation_kg_m2_h*d.synthetic_surface_m2,.01615);assert.equal(d.actual_net_collected_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
