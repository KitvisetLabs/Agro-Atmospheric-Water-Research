import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02in_layla_bilingual_power_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.pnj.ac.id/id/eprint/2503/1/Judul%20Pendahuluan%20Penutup.pdf#page=7");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.water_ml_4h[1]/d.water_ml_4h[0],1.2162162162162162);for(let i=0;i<2;i++){near(d.power_indonesian_w[i]*d.duration_h/d.water_ml_4h[i],d.conditional_indonesian_kwh_l[i]);near(d.power_english_w[i]*d.duration_h/d.water_ml_4h[i],d.conditional_english_kwh_l[i]);}near(d.air_indonesian_kg_4h-d.air_english_kg_4h,1.489);assert.equal(d.measured_wall,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
