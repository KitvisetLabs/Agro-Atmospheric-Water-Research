import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04et_seguela_low_ec_hpc_censor_gate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04ET");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1007/s41101-020-00095-5");});
test('source arithmetic and negative controls',()=>{d.raw_hpc_CFU_100ml.forEach((v,i)=>near(1-d.treated_hpc_upper_exclusive/v,d.conditional_reduction_lower[i]));near(d.treated_ec_dS_m/d.source_screen_EC_min,d.conditional_treated_ec_fraction);assert.ok(d.raw_ec_dS_m.every(v=>v<d.treated_ec_dS_m));assert.equal(d.qualified_lot,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
