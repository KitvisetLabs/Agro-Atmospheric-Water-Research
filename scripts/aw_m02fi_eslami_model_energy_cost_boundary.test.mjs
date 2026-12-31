import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fi_eslami_model_energy_cost_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.enconman.2018.08.045");});
test('source arithmetic and negative controls',()=>{near(d.model_temp_K-273.15,d.temp_C);near((d.model_W/1000)/(d.model_ml_h/1000),d.model_kWh_L);near(1/d.model_kWh_L,d.model_L_kWh);near(d.synthetic_tariff_THB_kWh*d.model_kWh_L,d.synthetic_gross_energy_THB_L);near(d.synthetic_gross_energy_THB_L/d.synthetic_fraction,d.synthetic_qualified_energy_THB_L);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
