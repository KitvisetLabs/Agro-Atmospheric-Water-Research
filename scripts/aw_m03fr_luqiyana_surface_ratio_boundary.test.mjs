import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fr_luqiyana_surface_ratio_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://aiche.onlinelibrary.wiley.com/doi/abs/10.1002/ep.70294");});
test('source arithmetic and negative controls',()=>{near(1+d.relative_harvest_gain,1.48);near(1-d.relative_upc_reduction,.49);near(1.48*.49,.7252);near(.49/1.48,49/148);assert.equal(d.absolute_wall_SEC,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
