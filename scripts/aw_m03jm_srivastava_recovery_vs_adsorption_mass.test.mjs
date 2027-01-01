import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jm_srivastava_recovery_vs_adsorption_mass.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/htj.23013");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{d.collected_ml.forEach((v,i)=>near(d.conditional_recovery[i],v*d.conditional_density_g_ml/d.adsorbed_g[i]));near(d.relative_adsorbed,d.adsorbed_g[1]/d.adsorbed_g[0]);near(d.relative_collected,d.collected_ml[1]/d.collected_ml[0]);assert.ok(d.relative_collected>d.relative_adsorbed);assert.equal(d.actual_qualified_water_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
