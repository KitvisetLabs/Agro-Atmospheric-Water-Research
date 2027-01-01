import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jk_zhang_davis_dissolved_n_median_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S1352231001003375");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.median_tdn_umol_n_l*d.n_molar_mass_g_mol/1000,d.conditional_tdn_mg_n_l);near(d.median_don_umol_n_l*d.n_molar_mass_g_mol/1000,d.conditional_don_mg_n_l);near(d.median_don_umol_n_l/d.median_tdn_umol_n_l*100,d.ratio_of_medians_percent);assert.ok(d.ratio_of_medians_percent!==d.reported_median_don_percent);assert.equal(d.actual_treatment_removal,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
