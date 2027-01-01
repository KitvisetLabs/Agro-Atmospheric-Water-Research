import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kf_cape_2015_orographic_chemistry_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04KF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://nora.nerc.ac.uk/id/eprint/508326/1/N508326PP.pdf");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_sea_salt_factor/d.historical_default_factor,d.conditional_sea_salt_ratio);near(d.reported_pollutant_factor_approx/d.historical_default_factor,d.conditional_pollutant_ratio);assert.ok(d.conditional_sea_salt_ratio>1&&d.conditional_pollutant_ratio<1);assert.equal(d.suau_original_lab_record,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
