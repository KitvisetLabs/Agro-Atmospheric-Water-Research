import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fl_fog_acid_equivalent_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.2343/geochemj.2.0601");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(1-d.organic_acid_equivalent_fraction[0],d.inorganic_complement[0]);near(1-d.organic_acid_equivalent_fraction[1],d.inorganic_complement[1]);near(10**(d.pH_bounds[1]-d.pH_bounds[0]),125.89254117941675);assert.equal(d.qualified_batch,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
