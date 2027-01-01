import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kg_kim_2019_organic_chemistry_ratio.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S1352231018308458");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_o_mol/d.synthetic_carbon_mol,d.source_fog_organic_o_c_ratio);near(d.synthetic_foa_nc_ratio/d.synthetic_ooa_nc_ratio,d.source_organic_n_c_ratio_factor_approx);assert.ok(d.synthetic_foa_nc_ratio!==d.synthetic_ooa_nc_ratio);assert.equal(d.actual_dissolved_concentration,null);assert.equal(d.suau_original_lab_record,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
