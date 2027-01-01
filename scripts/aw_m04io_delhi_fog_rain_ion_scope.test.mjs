import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04io_delhi_fog_rain_ion_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.5572/ajae.2021.092");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fog_tmic_ueq_l/d.nonmonsoon_rain_tmic_ueq_l,d.conditional_ratio);near(d.fog_tmic_ueq_l-d.nonmonsoon_rain_tmic_ueq_l,d.conditional_difference_ueq_l);near(d.fog_tmic_ueq_l*d.fog_anion_fraction,d.conditional_anion_ueq_l);near(d.fog_tmic_ueq_l*d.fog_cation_fraction,d.conditional_cation_ueq_l);assert.equal(d.local_tank,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
