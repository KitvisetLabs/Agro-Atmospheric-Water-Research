import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gz_uehara_canopy_chemistry_distinct.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1657/AAAR0013-126");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fog_acidity_ueq_l/d.rain_acidity_ueq_l,67.9/30.1);near(10**(d.rain_ph-d.fog_ph),1.584893192);near(d.throughfall_nitrate_below_limit/d.throughfall_samples,61/167);near(d.retained_n_kg_ha_month.reduce((a,b)=>a+b,0),.87);assert.equal(d.local_quality,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
