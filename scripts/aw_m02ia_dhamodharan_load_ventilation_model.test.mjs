import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ia_dhamodharan_load_ventilation_model.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.csite.2026.108086");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((d.latent_load[1]-d.latent_load[0])/d.latent_load[0],.4);near(d.condensate_gain[0]/.4,.75);near(d.condensate_gain[1]/.4,.825);assert.ok(d.validation_TR>d.model_cap_TR[0]&&d.validation_TR<d.model_cap_TR[1]);assert.equal(d.raw_data,null);assert.equal(d.wall_energy,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
