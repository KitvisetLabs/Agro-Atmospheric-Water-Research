import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ib_kumar_tec_energy_cost_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1007/s40430-026-06363-0");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.rate_mL_h_lower_bound/1000*d.reported_SEC_kWh_L,.08246);near(d.reported_SEC_kWh_L*d.reported_electricity_cost,.0434);near(d.reported_SEC_kWh_L*d.reported_electricity_cost-d.reported_cost_USD_L,.0004);assert.equal(d.full_wall_scope,null);assert.equal(d.qualified_LCOW,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
