import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fl_kumar_solid_desiccant_model_gap.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tandfonline.com/doi/full/10.1080/19397038.2016.1200692");});
test('source arithmetic and negative controls',()=>{near(d.experimental_ml_kg_day[0]/d.experimental_ml_kg_day[1],8);near(d.experimental_ml_kg_day[0]/d.experimental_ml_kg_day[2],32/7);near(d.modeled_silica_ml_kg_day/d.experimental_ml_kg_day[0],3.75);near(d.adjusted_R2-d.predicted_R2,.1139);assert.equal(d.local_harvest,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
