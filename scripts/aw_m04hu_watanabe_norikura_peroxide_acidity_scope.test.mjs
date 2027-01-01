import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hu_watanabe_norikura_peroxide_acidity_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.2151/jmsj1965.77.5_997");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.summer_h2o2_umol_l[1]/d.summer_h2o2_umol_l[0],60);near(d.summer_average_umol_l*d.molar_mass_g_mol/1000,d.conditional_mean_mg_l);near(d.summer_h2o2_umol_l[1]*d.molar_mass_g_mol/1000,6.122646);assert.equal(d.qualified_crop_sample,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
