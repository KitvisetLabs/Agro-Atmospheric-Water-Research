import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hn_alabi_flax_starch_cyclic_effectiveness.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pmc.ncbi.nlm.nih.gov/articles/PMC7191841/pdf/#page=6");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.flax_cyclic_pct[i]-d.starch_cyclic_pct[i],d.cyclic_diff_pp[i]);near(d.cyclic_diff_pp[i]/d.starch_cyclic_pct[i],d.cyclic_relative[i]);near(d.flax_single_pct[i]-d.starch_single_pct[i],d.single_diff_pp[i]);}near(d.swelling_percent[0]/d.swelling_percent[1],d.swelling_ratio);assert.ok(d.single_diff_pp[0]<0);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
