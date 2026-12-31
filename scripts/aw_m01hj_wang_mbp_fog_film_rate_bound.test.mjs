import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01hj_wang_mbp_fog_film_rate_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/42701093/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_rate_g_cm2_h*10,d.conditional_kg_m2_h);near(d.reported_rate_g_cm2_h*d.synthetic_area_cm2*d.synthetic_operation_min/60,d.conditional_collected_g);near(d.conditional_collected_g/d.synthetic_capture_fraction,d.conditional_input_min_g);assert.ok(d.conditional_input_min_g>d.conditional_collected_g);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
