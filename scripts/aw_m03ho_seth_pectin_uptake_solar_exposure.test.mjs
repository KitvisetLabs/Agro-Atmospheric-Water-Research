import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ho_seth_pectin_uptake_solar_exposure.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/41948914/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.irradiance_kw_m2*d.regeneration_min/60,d.conditional_incident_kwh_m2);near(d.uptake_g_g*d.synthetic_sorbent_g,d.conditional_uptake_g);assert.equal(d.rh_percent,99);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
