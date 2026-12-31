import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gz_desiccant_release_vs_condensed_water.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.energy.2022.123206");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_adsorbed_kg*d.release_70c_fraction_gt,d.synthetic_release_70c_kg_gt);near(d.synthetic_adsorbed_kg*d.release_40c_fraction,d.synthetic_release_40c_kg);near(d.synthetic_release_40c_kg*d.synthetic_condense_fraction,d.synthetic_condensed_40c_kg);assert.ok(d.synthetic_condensed_40c_kg<d.synthetic_release_40c_kg);assert.equal(d.actual_condensed_kg,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
