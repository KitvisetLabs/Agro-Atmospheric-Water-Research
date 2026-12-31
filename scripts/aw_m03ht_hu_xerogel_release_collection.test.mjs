import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ht_hu_xerogel_release_collection.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acsnano.5c03322");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.sorbed_g-d.released_g,.9);near(d.released_g-d.collected_g,1.57);near(d.collected_g/d.sorbed_g,4.1/6.57);near(d.collected_g/d.released_g,4.1/5.67);near(d.collected_g/d.dry_g,4.1/3.5);assert.equal(d.actual_qualified_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
