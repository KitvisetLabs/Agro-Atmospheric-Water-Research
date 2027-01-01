import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ks_fog_sulfur_and_carbonyl_unpaired_maxima.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://authors.library.caltech.edu/records/5jmkc-5v355");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.bakersfield_siv_max_mmol_l*d.as_s_g_mol,d.conditional_s_mg_l);near(d.formaldehyde_max_mmol_l*30.026,d.conditional_formaldehyde_mg_l);near(d.bakersfield_siv_max_mmol_l/d.formaldehyde_max_mmol_l,d.conditional_ratio_maxima);assert.equal(d.paired_ratio,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
