import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gy_watanabe_tateyama_ion_load_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3112/erdkunde.2011.03.02");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.ionic_concentration_ratio_2008_over_2004*d.summer_2008_mass_g_month/d.summer_2004_mass_g_month,2);near(10**(d.pH[0]-d.pH[1]),3.548133892);near(d.bijodaira_nitrate_ueq_l[1]*d.nitrate_g_mol/1000,20.026);near(d.midagahara_nitrate_ueq_l[1]*d.nitrate_g_mol/1000,38.378);assert.equal(d.local_quality,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
