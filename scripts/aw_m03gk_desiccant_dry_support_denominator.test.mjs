import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gk_desiccant_dry_support_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/S0960-1481(03)00005-3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const m=d.synthetic_sand_kg*d.ratio_min,w=m*d.low_ratio_uptake_per_initial_desiccant;near(w,.107);near(w/(d.synthetic_sand_kg+m),.107/1.1);near(w/(d.synthetic_sand_kg*d.ratio_max),.2675);assert.equal(d.layers,7);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
