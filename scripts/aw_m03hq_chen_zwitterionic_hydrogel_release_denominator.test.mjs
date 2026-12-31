import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hq_chen_zwitterionic_hydrogel_release_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/41766169/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_uptake_g_per_g_hydrogel/(1+d.reported_increase_percent/100),d.conditional_comparator_g_g);near(d.reported_uptake_g_per_g_hydrogel*d.reported_desorb_fraction,d.conditional_released_g_per_g_hydrogel);near(d.reported_uptake_g_per_g_hydrogel-d.conditional_released_g_per_g_hydrogel,d.conditional_not_released_g_per_g_hydrogel);assert.ok(d.conditional_released_g_per_g_hydrogel<d.reported_uptake_g_per_g_hydrogel);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
