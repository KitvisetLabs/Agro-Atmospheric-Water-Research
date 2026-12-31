import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gc_cloud_black_carbon_filtered_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S1352231016300395");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.rain_bc_c_umol_l*d.carbon_molar_mass/1000,d.rain_bc_c_mg_l);near(d.rain_bc_c_umol_l*d.reported_cloud_rain_ratio_approx,d.conditional_cloud_bc_c_umol_l);near(d.conditional_cloud_bc_c_umol_l*d.carbon_molar_mass/1000,d.conditional_cloud_bc_c_mg_l);assert.equal(d.actual_full_contaminant_load,null);assert.equal(d.actual_qualified_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
